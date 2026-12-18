const {chromium}=require('playwright'), assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const [url,width] of [['Destanlar-V4.0.html',390],['index.html',1280]]){
 const p=await b.newPage({viewport:{width,height:844}});
 p.setDefaultTimeout(3000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route(/^https?:/,r=>r.abort());
 await p.goto(pathToFileURL(url).href);
 if(width===390){
 await p.getByRole('button',{name:'Oyunlar',exact:true}).click();
 await p.locator('.arcade button').filter({hasText:'Eser Avcısı'}).click();
 }else await p.locator('[href*="eser-avcisi"]').click();
 await p.locator('.avModes button').first().click();
 for(let i=0;i<10;i++){
 const [type,answer,correctTitle]=await p.evaluate(()=>{const q=avRun.questions[avRun.index];return [q.type,q.answer,q.options[q.answer].c[0]]});
 assert.equal(type,1+i%2);
 assert.equal(await p.locator('.avOption').count(),3);
 assert.equal(await p.locator('.av img').count(),type===1?1:3);
 await p.locator('.av img').evaluateAll(imgs=>Promise.all(imgs.map(im=>im.decode())));
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(i===1)assert(await p.locator("#avOpt2").evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight));
 await p.locator('#avOpt'+(i?answer:(answer+1)%3)).click();
 assert((await p.locator('.avNote h3').textContent()).includes(correctTitle));
 assert.equal(await p.locator('.avOption:disabled').count(),3);
 await p.evaluate(()=>avAnswer(0));
 await p.locator('.avNote button.gold').click();
 }
 assert.equal(await p.locator('.avEnd h2').textContent(),'90 / 100 puan');
 await p.locator('.avEnd button').first().click();
 await p.locator('#avOpt'+await p.evaluate(()=>avRun.questions[0].answer)).click();
 await p.locator('.avNote button.gold').click();
 assert.equal(await p.locator('.avEnd h2').textContent(),'10 / 10 puan');
 for(let n=1;n<=3;n++){
 await p.locator('.avTop button').first().click();
 await p.locator('.arcade button').filter({hasText:'Eser Avcısı'}).click();
 await p.locator('.avModes button').nth(n).click();
 assert(await p.evaluate(n=>avRun.questions.every(q=>q.type===n)&&new Set(avRun.questions.flatMap(q=>q.options.map(o=>o.city))).size===30,n));
 }
 console.log(width,errors.slice(0,3));assert.deepEqual(errors,[]);
 await p.close();
 }
 }finally{await b.close()}
})()
