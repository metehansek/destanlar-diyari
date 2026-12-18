const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={},saved={},env={assert,console,document:{getElementById(id){return nodes[id]??={focus(){},children:[]}}},location:{hash:'#defter'},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},scrollTo(){}};
env.window=env;vm.createContext(env);
for(const [,file] of fs.readFileSync('kesif/index.html','utf8').matchAll(/script src="([^"]+)"/g))vm.runInContext(fs.readFileSync('kesif/'+file,'utf8'),env);
vm.runInContext(`
let today=20000;
dayNo=()=>today;
const id='s-1-0';
recordStudy(id,false);
assert.equal(notebook().queue[id].step,0);
for(const n of [1,3,7]){
 recordStudy(id,true);
 recordStudy(id,true);
 assert.equal(notebook().queue[id].due,today+n);
 today+=n;
}
recordStudy(id,true);assert(!notebook().queue[id]);
seen('stories',1);
seen('visited',today%81);
for(let i=0;i<6;i++)recordStudy('s-'+i+'-1',true);
assert.equal(DDProfile.read('dd_xp'),100);
assert.equal(notebook().days,1);
today++;
assert.equal(notebook().today.correct.length,0);
levelToggle();
quiz(1,1);
assert.equal(($('app').innerHTML.match(/onclick="answer/g)||[]).length,2);
for(let i=0;i<81;i++){
 seen('visited',i);photoStudy(i,0,1);
 const q=avRun.questions[0];assert.equal(q.options.length,2);
 assert.equal(q.options[q.answer].c,historic[i][0]);
 recordStudy('p-'+i+'-0-1',true);
}
assert.equal(notebook().stamps.length,81);
DDProfile.write('dd_kahraman',{ad:'Deniz'});
diploma();assert.equal($('winner').textContent,'Deniz');
`,env);
console.log('81 damga, seviye, belge, 1/3/7 gün, XP ve gün değişimi geçti.');
