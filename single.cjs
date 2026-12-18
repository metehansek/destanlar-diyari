const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let nodes={},saved={dd_xp:'250',dd_badges:'["abc"]'};
const env={document:{querySelectorAll(){return []},getElementById(id){return nodes[id]??={children:[],scrollIntoView(){},value:'-1'}}},location:{hash:''},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},scrollTo(){},assert,console};
env.window=env;vm.createContext(env);
for(const c of fs.readFileSync("Destanlar-V4.0.html","utf8").matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(c[1],env);
vm.runInContext(`
assert.equal(kitap.length,11);
for(let i=0;i<kitap.length;i++){
 const x=kitap[i];read(i);assert($('app').innerHTML.includes(x[7]));
 if(i<8){start(i);let d=0;while(path.opts.length){choose(0);assert(++d<30)}assert($('app').innerHTML.includes('Senin sonun'))}
 else for(let j=0;j<2;j++){ending(i,j);assert($('app').innerHTML.includes(x[11][j][1]))}
 for(let j=0;j<2;j++){
 const q=x[j+9];assert.equal(new Set(q.slice(1)).size,3);
 quiz(i,j);answer(i,j,2,{});assert(!bag[x[0]]);
 quiz(i,j);answer(i,j,1,{});
 }
 assert(bag[x[0]]);
}
for(let k=0;k<5;k++)atlas(k);
letters();for(let j=0;j<=3;j++)letters(j);

for(let j=0;j<3;j++)museum(j);
for(let i=0;i<11;i++){exhibit(i);assert($('app').innerHTML.includes(kitap[i][8]))}
camp();place(0,1);assert.equal(positions()[1],0);
for(let j=1;j<5;j++)place(j,(j+1)%5);
assert.equal(bag.units.length,5);place(1,1);assert.equal(positions()[1],1);assert.equal(positions()[2],0);
place(1,-1);assert.equal(bag.units.length,4);
const before=JSON.stringify(bag);camp(-1,true);assert.equal(JSON.stringify(bag),before);
bag.units=['⛺','🔥'];delete bag.places;assert.equal(positions()[1],1);
for(let n=0;n<5;n++){
 hunt(n);const j=huntList[n],b={classList:{add(){}}};
 if(n===2)guess(n,(j+1)%11,{classList:{add(){}}});
 guess(n,j,b);assert(b.disabled);
}
hunt(5);assert.equal(huntScore,4);
assert.equal(new Set(huntList).size,5);console.log('Sergi, dedektif oyunu, taşıma, takas, kaldırma, eski kayıt ve ön izleme geçti.');


assert.equal(bank.flat().length,66);
assert.equal(new Set(bank.flat().map(q=>q[0])).size,66);
for(const q of bank.flat()){assert.equal(new Set(q.slice(1)).size,3);assert.equal(q.length,4)}
for(let v=0;v<=2;v++)assert(!mapArt(v,0).includes('NaN'));
vGame();for(let j=0;j<8;j++){
 practice(j);let [idx,w]=exercises[j];assert(vowels[idx].slice(1,3).includes(w[0]));
 vCheck(j,(idx+1)%4,{});assert($('hint').innerHTML.includes('Başka'));
 vCheck(j,idx,{});assert($('hint').innerHTML.includes('Doğru'));
}
practice(8);assert(bag.tas);
for(let i=-1;i<11;i++){
 setTopic(i);
 for(const count of i<0?[6,10,16,20,30,44,66]:[2,4,6]){
  total=count;make(false);
  assert.equal(sheet.length,count);assert($('app').innerHTML.includes('Öğretmen anahtarı'));
  assert.equal(new Set(sheet.map(row=>row[1][0])).size,count);
  if(i>=0)assert(sheet.every(r=>r[0]===kitap[i]));
  make(true);for(let n=0;n<count;n++){round(n);team(n,sheet[n][2].indexOf(sheet[n][1][1]))}
  assert.equal(points[0],count/2);assert.equal(points[1],count/2);
  round(count);assert($('app').innerHTML.includes('Berabere'));
 }
}
assert(kitap[6][4].includes("Atatürk"));
`,env);
assert.equal(saved.dd_xp,'250');assert.equal(saved.dd_badges,'["abc"]');
console.log('11 kart, 66 soru ve 40 sınıf düzeni, 6 kısa son, 5 durak, harfler, müze, oba ve sınıf testleri geçti.');
env.gallery();
for(let i=0;i<7;i++){
 env.openPlay(i);
 const html=nodes.stage.srcdoc;
 assert(!html.includes('@@')&&!html.includes('<script src=')&&!html.includes('<link '));
 assert(html.includes('data:image/webp'));
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
}
console.log('7 bölüm ve gömülü betikler doğrulandı.')
vm.runInContext(`
iller();
assert.equal(new Set(provinces.map(x=>x[0])).size,81);
assert.equal(($('app').innerHTML.match(/class="cityDot"/g)||[]).length,81);
assert($('app').innerHTML.includes('aria-live="polite"></div>'));
let picked=null;
assert.equal(borders.length,81);
assert.equal(historic.length,81);
assert.equal(historic.flat().length,268);
assert(historic.every(a=>a.length>=2));
findMonuments('gumushane');
assert($('monumentHits').innerHTML.includes('Süleymaniye'));
findMonuments('<img>');
assert(!$('monumentHits').innerHTML.includes('<img>'));
findMonuments('');
assert.equal($('monumentHits').innerHTML,'');
assert.equal(($('app').innerHTML.match(/data-city=/g)||[]).length,81);
assert(!$('app').innerHTML.includes('class="monument"'));

Object.assign($('cityMap'),{querySelector:()=>picked,clientWidth:900,clientHeight:440,getBoundingClientRect:()=>({left:0,top:0,width:900,height:440})});
Object.assign($('cityView'),{clientWidth:900,clientHeight:440,scrollLeft:0,scrollTop:0});
Object.assign($('cityName'),{classList:{toggle(){}},style:{},offsetWidth:140});
cityPoints.forEach((_,i)=>{
 $('border'+i).setAttribute=function(k,v){this[k]=v};
 $('city'+i).id='city'+i;
 $('city'+i).setAttribute=function(k,v){picked=v==='true'?this:null};
});
cityPoints.forEach(({x,y,name},i)=>{
 assert(x>0&&x<900&&y>0&&y<440);
 $('border'+i).setAttribute=function(k,v){this[k]=v};
 $('city'+i).id='city'+i;
 $('city'+i).setAttribute=function(k,v){picked=v==='true'?this:null};
 cityClick({clientX:x,clientY:y});
 assert.equal($('border'+i).class,'province selected');
 assert(historic[i].length);
 for(const [title,story,url,img,author,license,terms,source] of historic[i]){
 assert(img.startsWith('data:image/webp;base64,')&&img.length>1500);
 assert(author&&license&&source&&url&&story.length>55);
 assert($('heritage').innerHTML.includes(title));
 assert($('heritage').innerHTML.includes('id="heritageCard'+historic[i].findIndex(a=>a[0]===title)+'"'));
 }
 cityClick({target:{dataset:{city:String((i+1)%81)}}});
 assert.equal($('border'+i).class,'province');
 cityClick({target:{dataset:{city:String(i)}}});
 assert.equal(picked,$('city'+i));assert.equal($('cityName').textContent,name);
});
console.log('81 il ve 81 nokta seçimi geçti.');
`,env);
const retained={};
for(const blocked of [false,true]){
env.localStorage={getItem(k){if(blocked)throw Error();return retained[k]},setItem(k,v){if(blocked)throw Error();retained[k]=v}};
let first=true;
for(const i of [5,2,5,0,1,3,4]){
 const html=env.offlinePage(i), elements={}, frames=[], draws=[];
 const ctx=new Proxy({drawImage(img,x,y){draws.push([x,y])}},{get:(o,k)=>o[k]||(()=>({addColorStop(){},width:40}))});
 function element(){return {style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},getContext:()=>ctx,closest(){return this},addEventListener(e,f){this[e]=f},setAttribute(){},replaceChildren(...a){this.children=a},append(){},appendChild(c){this.children.push(c)},children:[],querySelectorAll:()=>[],querySelector:()=>element(),set innerHTML(h){this.children=[]}}}
 for(const m of html.matchAll(/id="([^"]+)"/g))elements[m[1]]=element();
 const w={console,Image:class{naturalWidth=1448;naturalHeight=1086},document:{...element(),createElement:element,getElementById:id=>elements[id]},localStorage:{getItem:k=>retained[k],setItem:(k,v)=>retained[k]=String(v)},requestAnimationFrame:f=>frames.push(f),addEventListener(){},performance:{now:()=>100},setTimeout(){},clearTimeout(){}};
 w.window=w;w.parent=env;w.localStorage=env.localStorage;vm.createContext(w);
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],w);
 const name=blocked?'Deniz':'Mete';
 if(i===5&&first){
  first=false;
  elements.adGiris.input({target:{value:name}});
  elements.sinifSec.children[2].click();elements.yoldasSec.children[1].click();elements.tunikSec.children[2].click();
  env.gallery();assert.equal(nodes.profileName.textContent,name+' · Hatun · Kartal');
  elements.artSwitch.onclick();assert(w.DDArt.classic());elements.artSwitch.onclick();
 }
 if(i===5)assert.equal(elements.adGiris.value,name);
 if(i===2||i===5){assert.equal(w.DDKahraman.yukle().ad,name);assert.equal(w.DDKahraman.yukle().tunik,2);assert.equal(w.DDKahraman.yukle().sinif,'hatun');assert.equal(w.DDKahraman.yukle().yoldas,'kartal')}
 frames.slice().forEach(f=>f(120));
 if(i===5||i===2){assert(draws.some(d=>d[0]===378));assert(draws.some(d=>d[0]===365))}
 console.log('Başlatma testi',i,'çizim',draws.length)
}

}
