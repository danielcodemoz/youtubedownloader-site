const assert=require('node:assert/strict');
const serve=require('./check/node_modules/serve-handler');
const {chromium}=require('./check/node_modules/playwright-core');
const live=process.env.LIVE==='true';
const server=require('node:http').createServer((req,res)=>serve(req,res,{public:'.',directoryListing:false}));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  if(!live)await new Promise(done=>server.listen(0,'127.0.0.1',done));
  const origin=live?'https://youtubedownloader.danielpro.dev/':'http://127.0.0.1:'+server.address().port+'/';
  const browser=await chromium.launch({channel:'msedge'});
  try{
    const page=await browser.newPage({locale:'pt-PT',viewport:{width:1440,height:960}});
    page.setDefaultTimeout(18000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    if(live){
      for(let i=0;i<45;i++){
        const r=await page.request.get(origin);
        if(r.ok()&&(await r.text()).includes('id="tour-video"'))break;
        await delay(5000);
      }
    }
    const go=()=>page.goto(origin,{waitUntil:'domcontentloaded'});
    const video=page.locator('#tour-video');
    const centre=()=>page.locator('.walkthrough').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    const play=lang=>page.waitForFunction(lang=>{
      const v=document.querySelector('#tour-video');
      return v.currentSrc.endsWith('tour-'+lang+'.mp4') && !v.paused && v.loop && v.muted && v.playsInline &&
        v.videoWidth===1280 && Math.abs(v.duration-26.2)<.1 && v.currentTime>.1;
    },lang);
    const stop=()=>page.waitForFunction(()=>document.querySelector('#tour-video').paused);
    const snap=async name=>{
      const jpg=await page.screenshot({type:'jpeg',quality:82,path:'preview-'+name+'.jpg'});
      console.log('SHOT '+name);
      for(const part of jpg.toString('base64').match(/.{1,6000}/g))console.log('FRAME '+part);
    };
    await go();
    await page.locator('.yt-controls:visible').waitFor();
    await page.click('.yt-toggle');
    for(const dot of await page.locator('.yt-steps button').all()){
      await dot.click();
      assert.equal(await dot.getAttribute('aria-label'),await page.innerText('.rotator .is-active'));
    }
    assert.equal(await page.locator('.yt-steps button').count(),6);
    await page.click('.yt-toggle');
    await page.waitForFunction(()=>document.querySelector('.rotator .is-active').textContent==='YouTube');
    assert.equal(await video.getAttribute('src'),null);
    console.log('Hero OK: rotation, pause, six platforms, no video preload');
    await page.setViewportSize({width:1366,height:768});
    await page.locator('.nav a[href="#screenshots"]').first().click();
    await play('pt');
    await delay(850);
    const bounds=await page.locator('.tour-player').boundingBox();
    assert(bounds.y>=60 && bounds.y+bounds.height<=770,'Laptop navigation: '+JSON.stringify(bounds));
    await page.setViewportSize({width:1440,height:960});
    await centre();await play('pt');
    await video.evaluate(v=>v.playbackRate=5);
    await page.waitForFunction(()=>document.querySelector('#tour-video').currentTime>24);
    await page.waitForFunction(()=>document.querySelector('#tour-video').currentTime<2);
    await video.evaluate(v=>v.playbackRate=1);
    console.log('Loop OK',origin);
    for(const step of await page.locator('.tour-chapters button').all()){
      await step.click();
      await page.waitForFunction(t=>{
        const v=document.querySelector('#tour-video');
        return Math.abs(v.currentTime-t)<1.2&&!v.seeking&&!v.paused;
      },Number(await step.getAttribute('data-at')));
      assert.equal(await step.getAttribute('aria-current'),'true');
    }
    await page.click('.tour-play');await stop();
    await page.locator('.tour-seek').fill('423');
    await page.waitForFunction(()=>!document.querySelector('#tour-video').seeking && Math.abs(document.querySelector('#tour-video').currentTime-11.08)<.1);
    await page.locator('#screenshots .section-header').evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top-103,behavior:'instant'}));
    await delay(350);
    await snap('desktop');
    await page.click('.tour-full');
    await page.waitForFunction(()=>!!document.fullscreenElement);
    await page.click('.tour-full');
    await page.waitForFunction(()=>!document.fullscreenElement);
    await page.click('#langToggle');
    await centre();
    await page.waitForFunction(()=>{
      const v=document.querySelector('#tour-video');
      return v.currentSrc.endsWith('tour-en.mp4')&&v.paused&&Math.abs(v.currentTime-11.08)<.14&&!v.seeking;
    });
    await video.click();await play('en');
    console.log('PT/EN controls, seek, fullscreen and chapters OK');
    await page.click('#themeToggle');
    await page.locator('.screenshot-item img').first().click();
    await page.locator('body > div > img[src*="dark-mode-downloads"]').waitFor();
    await stop();
    await page.locator('body > div > img[src*="dark-mode-downloads"]').click();
    await page.waitForFunction(()=>document.body.style.overflow!=='hidden');
    await centre();await play('en');
    for(const width of [1440,1024,901,900,768,390,320]){
      await page.setViewportSize({width,height:844});
      await centre();await play('en');
      const fits=await page.evaluate(()=>[...document.querySelectorAll('.tour-player,.tour-chapters button,.tour-bar')].every(el=>{
        const r=el.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth+1 && el.scrollWidth<=el.clientWidth+1;
      }));
      assert.ok(fits,'overflow '+width);
      if(width===390){
        await page.locator('.tour-chapters button').nth(3).click();
        await delay(500);await page.locator('#screenshots .section-header').evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top-85,behavior:'instant'}));await snap('phone');
      }
    }
    console.log('Stills, themes and widths 320-1440 OK');
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await stop();
    await page.emulateMedia({reducedMotion:'reduce'});
    await go();await centre();await delay(500);
    assert(await video.evaluate(v=>v.paused&&!v.hasAttribute('src')));
    await page.click('.tour-play');await play('en');
    assert.equal(await page.locator('.installer-safety-video').count(),1);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.route('**/tour-*.mp4',route=>route.abort());
    await go();await centre();
    await page.waitForFunction(()=>document.querySelector('.walkthrough').hidden);
    assert.equal(await page.locator('.screenshot-item img').count(),3);
    assert.deepEqual(errors,[]);
    console.log('Passed: reduced motion, manual playback, no runtime errors, fallback');
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
