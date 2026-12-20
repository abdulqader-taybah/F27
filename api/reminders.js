import * as webpush from 'web-push';
import {waitUntil} from '@vercel/functions';
import {createHash,createHmac,timingSafeEqual} from 'node:crypto';
import {due} from '../server/reminder-calendar.js';
const origin='https://f27hub.vercel.app',edge='https://znmpimpqjokdevalfbay.supabase.co/functions/v1/f27-reminders';
const hash=v=>createHash('sha256').update(v).digest('hex');
const same=(a,b)=>typeof a==='string'&&typeof b==='string'&&timingSafeEqual(Buffer.from(hash(a)),Buffer.from(hash(b)));
const cats=['quizzes','exams','holidays','periods','announcements'];
function subscription(s){
 if(typeof s?.endpoint!=='string'||s.endpoint.length>4096)throw Error('Invalid subscription.');
 const u=new URL(s.endpoint);
 const host=u.hostname;
 if(u.protocol!=='https:'||u.username||u.password||u.port||!(host.endsWith('.push.apple.com')||host==='fcm.googleapis.com'||host==='updates.push.services.mozilla.com'))throw Error('Unsupported notification service.');
 if(!/^[A-Za-z0-9_-]{87}$/.test(s.keys?.p256dh)||! /^[A-Za-z0-9_-]{22}$/.test(s.keys?.auth)||Buffer.from(s.keys.p256dh,'base64url')[0]!==4)throw Error('Invalid subscription.');
 return {endpoint:u.href,keys:{p256dh:s.keys.p256dh,auth:s.keys.auth}};
}
async function db(body){
 const r=await fetch(edge,{method:'POST',redirect:'error',headers:{'content-type':'application/json','x-f27-reminder':process.env.F27_REMINDER_RELAY},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});
 if(!r.ok){const error=await r.json().catch(()=>({}));throw Object.assign(new Error(error.error||'Reminder service unavailable'),{status:r.status});}
 return r.json();
}
async function send(sub,payload,config){
 try{
 await webpush.sendNotification(sub,JSON.stringify(payload),{TTL:payload.ttl||180,urgency:'normal',vapidDetails:{subject:origin,publicKey:config.publicKey,privateKey:config.privateKey},timeout:7000});
 return 'sent';
 }catch(e){return [404,410].includes(e.statusCode)?'expired':'failed';}
}
async function tick(config){
 const {rows,announcements}=await db({action:'list'});
 const jobs=rows.flatMap(device=>due(device,Date.now(),announcements).map(job=>({device:device.id,sub:device.subscription,job}))).slice(0,400);
 if(!jobs.length)return {sent:0};
 const result=await db({action:'claim',events:jobs.map(x=>({device:x.device,event:x.job.event}))});
 const selected=new Set(result.rows.map(x=>x.device+'|'+x.event));
 const todo=jobs.filter(x=>selected.has(x.device+'|'+x.job.event));
 let sent=0,failed=0;const expired=new Set();
 for(let i=0;i<todo.length;i+=20)await Promise.all(todo.slice(i,i+20).map(async x=>{
  const status=await send(x.sub,x.job,config);
  if(status==='sent')sent++;else if(status==='expired')expired.add(x.device);else failed++;
 }));
 if(expired.size)await db({action:'expired',ids:[...expired]});
 return {sent,failed,expired:expired.size};
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 if(req.method!=='POST')return res.status(405).end();
 const secret=process.env.F27_REMINDER_RELAY;
 let config;
 try{config=JSON.parse(process.env.F27_PUSH_TEST_CONFIG||'null');}catch{}
 if(!secret||!config?.privateKey)return res.status(503).json({error:'Notification setup unavailable.'});
 try{
  const b=req.body||{};
  const stamp=req.headers['x-f27-cron-time'], signature=req.headers['x-f27-cron-signature'];
  const authenticatedCron=typeof stamp==='string'&&/^\d{10}$/.test(stamp)&&Math.abs(Date.now()/1000-Number(stamp))<90&&['tick','clean'].includes(b.action)&&same(signature,createHmac('sha256',secret).update(stamp+':'+b.action).digest('hex'));
  if(authenticatedCron){
   if(b.action==='clean')return res.json(await db({action:'clean'}));
   if(b.action==='tick')return res.json(await tick(config));
   return res.status(400).end();
  }
  if(req.headers.origin!==origin||req.headers['x-f27']!=='1')return res.status(403).end();
  if(!/^[a-f0-9]{64}$/.test(b.token||''))return res.status(400).json({error:'Invalid device token.'});
  const sub=subscription(b.subscription),id=hash(sub.endpoint),token_hash=hash(b.token);
  if(b.action==='disable')return res.json(await db({action:'disable',id,token_hash}));
  if(b.action==='test'){
   const result=await db({action:'test',id,token_hash});
   waitUntil((async()=>{await new Promise(r=>setTimeout(r,10000));console.info('F27 reminder test',await send(result.subscription,{title:'TESTING',body:'F27 reminders are working.',event:'test',url:'/#0',ttl:120},config));})());
   return res.status(202).json({queued:true});
  }
  if(b.action!=='sync')return res.status(400).end();
  const prefs=Object.fromEntries(cats.map(x=>[x,b.prefs?.[x]===true]));
  const exams={};
  if(prefs.exams)for(const name of ['Qudrat','Tahsili','STEP']){
   const date=b.exams?.[name];
   if(typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&Date.parse(date)>=Date.now()-86400000&&Date.parse(date)<Date.now()+366*86400000)exams[name]=date;
  }
  return res.json(await db({action:'sync',id,token_hash,subscription:sub,prefs,exams,lang:b.lang==='ar'?'ar':'en',session:req.cookies?.['__Host-f27']||''}));
 }catch(e){return res.status([400,403,409,429,503].includes(e.status)?e.status:503).json({error:e.status?e.message:'Could not update reminders. Try again.'});}
}
