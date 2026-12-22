const puppeteer=require(process.env.FANDIAN_PUPPETEER);
const http=require('http'),fs=require('fs'),assert=require('assert/strict');
const server=http.createServer((req,res)=>{
 const f=req.url.split('?')[0].slice(1)||'index.html';
 if(!/^[a-z0-9.\-]+$/i.test(f)||!fs.existsSync(f)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','css':'text/css','svg':'image/svg+xml'})[f.split('.').pop()]||'application/json');
 res.end(fs.readFileSync(f));
});
server.listen(0,'127.0.0.1',async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({executablePath:process.env.FANDIAN_CHROME83,headless:true,args:['--no-sandbox','--disable-gpu']});
  const page=await browser.newPage();await page.setViewport({width:360,height:714,isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.evaluate(()=>{window.FandianNativeBridge={isNative:true,vision:{classify:async()=>{throw Error('test failure')},clearTemps:async()=>{}}}});
  await page.tap('[data-tab=foods]');await page.tap('[data-action=photo]');
  const file=await page.$('.shot input[type=file]:last-of-type');
  await file.uploadFile(process.env.FANDIAN_PHOTO);
  await page.waitForSelector('.dish');
  await page.tap('.save-photo');
  await page.waitForFunction(()=>document.querySelector('.save-photo').textContent.includes('已保存'));
  await page.tap('.modal-close');await page.tap('[data-action=gallery]');
  await page.waitForSelector('.gallery .memory');await page.tap('.gallery .memory');
  await page.waitForSelector('.continue-meal');
  await page.tap('.continue-meal');
  await page.waitForSelector('.dish');
  await page.evaluate(()=>{window.FandianNativeBridge.vision.classify=async()=>({rows:[['bigpotrice','rice']],scores:[[.4,.3]]})});
  await page.tap('.single');
  await page.waitForFunction(()=>document.querySelector('.dish')?.value==='大锅菜·米饭');
  await page.tap('.commit');
  await page.waitForSelector('.meal-entry');
  assert.deepEqual(errors,[]);
  console.log('PASS Chromium 83 photo selection, failed recognition, photo save and gallery review');
 }catch(e){console.error(e);process.exitCode=1}
 finally{if(browser)await browser.close();server.close()}
});
