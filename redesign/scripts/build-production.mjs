import {cpSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {seedRecords,defaultSettings} from '../src/data.js';
const mode=process.argv[2];
const dest=resolve(mode==='cloudflare'?'cf-dist':process.argv[3]||'../out');
const root='https://sntechsolutions.in';
execFileSync(process.execPath,['node_modules/vite/bin/vite.js','build'],{stdio:'inherit'});
rmSync(dest,{force:true,recursive:true});cpSync('dist',dest,{recursive:true});
if(mode==='cloudflare'){
 execFileSync('node_modules/esbuild/bin/esbuild',['server/worker.mjs','--bundle','--format=esm','--platform=browser','--outfile='+dest+'/_worker.js'],{stdio:'inherit'});
 writeFileSync(dest+'/_routes.json',JSON.stringify({version:1,include:['/*'],exclude:['/assets/*','/images/*']}));
}else{
 const routes=[['/','IT Services, CCTV & Web Development in Ankola'],['/services','IT and Software Solutions'],['/pricing','Website Development Plans & Digital Services'],['/products','Products and Equipment'],['/projects','Our Projects'],['/amc','Annual Maintenance Contracts'],['/careers','Careers and Internships'],['/about','About Us'],['/contact','Contact and Quotations'],...seedRecords.filter(x=>x.type==='services').map(s=>['/services/'+s.id,s.title,s.description])];
 const html=readFileSync(dest+'/index.html','utf8');
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 cpSync(dest+'/images/sntech-banner.jpg',dest+'/images/sntech-social-preview.jpg');
 const image=root+'/images/sntech-social-preview.jpg';
 const schema={'@context':'https://schema.org','@type':'LocalBusiness',name:'SN Tech Solutions',url:root+'/',telephone:defaultSettings.phone,email:defaultSettings.email,foundingDate:'2023',address:{'@type':'PostalAddress',addressLocality:'Ankola',addressRegion:'Karnataka',addressCountry:'IN'},logo:root+'/images/sntech-logo.jpg'};
 for(const [route,name,desc='SN Tech Solutions offers IT support, CCTV, computer services, web development, networking, digital marketing and AMC solutions in Ankola, Karnataka.'] of routes){
   const canonical=root+(route==='/'?'/':route+'/'),title=name+' | SN Tech Solutions';
   const tags='<link rel="canonical" href="'+esc(canonical)+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:image" content="'+image+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+image+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>';
   const page=html.replace('noindex,nofollow','index,follow').replace(/<title>.*?<\/title>/,'<title>'+esc(title)+'</title>').replace(/<meta name="description" content="[^"]*"\s*\/?>/,'<meta name="description" content="'+esc(desc)+'">').replace('</head>',tags+'</head>');
   const file=resolve(dest,'.'+route,'index.html');mkdirSync(dirname(file),{recursive:true});writeFileSync(file,page);
   // The old services.html URL must render this directory, not redirect back to /#services.
   if(route==='/services')writeFileSync(resolve(dest,'services.html'),page);
 }
 mkdirSync(dest+'/admin',{recursive:true});
 writeFileSync(dest+'/admin/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=https://sn-tech-solutions.pages.dev/admin"><title>SN Tech Solutions Admin</title></head><body><a href="https://sn-tech-solutions.pages.dev/admin">Open secure admin portal</a></body></html>');
 writeFileSync(dest+'/404.html',html);
 writeFileSync(dest+'/CNAME','sntechsolutions.in\n');writeFileSync(dest+'/.nojekyll','');
 writeFileSync(dest+'/robots.txt','User-agent: *\nDisallow: /admin\nSitemap: '+root+'/sitemap.xml\n');
 writeFileSync(dest+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([r])=>'<url><loc>'+root+(r==='/'?'/':r+'/')+'</loc></url>').join('')+'</urlset>');
}
console.log('Built '+mode+' output: '+dest);
