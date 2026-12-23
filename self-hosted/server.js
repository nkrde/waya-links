// WAYA Links: self-hosted link-in-bio page + CMS. No dependencies. Run: node server.js
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PORT=process.env.PORT||8080, PASS=process.env.ADMIN_PASSWORD||'change-me';
const DATA=path.join(__dirname,'data','site.json'), PUB=path.join(__dirname,'public');
const load=()=>JSON.parse(fs.readFileSync(DATA,'utf8'));
const save=d=>{fs.writeFileSync(DATA+'.tmp',JSON.stringify(d,null,2));fs.renameSync(DATA+'.tmp',DATA)};
const tokens=new Set();
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.json':'application/json'};
const send=(res,code,body,type='application/json')=>{res.writeHead(code,{'Content-Type':type});res.end(typeof body==='string'||Buffer.isBuffer(body)?body:JSON.stringify(body))};
const body=req=>new Promise(r=>{let b='';req.on('data',c=>{b+=c;if(b.length>5e6)req.destroy()});req.on('end',()=>{try{r(JSON.parse(b||'{}'))}catch{r({})}})});
const authed=req=>tokens.has((req.headers.authorization||'').replace('Bearer ',''));
http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://x');const p=u.pathname;
  if(p==='/api/site'&&req.method==='GET'){const d=load();if(!authed(req))d.links=d.links.filter(l=>l.enabled).map(({clicks,...l})=>l);return send(res,200,d)}
  if(p.startsWith('/go/')){const d=load();const l=d.links.find(x=>x.id===p.slice(4)&&x.enabled);if(!l)return send(res,404,'Not found','text/plain');l.clicks=(l.clicks||0)+1;save(d);res.writeHead(302,{Location:l.url});return res.end()}
  if(p==='/api/login'&&req.method==='POST'){const b=await body(req);if(b.password!==PASS)return send(res,401,{error:'Wrong password'});const t=crypto.randomBytes(24).toString('hex');tokens.add(t);return send(res,200,{token:t})}
  if(p==='/api/site'&&req.method==='PUT'){if(!authed(req))return send(res,401,{error:'Login required'});const b=await body(req);if(!b.profile||!Array.isArray(b.links))return send(res,400,{error:'Bad data'});save(b);return send(res,200,{ok:true})}
  if(p==='/api/avatar'&&req.method==='POST'){if(!authed(req))return send(res,401,{});const b=await body(req);const m=/^data:image\/(png|jpeg);base64,(.+)$/.exec(b.data||'');if(!m)return send(res,400,{});const f='avatar-'+Date.now()+(m[1]==='png'?'.png':'.jpg');fs.writeFileSync(path.join(PUB,f),Buffer.from(m[2],'base64'));return send(res,200,{url:'/'+f})}
  let f=p==='/'?'index.html':p==='/admin'?'admin.html':p.slice(1);f=path.normalize(f).replace(/^(\.\.[\/\\])+/,'');
  const fp=path.join(PUB,f);if(!fp.startsWith(PUB)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory())return send(res,404,'Not found','text/plain');
  send(res,200,fs.readFileSync(fp),types[path.extname(fp)]||'application/octet-stream');
}).listen(PORT,()=>console.log(`WAYA Links on http://localhost:${PORT}  (CMS: /admin)`));
