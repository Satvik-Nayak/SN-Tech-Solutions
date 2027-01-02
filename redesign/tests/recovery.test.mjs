import test from 'node:test';
import assert from 'node:assert/strict';
import {createDB} from '../server/local.mjs';
import {handleRequest} from '../server/worker.mjs';
import {passwordHash,digest} from '../server/auth.mjs';

test('password recovery rotates credentials, invalidates sessions and consumes codes once',async()=>{
 const db=createDB(),email='admin@example.invalid',oldPassword='legacy-password-123',initialPassword='initial-password-456',nextPassword='new-password-789',initialCode='0'.repeat(32);
 const env={DB:db,PREVIEW:'false',ADMIN_EMAIL:email,ADMIN_PASSWORD_HASH:await passwordHash(oldPassword)};
 async function req(path,method='GET',data,cookie='',headers={}){
  const response=await handleRequest(new Request('https://app.example.invalid/api/'+path,{method,headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{}),...headers},body:data===undefined?undefined:JSON.stringify(data)}),env);
  return {status:response.status,body:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]};
 }
 const login=(password)=>req('admin/login','POST',{email,password});
 const reset=(recoveryCode,password=nextPassword,overrides={},headers={})=>req('admin/reset-password','POST',{email,password,recoveryCode,...overrides},'',headers);
 const legacy=await login(oldPassword);assert.equal(legacy.status,200);
 assert.equal((await reset(initialCode)).status,503);
 const value=JSON.stringify({passwordHash:await passwordHash(initialPassword),recoveryHash:await digest(initialCode)});
 await db.prepare('INSERT INTO app_meta(key,value) VALUES(?,?)').bind('admin_auth_v1',value).run();
 assert.equal((await login(oldPassword)).status,401);
 assert.equal((await req('admin/session','GET',undefined,legacy.cookie)).status,401);
 const current=await login(initialPassword);assert.equal(current.status,200);
 assert.equal((await req('admin/session','GET',undefined,current.cookie)).status,200);
 assert.equal((await reset(initialCode,'weak')).status,400);
 assert.equal((await reset('1'.repeat(32))).status,401);
 assert.equal((await reset(initialCode,nextPassword,{email:'other@example.invalid'})).status,401);
 assert.equal((await reset(initialCode,nextPassword,{}, {Origin:'https://attacker.example.invalid'})).status,403);
 const changed=await reset(initialCode);assert.equal(changed.status,200);assert.match(changed.body.recoveryCode,/^[a-f0-9]{32}$/);
 assert.equal((await req('admin/session','GET',undefined,current.cookie)).status,401);
 assert.equal((await login(initialPassword)).status,401);
 const fresh=await login(nextPassword);assert.equal(fresh.status,200);
 assert.equal((await reset(initialCode)).status,401);
 assert.equal((await req('admin/recovery-code','POST',{password:nextPassword})).status,401);
 assert.equal((await req('admin/recovery-code','POST',{password:'wrong-password'},fresh.cookie,{'CF-Connecting-IP':'192.0.2.44'})).status,401);
 const regenerated=await req('admin/recovery-code','POST',{password:nextPassword},fresh.cookie,{'CF-Connecting-IP':'192.0.2.44'});assert.equal(regenerated.status,200);assert.match(regenerated.body.recoveryCode,/^[a-f0-9]{32}$/);
 assert.equal((await reset(changed.body.recoveryCode,nextPassword,{}, {'CF-Connecting-IP':'192.0.2.44'})).status,401);
 const [one,two]=await Promise.all([reset(regenerated.body.recoveryCode,'concurrent-password-one',{}, {'CF-Connecting-IP':'192.0.2.45'}),reset(regenerated.body.recoveryCode,'concurrent-password-two',{}, {'CF-Connecting-IP':'192.0.2.46'})]);
 assert.equal([one.status,two.status].filter(s=>s===200).length,1);
 assert.ok([one.status,two.status].some(s=>s===409||s===401));
 assert.equal((await req('admin/session','GET',undefined,fresh.cookie)).status,401);
 for(let i=0;i<6;i++){const r=await reset('f'.repeat(32),nextPassword,{}, {'CF-Connecting-IP':'192.0.2.47'});assert.equal(r.status,i===5?429:401)}
 const pub=await req('catalogue');assert.equal(pub.status,200);assert.ok(!JSON.stringify(pub.body).includes('recoveryHash'));assert.ok(!JSON.stringify(pub.body).includes('passwordHash'));
 db.sql.close();
});
