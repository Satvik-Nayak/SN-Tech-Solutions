// Browser-only simulator for the portable visual review file; no server, real auth, or business data.
window.__SN_OFFLINE__=true;
(()=>{const seed=window.__SN_SEED__,images=window.__SN_ASSETS__;
 const DB='sn-offline-redesign-v2-records',STATS='sn-offline-redesign-v2-stats',AUTH='sn-offline-redesign-v2-auth';
 const store={};
 function read(k,fallback){try{return JSON.parse(localStorage.getItem(k)||'null')??fallback}catch{return store[k]??fallback}}
 function write(k,v){store[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
 const stamp=()=>new Date().toISOString();
 if(!read(DB,null))write(DB,seed.map(x=>({...x,createdAt:stamp(),updatedAt:stamp()})));
 // Update unmodified demo catalogue records without wiping local enquiries or custom entries.
 const upgradeKey='sn-offline-portfolio-v2-1';
 if(!read(upgradeKey,false)){
  const rows=read(DB,[]),legacy=window.__SN_LEGACY_PROJECTS__||[];
  for(const p of seed.filter(x=>x.type==='projects')){
   const i=rows.findIndex(x=>x.type==='projects'&&x.id===p.id),previous=legacy.find(x=>x.id===p.id);
   if(i<0)rows.push({...p,createdAt:stamp(),updatedAt:stamp()});
   else if(previous&&Object.entries(previous).every(([k,v])=>rows[i][k]===v))rows[i]={...p,createdAt:rows[i].createdAt,updatedAt:stamp()};
  }
  write(DB,rows);write(upgradeKey,true);
 }
 // Add the new plan and service entries once, preserving custom records and enquiries.
 const planUpgrade='sn-offline-website-plans-v2-2';
 if(!read(planUpgrade,false)){
  const rows=read(DB,[]);
  const newIds=new Set(['technical-seo','reels-editing','ota-listings','digital-presence','website-support']);
  for(const item of seed.filter(x=>(x.type==='plans'&&x.category!=='Service package')||(x.type==='services'&&newIds.has(x.id)))){
   if(!rows.some(x=>x.type===item.type&&x.id===item.id))rows.push({...item,createdAt:stamp(),updatedAt:stamp()});
  }
  write(DB,rows);write(planUpgrade,true);
 }
 // One-time digital services catalogue upgrade. Preserve edits and published flags.
 const digitalUpgrade='sn-offline-digital-services-v2-3';
 if(!read(digitalUpgrade,false)){
  const rows=read(DB,[]);
  const newIds=new Set(['landing-page-development','website-redesign','google-business-management','ai-search-visibility','content-seo','backlink-outreach','website-health-audit','competitor-digital-audit','digital-business-card','website-recovery','ecommerce-start','seo-growth','seo-authority']);
  for(const item of seed){
   const row=rows.find(x=>x.type===item.type&&x.id===item.id);
   if(!row&&newIds.has(item.id))rows.push({...item,createdAt:stamp(),updatedAt:stamp()});
   else if(row&&row.type==='services'){
    for(const key of ['digitalFeatured','relatedPlans'])
     if(!(key in row)&&key in item)row[key]=item[key];
   }
  }
  write(DB,rows);write(digitalUpgrade,true);
 }
 function count(event){const rows=read(STATS,[]),day=stamp().slice(0,10),r=rows.find(x=>x.day===day&&x.event===event);if(r)r.count++;else rows.push({day,event,count:1});write(STATS,rows)}
 const id=()=>Math.random().toString(36).slice(2,12).toUpperCase();
 window.__SN_PREVIEW_API__=async(path,options={})=>{
  const method=options.method||'GET',parts=path.split('/'),rows=read(DB,[]),input=typeof options.body==='string'?JSON.parse(options.body):{};
  if(path==='catalogue'){const out={preview:true};for(const t of ['services','products','projects','jobs','reviews','settings','plans'])out[t]=rows.filter(r=>r.type===t&&(r.published||t==='settings'));return out}
  if(path==='track'){count(input.event);return {ok:true}}
  if(['enquiry','application','review'].includes(path)){
   if(!input.title||!input.description||input.description.length<5)throw Error('Enter your name and some details.');
   if(path!=='review'&&!input.email&&!input.phone)throw Error('Enter a phone number or email.');
   const type={enquiry:'enquiries',application:'applications',review:'reviews'}[path],ref='DEMO-'+id();
   rows.push({...input,type,id:ref,status:'New',published:false,createdAt:stamp(),updatedAt:stamp()});write(DB,rows);count(path+'_sent');return {id:ref,message:'Saved in this browser only. No message was sent.'};
  }
  if(path==='admin/login'){
   if(input.email!=='preview@sntechsolutions.in'||input.password!=='Preview2027!')throw Error('Use the offline design demo credentials shown on this page.');
   write(AUTH,true);return {ok:true}
  }
  if(!read(AUTH,false))throw Error('Sign in to continue.');
  if(path==='admin/session')return {email:'preview@sntechsolutions.in',preview:true};
  if(path==='admin/logout'){write(AUTH,false);return {ok:true}}
  if(path==='admin/records')return {records:[...rows].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)),analytics:read(STATS,[])};
  if(path==='admin/media'){
   const file=options.body.get('image');if(!file||file.size>1000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Choose a JPG, PNG or WebP image under 1 MB.');
   return {url:await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})};
  }
  if(parts[1]==='records'&&parts[2]){
   const type=parts[2],ref=parts[3]||'DEMO-'+id();
   if(method==='DELETE'){write(DB,rows.filter(x=>!(x.id===ref&&x.type===type)));return {ok:true}}
   if(['PUT','POST'].includes(method)){
    const prev=rows.find(x=>x.id===ref&&x.type===type);
    const next={...input,id:ref,type,createdAt:prev?.createdAt||stamp(),updatedAt:stamp()};
    write(DB,[next,...rows.filter(x=>!(x.id===ref&&x.type===type))]);return {id:ref};
   }
  }
  throw Error('Preview action not available.');
 };
 // Route internal links without a network or local web server.
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]');if(!a)return;const href=a.getAttribute('href');
  if(href?.startsWith('/')&&!href.startsWith('//')){
   e.preventDefault();
   if(a.target==='_blank'){window.open(location.href.split('#')[0]+'#'+href,'_blank');return;}
   if(location.hash==='#'+href)location.reload();else location.hash=href;
  }
 },true);
 window.addEventListener('hashchange',()=>location.reload());
 const fix=el=>{
  if(el.nodeType!==1)return;
  if(el.tagName==='IMG'){const path=el.getAttribute('src');if(images[path])el.setAttribute('src',images[path])}
  if(el.hasAttribute('style')){const style=el.getAttribute('style'),next=style.replace(/\/images\/[a-zA-Z0-9_./-]+\.(?:png|webp|jpeg|jpg)/g,p=>images[p]||p);if(next!==style)el.setAttribute('style',next)}
  for(const im of el.querySelectorAll('img,[style*="/images/"]')){if(im.tagName==='IMG'){const path=im.getAttribute('src');if(images[path])im.setAttribute('src',images[path])}else{const style=im.getAttribute('style');if(style)im.setAttribute('style',style.replace(/\/images\/[a-zA-Z0-9_./-]+\.(?:png|webp|jpeg|jpg)/g,p=>images[p]||p))}}
 };
 new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='attributes')fix(m.target);else for(const n of m.addedNodes)fix(n)})).observe(document.documentElement,{attributes:true,attributeFilter:['src','style'],childList:true,subtree:true});
 // Fixed review label distinguishes this from the real admin or production website.
 document.addEventListener('DOMContentLoaded',()=>{const el=document.createElement('div');el.id='offline-badge';el.textContent='OFFLINE DESIGN PREVIEW · test data only';document.body.append(el)});
})();
