const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='output/playwright/flowers';fs.mkdirSync(dir,{recursive:true});
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});
try{const p=await browser.newPage({reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
for(const lang of ['en','ms']){
await p.goto('http://127.0.0.1:5192/?lang='+lang);await p.waitForSelector('.invitation-paper');await p.evaluate(()=>document.fonts.ready);
for(const [width,height] of [[320,910],[900,900],[390,844],[600,960],[768,1024],[1024,768],[1440,900]]){
await p.setViewportSize({width,height});const snap=id=>p.screenshot({path:dir+'/'+lang+width+'-'+id+'.png'});
await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(80);await snap('hero');
const result=await p.evaluate(()=>{const button=document.querySelector('.invitation-paper .button').getBoundingClientRect(),paper=document.querySelector('.invitation-paper'),r=paper.getBoundingClientRect(),style=getComputedStyle(paper,'::before');return [innerWidth,document.documentElement.scrollWidth,style.width,style.left,button.left,button.top,r.bottom-button.bottom]});console.log(lang,result.join(' '));assert.equal(result[0],result[1]);
if(width===390||width===1440||width===320){await p.locator('#schedule').evaluate(e=>e.scrollIntoView());await snap('schedule');await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));await snap('end')}
}
}assert.deepEqual(errors,[])}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
