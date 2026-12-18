const salons=['okcu','malazgirt','destan-avi','gemiler','nusret','studyo','atolye'];
const salonNames=["Mete Han’ın Okçuları","Malazgirt Taktiği","Destan Avı","Gemiler Karadan","Nusret’in Gecesi","Kahraman Stüdyosu","Öykü Atölyesi"];
function picture(i){
 return `<span class="resim" aria-hidden="true" style="--sheet:var(--${['destan','tarih','oyun'][Math.floor(i/6)]});--px:${i%2*100}%;--py:${Math.floor((i%6)/2)*50}%"></span>`;
}
function gallery(){
 show(`<small>OYUN MEYDANI · 6 OYUN</small><h2>Bir macera seç</h2><p id="profileName" style="color:#ffd181"></p><p>Stüdyoda bir kahraman ve bir yoldaş seç. Ardından Destan Avı’nda birlikte yola çıkın.</p><div class="grid arcade">${salons.slice(0,5).map((name,i)=>btn(picture(i+12)+'<small>'+['Refleks','Strateji','Bilgi yarışması','Bulmaca','Dikkat'][i]+'</small><b>'+salonNames[i]+'</b><span class="desc">'+'Oyna →'+'</span>','openPlay('+i+')','kitapKapak')).join('')}${btn('<img class="resim avCover" alt="" src="'+avPhoto(historic[3][0])+'"><small>Fotoğraf yarışması</small><b>Tarihî Eser Avcısı</b><span class="desc">Oyna →</span>','avMenu()','kitapKapak')}${btn(picture(17)+'<small>Tasarım</small><b>Kahraman Stüdyosu</b><span class="desc">Kahramanını seç →</span>','openPlay(5)','kitapKapak')}</div><div class="row">${btn('Müze dedektifi','hunt()')}${btn('Taştaki sesler','letters()')}${btn('Obam','camp()')}</div>`,true);
 DDProfile.label($('profileName'));
}
function openPlay(i){
 if(!salons[i])return;
 if(!window.offlinePage){location.href='../pages/'+salons[i]+'.html';return}
 show('<iframe id="stage" title="'+salonNames[i]+'" style="width:100%;height:85vh;border:0;border-radius:16px;background:#0b0d1a"></iframe>',true);
 $('stage').srcdoc=window.offlinePage(i);
}
