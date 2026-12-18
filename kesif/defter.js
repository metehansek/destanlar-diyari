'use strict';
const learnKey='dd_defter_4';
function dayNo(){
 const d=new Date();
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function notebook(){
 const x=DDProfile.read(learnKey)||{},day=dayNo();
 const ids=a=>Array.isArray(a)?[...new Set(a.filter(n=>Number.isInteger(n)&&n>=0&&n<81))]:[];
 const queue={};
 for(const [id,v] of Object.entries(x.queue||{})){
  if(!v||!Number.isInteger(v.due)||![0,1,2,3].includes(v.step))continue;
  const [kind,i,j,t]=id.split('-');
  if(kind==='s'&&kitap[i]?.[9+Number(j)]&&['0','1'].includes(j)||kind==='p'&&historic[i]?.[j]?.[3]&&['1','2','3'].includes(t))queue[id]=v;
 }
 return {queue,stamps:ids(x.stamps),visited:ids(x.visited),stories:ids(x.stories),easy:x.easy===true,
  days:Number.isSafeInteger(x.days)?x.days:0,
  today:x.today?.day===day&&Array.isArray(x.today.correct)?x.today:{day,correct:[]}};
}
function storeNote(x){
 const d=x.today;
 if(d.story&&d.city&&d.correct.length>=3&&!d.done){
  d.done=true;x.days++;
  DDProfile.write('dd_xp',(Number(DDProfile.read('dd_xp'))||0)+100);
 }
 if(!DDProfile.write(learnKey,x))$('save').textContent='Kayıt kapalı · Bu sekmede çalışıyorsun.';
}
function seen(kind,i){
 const x=notebook();
 if(!x[kind].includes(i))x[kind].push(i);
 if(kind==='visited'&&i===x.today.day%81)x.today.city=true;
 if(kind==='stories')x.today.story=true;
 storeNote(x);
}
function recordStudy(id,ok){
 const x=notebook(),v=x.queue[id],d=x.today;
 if(!ok)x.queue[id]={due:d.day,step:0};
 else{
  if(!d.correct.includes(id))d.correct.push(id);
  if(v&&v.due<=d.day){
   if(v.step===3)delete x.queue[id];
   else x.queue[id]={step:v.step+1,due:d.day+[1,3,7][v.step]};
  }
  if(id.startsWith('p-')){
   const i=Number(id.split('-')[1]);
   if(x.visited.includes(i)&&!x.stamps.includes(i))x.stamps.push(i);
  }
 }
 storeNote(x);
}
function openProvince(i){
 iller();cityPick(i);$('heritage').scrollIntoView({block:'start'});
}
function photoStudy(i,j,t){
 const target={city:cityPoints[i].name,c:historic[i][j]};
 const others=shuffle(historic.map((a,k)=>({city:cityPoints[k].name,c:shuffle(a)[0]})).filter(o=>o.city!==target.city));
 const options=shuffle([target,...others.slice(0,2)]);
 avStart(t,[{type:t,answer:options.indexOf(target),options}]);
 avRun.study=true;
}
function reviewOne(id){
 const [kind,i,j,t]=id.split('-');
 if(kind==='s')quiz(+i,+j);else photoStudy(+i,+j,+t);
}
function levelToggle(){
 const x=notebook();x.easy=!x.easy;storeNote(x);desk();
}
function desk(){
 const x=notebook(),d=x.today,i=d.day%81,all=Object.entries(x.queue).sort((a,b)=>a[1].due-b[1].due);
 const task=(done,text,go)=>btn((done?'✓ ':'○ ')+text,go,done?'good':'');
 show(`<section class="book"><small>KEŞİF DEFTERİ · 04.0</small>
 <h2>Bugün ne öğrendim?</h2>
 <div class="row">${btn('Pasaport · '+x.stamps.length+'/81','passport()','gold')}${btn(x.easy?'İlkokul · İki seçenek':'Ortaokul · Üç seçenek','levelToggle()')}</div>
 <p class="muted">Seviyeyi değiştirmek için düğmeye dokun. Hikâye ve eser sorularındaki seçenek sayısı değişir.</p>
 <div class="note"><strong>${d.done?'★ Günün Kâşifi · 100 XP kazandın!':'Günlük görevler · 100 XP'}</strong>
 <div class="stack">
 ${task(d.story,'Bir hikâye kartı oku','read('+d.day%kitap.length+')')}
 ${task(d.city,cityPoints[i].name+' ilini keşfet','openProvince('+i+')')}
 ${task(d.correct.length>=3,'Üç farklı soruyu doğru yanıtla · '+Math.min(3,d.correct.length)+'/3','avMenu()')}</div></div>
 <h3>Karnem</h3><p>${x.stories.length} hikâye kartı açtın, ${x.visited.length} ili ziyaret ettin. Günlük görevlerini ${x.days} kez tamamladın.</p>
 <h3>Yanlışlarım · ${all.filter(([,v])=>!v.step).length}</h3>
 <p>Hikâye ve eser sorularını burada tekrar edebilirsin. Doğru bildiğinde önce 1 gün, sonra 3 ve 7 gün arayla yeniden sorulur.</p>
 <div class="stack">${all.map(([id,v])=>{
  const [k,a,b,t]=id.split('-'),label=k==='s'?kitap[a][2]+' · '+(+b+1)+'. soru':avModes[t];
  return btn(label+' · '+(v.due<=d.day?'Şimdi çöz':(v.due-d.day)+' gün sonra'),"reviewOne('"+id+"')");
 }).join('')||'Şu anda bekleyen soru yok.'}</div>
 <p class="muted">İlerleme bu tarayıcıda tutulur. Ortak cihazda aynı tarayıcıyı kullananlar aynı defteri görür. Site verileri silinirse kayıtlar da silinir.</p></section>`);
}
function passport(){
 const x=notebook();
 show(`<section class="book"><small>TÜRKİYE · KEŞİF PASAPORTU</small>
 <h2>${x.stamps.length===81?'Anadolu Kâşifi':x.stamps.length+' / 81 damga'}</h2>
 <progress max="81" value="${x.stamps.length}"></progress>
 <p>Bir il seç. Fotoğrafları incele ve damga sorusunu doğru yanıtla. 81 damga topladığında belgen hazır!</p>
 <div class="row">${btn('← Defterim','desk()')}${x.stamps.length===81?btn('Belgem','diploma()','gold'):''}</div>
 <div class="stamps">${cityPoints.map(({name},i)=>btn((x.stamps.includes(i)?'★ ':x.visited.includes(i)?'◷ ':'')+name,'openProvince('+i+')',x.stamps.includes(i)?'gold':'')).join('')}</div></section>`,true);
}
function diploma(){
 if(notebook().stamps.length!==81)return passport();
 show(`<div class="book"><article id="award"><small>DESTANLAR DİYARI · 81 İL</small><h2>Anadolu Kâşifi</h2><h3 id="winner"></h3><p>Türkiye’nin 81 ilini keşfederek tarihî eser pasaportunu tamamladın. Tebrikler!</p></article>
 <div class="row">${btn('Yazdır veya PDF kaydet','window.print()','gold')}${btn('Pasaport','passport()')}</div></div>`,true);
 const n=DDProfile.read('dd_kahraman')?.ad;
 $('winner').textContent=typeof n==='string'?n.slice(0,16):'Genç Kâşif';
}
function evidence(i){
 const story=kitap[i][1]!=='Tarih';
 return `<details class="note"><summary>Destan mı, tarih mi?</summary><p>${story?'Bu bir anlatı. Bir kaynakta yazması, anlatılan her olayın gerçekten yaşandığını kanıtlamaz.':'Bu kart tarihî bir konuyu ele alıyor. Tarih ve yer bilgilerini aşağıdaki kaynaktan kontrol edebilirsin.'}</p><b>Sen araştır</b><p>${story?'Anlatıda hangi ayrıntı var? Senin seçtiğin son da kaynakta geçiyor mu?':'Hangi bilgiyi kaynakla doğrulayabilirsin? Oyunda hangi kararı sen verdin?'}</p><p>İpucu için yukarıdaki kaynak özetini oyun metniyle karşılaştır.</p></details>`;
}
