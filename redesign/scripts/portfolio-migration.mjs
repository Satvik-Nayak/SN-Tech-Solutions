// Retain custom edits in older local previews and avoid replacing user-created records.
import {legacyProjects,portfolioProjects} from '../src/portfolio-projects.js';
const q=s=>"'"+String(s).replace(/'/g,"''")+"'";
const strip=({id,type,...x})=>x;
console.log('-- Add portfolio entries and upgrade only unchanged original project records.');
for(const p of portfolioProjects){
 const old=legacyProjects.find(x=>x.id===p.id);
 const base='INSERT INTO records(type,id,data,published) VALUES('+[q('projects'),q(p.id),q(JSON.stringify(strip(p))),p.published?1:0].join(',')+')';
 console.log(base+(old?' ON CONFLICT(type,id) DO UPDATE SET data=excluded.data,published=excluded.published,updated_at=CURRENT_TIMESTAMP WHERE records.data='+q(JSON.stringify(strip(old)))+' AND records.published=1':' ON CONFLICT(type,id) DO NOTHING')+';');
}
