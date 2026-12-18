// Ön izlemedeki oyun çerçeveleri aynı sekmenin profilini kullanır.
window.DDProfile=(()=>{
 try{if(window.parent!==window && window.parent.offlinePage && window.parent.DDProfile)return window.parent.DDProfile}catch{}
 const memory=new Map();
 function read(key){
  if(memory.has(key))return memory.get(key);
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
 }
 function write(key,value){
  const raw=JSON.stringify(value);
  try{localStorage.setItem(key,raw);memory.delete(key);return true}
  catch{memory.set(key,JSON.parse(raw));return false}
 }
 function label(node){
  const k=read('dd_kahraman');
  if(!node||!k||typeof k.ad!=='string')return;
  const hero={alp:'Alp',hatun:'Hatun',saman:'Şaman'}[k.sinif];
  const pet={kurt:'Bozkurt',kartal:'Kartal',at:'At'}[k.yoldas];
  if(typeof hero==='string'&&typeof pet==='string')node.textContent=[k.ad.slice(0,16),hero,pet].join(' · ');
 }
 return {read,write,label,temporary:()=>memory.size>0};
})();
