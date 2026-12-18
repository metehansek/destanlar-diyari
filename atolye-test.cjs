const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const key='dd_oyku_secimler_1',saved={dd_eserler:'OLD',[key]:JSON.stringify(['unsafe',[1,0,0,0,'unsafe'],[3,0,0,0,0],[-1,1,1,1,1],null,{},[1.2,1,1,1,1]])};
const ctx=new Proxy({},{get:()=>()=>{}});
function el(){return {children:[],setAttribute(){},appendChild(c){this.children.push(c)},append(...c){this.children.push(...c)},replaceChildren(){this.children=[]},getContext:()=>ctx}}
const nodes={},w={document:{getElementById:id=>nodes[id]??=el(),createElement:el},Image:class{naturalWidth=1448;naturalHeight=1086},confirm:()=>true,scrollTo(){},localStorage:{getItem(k){assert.notEqual(k,'dd_eserler');return saved[k]??null},setItem(k,v){assert.equal(k,key);saved[k]=v}}};
w.window=w;vm.createContext(w);
for(const f of ['games/ortak','games/resim','atolye'])vm.runInContext(fs.readFileSync('js/'+f+'.js','utf8'),w);
assert.equal(nodes.shelf.children.length,0);
const controls=nodes.choices.children.map(c=>c.children[0]), unique=new Set();
for(let i=0;i<243;i++){
 controls.forEach((s,n)=>s.selectedIndex=Math.floor(i/3**n)%3);
 controls[0].onchange();assert(!/undefined|unsafe/.test(nodes.story.textContent));unique.add(nodes.story.textContent);
 nodes.save.onclick();nodes.save.onclick();
}
assert.equal(unique.size,243);assert.equal(nodes.shelf.children.length,12);
nodes.shelf.children.at(-1).children[0].onclick();assert(controls.every(s=>s.selectedIndex===0));
nodes.shelf.children[0].children[1].onclick();assert.equal(nodes.shelf.children.length,11);assert.equal(saved.dd_eserler,'OLD');
assert(!/textarea|<input|contenteditable|<form/i.test(fs.readFileSync('pages/atolye.html','utf8')));
console.log('243 öykü, eski ve geçersiz kayıtlar, tekrar, sınır, açma, silme geçti.');
