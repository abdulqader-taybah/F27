import * as webpush from "web-push";
import { waitUntil } from "@vercel/functions";
import { timingSafeEqual, createHash } from "node:crypto";
const recent = new Map();
function same(a,b){if(typeof a!=="string"||a.length!==b.length)return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
export default async function handler(req,res){
 res.setHeader("Cache-Control","private, no-store");
 if(req.method!=="POST" || req.headers.origin!=="https://f27hub.vercel.app" || req.headers["x-f27"]!=="1")return res.status(403).json({error:"Open the installed F27 app."});
 let config;
 try{config=JSON.parse(process.env.F27_PUSH_TEST_CONFIG||"null");}catch{}
 if(!config||Date.now()>config.expiresAt)return res.status(503).json({error:"The test window expired."});
 const {code,subscription}=req.body||{};
 if(!same(code,config.code))return res.status(403).json({error:"Incorrect test code."});
 let endpoint,keys;
 try{
  if(typeof subscription?.endpoint!=="string" || subscription.endpoint.length>4096)throw Error();
  endpoint=new URL(subscription.endpoint);
  if(endpoint.protocol!=="https:"||endpoint.username||endpoint.password||endpoint.port||!endpoint.hostname.endsWith(".push.apple.com"))throw Error();
  keys=subscription.keys;
  if(!/^[A-Za-z0-9_-]{87}$/.test(keys?.p256dh)||! /^[A-Za-z0-9_-]{22}$/.test(keys?.auth)||Buffer.from(keys.p256dh,"base64url")[0]!==4)throw Error();
 }catch{return res.status(400).json({error:"Use the installed F27 app on your iPhone."})}
 const now=Date.now(), id=createHash("sha256").update(endpoint.href).digest("hex");
 for(const [k,t] of recent)if(t<now-60000)recent.delete(k);
 if(recent.has(id)||recent.size>=10)return res.status(429).json({error:"Wait one minute before another test."});
 recent.set(id,now);
 const safeSubscription={endpoint:endpoint.href,keys:{p256dh:keys.p256dh,auth:keys.auth}};
 waitUntil((async()=>{
  await new Promise(r=>setTimeout(r,10000));
  try {
    const out=await webpush.sendNotification(safeSubscription, JSON.stringify({title:"TESTING"}), {TTL:120,urgency:"high",vapidDetails:{subject:"https://f27hub.vercel.app",publicKey:config.publicKey,privateKey:config.privateKey},timeout:10000});
    console.info("F27 test push accepted",out.statusCode);
  }catch(error){console.warn("F27 test push failed",error.statusCode||"transport");}
 })());
 return res.status(202).json({queued:true,delay:10});
}
