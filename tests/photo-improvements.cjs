const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
  await page.goto('https://localhost/');
  await page.evaluate(()=>{
    const vector=Array(512).fill(0);vector[0]=10000;
    window.FandianNativeBridge={isNative:true,vision:{classify:async({images})=>({
      rows:images.map((_,i)=>images.length===4?['rice','bigpotpumpkin','bigpotshreddedpotato','bigpottomatoegg'].slice(i,i+1):['bigpotcucumberpork']),
      scores:images.map(()=>[.4,.3]),vectors:images.map(()=>vector)}),clearTemps:async()=>{}}};
  });
  await page.tap('[data-tab=foods]');await page.tap('[data-action=photo]');
  await page.check('.tray-first');
  const image=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=c.height=500;return c.toDataURL().split(',')[1]});
  await page.locator('.shot input[type=file]').last().setInputFiles({name:'plate.png',mimeType:'image/png',buffer:Buffer.from(image,'base64')});
  await page.waitForSelector('.shot-items article:nth-child(4)');
  const rows=page.locator('.shot-items article');
  assert.equal(await rows.nth(1).locator('.dish').inputValue(),'水煮南瓜');
  await rows.nth(1).locator('.grams').fill('135');
  await rows.nth(2).locator('.repick').click();
  await page.locator('.shot-image img').click({position:{x:50,y:50}});
  await page.waitForFunction(()=>document.querySelectorAll('.shot-items article')[2]?.querySelector('.dish')?.value==='黄瓜肉片');
  assert.equal(await rows.count(),4);
  assert.equal(await rows.nth(1).locator('.grams').inputValue(),'135');
  assert.equal(await rows.nth(3).locator('.dish').inputValue(),'番茄炒蛋');
  await rows.nth(2).locator('.dish').fill('莴笋炒肉丝');
  await rows.nth(2).locator('.grams').fill('125');
  await page.locator('.learn').check();
  await page.locator('.commit').click();
  await page.waitForSelector('.meal-entry');
  assert.equal(await page.locator('.meal-entry').count(),4);
  assert.deepEqual(errors,[]);
  console.log('PASS replace one region without losing other dishes or servings');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

