import {seedRecords} from '../src/data.js';
// Generate a seed migration for a NEW D1 project. INSERT OR IGNORE preserves subsequent edits.
const q=s=>"'"+String(s).replace(/'/g,"''")+"'";
for(const r of seedRecords){const {id,type,...data}=r;console.log('INSERT OR IGNORE INTO records(type,id,data,published) VALUES('+[q(type),q(id),q(JSON.stringify(data)),r.published?1:0].join(',')+');')}
console.log("INSERT OR IGNORE INTO app_meta(key,value) VALUES('seed_v1','1');");
