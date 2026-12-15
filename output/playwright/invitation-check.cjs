const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const fs=require('node:fs'), assert=require('node:assert/strict');
const url='http://127.0.0.1:5192/';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 await Promise.all(['no-preference','reduce'].map(async reducedMotion=>{
 const dir='output/playwright/invitation/'+reducedMotion;
 fs.mkdirSync(dir,{recursive:true});
 const report=[];
 for(const [width,height,lang] of [[390,844,'en'],[1440,900,'en'],[320,568,'ms'],[768,1024,'ms'],[1024,768,'ms']]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion, isMobile:width<900, hasTouch:width<900});
 p.setDefaultTimeout(6000);
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const shot=label=>p.screenshot({path:dir+'/'+width+'-'+label+'.png'});
 const move=async top=>{await p.evaluate(t=>scrollTo({top:t,behavior:'instant'}),top);await p.waitForTimeout(90)};
 const normal=reducedMotion==='no-preference';
 await p.goto(url+'?lang='+lang);
 await p.waitForSelector('.hero');
 await p.evaluate(()=>document.fonts.ready);
 assert.equal(await p.locator('.curtain').count(),normal?1:0);
 assert.equal(await p.locator('.preview-banner').count(),0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
 if(width===390||width===1440){
 for(const time of [0,800,1500,2200,3100]){
 if(normal)await p.evaluate(ms=>document.getAnimations().filter(a=>a.timeline===document.timeline).forEach(a=>{a.pause();a.currentTime=ms}),time);
 await shot('open'+time);
 }
 if(normal)await p.evaluate(()=>document.getAnimations().filter(a=>a.animationName==='part-curtain').forEach(a=>a.play()));
 await p.waitForSelector('.curtain',{state:'detached'});
 await shot('opened');
 const openCheck=await p.evaluate(()=>[getComputedStyle(document.querySelector('.ampersand .stem')).strokeDashoffset,getComputedStyle(document.querySelector('.ampersand .leaves')).clipPath]);
 console.log('sprigs',width,reducedMotion,openCheck);
 }
 const pos=async s=>p.locator(s).evaluate(el=>el.getBoundingClientRect().top+scrollY);
 const story=await pos('.occasion-story');
 const measures=[];
 for(const fraction of [.84,.65,.46,.26,.12,-.06,-.25,.46]){
 await move(story-height*fraction);
 const info=await p.evaluate(()=>{const style=s=>getComputedStyle(document.querySelector(s));return {y:scrollY,first:+style('#day-title span').opacity,second:+style('#day-title span+span').opacity,note:+style('.occasion-intro .section-note').opacity, scale:style('.invitation-paper').transform,top:Math.round(document.querySelector('.occasion-intro').getBoundingClientRect().top),overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
 measures.push(info);assert.equal(info.overflow,0);
 if(width===390||width===1440||fraction===-.25)await shot('day'+Math.round(fraction*100));
 }
 console.log(width,reducedMotion,measures.map(m=>[m.first,m.second,m.note].map(x=>x.toFixed(2)).join('/')).join(' '));
 if(!normal)assert(measures.every(m=>m.first===1&&m.second===1&&m.note===1&&m.scale==='none'));
 else {assert(measures[0].first<measures[4].first);assert.equal(measures[6].second,1);assert(Math.abs(measures[2].second-measures[7].second)<.02)}
 for(const id of ['schedule','directions','rsvp','contact']){
 const top=await pos('#'+id);
 if(width===390||width===1440){
 await move(top-height*.7);
 await shot(id+'-enter');
 }
 await move(top-96);
 await shot(id);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),0);
 }
 await move(0);
 await p.locator('.invitation-paper .button').click();
 await p.waitForFunction(()=>location.hash==='#rsvp'&&Math.abs(document.querySelector('#rsvp').getBoundingClientRect().top-96)<3);
 await move(0);
 await p.locator('.explore-link').click();
 await p.waitForFunction(()=>location.hash==='#the-day'&&Math.abs(document.querySelector('#the-day').getBoundingClientRect().top-96)<3);
 await p.waitForTimeout(220);
 await shot('anchor');
 assert(await p.evaluate(()=>[...document.querySelectorAll('.occasion-intro h2 span,.occasion-intro .section-note')].every(s=>getComputedStyle(s).opacity==='1')));
 await p.goto(url+'?lang='+lang+'#directions');
 await p.reload();await p.waitForSelector('#directions-title');
 assert.equal(await p.locator('.curtain').count(),0);
 assert.deepEqual(errors,[]);
 report.push({width,height,lang,measures,errors});
 await p.close();
 }
 fs.writeFileSync(dir+'/report.json',JSON.stringify(report,null,2));
 }));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
