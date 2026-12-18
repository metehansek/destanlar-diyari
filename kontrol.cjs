const fs=require('node:fs'),assert=require('node:assert/strict');
global.window={};
for(const f of fs.readdirSync('./data/stories'))if(f.endsWith('.js'))require('./data/stories/'+f);
for(const h of Object.values(window.STORIES)){
 const ends=Object.fromEntries(Object.keys(h.bitisler).map(k=>[k,0])),seen=new Set();
 function walk(id,s,b,d){
 assert(d<60);seen.add(id);const a=h.sahneler[id];assert(a,id);
 if(a.bitis){let end=h.bitisSec(s,b);assert(end in ends);ends[end]++;return}
 const choices=a.secenekler.filter(x=>!x.gerek||b.has(x.gerek));assert(choices.length);
 for(const x of choices){
 let y={...s},flags=new Set(b);if(x.bayrak)flags.add(x.bayrak);
 for(const [k,v] of Object.entries(x.etki||{})){assert(k in y);y[k]=Math.max(0,Math.min(10,y[k]+v))}
 walk(x.git,y,flags,d+1)
 }}
 walk(h.baslangicSahne,h.baslangic,new Set(),0);assert(Object.values(ends).every(n=>n>0));assert.equal(seen.size,Object.keys(h.sahneler).length);console.log(h.id,seen.size,Object.keys(h.sahneler).length,ends)
}
const G=require('./js/games/destan-avi-mantik.js');
console.log(G.HAVUZ.length,G.DY.length,G.SIRA.length);
for(const level of Object.keys(G.SEVIYELER))console.log(level,G.yeni(undefined,level).sorular.length)
for (const h of Object.values(window.STORIES)) assert(h.baslangicSahne);
for (const level of Object.keys(G.SEVIYELER)) for(let i=0;i<100;i++){
 const s=G.yeni(undefined,level);assert.equal(s.sorular.length,10);
 for(const q of s.sorular){assert(G.cevapla(s,q.dogru).dogruMu);G.ilerle(s)}
 assert(s.bitti && s.dogru===10);
}
for (const page of ['istanbul','canakkale']){
 const html=fs.readFileSync('pages/'+page+'.html','utf8');
 const cards=Array.from(html.matchAll(/<time>(.*?)<\/time>(.*?)<\/summary><p>(.*?)<\/p>/g),m=>({
 date:m[1],title:m[2],querySelector(k){return {textContent:{time:m[1],summary:m[1]+m[2],p:m[3]}[k],focus(){}}}
 }));
 const els=[],box={append:e=>els.push(e),replaceChildren(){els.length=0}};
 global.document={getElementById:k=>k==='konu-testi'?box:{},querySelector:()=>({textContent:page}),querySelectorAll:()=>cards,createElement:()=>({focus(){},addEventListener(k,f){this.click=f}})};
 require('./js/konu-testi.js');delete require.cache[require.resolve('./js/konu-testi.js')];
 const btn=t=>els.find(e=>e.textContent===t).click();
 btn('Başla');
 function answer(right){
 const q=els[1].textContent, c=cards.find(x=>q.startsWith(x.date+' ')||q.includes('“'+x.title+'”'));assert(c);
 const correct=q.startsWith('“')?c.date:c.title;
 els.slice(2,5).find(x=>(x.textContent===correct)===right).click();
 assert(els[5].textContent.startsWith(right?'✅':'💡'));els.at(-1).click();
 }
 for(let i=0;i<100;i++){
 for(let j=0;j<5;j++)answer(j!==2);
 assert(els[0].textContent.includes('4/5'));btn('Kaçırdıklarımı tekrarla');answer(true);assert(els[0].textContent.includes('1/1'));btn('Yeni tur')
 }
 console.log(page,'100 tur ve tekrar başarılı')
}
