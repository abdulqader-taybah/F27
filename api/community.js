export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const key=process.env.CRON_SECRET,endpoint=process.env.F27_EDGE
 if(!key||!endpoint)return res.status(503).json({error:'Community setup is pending.'})
 const health=req.method==='GET'&&req.query.health==='1'
 if(health){}else if(req.method==='GET'){
   if(req.headers.authorization!=='Bearer '+key)return res.status(403).end()
 }else if(req.method!=='POST'||req.headers['x-f27']!=='1'||req.headers.origin!=='https://'+req.headers.host)return res.status(403).end()
 const response=await fetch(endpoint,{method:health?'POST':req.method,redirect:'error',headers:{'x-f27-relay':key,'x-f27-session':health?'':req.cookies?.['__Host-f27']||'','content-type':'application/json'},body:health?JSON.stringify({action:'read'}):req.method==='POST'?JSON.stringify(req.body):undefined})
 if(health)return res.status(response.status===401?200:503).json({private:response.status===401})
 const cookie=response.headers.get('x-f27-cookie')||response.headers.get('set-cookie')
 if(cookie)res.setHeader('Set-Cookie',cookie)
 if(!response.headers.get('content-type')?.includes('application/json'))return res.status(502).json({error:'Community temporarily unavailable.'})
 return res.status(response.status).json(await response.json())
}
