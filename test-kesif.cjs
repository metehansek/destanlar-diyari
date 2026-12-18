const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let nodes={},saved={dd_xp:'250',dd_badges:'["abc"]'};
const env={document:{querySelectorAll(){return []},getElementById(id){return nodes[id]??={children:[],scrollIntoView(){},value:'-1'}}},location:{hash:''},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},scrollTo(){},assert,console};
env.window=env;vm.createContext(env);
for(const [,file] of fs.readFileSync('kesif/index.html','utf8').matchAll(/script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync('kesif/'+file,'utf8'),env,{filename:file});
}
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
