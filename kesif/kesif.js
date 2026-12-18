'use strict';
const $=id=>document.getElementById(id), key='dd_kesif_3',btn=(label,fn,cls='')=>`<button class="${cls}" onclick="${fn}">${label}</button>`;
let bag={},filter='Tümü';
try{bag=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){
  $('score').textContent='Obam · '+kitap.filter(x=>bag[x[0]]).length+'/'+kitap.length;
  try{localStorage.setItem(key,JSON.stringify(bag))}catch{$('save').textContent=' · Kayıt kapalı. İlerleme bu sekmede kalır.'}
}
const shuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function show(html,full=false){
  $('app').innerHTML=full?html:'<article class="panel">'+html+'</article>';
  window.scrollTo(0,0);
}
function kaynaklar(x){
 const extra={
 canakkale:[['Tarihî Alan Başkanlığı · Çocuk haritası','https://canakkaletarihialan.gov.tr/tr/cocuk-kulubu/cocuk-haritasi'],['Conkbayırı · Atatürk’ün saatinin parçalandığı yer','https://canakkaletarihialan.gov.tr/tr/ziyaret/sehitlikveanitlar/ataturk-un-saatinin-parcalandigi-yer']],
 piri:[['Harita Genel Müdürlüğü · Pîrî Reis','https://www.harita.gov.tr/uploads/files/downloadabledocuments/kartografya-ve-uygulamalari-ders-notlari-15.pdf#page=31']],
 orhon:[['UNESCO · Orhon Vadisi','https://whc.unesco.org/en/list/1081/']]
 };
 return '<details class="refs"><summary>Kaynaklar · Öğretmen ve aile için</summary><div class="stack">'+[[x[6],x[7]],...(extra[x[0]]||[])].map(([n,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+n+' ↗</a>').join('')+'</div></details>';
}
const source=kaynaklar;
function home(){
  const next=kitap.findIndex(x=>!bag[x[0]]);
  show(`<section class="hero"><small>KEŞİF DEFTERİ &nbsp; / &nbsp; 11 DURAK</small><h1>Bozkırın sesini<br>takip et.</h1><p>Bir kahraman seç, hikâyelerde yolunu bul ve obanı kur.</p>${btn(next<0?'Müzemi aç →':'Keşfe başla →',next<0?'museum()':'read('+next+')','gold')}<div style="margin-top:10px" class="row">${btn("Oyunlara gir","gallery()")}${btn("Kahramanını seç","openPlay(5)")}</div></section>
  <div class="row" style="margin-top:16px">${btn("Günlük görevler","desk()","gold")}${btn("İl pasaportum","passport()")}${btn("Müzeyi keşfet" ,"museum()")}${btn("Obanın tam hâlini gör","camp(-1,true)")}${btn("Müze dedektifi","hunt()")}</div><h2 style="margin-top:30px">Hikâyeler ve izler</h2><div class="row" id="tabs"></div><div class="grid" id="cards"></div>`,true);
  list(filter);
}
const types=['Tümü',...new Set(kitap.map(x=>x[1])),'Yeni'];
function list(t){
  filter=t;$('tabs').innerHTML=types.map((v,i)=>btn(v,'list(types['+i+'])',t===v?'on':'')).join('');
  $('cards').innerHTML=kitap.map((x,i)=>t==='Tümü'||x[1]===t||t==='Yeni'&&x[11]?btn(picture(i)+`<small>${String(i+1).padStart(2,'0')} · ${x[1]} <em>${bag[x[0]]?'✓':x[11]?'Yeni':'↗'}</em></small><b>${x[2]}</b><span class="desc">${x[3]}</span>`,'read('+i+')','kitapKapak'):'').join('');
}
function spread(i,body){
 return '<div class="resimli"><figure>'+picture(i)+'<figcaption>Öykü için temsili çizim</figcaption></figure><div>'+body+'</div></div>';
}
function read(i){
  seen('stories',i);
  const x=kitap[i];
  show(spread(i,`<div class="row">${btn('← Keşfet','home()')}</div><div id="read"><h1>${x[2]}</h1><small>${x[1]} · Kaynak ne söylüyor?</small><p>${x[4]}</p><div class="note"><b>${x[11]?'Kısa öykü · Kurgu':'Oyuna ne ekledik?'}</b><br>${x[5]}</div></div>
  <div class="stack">${x[11]?x[11].map(([s],j)=>btn(s,'ending('+i+','+j+')')).join(''):btn('Hikâyeyi oyna →','start('+i+')','gold')}
  ${btn('İki soruyla kendini sına','quiz('+i+')')}</div>${evidence(i)}${source(x)}`),true);
}
function ending(i,j){
  const x=kitap[i];show(spread(i,`<small>Özgün kurgu · ${x[2]}</small><div id="read"><h2>${x[11][j][0]}</h2><p>${x[11][j][1]}</p></div><div class="row">${btn('Diğer yolu dene','read('+i+')')}${btn('Müze görevine geç','quiz('+i+')','gold')}</div>`),true);
}
let path;
function start(i){
  const h=window.STORIES[kitap[i][0]];
  path={i,h,s:{...h.baslangic},flags:new Set(),step:0};
  scene(h.baslangicSahne);
}
function scene(id){
  const {i,h,s,flags}=path,x=kitap[i],a=h.sahneler[id],end=a.bitis;
  const card=end?h.bitisler[h.bitisSec(s,flags)]:a;
  const opts=end?[]:a.secenekler.filter(o=>!o.gerek||flags.has(o.gerek));
  path.opts=opts;
  show(spread(i,`<div class="row">${btn('← Kaynak kartı','read('+i+')')}</div><p class="tag">${x[2]} · ${end?'Senin sonun':'Sahne '+(++path.step)} · Oyun uyarlaması</p>
  <div id="read"><h2>${card.baslik}</h2><p>${card.metin}</p></div><p class="muted">${h.istatistikler.map(v=>v.ad+' '+s[v.key]).join(' · ')}</p>
  <div class="stack">${end?btn('İki soruyla kendini sına','quiz('+i+')','gold')+btn('Yeni bir yol dene','start('+i+')'):opts.map((v,j)=>btn(v.yazi,'choose('+j+')')).join('')}</div>
  ${end?'<div class="note"><b>Kaynağa dönelim</b><br>'+x[4]+'</div>'+source(x):'<small>Keşif turu · Özgün oyun kaydın korunur</small>'}`),true);
}
function choose(j){
  const o=path.opts[j];
  for(const [k,v] of Object.entries(o.etki||{}))path.s[k]=Math.max(0,Math.min(10,path.s[k]+v));
  if(o.bayrak)path.flags.add(o.bayrak);
  scene(o.git);
}
function quiz(i,j=0){
 const x=kitap[i],q=x[9+j];
 show(`<small>${x[2]} · ${j+1}/2</small><h2 id="read">${q[0]}</h2><div class="stack" id="opts">${shuffle(notebook().easy?[1,shuffle([2,3])[0]]:[1,2,3]).map(k=>btn(q[k],'answer('+[i,j,k]+',this)')).join('')}</div><div id="reply" aria-live="polite"></div>`);
}
function answer(i,j,k,b){
 const x=kitap[i],ok=k===1;
 recordStudy('s-'+i+'-'+j,ok);
 for(const e of $('opts').children)e.disabled=true;
 b.className=ok?'good':'oops';
 if(ok&&j===1){bag[x[0]]=true;save()}
 $('reply').innerHTML=`<div class="note" style="display:flow-root">${ok&&j?'<span class="souvenir">'+art(i)+'</span>':''}${ok?j?'Müzene eklendi · '+x[8]:'Doğru!':'İpucuna bir daha bak.'}<p>${[0,1,3].includes(i)&&j===1?x[5]:x[4]}</p></div><div class="row">${ok&&j?btn('Parçayı incele','exhibit('+i+')','gold')+btn('Obam','camp()')+btn('Sıradaki durak','read('+((i+1)%kitap.length)+')'):btn(ok?'İkinci soru':'Yeniden dene','quiz('+i+','+(ok?1:j)+')','gold')}${btn('Kaynak','read('+i+')')}${btn('Defterim','desk()')}</div>`;
}
// Koleksiyon çizimleri. Tarihî belge olarak kullanılmaz.
const exhibits=[
 ['Demir örs','Demirin dövüldüğü ağır bir yüzeyim. Ergenekon’dan çıkışı anarken beni kullanırlar.','Örsün altında hangi malzeme var?','Ahşap bir kütük. Çizimdeki kütük, demir örsü taşıyor.'],
 ['Kurt izi','Karda yürüdüğümde geriye dört parmaklı bir iz bıraktım.','Bunu gören biri kurdun göz rengini bilebilir mi?','Hayır. İz, gözlerin rengi hakkında bilgi vermez.'],
 ['Aile ağacı','Gün, Ay ve Yıldız ile Gök, Dağ ve Deniz aynı dallarda buluşuyor.','Dallarda kaç turkuaz meyve saydın?','Altı meyve, Oğuz Kağan’ın altı oğlunu simgeliyor.'],
 ['Su damlası','Ak Ana’nın içinden çıktığı suların küçücük bir parçasıyım.','Damlanın altında ne görüyorsun?','Halkalar, damlanın suya düşüşünü düşündürüyor.'],
 ['Boğa kabartması','Dirse Han’ın oğluna verilen adın ipucu boynuzlarımda saklı.','Bu hayvanın adıyla Boğaç arasında nasıl bir benzerlik var?','Boğa sözcüğünü Boğaç adının başında duyabilirsin.'],
 ['Şehir kapısı','İki kule arasından 1453 yılının İstanbul’una bakalım.','Bu resimden 1453’teki bütün yapıları öğrenebilir miyiz?','Hayır. Burası hayalî bir kapı. Tarihî İstanbul için döneme ait kaynaklara bakmalıyız.'],
 ['Gelibolu günlüğü','1915’teki genç erin hislerini sayfalarımda hayal edebilirsin.','Bu defter gerçekten bir askere mi aitti?','Bu, oyundaki kurgu için çizilmiş bir günlük. Gerçek bir askerin eşyası değil.'],
 ['Meclis maketi','23 Nisan 1920’de Ankara’da açılan Meclisi hatırlatıyorum.','Bayrağın üzerinde hangi iki şekil var?','Ay ve yıldız. Bu küçük maket, Meclisi simgeliyor.'],
 ['Ozanın kartları','Manas, Semetey ve Seytek için birer tane varız.','Üç kartın desenleri aynı mı?','Desenleri farklı. Her birine üçlemenin bir bölümünü verebilirsin.'],
 ['Deniz haritası','Bir denizcinin kıyıları çizdiği, kenarları eksik bir sayfayım.','Çizimin eksik bölümünü hayalinde tamamlarsan nasıl etiketlersin?','“Benim tahminim” yazabilirsin. Buradaki çizim Pîrî Reis’in özgün haritası değildir.'],
 ['Yazıt taşı','Orhon Vadisi’nde geçmişten bugüne bir mesaj taşıyan taşı simgeliyorum.','Bu resimdeki işaretleri okuyarak gerçek metni öğrenebilir misin?','Bu işaretler süsleme. Gerçek harf örneklerini Yazıtlar dersinde inceleyebilirsin.']
];
const owned=()=>kitap.filter(x=>bag[x[0]]).length;
const art=i=>`<span class="art" aria-hidden="true" style="background-position:${(i%4)*100/3}% ${Math.floor(i/4)*50}%"></span>`;
function museum(f=0){
 const count=owned();
 show(`<div class="wide"><small>KOLEKSİYON · ${count} / 11</small><h1>Gezginin müzesi</h1>
 <p>Bir çizime dokun, ayrıntıları keşfet. Hikâyenin iki sorusunu çözerek parçayı kazan.</p>
 <div class="row">${btn('İpucunu çöz →','hunt()','gold')}${btn('Obama git','camp()')}</div>
 <progress aria-label="Kazanılan parça" value="${count}" max="11"></progress>
 <div class="row">${['Tüm parçalar','Kazandıklarım','Kalanlar'].map((s,j)=>btn(s,'museum('+j+')',f===j?'on':'')).join('')}</div>
 <div class="gallery">${kitap.map((x,i)=>{
 const have=!!bag[x[0]];
 return f===1&&!have||f===2&&have?'':btn(art(i)+'<small>'+(have?'✓ Kazandın':'Görev '+(i+1))+'</small><b>'+x[8]+'</b><span>'+x[2]+'</span>','exhibit('+i+','+f+')','case');
 }).join('')||(f===1?btn('İlk parçanı seç →','museum(0)'):'Bütün parçaları topladın!')}</div>
 <p class="muted">Müzedeki çizimler oyun için hazırlanmış temsillerdir.</p></div>`,true);
}
function exhibit(i,f=0){
 const x=kitap[i],e=exhibits[i],have=!!bag[x[0]];
 show(`<div class="wide"><div class="row">${btn('← Müzeye dön','museum('+f+')')}</div><div class="display"><div>${art(i)}<small>Temsili çizim · ${i+1} / 11</small></div><div>
 <div id="read"><small>${x[2]} · ${have?'Koleksiyonunda':'Keşif görevi'}</small><h2>${e[0]}</h2><p>${x[4]}</p><div class="note"><b>Yakından bak</b><p>${e[2]}</p><details><summary>Yanıtı gör</summary>${e[3]}</details></div></div>
 <div class="row">${btn(have?'Yeniden dene':'Parçayı kazan','quiz('+i+')','gold')}${btn('Hikâyeyi aç','read('+i+')')}${i===10?btn('İşaretleri öğren','letters()'):''}</div></div></div>
 <div class="row">${btn('← Önceki','exhibit('+((i+10)%11)+','+f+')')}${btn('Sonraki →','exhibit('+((i+1)%11)+','+f+')')}</div>${source(x)}</div>`,true);
}
let huntList=[],huntScore=0,miss=false;
function hunt(n=0){
 if(!n){huntList=shuffle(exhibits.map((_,i)=>i)).slice(0,5);huntScore=0}
 miss=false;
 if(n===5)return show('<small>MÜZE DEDEKTİFİ</small><h2>Beş parçayı da buldun!</h2><p>İlk denemede '+huntScore+' doğru cevap verdin.</p>'+btn('Yeni tur','hunt()','gold')+btn('Müzeye git','museum()'));
 const i=huntList[n],opts=shuffle([i,...shuffle(exhibits.map((_,j)=>j).filter(j=>i!==j)).slice(0,2)]);
 show(`<small>MÜZE DEDEKTİFİ · ${n+1} / 5</small><h2>Ben hangi parçayım?</h2><p id="read">${exhibits[i][1]}</p><div class="gallery trio" id="suspects">${opts.map(j=>btn(art(j)+exhibits[j][0],'guess('+n+','+j+',this)','case')).join('')}</div><div id="clue" aria-live="polite"></div>${btn('Müzeye dön','museum()')}`);
}
function guess(n,i,b){
 if(b.disabled)return;
 const j=huntList[n];b.disabled=true;
 if(i!==j){miss=true;b.classList.add('oops');$('clue').innerHTML='<p>Bir daha bak. Aradığımız parça '+kitap[j][2]+' bölümünde.</p>';return}
 if(!miss)huntScore++;
 for(const e of $('suspects').children)e.disabled=true;
 b.classList.add('good');
 $('clue').innerHTML='<div class="note">Buldun! '+kitap[i][4]+'</div>'+btn(n===4?'Sonuçlar':'Sonraki ipucu →','hunt('+(n+1)+')','gold');
}
// İlk sütun V3.1 kayıt kimliklerini korur.
const units=[['⛺','Çadır',1],['🔥','Ocak',2],['📚','Kitaplık',4],['🎨','Atölye',7],['🏛️','Müze',11]];
const spots=[[22,53],[49,51],[78,54],[33,84],[67,85]];
const sprite=i=>`<span aria-hidden="true" class="piece" style="background-position:${i%3*50}% ${Math.floor(i/3)*100}%"></span>`;
function positions(){
 const a=Array(5).fill(-1);
 for(const symbol of Array.isArray(bag.units)?bag.units:[]){
   const i=units.findIndex(x=>x[0]===symbol);
   if(i<0||a.includes(i))continue;
   const k=bag.places?.[i];
   a[Number.isInteger(k)&&a[k]===-1?k:a.indexOf(-1)]=i;
 }
 return a;
}
function camp(pick=-1,demo=false){
 const n=owned(),a=demo?[0,4,2,3,1]:positions(),next=kitap.findIndex(x=>!bag[x[0]]);
 const goal=units.find(u=>u[2]>n);
 show(`<div class="wide"><div class="campTitle"><div><small>${demo?'ÖRNEK YERLEŞİM':'KOLEKSİYON · '+n+' / 11'}</small><h2>${demo?'Tamamlanmış oba':'Bozkırdaki obam'}</h2></div><div class="row">${btn(demo?'← Obama dön':'Tam hâlini gör',demo?'camp()':'camp(-1,true)')}${btn('Müze','museum()')}</div></div>
 <div class="valley" aria-label="Oba yerleşimi"><span class="pony">${sprite(5)}</span>${a.map((i,k)=>{
 const [left,top]=spots[k],label=i<0?'Boş alan':units[i][1];
 if(i<0&&pick<0)return '';
 const value=i<0?'<span class="plus">+</span>':sprite(i);
 return `<button type="button" class="plot ${i===1?'fire':''} ${i===pick?'chosen':''}" style="left:${left}%;top:${top}%;z-index:${k+1}" aria-label="${label} · ${k+1}. yer" ${demo||(pick>=0&&!a.includes(pick)&&i>=0)?'disabled':pick<0?'onclick="camp('+i+')"':'onclick="place('+pick+','+k+')"'}>${value}</button>`;
 }).join('')}</div>
 ${demo?'<p>Örnek görünüm. Kendi obandaki düzen değişmedi.</p>':`
 <div class="row campHint">${pick>=0?'<b>'+units[pick][1]+'</b> · '+(a.includes(pick)?'Boş bir yere veya takas için başka bir yapıya dokun.':'Boş bir + işaretine dokun.')+(a.includes(pick)?btn('Kaldır','place('+pick+',-1)'):'')+btn('Vazgeç','camp()'):n===0?'İlk çadırını açmak için bir hikâyenin iki sorusunu çöz.':'Bir yapı seç, sonra obada duracağı yere dokun.'}</div>
 <div class="buildings">${units.map(([symbol,name,limit],i)=>btn(sprite(i)+'<b>'+name+'</b><span>'+(n<limit?limit+' parça':a.includes(i)?'Taşı / kaldır':'Kur')+'</span>',n<limit?'museum(2)':'camp('+i+')','building '+(n<limit?'locked':i===pick?'on':''))).join('')}</div>
 <div class="row campHint">${goal?'<span>'+goal[1]+' için '+(goal[2]-n)+' parça kaldı.</span>'+btn('Sıradaki görev →','read('+next+')','gold'):'Bütün yapılar açıldı! '+btn('Müze dedektifi','hunt()','gold')}</div>`}
 </div>`,true);
}
function place(i,k){
 if(!units[i]||owned()<units[i][2]||k< -1||k>4)return;
 const a=positions(),old=a.indexOf(i);
 if(k>=0&&old<0&&a[k]!==-1){$('app').querySelector('.campHint').textContent='Yeni yapı için boş bir + işaretini seç.';return}
 if(old>=0)a[old]=k<0?-1:a[k];
 if(k>=0)a[k]=i;
 bag.places={};bag.units=[];
 a.forEach((u,j)=>{if(u>=0){bag.units.push(units[u][0]);bag.places[u]=j}});
 save();camp();
}
const route=[[10,'732','Orhon',102.832,47.557],[5,'1453','İstanbul',28.98,41.01],[9,'1513','Gelibolu',26.67,40.41],[6,'1915','Çanakkale',26.4,40.15],[7,'1920','Ankara',32.86,39.93]];
function mapArt(v,k){
 const {bounds:[west,lat,width,c],land,focus}=geo[v];
 const labelsets=[
 [[470,315,'MOĞOLİSTAN'],[440,48,'RUSYA'],[720,380,'ÇİN']],
 [[470,263,'TÜRKİYE'],[484,55,'Karadeniz'],[295,405,'Akdeniz']],
 [[555,230,'Marmara'],[744,55,'Karadeniz'],[242,75,'TRAKYA'],[690,376,'ANADOLU']]];
 const display=v===0?[0]:v===1?[1,2,3,4]:[1,2,3];
 const pos=[[[444,94]],[[217,48],[99,111],[122,285],[427,146]],[[535,68],[190,170],[148,391]]][v];
 return `<svg viewBox="0 0 900 440" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Günümüz konumları, ${['Moğolistan','Türkiye','Marmara'][v]}">
 <defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#185375"/><stop offset="1" stop-color="#102f56"/></linearGradient><linearGradient id="earth" x2=".8" y2="1"><stop stop-color="#f4d597"/><stop offset="1" stop-color="#c78d56"/></linearGradient></defs>
 <rect width="900" height="440" fill="url(#sea)"/><path d="${land}" fill="#407977" stroke="#234b57" stroke-width="1.5" fill-rule="evenodd"/><path d="${focus}" fill="url(#earth)" stroke="#fff0bf" stroke-width="1.6" fill-rule="evenodd"/>
 ${labelsets[v].map(([x,y,n],j)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${(v!==2?j===0:j>1)?'#674929':'#c5e8f5'}" font-size="22" letter-spacing="3" font-weight="650">${n}</text>`).join('')}
 <path d="M851 73l12-40 12 40-12-8z" fill="#fff"/><text x="863" y="26" text-anchor="middle" fill="white" font-size="20">K</text>
 ${display.map((j,a)=>{
 const [,y,name,lon,n]=route[j],x=(lon-west)*900/width,z=220-(n-lat)*900/width/c,[px,py]=pos[a],active=j===k;
 return `<g role="button" tabindex="0" aria-label="${name} ${y}" onclick="atlas(${j},${v})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();atlas(${j},${v})}" style="cursor:pointer">
 <path d="M${x},${z} L${px},${py}" stroke="#172337" stroke-width="3"/>
 <circle cx="${x}" cy="${z}" r="${active?10:6}" fill="${active?'#ce441e':'#152b40'}" stroke="#fff" stroke-width="3"/>
 <rect x="${px-94}" y="${py-26}" width="188" height="52" rx="20" fill="${active?'#a23318':'#10243b'}" stroke="white" stroke-width="2"/>
 <text x="${px}" y="${py+9}" text-anchor="middle" font-size="26" font-weight="700" fill="white">${name}</text></g>`}).join('')}</svg>`;
}
function atlas(k,v=k===0?0:k===4?1:2){
 const [i,y,t]=route[k],x=kitap[i];
 show(`<div class="wide">${provinceTabs(false)}<small>ZAMAN YOLCULUĞU · ${k+1} / 5</small><h2>Bir yer seç, geçmişini keşfet</h2>
 <div class="years">${route.map(([,yr,town],j)=>btn('<b>'+yr+'</b>'+town,'atlas('+j+')',j===k?'gold':'')).join('')}</div>
 <div class="paper">${mapArt(v,k)}</div>
 <div class="row"><span class="muted">${['Moğolistan','Türkiye','Marmara'][v]} · Günümüz haritası</span>
 ${v===0?btn('Türkiye’ye git','atlas(1,1)'):v===2?btn('− Türkiye’yi gör','atlas('+k+',1)'):btn('+ Marmara’ya yaklaş','atlas('+(k===4?1:k)+',2)')}</div>
 <div class="note" id="read"><h3>${y} · ${t}</h3>${x[4]}</div>
 <div class="row">${btn('Hikâyeyi aç','read('+i+')')}${btn(k===4?'Başa dön':'Sonraki durak →','atlas('+((k+1)%5)+')','gold')}</div>
 <p class="muted">Harita verisi · Natural Earth · QGIS. İşaretler yaklaşık merkezleri gösterir. Renkler bugünkü ülkeleri ayırır.</p>${source(x)}</div>`,true);
}
const vowels=[
 ['𐰀','a','e','arı','elma','🐝','🍎'],
 ['𐰃','ı','i','ışık','incir','💡','🌿'],
 ['𐰆','o','u','okul','uçak','🏫','✈️'],
 ['𐰇','ö','ü','ördek','üzüm','🦆','🍇']
];
const glyph=i=>'<b class="symbol" aria-hidden="true">'+vowels[i][0]+'</b>';
const pair=i=>vowels[i][1]+' ve '+vowels[i][2];
let exercises=[];
function letters(i=0){
 const v=vowels[i];
 show(`<small>TAŞTAKİ SESLER · ${i+1} / 4</small><h2>Bir işaret, iki ses</h2>
 <p>Eski Türkler bazı sesleri aynı işaretle yazıyordu. Bu taşta hangi iki ses var?</p>
 <div class="lesson"><div class="stone">${glyph(i)}</div><div id="read"><h2>${pair(i)}</h2>
 <p>${v[3]} derken ilk sesin “${v[1]}”. ${v[4]} derken ilk sesin “${v[2]}”. İkisi de bu işaretle gösterilebilirdi.</p>${[3,4].map(j=>`<span class="example">${v[j+2]} <strong>${v[j][0]}</strong>${v[j].slice(1)}</span>`).join('')}</div></div>
 <div class="row">${i?btn('← Geri','letters('+(i-1)+')'):''}${i<3?btn('Sonraki taş →','letters('+(i+1)+')','gold'):btn('Oyuna başla →','vGame()','gold')}</div>
 <p class="muted">Kelimeleri bugünkü Türkçeden seçtik. Sadece ilk seslerini dinliyoruz.</p>
 <div class="stones">${vowels.map((_,j)=>btn(glyph(j)+pair(j),'letters('+j+')',j===i?'on':'')).join('')}</div>${btn('Kendimi deneyeyim','vGame()')}</article>`.replace('</article>',''));
}
function vGame(){
 exercises=shuffle([[0,'ay'],[1,'ırmak'],[2,'orman'],[3,'önlük'],[0,'ekmek'],[1,'ip'],[2,'umut'],[3,'ülke']]);practice(0);
}
function practice(n){
 if(n===exercises.length){bag.tas=true;save();return show('<small>YAZIT OKURU</small><h2>Sekiz kelimeyi eşleştirdin!</h2><p>Şimdi “göl” kelimesinin ortasındaki sesi düşün. Ö sesi, ü ile aynı taşı paylaşır.</p><div class="row">'+btn('Orhon hikâyesini aç','read(10)','gold')+btn('Yeni tur','vGame()')+'</div>')}
 const [j,w]=exercises[n];
 show(`<small>KELİMENİN İLK SESİ · ${n+1} / 8</small><h2 id="read">${w} kelimesi hangi taşla başlar?</h2>
 <div class="bigWord"><strong>${w[0]}</strong>${w.slice(1)}</div>
 <p>${n<4?'İlk harfi taşların altında ara.':'Bu kez sesleri hatırlamaya çalış. Yardım için ipucuna dokun.'}</p>
 <div class="stones" id="choices">${shuffle([0,1,2,3]).map(i=>btn(glyph(i)+'<span class="caption" '+(n<4?'':'hidden')+'>'+pair(i)+'</span>','vCheck('+n+','+i+',this)')).join('')}</div>
 <div class="row">${btn('İpucu','hintV()')}${btn('Derse dön','letters()')}</div><div id="hint" role="status"></div>`);
}
function hintV(){document.querySelectorAll('.caption').forEach(e=>e.hidden=false)}
function vCheck(n,i,b){
 const [j,w]=exercises[n];hintV();
 if(j!==i){b.className='oops';$('hint').innerHTML='<p>Bu taş '+pair(i)+' seslerini gösterir. “'+w+'” kelimesi '+w[0]+' sesiyle başlıyor. Başka bir taş dene.</p>';return}
 for(const c of $('choices').children)c.disabled=true;
 b.className='good';$('hint').innerHTML='<p>Doğru! '+pair(i)+' aynı işareti paylaşır.</p>'+btn(n===7?'Bitir':'Sıradaki kelime →','practice('+(n+1)+')','gold');
 $('hint').scrollIntoView({block:'nearest'});
}
let sheet=[],points,topic=-1,total=10;
function teacher(){
 const max=topic<0?bank.flat().length:6;
 show(`<div class="wide"><small>ÖĞRETMEN MASASI · 11 KONU · 66 SORU</small><h2>Bugün sınıfta ne yapalım?</h2>
 <div class="setup"><div><h3>1 · Konu seç</h3><div class="topics">${[-1,...kitap.keys()].map(i=>btn('<span>'+(i<0?'✦': ['⛰️','🐺','☀️','🌊','🐂','🏰','⚓','🇹🇷','📜','🧭','🪨'][i])+'</span>'+(i<0?'Karma':kitap[i][2]),'setTopic('+i+')',i===topic?'on':'' )).join('')}</div></div>
 <section class="options"><h3>2 · Soru sayısı</h3><div class="row">${(topic<0?[6,10,16,20,30,44,66]:[2,4,6]).map(n=>btn(n,'total='+n+';teacher()',n===total?'gold':'')).join('')}</div>
 <p id="lesson">${topic<0?'Karma':kitap[topic][2]} · ${total} / ${max} soru</p><h3>3 · Etkinliği başlat</h3><div class="stack">${btn('☀ Güneş ve Ay · Takım oyunu','make(true)','gold')}${btn('▤ Çalışma kâğıdı hazırla','make(false)')}</div>
 <p class="muted">Takımlar sırayla oynar. Doğru cevap 1 puan. Her takıma ${total/2} soru düşer. Çıktıda cevap anahtarı ayrı sayfadan başlar.</p></section></div>
 <details class="refs"><summary>Öğretmen için kaynaklar</summary>${kitap.map((x,i)=>topic<0||topic===i?'<h3>'+x[2]+'</h3>'+source(x):'').join('')}<p>Yazıtlar etkinliği · <a href="https://acikders.ankara.edu.tr/mod/page/view.php?id=18806" target="_blank" rel="noopener">Ankara Üniversitesi</a></p></details></div>`,true);
}
function setTopic(i){topic=i;total=i===-1?10:6;teacher()}
function make(play){
 const groups=bank.map((qs,i)=>shuffle(qs).map(q=>[kitap[i],q,shuffle(q.slice(1))]));
 sheet=[];
 for(let n=0;n<6;n++)for(const i of topic===-1?shuffle([...groups.keys()]):[topic])sheet.push(groups[i][n]);
 sheet=sheet.slice(0,total);points=[0,0];
 if(play)return round(0);
 show(`<div class="row noPrint">${btn('← Düzenle','teacher()')}${btn('Soruları karıştır','make(false)')}${btn('Yazdır / PDF','window.print()','gold')}</div>
 <h2>Destanlar Diyarı · ${topic<0?'Karma':kitap[topic][2]}</h2><p>Ad soyad _______________________ &nbsp; Sınıf _______</p>
 <ol class="worksheet">${sheet.map(([x,q,a])=>'<li><b>'+q[0]+'</b><br>'+a.map((v,j)=>'ABC'[j]+') '+v).join('　')+'</li>').join('')}</ol>
 <section class="answers"><h2>Öğretmen anahtarı</h2><ol>${sheet.map(([x,q,a])=>'<li>'+'ABC'[a.indexOf(q[1])]+') '+q[1]+' · '+x[2]+'</li>').join('')}</ol></section>`);
}
function scoreboard(){
 return '<div class="board"><div>☀ Güneş <b>'+points[0]+'</b></div><div>☾ Ay <b>'+points[1]+'</b></div></div>';
}
function round(n){
 if(n===sheet.length)return show(scoreboard()+'<h2>'+(points[0]===points[1]?'Berabere!':(points[0]>points[1]?'Güneş':'Ay')+' takımı kazandı!')+'</h2>'+btn('Yeni tur','make(true)','gold')+btn('Sınıfa dön','teacher()'));
 const [x,q,a]=sheet[n];
 show(`<div class="row">${btn('← Sınıf','teacher()')}<small>Soru ${n+1} / ${sheet.length} · ${x[2]}</small></div>${scoreboard()}<progress value="${n+1}" max="${sheet.length}"></progress>
 <p class="tag">Sıra ${n%2?'Ay':'Güneş'} takımında</p><div id="read"><h2>${q[0]}</h2><div class="stack big">${a.map((s,j)=>btn('ABC'[j]+' · '+s,'team('+n+','+j+')')).join('')}</div></div>`);
}
function team(n,j){
 const [x,q,a]=sheet[n],ok=a[j]===q[1];if(ok)points[n%2]++;
 show(scoreboard()+'<h2>'+(ok?'Doğru! +1 puan':'Birlikte bakalım')+'</h2><p>'+q[0]+'</p><div class="note"><b>Doğru cevap · '+q[1]+'</b><p>'+x[4]+'</p><p>Oyunda · '+x[5]+'</p></div>'+btn(n+1===sheet.length?'Sonuçlar':'Sonraki soru →','round('+(n+1)+')','gold'));
}
kitap.forEach((x,i)=>x[8]=exhibits[i][0]);
save();
const pick=kitap.findIndex(x=>x[0]===location.hash.slice(1));
if(location.hash==="#defter")desk();else if(location.hash==="#eser-avcisi")avMenu();else if(location.hash==="#iller")iller();else if(pick>=0)read(pick);else home();
