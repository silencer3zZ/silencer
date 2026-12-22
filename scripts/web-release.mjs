import fs from 'node:fs';
import path from 'node:path';
import {createHash,sign,verify,createPublicKey} from 'node:crypto';
import {Script} from 'node:vm';

const files=['index.html','styles.css','app.js','meals.js','privacy.html','icon.svg','manifest.webmanifest'];
const hashes={};
for(const file of files){
  const data=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
  if(file.endsWith('.js')) new Script(data,{filename:file});
  hashes[file]=createHash('sha256').update(data).digest('hex');
}
const key=createPublicKey({key:fs.readFileSync('web-public.der'),format:'der',type:'spki'});
const name='web-release.json';
const old=fs.existsSync(name)?JSON.parse(fs.readFileSync(name)):null;
const body=old && JSON.parse(old.data);
const valid=old && verify('sha256',Buffer.from(old.data),key,Buffer.from(old.signature,'base64'));
if(valid && JSON.stringify(body.hashes)===JSON.stringify(hashes) && body.channel===1){
  console.log('Verified web build',body.version);
}else{
  if(process.argv.includes('--check')) throw Error('Sign updated web content with node scripts/web-release.mjs before publishing');
  const pem=fs.readFileSync(path.join(process.env.LOCALAPPDATA,'FandianBuild','web-update.pem'));
  const version=Math.max(Date.now(),valid?body.version+1:1);
  const data=JSON.stringify({channel:1,version,hashes});
  const signature=sign('sha256',Buffer.from(data),pem);
  if(!verify('sha256',Buffer.from(data),key,signature)) throw Error('Wrong update signing key');
  fs.writeFileSync(name,JSON.stringify({data,signature:signature.toString('base64')})+'\n');
  console.log('Signed web build',version);
}
