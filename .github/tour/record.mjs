// Windows / Edge. Record the real UI using the isolated example adapter.
import { preview } from 'vite';
import pw from './capture/node_modules/playwright-core/index.js';
import graphics from './capture/node_modules/@napi-rs/canvas/index.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {createCanvas,loadImage}=graphics;
const lang=process.argv[2],pt=lang==='pt',W=1120,H=700;
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
const browser=await pw.chromium.launch({channel:'msedge'});
const frames=[],points=[],taps=[];
try {
  const page=await browser.newPage({viewport:{width:W,height:H},deviceScaleFactor:1.5,locale:pt?'pt-PT':'en-GB',timezoneId:'Africa/Maputo'});
  page.setDefaultTimeout(7500);
  page.on('pageerror',error=>console.log('Page error',error.message));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  await page.goto('http://127.0.0.1:4173/?'+lang);
  const name=(ptName,enName)=>page.getByRole('button',{name:pt?ptName:enName,exact:true});
  const nav=i=>page.locator('aside nav button').nth(i);
  const point=(t,x,y)=>points.push([t,x,y]);
  const shot=async t=>{
    await page.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())));
    frames.push([t,await loadImage(await page.screenshot({animations:'disabled'}))]);
  };
  async function hit(t,el,option){
    await el.waitFor();
    const r=await el.boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
    point(t-.12,x,y);point(t+.18,x,y);taps.push([t,x,y]);
    if(option)await el.selectOption(option);else await el.click();
    await page.waitForTimeout(110);
    await shot(t+.09);
  }
  const field=page.locator('textarea').first();
  await field.waitFor();
  await page.addStyleTag({content:'*{transition:none!important;caret-color:transparent!important}'});
  await page.evaluate(()=>document.fonts.ready);
  point(0,870,512);point(.62,870,512);await shot(0);
  await hit(1.55,name('Colar da área de transferência','Paste from clipboard'));
  assert.equal((await field.inputValue()).split('\n').length,3);
  point(2.38,645,303);
  await hit(3.54,name('Analisar','Analyze'));
  const dialog=page.getByRole('dialog');
  await dialog.waitFor();
  console.log('Selection OK');
  point(4.42,445,192);point(5.1,416,285);
  const format=dialog.locator('select').filter({has:page.locator('option[value="mp3"]')});
  await hit(5.95,format,'mp3');
  await hit(7.05,format,'mp4');
  await hit(7.8,dialog.locator('select').filter({has:page.locator('option[value="1080"]')}),'1080');
  await hit(9.05,name('DESCARREGAR (3)','DOWNLOAD (3)'));
  await page.locator('[data-reorder-id]').first().waitFor();
  console.log('Queue OK');
  point(10.2,778,213);point(11.65,718,328);point(12.8,803,436);
  for(let i=1;i<=35;i++){
    await page.evaluate(p=>window.advanceTour(p),100*i/35);
    await shot(9.20+i*.108);
  }
  await hit(14.12,nav(2));
  const search=page.locator('input[placeholder]').first();
  await search.waitFor();
  const rect=await search.boundingBox();
  point(14.98,rect.x+80,rect.y+17);point(15.7,rect.x+80,rect.y+17);
  for(const [i,ch] of [...'Bazaruto'].entries()){
    await search.pressSequentially(ch);await shot(15.1+i*.135);
  }
  point(16.83,614,368);
  await page.keyboard.press('Escape');await shot(17.88);
  await hit(18.78,nav(5));
  console.log('Tools OK');
  point(19.67,426,231);point(20.61,705,319);
  await hit(21.54,nav(0));
  await hit(22.3,name('Limpar todos os links','Clear all links'));
  await hit(23.18,page.locator('aside button').last());
  await page.locator('html[data-theme=light]').waitFor();
  await hit(24.92,page.locator('aside button').last());
  point(25.93,870,512);frames.push([25.93,frames[0][1]]);
  console.log('Captured',frames.length,lang);
} finally {
  await browser.close();await new Promise(resolve=>server.httpServer.close(resolve));
}
const camera=[
  [0,1,0,0],[.7,1,0,0],[1.56,1.46,310,107],[3.27,1.46,310,107],[3.77,1,0,0],
  [4.9,1,0,0],[5.85,1.22,101,126],[8.13,1.22,101,126],[8.99,1,0,0],
  [9.72,1,0,0],[10.6,1.22,196,36],[12.43,1.22,196,36],[13.34,1,0,0],
  [14.15,1,0,0],[15.03,1.4,142,85],[17.33,1.4,142,85],[17.88,1,0,0],
  [19,1,0,0],[19.88,1.16,142,0],[20.72,1.16,142,0],[21.43,1,0,0]
];
function interpolate(track,t){
  let i=0;
  while(i<track.length-1&&track[i+1][0]<=t)i++;
  const a=track[i],b=track[i+1]||a;
  const u=a===b?0:(1-Math.cos(Math.PI*(t-a[0])/(b[0]-a[0])))/2;
  return a.slice(1).map((x,j)=>x+(b[j+1]-x)*u);
}
const out='tour.mp4';
const ff=spawn('capture/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',[
  '-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1280x800','-r','30','-i','pipe:0',
  '-an','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',out
],{stdio:['pipe','inherit','inherit']});
const done=once(ff,'close');
const canvas=createCanvas(1280,800),ctx=canvas.getContext('2d');
const strip=createCanvas(1440,1200),review=strip.getContext('2d');
let current=0,k=0;
for(let f=0;f<786;f++){
  const t=f/30,[z,left,top]=interpolate(camera,t),[x,y]=interpolate(points,t);
  while(frames[current+1]?.[0]<=t)current++;
  ctx.save();ctx.scale(1280/W,800/H);ctx.scale(z,z);ctx.translate(-left,-top);
  ctx.drawImage(frames[current][1],0,0,W,H);
  for(const [time,m,n] of taps){
    const d=(t-time)/.55;if(d<0||d>=1)continue;
    ctx.beginPath();ctx.arc(m,n,10+d*23,0,Math.PI*2);
    ctx.strokeStyle='rgba(255,86,90,'+(1-d)+')';ctx.lineWidth=3;ctx.stroke();
  }
  ctx.translate(x,y);ctx.scale(1/z,1/z);
  ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);ctx.fillStyle='#ff545766';ctx.fill();
  ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fillStyle='#e13246';ctx.fill();
  ctx.strokeStyle='white';ctx.lineWidth=2.3;ctx.stroke();ctx.restore();
  if(f===333)writeFileSync('tour-cover.webp',canvas.toBuffer('image/webp',91));
  if([0,80,133,194,249,335,400,464,531,604,712,784].includes(f)){
    review.drawImage(canvas,k%3*480,Math.floor(k/3)*300,480,300);k++;
  }
  if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain');
}
ff.stdin.end();
assert.equal((await done)[0],0);
writeFileSync('tour-review.jpg',strip.toBuffer('image/jpeg',86));
console.log('Recorded 26.2 s',readFileSync(out).length,'bytes');
