const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const fs=require('node:fs');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});
try{const p=await b.newPage();
for(const [name,source,width] of [['blue-rose','C:/Users/Aman/.codex/generated_images/01a277aa-5f43-7ac2-8ea3-e3e2371d7422/exec-43c609fb-c1ec-48bd-8f5e-583502bdfda6.png',840],['forget-me-nots','C:/Users/Aman/.codex/generated_images/01a277aa-5f43-7ac2-8ea3-e3e2371d7422/exec-6b02cd7f-2750-4dc3-8aad-4773ffc2e70a.png',960]]){
 const data=fs.readFileSync(source).toString('base64');
 const img=await p.evaluate(async([d,w])=>{const im=new Image();im.src='data:image/png;base64,'+d;await im.decode();
 const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*im.height/im.width);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/webp',.94).split(',')[1]},[data,width]);
 const out=Buffer.from(img,'base64');console.log(name,out.length);fs.writeFileSync('src/assets/'+name+'.webp',out,{flag:'wx'});
}}finally{await b.close()}})()
