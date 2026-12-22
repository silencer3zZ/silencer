const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  page.on('dialog',dialog=>dialog.accept());
  await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
  await page.goto('https://localhost/');
  await page.evaluate(()=>{
    window.FandianNativeBridge={isNative:true,vision:{classify:async()=>{throw Error('model unavailable')},clearTemps:async()=>{}}};
  });
  await page.tap('[data-tab=foods]');await page.tap('[data-action=gallery]');
  await page.waitForSelector('.gallery .note');
  await page.click('.add-photo');
  const img=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=c.height=300;return c.toDataURL().split(',')[1]});
  await page.locator('.shot input[type=file]').last().setInputFiles({name:'meal.png',mimeType:'image/png',buffer:Buffer.from(img,'base64')});
  await page.waitForSelector('.dish');
  assert.match(await page.locator('.shot-status').innerText(),/识别未完成/);
  await page.evaluate(()=>{window.FandianNativeBridge.cloudPhoto=async()=>({status:401})});
  await page.locator('.online summary').click();
  await page.evaluate(()=>{
    window.Capacitor={Plugins:{CapacitorHttp:{post:async options=>{
      window.testCloudOptions=options;
      return {status:200,data:{choices:[{message:{content:JSON.stringify({items:[{id:'rice',name:'米饭',grams:50}]})}}]}};
    }}}};
  });
  await page.locator('.online input[type=password]').fill('test-doubao-key');
  await page.locator('.online .send').click();
  await page.waitForFunction(()=>document.querySelector('.shot-status')?.textContent.includes('确认后才记入'));
  const request=await page.evaluate(()=>window.testCloudOptions);
  assert.equal(request.url,'https://ark.cn-beijing.volces.com/api/v3/chat/completions');
  assert.equal(request.data.model,'doubao-seed-2-0-mini-260428');
  assert.deepEqual(request.data.thinking,{type:'disabled'});
  assert.match(request.data.messages[0].content[0].image_url.url,/^data:image\/jpeg;base64,/);
  assert.equal(await page.locator('.online input[type=password]').inputValue(),'');
  await page.locator('.online summary').click();
  await page.locator('.cloud-provider').selectOption('bailian');
  await page.locator('.online input[type=password]').fill('test-key');
  await page.locator('.online .send').click();
  await page.waitForFunction(()=>document.querySelector('.shot-status')?.textContent.includes('未授权'));
  assert.equal(await page.locator('.online input[type=password]').inputValue(),'');
  await page.locator('.save-photo').click();
  await page.waitForFunction(()=>document.querySelector('.save-photo')?.textContent.includes('已保存'));
  await page.locator('.modal-close').click();
  await page.tap('[data-action=gallery]');await page.waitForSelector('.gallery .memory');
  await page.locator('.gallery .memory').click();
  await page.waitForSelector('.continue-meal');
  assert.match(await page.locator('.shot').innerText(),/尚未记录热量/);
  await page.locator('.continue-meal').click();
  await page.waitForSelector('.dish');
  await page.locator('.dish').fill('大锅菜·米饭');
  await page.locator('.grams').fill('50');
  await page.locator('.commit').click();
  await page.waitForSelector('.meal-entry');
  assert.equal(await page.locator('.meal-entry').count(),1);
  await page.tap('[data-tab=foods]');await page.tap('[data-action=gallery]');
  await page.waitForSelector('.gallery .memory');
  assert.equal(await page.locator('.gallery .memory').count(),1);
  await page.locator('.gallery .memory').click();
  await page.waitForSelector('.review-img');
  assert.match(await page.locator('.shot').innerText(),/58 千卡/);
  assert.deepEqual(errors,[]);
  console.log('PASS failed recognition, photo-only save, gallery recovery, manual entry and no duplicate');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
