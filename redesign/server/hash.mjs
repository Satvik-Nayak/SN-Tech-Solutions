import {passwordHash} from './auth.mjs';
import {readFileSync} from 'node:fs';
const value=readFileSync(0,'utf8').trim();
if(value.length<15){console.error('Choose a password of at least 15 characters. Pass using stdin.');process.exit(1)}
console.log(await passwordHash(value));
