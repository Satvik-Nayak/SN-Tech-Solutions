const enc=new TextEncoder();
export const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
export const randomHex=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n)));
export const digest=async value=>hex(await crypto.subtle.digest('SHA-256',enc.encode(value)));
export async function passwordHash(password,salt=randomHex(16)){
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256);
 return salt+':'+hex(bits);
}
export async function verifyPassword(password,stored){
 if(typeof stored!=='string'||!/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(stored))return false;
 const candidate=await passwordHash(password,stored.split(':')[0]);
 let difference=0;for(let i=0;i<stored.length;i++)difference|=stored.charCodeAt(i)^candidate.charCodeAt(i);
 return difference===0;
}
