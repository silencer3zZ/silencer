const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  for(const width of [320,360,412]){
   const page=await browser.newPage({viewport:{width,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block'});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
   await page.goto('https://localhost/');
   await page.tap('[data-tab=activity]');
   await page.tap('[data-action=edit-profile]');
   await page.locator('#modalRoot #pAge').fill('22');
   await page.locator('#modalRoot #pHeight').fill('170');
   await page.locator('#modalRoot #pWeight').fill('65');
   await page.locator('#modalRoot [data-goal="增肌"]').tap();
   await page.tap('[data-save-profile]');
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fandian-state')).profile.goal),'增肌');
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fandian-state')).profile.age),22);
   await page.tap('[data-tab=foods]');
   await page.locator('#foodSearch').fill('苹果');
   await page.locator('#foodSearch').fill('香蕉');
   await page.locator('[data-food=banana]').tap();
   await page.tap('[data-add-entry]');
   assert.equal(await page.locator('.meal-entry').count(),1);
   await page.tap('[data-tab=foods]');
   await page.locator('#foodSearch').fill('不存在的食物');
   await page.locator('.food-list [data-action=add-custom]').tap();
   assert.equal(await page.locator('#modalRoot .modal').count(),1);
   await page.tap('[data-close-button]');
   await page.tap('[data-action=gallery]');
   await page.waitForSelector('.gallery');
   await page.tap('.modal-close');
   await page.tap('[data-tab=activity]');
   assert.ok(await page.locator('#activityType').count());
   assert.deepEqual(errors,[]);
   console.log(width,'PASS profile modal, search, add food, gallery, activity');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

