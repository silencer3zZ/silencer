const puppeteer=require(process.env.FANDIAN_PUPPETEER);
const http=require('http'),fs=require('fs'),assert=require('assert/strict');
const server=http.createServer((req,res)=>{
 const f=req.url.split('?')[0].slice(1)||'index.html';
 if(!/^[a-z0-9.\-]+$/i.test(f)||!fs.existsSync(f)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','css':'text/css','svg':'image/svg+xml'})[f.split('.').pop()]||'application/json');
 res.end(fs.readFileSync(f==='styles.css'&&process.env.FANDIAN_OLD_CSS?process.env.FANDIAN_OLD_CSS:f));
});
server.listen(0,'127.0.0.1',async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.FANDIAN_CHROME83,headless:true,args:['--no-sandbox','--disable-gpu']});
 try{
  const page=await browser.newPage();
  await page.setViewport({width:360,height:714,isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:'+server.address().port);
  console.log('Version',await browser.version(),'CSS inset',await page.evaluate(()=>CSS.supports('inset','0')));
  await page.tap('[data-tab=foods]');
  for(const [selector,expected] of [['[data-food=rice]','食物'],['[data-action=photo]','拍照'],['[data-action=gallery]','相册']]){
    await page.tap(selector);
    await page.waitFor(400);
    const result=await page.evaluate(()=>{
      const el=document.querySelector('#modalRoot .modal');
      if(!el)return {created:false};
      const rect=el.getBoundingClientRect(),back=el.parentElement.getBoundingClientRect();
      const x=Math.min(innerWidth-1,Math.max(0,rect.left+rect.width/2)),y=Math.min(innerHeight-1,Math.max(0,rect.top+30));
      const hit=document.elementFromPoint(x,y);
      return {created:true,visible:rect.top<innerHeight&&rect.bottom>0,hit:!!hit&&(hit===el||el.contains(hit)),top:rect.top,bottom:rect.bottom,backTop:back.top,backBottom:back.bottom};
    });
    console.log(expected,JSON.stringify(result));
    if(process.env.EXPECT_MODAL_VISIBLE)assert.ok(result.created&&result.visible&&result.hit,expected+' modal not reachable');
    await page.evaluate(()=>closeModal());
  }
  if(process.env.EXPECT_MODAL_VISIBLE){
    await page.tap('[data-food=rice]');
    await page.tap('[data-add-entry]');
    assert.equal(await page.$$eval('.meal-entry',els=>els.length),1);
    await page.reload();
    assert.equal(await page.$$eval('.meal-entry',els=>els.length),1);
    console.log('PASS legacy browser meal save and reload');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close();server.close()}
}).on('error',e=>{console.error(e);process.exitCode=1});
