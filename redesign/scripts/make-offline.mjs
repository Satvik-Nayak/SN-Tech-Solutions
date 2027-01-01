import fs from 'node:fs';
import path from 'node:path';
import {seedRecords} from '../src/data.js';
import {legacyProjects} from '../src/portfolio-projects.js';
const dir='dist/assets',files=fs.readdirSync(dir),js=fs.readFileSync(path.join(dir,files.find(x=>x.endsWith('.js'))),'utf8'),css=fs.readFileSync(path.join(dir,files.find(x=>x.endsWith('.css'))),'utf8');
const images={};
function walk(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,ent.name);if(ent.isDirectory())walk(f);else if(/\.(png|webp|jpe?g)$/.test(ent.name)){const mime=f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'image/jpeg';images['/'+f.replace(/^public\//,'')]='data:'+mime+';base64,'+fs.readFileSync(f).toString('base64')}}}
walk('public/images');
const c=css.replace(/\/images\/[a-zA-Z0-9_./-]+\.(?:png|webp|jpeg|jpg)/g,p=>images[p]||p);
const script=fs.readFileSync('scripts/offline-template.js','utf8');
const ini='window.__SN_SEED__='+JSON.stringify(seedRecords)+';window.__SN_LEGACY_PROJECTS__='+JSON.stringify(legacyProjects)+';window.__SN_ASSETS__='+JSON.stringify(images)+';\n'+script;
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>SN Tech Solutions - Offline redesign preview</title><style>'+c+'\n#offline-badge{position:fixed;bottom:9px;right:9px;z-index:9999;background:#071725;color:#75d7ea;border:1px solid #426b80;padding:5px 9px;border-radius:4px;font:600 10px/1.3 Arial,sans-serif;letter-spacing:.06em;pointer-events:none}@media print{#offline-badge{display:none}}</style><script>'+ini.replace(/<\/script/gi,'<\\/script')+'</script></head><body><div id="root"></div><script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>';
fs.writeFileSync(process.argv[2]||'../output/sn-tech/SN_Tech_Interactive_Preview.html',html);
console.log('Standalone preview created:',Buffer.byteLength(html),'bytes');
