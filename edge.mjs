import {createClient} from 'npm:@supabase/supabase-js@2'
import {randomBytes,createHash,randomUUID} from 'node:crypto'
const env={F27_URL:Deno.env.get('SUPABASE_URL'),F27_SERVICE_KEY:Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||Object.values(JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}'))[0]}, hash=v=>createHash('sha256').update(v).digest('hex'),secret=()=>randomBytes(32).toString('hex')
const channels=['General','Announcements','Polls','Graduation','Calculus','Physics','Chemistry','Advanced Biology','Artificial Intelligence','English Literature','Business','History 2','Tafsir','French','Linguistic Competencies 3','Art & Design','Physical Education','Qudrat','Tahsili','STEP']
const day=86400000,date=n=>new Date(Date.now()+n).toISOString()
function check(ok,message='Permission denied'){if(!ok)throw {safe:message}}
function clean(v,max){check(typeof v==='string'&&v.trim()&&v.length<=max,'Check your entry');return v.trim()}
async function run(query){const {error,data}=await query;if(error)throw error;return data}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const send=(obj={ok:true})=>res.status(200).json(obj)
 if(!env.F27_URL||!env.F27_SERVICE_KEY)return res.status(503).json({error:'Community setup is pending.'})
 const db=createClient(env.F27_URL,env.F27_SERVICE_KEY,{auth:{persistSession:false,autoRefreshToken:false}})
 const table=n=>db.from('f27_'+n),members=()=>table('members'),posts=()=>table('posts'),files=()=>table('files'),bucket=db.storage.from('f27-private')
 async function erase(f){
  await run(files().update({state:'deleting',expires:date(0)}).eq('id',f.id))
  await run(bucket.remove([f.path]))
  await run(files().delete().eq('id',f.id))
 }
 try{
 if(req.method==='GET'){
  check(req.trustedCleanup)
  await run(members().delete().eq('role','student').eq('active',false).not('session_hash','is',null).lte('valid_until',date(0)))
  const expired=await run(files().select('*').lte('expires',date(0)))
  const result=await Promise.allSettled(expired.map(erase))
  if(result.some(x=>x.status==='rejected'))throw Error()
  return send({removed:expired.length})
 }
 check(req.method==='POST'&&req.headers['x-f27']==='1'&&req.headers.origin==='https://'+req.headers.host)
 const b=req.body||{},a=b.action,id=b.id,c=b.channel||'General'
 check(channels.includes(c))
 const cookie=v=>res.setHeader('Set-Cookie','__Host-f27='+v+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='+(v?2592000:0))
 if(a==='ownerLogin'){
  check(clean(b.username,32).toLowerCase()==='aqdr09','Invalid owner username or code')
  const token=secret()
  const rows=await run(members().update({name:'aqdr09',invite:null,session_hash:hash(token),valid_until:date(12*3600000)}).eq('role','owner').eq('invite',hash(clean(b.code,64))).gt('valid_until',date(0)).select('id'))
  check(rows.length===1,'Invalid or expired owner code')
  cookie(token);return send()
 }
 if(a==='join'){
  const key=clean(b.code,140),token=secret(),name=clean(b.name,32)
  if(key==='2027'){
   check(/^[\p{L}\p{M}][\p{L}\p{M} '\u2019-]{0,31}$/u.test(name)&&!['owner','admin','moderator','aqdr09'].includes(name.toLowerCase()),'Enter a first name')
   const prior=req.cookies?.['__Host-f27']
   if(prior){
    const existing=await run(members().select('id').eq('session_hash',hash(prior)).gt('valid_until',date(0)).maybeSingle())
    if(existing)return send()
   }
   const queue=await run(members().select('id').eq('active',false).not('session_hash','is',null).gt('valid_until',date(0)).limit(50))
   check(queue.length<50,'Approval queue full. Ask the owner to review requests.')
   await run(members().insert({name,role:'student',active:false,session_hash:hash(token),valid_until:date(2*day)}))
   cookie(token);return send()
  }
  const result=await run(members().update({name,invite:null,session_hash:hash(token),valid_until:date(30*day)}).neq('role','owner').eq('invite',hash(key)).eq('active',true).gt('valid_until',date(0)).select('id'))
  check(result.length===1,'Code invalid, expired or already used. Ask for a new one.')
  cookie(token);return send()
 }
 const token=req.cookies?.['__Host-f27']
 const me=await run(members().select('id,name,role,active').eq('session_hash',hash(token||'')).gt('valid_until',date(0)).maybeSingle())
 if(!me)return res.status(401).json({error:'Invitation required'})
 if(!me.active){
  check(me.role==='student')
  if(a==='read')return send({pending:true,reference:me.id.slice(0,8)})
  if(a==='cancelRequest'){
   await run(members().delete().eq('id',me.id).eq('active',false).eq('role','student'))
   cookie('');return send()
  }
  check(false,'Waiting for approval')
 }
 const owner=me.role==='owner',mod=owner||me.role==='moderator'
 if(a==='leave'){await run(members().update({session_hash:null}).eq('id',me.id));cookie('');return send()}
 if(['acceptRequest','rejectRequest'].includes(a)){
  check(owner)
  const op=a==='acceptRequest'?members().update({active:true,valid_until:date(30*day)}):members().delete()
  await run(op.eq('id',id).eq('role','student').eq('active',false).not('session_hash','is',null).gt('valid_until',date(0)).select('id').single())
  return send()
 }
 if(a==='invite'){
  check(owner);const code=secret().slice(0,24),row={invite:hash(code),valid_until:date(2*day),session_hash:null,active:true}
  if(id)await run(members().update(row).eq('id',id).eq('active',true).neq('role','owner').select('id').single())
  else await run(members().insert(row))
  return send({code})
 }
 if(['student','moderator','removeMember'].includes(a)){
  check(owner);await run(members().update(a==='removeMember'?{active:false,session_hash:null,invite:null}:{role:a}).eq('id',id).eq('active',true).neq('role','owner'));return send()
 }
 if(a==='read'){
  const query=posts().select('*').eq('channel',c).order('pinned',{ascending:false}).order('created_at',{ascending:false}).limit(100)
  const [people,feed,assets,reports]=await Promise.all([run(members().select('id,name,role,active').eq('active',true)),run(query),run(files().select('*').neq('state','deleting')),mod?run(table('reports').select('*')):[]])
  for(const report of reports){
   const item=await run(posts().select('channel,body').eq('id',report.item).maybeSingle())||assets.find(x=>x.id===report.item)
   report.summary=item?item.channel+' · '+(item.body||item.title):'Removed'
   report.kind=item?.body?'delete':item?'discard':null
  }
  const polls=feed.filter(x=>x.options).map(x=>x.id)
  const votes=polls.length?await run(table('votes').select('*').in('poll',polls)):[]
  const requests=owner?await run(members().select('id,name').eq('active',false).eq('role','student').not('session_hash','is',null).gt('valid_until',date(0)).limit(50)):[]
  return send({requests,me,channels,people:people.filter(p=>owner||p.name),feed,votes,reports,used:assets.reduce((n,x)=>n+x.bytes,0),files:assets.filter(x=>x.expires>date(0)&&(mod||x.author===me.id||x.state==='approved')).map(({path,...x})=>x)})
 }
 if(a==='post'){
  check(c!=='Announcements'||mod)
  const row={author:me.id,channel:c,body:clean(b.body,1500)}
  if(b.parent){await run(posts().select('id').eq('id',b.parent).eq('channel',c).single());row.parent=b.parent}
  else if(c==='Polls'){
   check(Array.isArray(b.options)&&b.options.length>=2&&b.options.length<=8,'Use 2–8 options')
   row.options=b.options.map(x=>clean(x,80));check(new Set(row.options).size===row.options.length,'Use different answers')
   if(b.closes){check(Date.parse(b.closes)>Date.now(),'Choose a future deadline');row.closes=new Date(b.closes).toISOString()}
  }
  await run(posts().insert(row));return send()
 }
 if(['vote','pin','close','delete','edit'].includes(a)){
  const p=await run(posts().select('*').eq('id',id).single())
  if(a==='vote'){
   check(p.options&&(!p.closes||p.closes>date(0))&&Number.isInteger(b.choice)&&b.choice>=0&&b.choice<p.options.length,'Voting closed or invalid choice')
   await run(table('votes').upsert({poll:id,voter:me.id,choice:b.choice}))
  }else if(a==='pin'){check(mod);await run(posts().update({pinned:!p.pinned}).eq('id',id))}
  else if(a==='edit'){check(p.author===me.id&&!p.options);await run(posts().update({body:clean(b.body,1500)}).eq('id',id))}
  else{check(mod||p.author===me.id);await run(a==='close'?posts().update({closes:date(0)}).eq('id',id):posts().delete().eq('id',id))}
  return send()
 }
 if(a==='report'){await run(table('reports').upsert({author:me.id,item:id,reason:clean(b.reason,300)},{onConflict:'author,item'}));return send()}
 if(a==='resolve'){check(mod);await run(table('reports').delete().eq('id',id));return send()}
 if(a==='upload'){
  const title=clean(b.title,130),ext=title.split('.').pop().toLowerCase(),path=randomUUID()+'.'+ext
  check(['pdf','png','jpg','jpeg','webp','docx','pptx'].includes(ext)&&b.bytes>0&&b.bytes<=10000000,'Unsupported file or over 10 MB')
  const row=await run(files().insert({author:me.id,channel:c,title,path,bytes:10000000,state:'uploading'}).select('id').single())
  const {signedUrl}=await run(bucket.createSignedUploadUrl(path))
  return send({signedUrl,id:row.id})
 }
 if(['finish','approve','discard','download'].includes(a)){
  const f=await run(files().select('*').eq('id',id).single())
  check(f.expires>date(0)&&f.state!=='deleting','File expired')
  if(a==='finish'){
   check(f.author===me.id&&f.state==='uploading')
   const info=await run(bucket.info(f.path))
   await run(files().update({state:'pending',bytes:info.metadata?.size||10000000}).eq('id',id).eq('state','uploading'))
  }else if(a==='approve'){
   check(mod&&f.state==='pending');await run(files().update({state:'approved',expires:date(7*day)}).eq('id',id).eq('state','pending'))
  }else if(a==='discard'){check(mod||f.author===me.id);await erase(f)}
  else{check(f.state==='approved'||mod||f.author===me.id);return send(await run(bucket.createSignedUrl(f.path,Math.min(60,Math.max(1,Math.floor((Date.parse(f.expires)-Date.now())/1000))),{download:true})))}
  return send()
 }
 check(false)
 }catch(e){return res.status(e.safe?403:500).json({error:e.safe||(e.message?.includes('Quota reached')?'Uploads paused at 90% capacity.':'Operation failed. Please try again.')})}
}

// Only accept requests from F27's server. The digest is scoped to this project.
Deno.serve(async request=>{
 const key=request.headers.get('x-f27-relay')||''
 if(!key||hash(key)!=='RELAY_DIGEST')return new Response('Forbidden',{status:403})
 let status=200,headers=new Headers({'content-type':'application/json'})
 const res={setHeader:(k,v)=>headers.set(k==='Set-Cookie'?'x-f27-cookie':k,v),status:n=>{status=n;return res},json:x=>new Response(JSON.stringify(x),{status,headers})}
 return handler({method:request.method,trustedCleanup:request.method==='GET',headers:{'x-f27':'1',origin:'https://f27',host:'f27'},cookies:{'__Host-f27':request.headers.get('x-f27-session')},body:request.method==='POST'?await request.json():{}},res)
})
