const {chromium}=require(process.env.LOCALAPPDATA+'/FandianBuild/qa/package');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';return /^[a-z0-9.\-]+$/i.test(f)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
  await page.goto('https://localhost/');
  await page.tap('[data-tab=profile]');await page.tap('[data-action=diagnostics]');
  await page.tap('[data-action=diagnostics-start]');
  await page.tap('[data-tab=foods]');await page.tap('[data-food=rice]');
  await page.waitForTimeout(500);await page.tap('.modal-close');
  await page.tap('[data-action=photo]');await page.waitForTimeout(500);await page.tap('.modal-close');
  await page.tap('[data-tab=profile]');await page.tap('[data-action=diagnostics]');
  const report=await page.locator('#diagnosticReport').inputValue();
  assert.match(report,/食物加号 click/);
  assert.match(report,/拍照记餐 弹窗已创建 有尺寸 可触达/);
  assert.doesNotMatch(report,/米饭|饮食记录|密码|邮箱/);
  await page.tap('[data-action=diagnostics-stop]');
  assert.match(await page.locator('#diagnosticReport').inputValue(),/已停止/);
  assert.deepEqual(errors,[]);
  console.log('PASS diagnostics consent, touch event tracing, modal visibility, privacy and stop');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
