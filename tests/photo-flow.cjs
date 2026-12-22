const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 page.setDefaultTimeout(6000);
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
 await page.goto('https://localhost/');
 await page.evaluate(()=>{
   let vector=Array(512).fill(0);vector[0]=10000;
   window.FandianNativeBridge={isNative:true,vision:{classify:async({images})=>({rows:images.map(()=>['banana','apple']),scores:images.map(()=>[.4,.3]),vectors:images.map(()=>vector)}),clearTemps:async()=>{}}};
 });
 await page.click('[data-tab=foods]');
 const image=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=c.height=400;c.getContext('2d').fillRect(0,0,400,400);return c.toDataURL().split(',')[1]});
 const img=Buffer.from(image,'base64');
 await page.click('[data-action=photo]');
 await page.locator('input[type=file]').first().setInputFiles({name:'a.png',mimeType:'image/png',buffer:img});
 await page.waitForSelector('.shot-items article');
 await page.locator('.learn').check();
 await page.click('.commit');
 await page.waitForSelector('.meal-entry');
 assert.equal(await page.locator('.meal-entry').count(),1);
 await page.click('[data-tab=foods]');await page.click('[data-action=photo]');
 await page.locator('input[type=file]').first().setInputFiles({name:'a.png',mimeType:'image/png',buffer:img});
 await page.waitForSelector('.shot-items article');
 assert.match(await page.locator('.shot-status').innerText(),/已记过/);
 await page.click('.modal-close');
 await page.click('[data-action=photo]');
 const image2=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=c.height=400;c.getContext('2d').fillStyle='#333';c.getContext('2d').fillRect(0,0,400,400);return c.toDataURL().split(',')[1]});
 await page.locator('input[type=file]').first().setInputFiles({name:'b.png',mimeType:'image/png',buffer:Buffer.from(image2,'base64')});
 await page.waitForSelector('.undo');
 assert.equal(await page.locator('.meal-entry').count(),2);
 await page.click('.undo');await page.waitForTimeout(200);
 assert.equal(await page.locator('.meal-entry').count(),1);
 assert.deepEqual(errors,[]);
 console.log('PASS confirmed template, duplicate photo, auto save and undo with simulated recognition');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});



