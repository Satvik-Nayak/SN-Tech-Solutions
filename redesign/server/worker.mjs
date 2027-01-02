import {types,publicTypes,adminTypes,seedRecords} from '../src/data.js';
import {digest,randomHex,verifyPassword,passwordHash} from './auth.mjs';
const limit=1_500_000;
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers}});
const error=(message,status=400)=>json({error:message},status);
const asText=(v,max=4000)=>typeof v==='string'?v.trim().slice(0,max):'';
const isDate=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v));
const safeUrl=v=>{try{return ['http:','https:'].includes(new URL(v).protocol)}catch{return false}};
const safeImage=v=>/^\/images\/[a-zA-Z0-9_./-]+\.(jpg|jpeg|webp|png)$/.test(v)&&!v.includes('..')||/^\/api\/media\/[a-f0-9]+$/.test(v)||safeUrl(v);
const emailOK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOK=v=>/^[+\d() -]{7,20}$/.test(v)&&v.replace(/\D/g,'').length>=7;
const run=(db,q,...p)=>db.prepare(q).bind(...p).run();
const all=async(db,q,...p)=>(await db.prepare(q).bind(...p).all()).results;
const first=(db,q,...p)=>db.prepare(q).bind(...p).first();
const decode=row=>({...JSON.parse(row.data),id:row.id,type:row.type,createdAt:row.created_at,updatedAt:row.updated_at});
async function insert(db,type,id,data){
 const record={...data};delete record.id;delete record.type;delete record.createdAt;delete record.updatedAt;
 await run(db,'INSERT INTO records(type,id,data,published) VALUES(?,?,?,?) ON CONFLICT(type,id) DO UPDATE SET data=excluded.data,published=excluded.published,updated_at=CURRENT_TIMESTAMP',type,id,JSON.stringify(record),record.published?1:0);
}
export async function seed(db){
 const existing=await first(db,'SELECT value FROM app_meta WHERE key=?','seed_v1');
 if(existing)return;
 for(const record of seedRecords){const present=await first(db,'SELECT id FROM records WHERE type=? AND id=?',record.type,record.id);if(!present)await insert(db,record.type,record.id,record)}
 await run(db,'INSERT OR IGNORE INTO app_meta(key,value) VALUES(?,?)','seed_v1','1');
}
async function rateLimit(db,key,max,seconds){
 const now=Math.floor(Date.now()/1000),window=Math.floor(now/seconds);
 await run(db,'INSERT INTO limits(key,window,attempts) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',key,window);
 const row=await first(db,'SELECT attempts FROM limits WHERE key=?',key);
 return row.attempts<=max;
}
function sanitize(type,input,admin=true){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Invalid form.');
 const out={};
 for(const [key,label,kind,option] of types[type].fields){
  const raw=input[key];
  const v=kind==='number'&&typeof raw==='number'?String(raw):asText(raw,kind==='textarea'?8000:kind==='image'?700:500);
  if(kind==='checkbox'){out[key]=admin&&raw===true;continue}
  if(option===1&&!v&&!(kind==='number'&&raw===0))throw Error(label+' is required.');
  if(kind==='number'){if(raw===''||raw==null){out[key]='';continue}const n=Number(raw);if(!Number.isFinite(n)||n<0||n>100000000)throw Error(label+' must be a valid amount.');out[key]=n;continue}
  if(v&&kind==='email'&&!emailOK(v))throw Error('Enter a valid email address.');
  if(v&&kind==='tel'&&!phoneOK(v))throw Error('Enter a valid phone number.');
  if(v&&kind==='url'&&!safeUrl(v))throw Error('Enter a valid website URL.');
  if(v&&kind==='date'&&!isDate(v))throw Error('Enter a valid date.');
  if(v&&kind==='image'&&!safeImage(v))throw Error('Enter an approved image URL.');
  if(v&&kind==='select'&&!option.includes(v))throw Error('Invalid '+label+'.');
  out[key]=v;
 }
 if(type==='settings'){
  if(!out.phone||!out.email||!out.location)throw Error('Contact phone, email and address are required.');
  if(out.whatsapp&&!/^\d{8,15}$/.test(out.whatsapp))throw Error('WhatsApp number must contain digits including country code.');
  if(out.analyticsId&&!/^G-[A-Z0-9]+$/.test(out.analyticsId))throw Error('Enter a valid GA4 measurement ID.');
 }
 return out;
}
const sessionToken=req=>req.headers.get('Cookie')?.match(/(?:^|;\s*)sn_session=([a-f0-9]{64})(?:;|$)/)?.[1];
// Production credentials are private D1 metadata, not public catalogue records.
const authKey='admin_auth_v1';
async function adminAuth(db,env){
 const row=await first(db,'SELECT value FROM app_meta WHERE key=?',authKey);
 if(!row)return {passwordHash:env.ADMIN_PASSWORD_HASH,stored:null};
 const value=JSON.parse(row.value);
 if(!/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(value.passwordHash)||! /^[a-f0-9]{64}$/.test(value.recoveryHash))throw Error('Invalid administrator configuration.');
 return {...value,stored:row.value};
}
const sessionDigest=(token,auth)=>digest(auth.stored?token+':'+auth.passwordHash:token);
async function authorized(db,req,auth){const t=sessionToken(req);return t&&await first(db,'SELECT token_hash FROM sessions WHERE token_hash=? AND expires_at>?',await sessionDigest(t,auth),Date.now())}
const normalizeRecovery=v=>typeof v==='string'&&v.length<=64?v.trim().toLowerCase().replace(/-/g,''):'';
function secureEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
async function resetPassword(db,req,env,ip,auth){
 if(!env.ADMIN_EMAIL||!auth.stored)return error('Password recovery is not configured. Contact the website administrator.',503);
 if(!await rateLimit(db,'recover:'+await digest(ip),5,900))return error('Too many attempts. Try again in 15 minutes.',429);
 const input=await body(req),code=normalizeRecovery(input.recoveryCode);
 const candidate=typeof input.password==='string'?input.password:'';
 if(candidate.length<12||candidate.length>256||candidate!==candidate.trim())return error('Choose a password with 12–256 characters and no leading or trailing spaces.');
 const correctEmail=asText(input.email,200).toLowerCase()===env.ADMIN_EMAIL.toLowerCase();
 if(!/^[a-f0-9]{32}$/.test(code)||!secureEqual(await digest(code),auth.recoveryHash)||!correctEmail)return error('Invalid email or recovery code.',401);
 const nextCode=randomHex(16),next=JSON.stringify({passwordHash:await passwordHash(candidate),recoveryHash:await digest(nextCode)});
 // Compare-and-swap makes each recovery code single use, even for concurrent requests.
 const result=await run(db,'UPDATE app_meta SET value=? WHERE key=? AND value=?',next,authKey,auth.stored);
 if(Number(result.meta?.changes)!==1)return error('Recovery code has already been used. Sign in or use your newest code.',409);
 return json({ok:true,recoveryCode:nextCode},200,{'Set-Cookie':cookie(req,'',0)});
}
function cookie(req,token,age){return 'sn_session='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(new URL(req.url).protocol==='https:'?'; Secure':'')}
async function body(req){const raw=await req.arrayBuffer();if(raw.byteLength>limit)throw Error('Request is too large.');return JSON.parse(new TextDecoder().decode(raw))}
const events=['page_view','enquiry_sent','application_sent','whatsapp_click','phone_click','review_sent'];
async function count(db,event){
 const day=new Date().toISOString().slice(0,10);
 await run(db,'INSERT INTO analytics(day,event,count) VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET count=count+1',day,event);
}
const sameOrigin=req=>{const origin=req.headers.get('Origin');return !origin||origin===new URL(req.url).origin};
const publicOrigins=new Set(['https://sntechsolutions.in','https://www.sntechsolutions.in']);
const externalAllowed=(req,url,method=req.method)=>publicOrigins.has(req.headers.get('Origin'))&&((method==='GET'&&(url.pathname==='/api/catalogue'||/^\/api\/media\/[a-f0-9]{32}$/.test(url.pathname)))||(method==='POST'&&['/api/track','/api/enquiry','/api/application','/api/review'].includes(url.pathname)));
async function api(req,env,url){
 const db=env.DB;if(!db)return error('Database not configured.',503);
 const path=url.pathname.split('/').filter(Boolean),method=req.method;
 if(method==='OPTIONS'&&externalAllowed(req,url,req.headers.get('Access-Control-Request-Method')))return new Response(null,{status:204});
 if(!sameOrigin(req)&&!externalAllowed(req,url))return error('Origin denied.',403);
 if(method==='GET'&&path[1]==='media'&&path[2]){
  const id=path[2];if(!/^[a-f0-9]{32}$/.test(id))return error('Not found.',404);
  const object=env.MEDIA?await env.MEDIA.get(id):null;
  if(object)return new Response(object.body,{headers:{'Content-Type':object.httpMetadata?.contentType||'application/octet-stream','Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});
  const row=await first(db,'SELECT mime,bytes FROM images WHERE id=?',id);
  return row?new Response(row.bytes,{headers:{'Content-Type':row.mime,'Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}}):error('Image not found.',404)
 }
 if(method==='GET'&&path[1]==='catalogue'){
  const rows=await all(db,"SELECT * FROM records WHERE type='settings' OR (published=1 AND type IN ('services','products','projects','jobs','reviews','plans')) ORDER BY created_at,id");
  const result={};for(const type of publicTypes)result[type]=rows.filter(r=>r.type===type).map(decode);
  return json({...result,preview:env.PREVIEW!=='false'});
 }
 const ip=asText(req.headers.get('CF-Connecting-IP')||'local',100);
 if(method==='POST'&&path[1]==='track'){
  const input=await body(req);if(!['page_view','whatsapp_click','phone_click'].includes(input.event))return error('Invalid event.');
  if(await rateLimit(db,'tracking:'+await digest(ip),180,3600))await count(db,input.event);
  return json({ok:true});
 }
 if(method==='POST'&&['enquiry','application','review'].includes(path[1])){
  if(!await rateLimit(db,'forms:'+await digest(ip),12,3600))return error('Too many submissions. Please try again later.',429);
  const input=await body(req);if(input.website)return error('Invalid form.');
  const type={enquiry:'enquiries',application:'applications',review:'reviews'}[path[1]];
  const record=sanitize(type,input,false);
  if(type!=='reviews'&&(!record.phone&&!record.email))return error('Please enter a phone number or email.');
  if(!record.description||record.description.length<5)return error('Please include some details.');
  if(type==='reviews'&&!record.rating)return error('Please select a rating.');
  record.status='New';record.notes='';record.published=false;
  if(type==='enquiries'&&!record.category)record.category='General enquiry';
  const id=(type==='enquiries'?'ENQ-':type==='applications'?'APP-':'REV-')+randomHex(5).toUpperCase();
  await insert(db,type,id,record);await count(db,type==='enquiries'?'enquiry_sent':type==='applications'?'application_sent':'review_sent');
  return json({id,message:env.PREVIEW!=='false'?'Saved to the isolated preview database. No message was sent.':type==='reviews'?'Review submitted for moderation.':'Request received. Our team will follow up.'},201);
 }
 if(path[1]!=='admin')return error('Not found.',404);
 const auth=await adminAuth(db,env);
 if(method==='POST'&&path[2]==='reset-password')return resetPassword(db,req,env,ip,auth);
 if(method==='POST'&&path[2]==='login'){
  if(!env.ADMIN_EMAIL||!auth.passwordHash)return error('Administrator is not configured.',503);
  if(!await rateLimit(db,'login:'+await digest(ip),8,900))return error('Too many attempts. Try again in 15 minutes.',429);
  const input=await body(req);const pass=asText(input.password,256);
  const valid=await verifyPassword(pass,auth.passwordHash);
  if(!valid||asText(input.email,200).toLowerCase()!==env.ADMIN_EMAIL.toLowerCase())return error('Invalid email or password.',401);
  const token=randomHex();await run(db,'DELETE FROM sessions WHERE expires_at<=?',Date.now());await run(db,'INSERT INTO sessions(token_hash,expires_at) VALUES(?,?)',await sessionDigest(token,auth),Date.now()+8*3600000);
  return json({ok:true},200,{'Set-Cookie':cookie(req,token,8*3600)});
 }
 if(!await authorized(db,req,auth))return error('Sign in to continue.',401);
 if(method==='POST'&&path[2]==='recovery-code'){
  if(!auth.stored)return error('Password recovery is not configured.',503);
  if(!await rateLimit(db,'recover:'+await digest(ip),5,900))return error('Too many attempts. Try again in 15 minutes.',429);
  const input=await body(req);
  if(!await verifyPassword(asText(input.password,256),auth.passwordHash))return error('Invalid password.',401);
  const code=randomHex(16),next=JSON.stringify({passwordHash:auth.passwordHash,recoveryHash:await digest(code)});
  const result=await run(db,'UPDATE app_meta SET value=? WHERE key=? AND value=?',next,authKey,auth.stored);
  if(Number(result.meta?.changes)!==1)return error('Account security changed. Please try again.',409);
  return json({ok:true,recoveryCode:code});
 }
 if(method==='POST'&&path[2]==='logout'){await run(db,'DELETE FROM sessions WHERE token_hash=?',await sessionDigest(sessionToken(req),auth));return json({ok:true},200,{'Set-Cookie':cookie(req,'',0)})}
 if(method==='GET'&&path[2]==='session')return json({email:env.ADMIN_EMAIL,preview:env.PREVIEW!=='false'});
 if(method==='GET'&&path[2]==='records'){
  const rows=await all(db,'SELECT * FROM records ORDER BY updated_at DESC,id');return json({records:rows.map(decode),analytics:await all(db,'SELECT * FROM analytics ORDER BY day DESC LIMIT 300')});
 }
 if(method==='POST'&&path[2]==='media'){
  const form=await req.formData(),file=form.get('image');
  if(!file||typeof file.arrayBuffer!=='function'||file.size<12||file.size>1_000_000)return error('Upload a JPG, PNG or WebP image under 1 MB.');
  const bytes=new Uint8Array(await file.arrayBuffer());
  const mime=bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff?'image/jpeg':bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71?'image/png':String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP'?'image/webp':null;
  if(!mime)return error('Unsupported image format.');
  const id=randomHex(16);if(env.MEDIA)await env.MEDIA.put(id,bytes,{httpMetadata:{contentType:mime}});else await run(db,'INSERT INTO images(id,mime,bytes) VALUES(?,?,?)',id,mime,bytes);
  return json({url:'/api/media/'+id},201);
 }
 if(path[2]==='records'&&adminTypes.includes(path[3])){
  const type=path[3],id=path[4]||randomHex(8);
  if(!/^[A-Za-z0-9_-]{1,80}$/.test(id))return error('Invalid record ID.');
  if(method==='DELETE'){if(type==='settings')return error('Cannot delete website settings.');await run(db,'DELETE FROM records WHERE type=? AND id=?',type,id);return json({ok:true})}
  if(method==='POST'||method==='PUT'){
   const input=await body(req),record=sanitize(type,input);
   if(type==='settings'&&id!=='business')return error('Invalid settings ID.');
   if(type==='contracts'&&record.start&&record.date&&record.date<record.start)return error('Renewal date must follow start date.');
   await insert(db,type,id,record);return json({id},201);
  }
 }
 return error('Not found.',404);
}
export async function handleRequest(req,env){
 const url=new URL(req.url);let response;
 try{
  if(url.pathname.startsWith('/api/'))response=await api(req,env,url);
  else if(url.pathname==='/robots.txt')response=new Response(env.PREVIEW!=='false'?'User-agent: *\nDisallow: /\n':'User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: https://sntechsolutions.in/sitemap.xml\n',{headers:{'Content-Type':'text/plain'}});
  else if(url.pathname==='/sitemap.xml'){
   const routes=['','/services','/pricing','/products','/projects','/amc','/careers','/about','/contact'];
   const serviceRows=await all(env.DB,"SELECT id FROM records WHERE type='services' AND published=1");
   const xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routes,...serviceRows.map(r=>'/services/'+r.id)].map(p=>'<url><loc>https://sntechsolutions.in'+p+'</loc></url>').join('')+'</urlset>';
   response=new Response(xml,{headers:{'Content-Type':'application/xml'}});
  }else{
   response=await env.ASSETS.fetch(req);if(response.status===404&&req.method==='GET'&&!url.pathname.split('/').pop().includes('.'))response=await env.ASSETS.fetch(new Request(new URL('/index.html',url),req));
   if(response.headers.get('Content-Type')?.includes('text/html')&&env.PREVIEW==='false'){
    let html=await response.text();
    const isAdmin=url.pathname.startsWith('/admin');
    const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    html=html.replace(/<meta name="robots" content="noindex,nofollow"\s*\/?>/,isAdmin?'<meta name="robots" content="noindex,nofollow">':'<meta name="robots" content="index,follow">');
    if(!isAdmin){
     const row=await first(env.DB,"SELECT data FROM records WHERE type='settings' AND id='business'"),s=row?JSON.parse(row.data):{};
     const routeTitles={'/services':'IT and Software Solutions','/pricing':'Website Development Plans & Digital Services','/products':'Products and Equipment','/projects':'Our Projects','/amc':'Annual Maintenance Contracts','/careers':'Careers and Internships','/about':'About Us','/contact':'Contact and Quotations'};
     const canonical='https://sntechsolutions.in'+(url.pathname==='/'?'/':url.pathname.replace(/\/$/,''));
     let title=routeTitles[url.pathname]||'IT Services, CCTV & Web Development in Ankola';
     let description='SN Tech Solutions provides CCTV installation, computer sales and service, networking, website development, software solutions and IT maintenance in Ankola and Uttara Kannada.';
     if(url.pathname==='/pricing')description='Explore SN Tech Solutions website packages and digital service options in Karnataka. Request a tailored quotation for your business.';
     if(url.pathname.startsWith('/services/')){const service=await first(env.DB,"SELECT data FROM records WHERE type='services' AND id=? AND published=1",url.pathname.split('/')[2]);if(service){const item=JSON.parse(service.data);title=item.title;description=item.description}}
     title+=' | '+(s.title||'SN Tech Solutions');
     const schema={'@context':'https://schema.org','@type':'LocalBusiness',name:s.title||'SN Tech Solutions',url:'https://sntechsolutions.in/',telephone:s.phone,email:s.email,foundingDate:'2023',address:{'@type':'PostalAddress',streetAddress:'Mogta',addressLocality:'Ankola',addressRegion:'Karnataka',addressCountry:'IN',postalCode:'581344'},areaServed:'India',logo:'https://sntechsolutions.in/images/sntech-logo.jpg',description,hasMap:'https://www.google.com/maps/place/SN+TECH+SOLUTIONS/data=!4m2!3m1!1s0x0:0x2ff57083e70001d3'};
     const extra='<link rel="canonical" href="'+escape(canonical)+'"><meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+escape(canonical)+'"><meta property="og:image" content="https://sntechsolutions.in/images/sntech-banner.jpg"><meta property="og:type" content="website"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>';
     html=html.replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>').replace(/<meta name="description" content="[^"]*"\s*\/?>/,'<meta name="description" content="'+escape(description)+'">').replace('</head>',extra+'</head>');
    }
    response=new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
   }
  }
 }catch(e){if(e instanceof SyntaxError||e.message?.startsWith('Invalid')||e.message?.includes('required')||/Enter a valid|must be|Request is too large|approved image|WhatsApp number|Contact phone/.test(e.message||''))response=error(e.message,400);else{console.error('Request failed:',e.name);response=error('Unable to complete the request. Please try again.',500)}}
 const headers=new Headers(response.headers);
 if(externalAllowed(req,url,req.method==='OPTIONS'?req.headers.get('Access-Control-Request-Method'):req.method)){
  headers.set('Access-Control-Allow-Origin',req.headers.get('Origin'));headers.append('Vary','Origin');
  if(req.method==='OPTIONS'){headers.set('Access-Control-Allow-Methods','GET, POST, OPTIONS');headers.set('Access-Control-Allow-Headers','Content-Type');headers.set('Access-Control-Max-Age','600')}
 }
 headers.set('X-Content-Type-Options','nosniff');headers.set('X-Frame-Options','DENY');headers.set('Referrer-Policy','strict-origin-when-cross-origin');headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');if(env.PREVIEW!=='false'||url.hostname==='sn-tech-solutions.pages.dev'||url.pathname.startsWith('/admin'))headers.set('X-Robots-Tag','noindex, nofollow');
 return new Response(response.body,{status:response.status,headers});
}
export default {fetch:handleRequest};
