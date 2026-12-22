const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
 await page.goto('https://localhost/');
 await page.evaluate(()=>{
  window.testNetworkCalls=0;
  window.FandianNativeBridge={isNative:true,vision:{classify:async({images})=>({rows:images.map(()=>['apple']),scores:images.map(()=>[.2]),vectors:images.map(()=>{const v=Array(512).fill(0);v[0]=10000;return v})}),clearTemps:async()=>{}}};
  window.Capacitor={Plugins:{CapacitorHttp:{}}};
  window.Capacitor.Plugins.CapacitorHttp.post=async()=>{ window.testNetworkCalls++; const content=JSON.stringify({items:[{id:'rice',name:'德芙牛奶巧克力 43克装',amount:43,unit:'g',calories:230}]}); return {status:200,data:{choices:[{message:{content}}]}}; };
 });
 await page.click('[data-tab=foods]');await page.click('[data-action=photo]');
 const img=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=c.height=64;return c.toDataURL('image/png').split(',')[1]});
 await page.locator('input[type=file]').first().setInputFiles({name:'meal.png',mimeType:'image/png',buffer:Buffer.from(img,'base64')});
 await page.waitForSelector('.shot-items article');await page.locator('.online summary').click();await page.locator('.online input[type=password]').fill('test-key');await page.locator('.send').click();
 await page.waitForFunction(()=>document.querySelector('.dish')?.value.includes('德芙'));
 assert.equal(await page.locator('.dish').inputValue(),'德芙牛奶巧克力 43克装');assert.equal(await page.locator('.grams').inputValue(),'43');assert.equal(await page.locator('.photo-calorie').inputValue(),'230');
 await page.locator('.commit').click();await page.waitForSelector('.meal-entry');assert.match(await page.locator('.meal-entry').first().innerText(),/德芙牛奶巧克力 43克装/); await page.click('[data-tab=foods]');await page.click('[data-action=photo]');await page.locator('input[type=file]').first().setInputFiles({name:'meal.png',mimeType:'image/png',buffer:Buffer.from(img,'base64')});await page.waitForFunction(()=>document.querySelector('.shot-status')?.textContent.includes('本机') || document.querySelector('.shot-status')?.textContent.includes('相似的已记录商品'));assert.equal(await page.locator('.dish').inputValue(),'德芙牛奶巧克力 43克装');assert.equal(await page.evaluate(()=>window.testNetworkCalls),1); assert.equal(await page.evaluate(()=>{let v=Array(512).fill(0);v[0]=10000;return matchRecognitionMemory(v,'different-user')}),null); assert.equal(await page.evaluate(()=>{let v=Array(512).fill(0);v[1]=10000;return matchRecognitionMemory(v,'')}),null);await page.evaluate(()=>window.fandianHandleBack());assert.ok(await page.locator('input[type=file]').count());
 await page.evaluate(()=>window.fandianHandleBack());assert.equal(await page.locator('#modalRoot .modal').count(),0);assert.ok(await page.locator('[data-action=photo]').isVisible());
 await page.evaluate(()=>window.fandianHandleBack());assert.ok(await page.locator('[data-tab=home].active').isVisible());
 console.log('PASS model result and previous-screen navigation');
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

