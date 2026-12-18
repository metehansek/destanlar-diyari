'use strict';
const avPhoto=c=>c[3].startsWith('foto/')?'../'+c[3]:c[3];
const avText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const avLink=(url,text)=>`<a href="${avText(url)}" target="_blank" rel="noopener noreferrer">${avText(text)} ↗</a>`;
const avModes=['Karışık tur','Eserin adını bul','Fotoğrafı bul','İli bul'];
let avRun;
function avFrame(content){
 show(`<section class="av"><div class="avTop">${btn('← Oyunlar','gallery()')}<small>TARİHÎ ESER AVCISI</small></div>${content}</section>`,true);
 $('avTitle').focus({preventScroll:true});
}
function avMenu(){
 avRun=null;
 const c=historic[3][0];
 avFrame(`<div class="avIntro"><div><small>81 İL · ${historic.flat().length} FOTOĞRAF</small>
 <h2 id="avTitle" tabindex="-1">Tarihî Eser Avcısı</h2>
 <p>10 soruda Türkiye’yi gez. Her doğru cevap 10 puan. Acele etme, süre sınırı yok!</p>
 <div class="avModes">${avModes.map((m,i)=>btn('<b>'+m+'</b><span>'+['Ad ve fotoğraf soruları sırayla gelir.','Fotoğrafı doğru adla eşleştir.','Adı verilen eseri göster.','Fotoğrafın çekildiği ili seç.'][i]+'</span>','avStart('+i+')',i?'':'gold')).join('')}</div></div>
 <figure><img src="${avPhoto(c)}" alt="${c[0]}"><figcaption>Ağrı · ${c[0]}<br>${avCredit(c)}</figcaption></figure></div>`);
}
function avCredit(c){
 return avLink(c[7],c[4])+' · '+avLink(c[6]||c[7],c[5]);
}
function avStart(mode,retry){
 const pool=shuffle(historic.map((row,i)=>({city:cityPoints[i].name,c:shuffle(row)[0]})));
 const questions=retry||Array.from({length:10},(_,i)=>({
  type:mode||1+i%2, options:pool.slice(i*3,i*3+3), answer:Math.floor(Math.random()*3)
 }));
 if(notebook().easy)for(const q of questions){
  const target=q.options[q.answer];
  q.options=shuffle([target,shuffle(q.options.filter(o=>o!==target))[0]]);
  q.answer=q.options.indexOf(target);
 }
 avRun={questions,mode,index:0,correct:0,missed:[]};
 avQuestion();
}
function avQuestion(){
 const r=avRun,q=r.questions[r.index],target=q.options[q.answer],photos=q.type===2;
 r.locked=false;
 const title=photos?'“'+avText(target.c[0])+'” hangi fotoğrafta?':q.type===1?'Fotoğraftaki eserin adı ne?':'Bu eser hangi ilde?';
 avFrame(`<div class="avTop"><strong>Soru ${r.index+1} / ${r.questions.length}</strong><small id="avScore">${10*r.correct} puan</small></div>
 <progress value="${r.index+1}" max="${r.questions.length}"></progress>
 <h2 id="avTitle" tabindex="-1">${title}</h2>
 <div class="${photos?'avPics':'avNames'}">
 ${photos?'':'<img class="avMain" alt="Sorudaki tarihî eser" src="'+avPhoto(target.c)+'"><div>'}
 ${q.options.map(({c,city},i)=>`<button class="avOption" id="avOpt${i}" onclick="avAnswer(${i})"><b>${'ABC'[i]}</b>${photos?'<img alt="Fotoğraf '+(i+1)+'" src="'+avPhoto(c)+'">':avText(q.type===1?c[0]:city)}<span id="avMark${i}"></span></button>`).join('')}
 ${photos?'':'</div>'}</div><div id="avResult" role="status"></div>`);
 if(window.innerWidth<=680)document.querySelector(".av").scrollIntoView({block:"start"});
}
 
function avAnswer(i){
 const r=avRun;
 if(!r||r.locked)return;
 r.locked=true;
 const q=r.questions[r.index],{c,city}=q.options[q.answer],ok=i===q.answer;
 const province=cityPoints.findIndex(p=>p.name===city),old=notebook();
 recordStudy('p-'+province+'-'+historic[province].indexOf(c)+'-'+q.type,ok);
 const stamped=ok&&old.visited.includes(province)&&!old.stamps.includes(province);
 if(ok)r.correct++;else r.missed.push(q);
 $('avScore').textContent=r.correct*10+' puan';
 q.options.forEach((o,j)=>{
  const b=$('avOpt'+j);
  b.disabled=true;
  const mark=j===q.answer?'✓ Doğru':j===i?'✗ Seçimin':'';
  if(mark)b.classList.add(j===q.answer?'avYes':'avNo');
  $('avMark'+j).textContent=[mark,q.type===2?o.c[0]:''].filter(Boolean).join(' · ');
 });
 $('avResult').innerHTML=`<div class="avNote"><small>${ok?'Doğru bildin! +10 puan':'Doğru cevap '+ 'ABC'[q.answer]}</small>
 ${stamped?'<p>★ '+city+' damgasını kazandın!</p>':''}
 <h3>${avText(c[0])} · ${city}</h3><p>${avText(c[1])}</p>
 <div class="row">${btn(r.index+1===r.questions.length?(r.study&&ok?'Pasaportu aç →':'Sonucu gör →'):'Sonraki soru →','avNext()','gold')}${btn('Defterim','desk()')}${avLink(c[2],'Bilgi kaynağı')}</div>
 <details><summary>Fotoğraf kaynakları · Boyutlandırılmış WebP</summary>${(q.type===2?q.options:[{c}]).map(o=>'<div>'+avText(o.c[0])+' · '+avCredit(o.c)+'</div>').join('')}</details></div>`;
 $('avResult').querySelector('button').focus({preventScroll:true});
 $('avResult').scrollIntoView({block:'nearest'});
}
function avNext(){
 const r=avRun;
 if(!r||!r.locked||r.index>=r.questions.length)return;
 if(r.study&&r.correct){r.locked=false;return passport();}
 if(++r.index<r.questions.length)return avQuestion();
 avFrame(`<div class="avEnd"><small>${r.missed.length?'TUR TAMAMLANDI':'★ HEPSİ DOĞRU ★'}</small>
 <h2 id="avTitle" tabindex="-1">${r.correct*10} / ${r.questions.length*10} puan</h2>
 <p>${r.questions.length} sorudan ${r.correct} tanesini doğru bildin.</p>
 <div class="row">${r.missed.length?btn('Kaçırdıklarımı tekrar dene','avRetry()','gold'):''}${btn('Yeni tur','avStart('+r.mode+')')}${btn('Oyun türünü değiştir','avMenu()')}</div></div>`);
}
function avRetry(){
 avStart(avRun.mode,shuffle(avRun.missed).map(q=>{
  const options=shuffle(q.options);
  return {options,type:q.type,answer:options.indexOf(q.options[q.answer])};
 }));
}
