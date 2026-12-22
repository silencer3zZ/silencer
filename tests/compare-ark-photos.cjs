// Runs the actual meal-photo flow against both models using the same images and settings.
// Set ARK_API_KEY in the user environment. Results contain meal information, never the key.
const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),path=require('path');
const key=process.env.ARK_API_KEY;
if(!key){console.error('请先在当前进程环境中设置 ARK_API_KEY');process.exit(1)}
const names=['微信图片_20261221193159_47_2.jpg','微信图片_20261221193201_48_2.jpg','微信图片_20261221193202_49_2.jpg','微信图片_20261221193203_50_2.jpg','微信图片_20261221193205_51_2.jpg','微信图片_20261221193206_52_2.jpg'];
const desktop=path.join(process.env.USERPROFILE,'Desktop');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const results=[];
 try{
  for(const name of names){
   const page=await browser.newPage({viewport:{width:360,height:740},serviceWorkers:'block'});
   await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
   await page.exposeFunction('requestArk',async options=>{
    const response=await fetch(options.url,{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(options.data),signal:AbortSignal.timeout(60000)});
    let data;try{data=await response.json()}catch{data={}};
    return {status:response.status,data};
   });
   await page.goto('https://localhost/');
   await page.evaluate(()=>{
    window.FandianNativeBridge={isNative:true,vision:{classify:async()=>{throw Error('disabled for comparison')},clearTemps:async()=>{}}};
    window.Capacitor={Plugins:{CapacitorHttp:{post:options=>window.requestArk(options)}}};
   });
   page.on('dialog',dialog=>dialog.accept());
   await page.tap('[data-tab=foods]');await page.tap('[data-action=photo]');
   await page.locator('.shot input[type=file]').last().setInputFiles(path.join(desktop,name));
   await page.waitForSelector('.dish');
   for(const provider of ['doubao-lite','doubao']){
    if(!(await page.locator('.online').evaluate(e=>e.open)))await page.locator('.online summary').click();
    await page.locator('.cloud-provider').selectOption(provider);
    await page.locator('.online input[type=password]').fill('local-request');
    await page.locator('.online .send').click();
    await page.waitForFunction(()=>!document.querySelector('.online .send').disabled,{timeout:70000});
    const result=await page.evaluate(()=>({status:document.querySelector('.shot-status').textContent,items:[...document.querySelectorAll('.shot-items article')].map(e=>({food:e.querySelector('.dish').value,grams:e.querySelector('.grams').value}))}));
    results.push({photo:name,provider,...result});
    console.log(JSON.stringify(results[results.length-1]));
    if(!result.status.includes('确认后才记入'))throw Error('接口调用失败，停止后续请求');
   }
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
