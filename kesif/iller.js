const provinces=[["Adana",37,35.321],["Adıyaman",37.765,38.279],["Afyonkarahisar",38.757,30.54],["Ağrı",39.627,43.022],["Aksaray",38.369,34.037],["Amasya",40.65,35.835],["Ankara",39.933,32.86],["Antalya",36.884,30.706],["Ardahan",41.11,42.702],["Artvin",41.183,41.818],["Aydın",37.856,27.842],["Balıkesir",39.648,27.883],["Bartın",41.581,32.461],["Batman",37.881,41.135],["Bayburt",40.255,40.225],["Bilecik",40.057,30.067],["Bingöl",38.885,40.498],["Bitlis",38.394,42.123],["Bolu",40.735,31.607],["Burdur",37.72,30.29],["Bursa",40.186,29.06],["Çanakkale",40.155,26.414],["Çankırı",40.601,33.613],["Çorum",40.551,34.956],["Denizli",37.777,29.086],["Diyarbakır",37.914,40.231],["Düzce",40.84,31.16],["Edirne",41.682,26.562],["Elazığ",38.681,39.226],["Erzincan",39.75,39.5],["Erzurum",39.9,41.27],["Eskişehir",39.777,30.521],["Gaziantep",37.066,37.383],["Giresun",40.913,38.39],["Gümüşhane",40.439,39.509],["Hakkâri",37.575,43.74],["Hatay",36.202,36.161],["Iğdır",39.888,44.005],["Isparta",37.765,30.557],["İstanbul",41.012,28.965],["İzmir",38.419,27.129],["Kahramanmaraş",37.575,36.922],["Karabük",41.206,32.62],["Karaman",37.176,33.229],["Kars",40.617,43.1],["Kastamonu",41.389,33.783],["Kayseri",38.731,35.479],["Kırıkkale",39.847,33.515],["Kırklareli",41.733,27.217],["Kırşehir",39.142,34.171],["Kilis",36.718,37.121],["Kocaeli",40.765,29.94],["Konya",37.867,32.483],["Kütahya",39.42,29.985],["Malatya",38.355,38.309],["Manisa",38.619,27.429],["Mardin",37.321,40.724],["Mersin",36.8,34.633],["Muğla",37.215,28.364],["Muş",38.946,41.754],["Nevşehir",38.694,34.686],["Niğde",37.967,34.683],["Ordu",40.984,37.876],["Osmaniye",37.213,36.176],["Rize",41.02,40.523],["Sakarya",40.777,30.403],["Samsun",41.293,36.331],["Siirt",37.933,41.95],["Sinop",42.026,35.153],["Sivas",39.748,37.018],["Şanlıurfa",37.159,38.797],["Şırnak",37.419,42.492],["Tekirdağ",40.983,27.517],["Tokat",40.317,36.55],["Trabzon",41.001,39.718],["Tunceli",39.307,39.439],["Uşak",38.682,29.408],["Van",38.5,43.38],["Yalova",40.65,29.267],["Yozgat",39.818,34.815],["Zonguldak",41.456,31.799]];
function provinceTabs(active){
 return '<div class="row mapTabs">'+btn('Zaman yolculuğu','atlas(0)',active?'':'gold')+btn('İller','iller()',active?'gold':'')+'</div>';
}
const cityPoints=provinces.map(([name,n,lon])=>{
 const [west,lat,width,c]=geo[1].bounds;
 return {name,x:(lon-west)*900/width,y:220-(n-lat)*900/width/c};
});
function iller(){
 const {land,focus}=geo[1];
 show(`<div class="wide">${provinceTabs(true)}<small>TÜRKİYE · 81 İL · ${historic.flat().length} TARİH KARTI</small>
 <h2>İllerin tarihini keşfet</h2>
 <div class="monumentSearch"><label for="monumentQuery">İl veya eser ara</label>
 <input id="monumentQuery" type="search" placeholder="Örneğin Gümüşhane" autocomplete="off" maxlength="60" oninput="findMonuments(this.value)">
 <div id="monumentHits" aria-live="polite"></div></div>
 <div class="row"><span class="muted">Bir ile ya da merkeze dokun. Tarihî eserleri haritanın altında gör.</span>
 <button onclick="cityZoom(1)" aria-label="Yakınlaştır">＋</button><button onclick="cityZoom(-1)" aria-label="Uzaklaştır">−</button>
 <button onclick="cityZoom(0)">Tüm harita</button></div>
 <div class="cityView" id="cityView"><div id="cityMap" onclick="cityClick(event)">
 <svg viewBox="0 0 900 440" aria-hidden="true"><defs><linearGradient id="soil" x2=".35" y2="1"><stop stop-color="#ffe5aa"/><stop offset="1" stop-color="#ce955b"/></linearGradient></defs>
 <path d="${land}" fill="#35626b" fill-rule="evenodd" stroke="#173950"/>${borders.map((d,i)=>`<path d="${d}" id="border${i}" data-city="${i}" class="province" fill-rule="evenodd"/>`).join('')}
 <path d="M842 82l12-40 12 40-12-8z" fill="#fff"/><text x="854" y="35" font-size="20" fill="#fff" text-anchor="middle">K</text></svg>
 ${cityPoints.map(({name,x,y},i)=>`<button type="button" class="cityDot" id="city${i}" style="left:${x/9}%;top:${y/4.4}%" aria-label="${name}" aria-pressed="false" onclick="if(event.detail===0){event.stopPropagation();cityPick(${i})}"></button>`).join('')}
 <div id="cityName" role="status" aria-live="polite"></div></div></div>
 <section id="heritage" aria-live="polite"><p class="muted">Bir il seçtiğinde fotoğraflı tarih kartları burada açılacak.</p></section>
 <details class="refs"><summary>Harita kaynakları</summary><p>İl sınırları yaklaşık ve sadeleştirilmiştir. <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries TUR ADM1, 2021</a> · <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap katkıcıları</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Çevre ülkeler Natural Earth · QGIS. İl merkezleri için <a target="_blank" rel="noopener" href="https://dergipark.org.tr/tr/download/article-file/1254749#page=10">Gazi Üniversitesi dergisi, Tablo 3</a> temel alındı. Bazı konumlar kent merkezine uyarlandı.</p></details></div>`,true);
}
function cityPick(i){
 const point=cityPoints[i],label=$('cityName');
 if(!point)return;
 const previous=$('cityMap').querySelector('[aria-pressed="true"]');
 if(previous){
 previous.setAttribute('aria-pressed','false');
 $('border'+previous.id.slice(4)).setAttribute('class','province');
 }
 $('border'+i).setAttribute('class','province selected');
 if(previous!==$('city'+i))showHeritage(i);
 const b=$('city'+i);b.setAttribute('aria-pressed','true');
 label.textContent=point.name;
 label.className='';void label.offsetWidth;label.className='pop';
 const view=$('cityView'),map=$('cityMap');
 const x=point.x*map.clientWidth/900,y=point.y*map.clientHeight/440;
 const half=label.offsetWidth/2+5;
 const left=Math.max(0,Math.min(map.clientWidth-view.clientWidth,x-view.clientWidth/2));
 if(x-half<view.scrollLeft||x+half>view.scrollLeft+view.clientWidth)view.scrollLeft=left;
 if(y-58<view.scrollTop||y+15>view.scrollTop+view.clientHeight)view.scrollTop=Math.max(0,y-view.clientHeight/2);
 label.style.left='clamp('+half+'px,'+point.x/9+'%,calc(100% - '+half+'px))';
 label.style.top=point.y/4.4+'%';
 label.classList.toggle('below',y-view.scrollTop<58);
}
function cityClick(e){
 const region=e.target?.dataset?.city;
 if(region!==undefined)return cityPick(Number(region));
 const box=$('cityMap').getBoundingClientRect();
 let best=17,index=-1;
 cityPoints.forEach(({x,y},i)=>{
  const d=Math.hypot(e.clientX-box.left-x*box.width/900,e.clientY-box.top-y*box.height/440);
  if(d<best){best=d;index=i}
 });
 if(index>=0)cityPick(index);
}
function cityZoom(step){
 const view=$('cityView'),m=$('cityMap'),old=m.clientWidth;
 const x=(view.scrollLeft+view.clientWidth/2)/old,y=(view.scrollTop+view.clientHeight/2)/m.clientHeight;
 m.style.width=step?Math.max(view.clientWidth,Math.min(2800,old*(step>0?1.6:1/1.6)))+'px':'100%';
 view.scrollLeft=step?x*m.clientWidth-view.clientWidth/2:0;
 view.scrollTop=step?y*m.clientHeight-view.clientHeight/2:0;
 const b=m.querySelector('[aria-pressed="true"]');
 if(b&&step)cityPick(Number(b.id.slice(4)));
 else if(b){$('border'+b.id.slice(4)).setAttribute('class','province');b.setAttribute('aria-pressed','false');$('cityName').textContent='';$('heritage').textContent='Bir il seçerek yeniden keşfet.'}
}
function showHeritage(i){
 seen('visited',i);
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const province=cityPoints[i].name;
 $('heritage').innerHTML=`<div class="heritageHead"><div><small>TARİH DEFTERİ · ${historic[i].length} KART</small><h2>${province} · Seçili eserler</h2></div><button onclick="document.getElementById('city${i}').focus();document.getElementById('cityView').scrollIntoView({block:'center'})">↑ Haritaya dön</button></div>
 <div class="row">${btn(notebook().stamps.includes(i)?'★ Damga alındı · Yeniden oyna':'Damga sorusunu çöz','photoStudy('+i+','+Math.floor(Math.random()*historic[i].length)+',1)','gold')}${btn('Pasaport','passport()')}</div>
 ${historic[i].map(([title,story,url,img,author,license,terms,source],j)=>`<article class="monument" id="heritageCard${j}" tabindex="-1">
 <figure><a href="${escape(source)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(title)} fotoğrafının kaynağını aç"><img loading="lazy" decoding="async" alt="${province} · ${escape(title)}" src="${img.startsWith('foto/')?'../'+img:img}"></a>
 <figcaption>${escape(author)} · <a href="${escape(terms||source)}" target="_blank" rel="noopener noreferrer">${escape(license)}</a> · Wikimedia Commons · WebP, boyutlandırıldı</figcaption></figure>
 <div><h3>${escape(title)}</h3><p>${escape(story)}</p><a target="_blank" rel="noopener noreferrer" href="${escape(url)}">Kaynağı incele ↗</a></div></article>`).join('')}`;
}

function findMonuments(query){
 const fold=s=>s.toLocaleLowerCase('tr-TR').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const hits=$('monumentHits'),q=fold(query.trim());
 if(!q){hits.innerHTML='';return}
 const matches=[];
 historic.forEach((cards,i)=>cards.forEach(([title],j)=>{
  const name=cityPoints[i].name+' · '+title;
  if(fold(name).includes(q))matches.push(`<button type="button" onclick="visitMonument(${i},${j})">${name.replaceAll('&','&amp;').replaceAll('<','&lt;')}</button>`);
 }));
 hits.innerHTML=matches.length?'<p>'+matches.length+' kart bulundu</p>'+matches.join(''):'<p>Kart bulunamadı. Daha kısa bir ad dene.</p>';
 hits.scrollTop=0;
}
function visitMonument(i,j){
 cityPick(i);
 const card=$('heritageCard'+j);
 card.focus({preventScroll:true});
 card.scrollIntoView({block:'center'});
}
