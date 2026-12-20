import {Buffer} from "node:buffer";
import {createClient} from 'npm:@supabase/supabase-js@2.120.1';
import {createHash,timingSafeEqual} from 'node:crypto';
const digest='RELAY_DIGEST';
const hash=v=>createHash('sha256').update(v).digest('hex');
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
Deno.serve(async req=>{
 if(req.method!=='POST'||!timingSafeEqual(Buffer.from(hash(req.headers.get('x-f27-reminder')||'')),Buffer.from(digest)))return reply({error:'Forbidden'},403);
 try {
 const db=createClient(Deno.env.get('SUPABASE_URL'),Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||Object.values(JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}'))[0],{auth:{persistSession:false,autoRefreshToken:false}});
 const run=async q=>{const {data,error}=await q;if(error)throw error;return data;};
 const devices=()=>db.from('f27_push_devices'), sent=()=>db.from('f27_push_sent');
 const b=await req.json();
 const now=new Date().toISOString(),ago=n=>new Date(Date.now()-n).toISOString();
 if(b.action==='sync'){
  const {id,token_hash,subscription,prefs,exams,lang,session}=b;
  const row=await run(devices().select('token_hash').eq('id',id).maybeSingle());
  if(row&&row.token_hash!==token_hash)return reply({error:'Device already registered. Reset notifications first.'},409);
  const member_hash=session?hash(session):null;
  const approved=member_hash&&await run(db.from('f27_members').select('id').eq('session_hash',member_hash).eq('active',true).gt('valid_until',now).maybeSingle());
  const value={id,token_hash,subscription,prefs:{...prefs,announcements:!!(approved&&prefs.announcements)},exams,lang,member_hash:approved?member_hash:null,updated_at:now};
  if(row)await run(devices().update(value).eq('id',id).eq('token_hash',token_hash));
  else {
   const {count,error}=await devices().select('id',{count:'exact',head:true});if(error)throw error;
   if(count>=100)return reply({error:'Device limit reached'},429);
   await run(devices().insert(value));
  }
  return reply({ok:true,community:!!approved});
 }
 if(b.action==='disable'){
  await run(devices().delete().eq('id',b.id).eq('token_hash',b.token_hash));return reply({ok:true});
 }
 if(b.action==='list'){
  const rows=await run(devices().select('id,subscription,prefs,exams,lang,member_hash,updated_at,created_at').gt('updated_at',ago(60*86400000)).limit(100));
  const members=await run(db.from('f27_members').select('session_hash').eq('active',true).gt('valid_until',now));
  const announcements=await run(db.from('f27_posts').select('id,created_at').eq('channel','Announcements').is('parent',null).gte('created_at',ago(5*60000)).lte('created_at',now).limit(10));
  const active=new Set(members.map(x=>x.session_hash));
  return reply({rows:rows.map(({member_hash,...r})=>({...r,community:!!(member_hash&&active.has(member_hash))})),announcements});
 }
 if(b.action==='claim'){
  if(!Array.isArray(b.events)||b.events.length>400)return reply({error:'Invalid batch'},400);
  if(!b.events.length)return reply({rows:[]});
  const rows=await run(sent().upsert(b.events,{onConflict:'device,event',ignoreDuplicates:true}).select('device,event'));
  return reply({rows});
 }
 if(b.action==='test'){
  const row=await run(devices().select('id,subscription').eq('id',b.id).eq('token_hash',b.token_hash).maybeSingle());
  if(!row)return reply({error:'Enable notifications first'},403);
  const event='test:'+Math.floor(Date.now()/120000);
  const got=await run(sent().upsert({device:row.id,event},{onConflict:'device,event',ignoreDuplicates:true}).select('event'));
  return got.length?reply({subscription:row.subscription}):reply({error:'Wait two minutes before testing again'},429);
 }
 if(b.action==='expired'){await run(devices().delete().in('id',b.ids));return reply({ok:true});}
 if(b.action==='clean'){
  await run(sent().delete().lt('created_at',ago(7*86400000)));
  await run(devices().delete().lt('updated_at',ago(60*86400000)));return reply({ok:true});
 }
 return reply({error:'Unknown action'},400);
 }catch{console.error('F27 reminder database operation failed');return reply({error:'Reminder service unavailable'},503);}
});
