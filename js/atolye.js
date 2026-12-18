(() => {
'use strict';
const $=id=>document.getElementById(id);
const key='dd_oyku_secimler_1';
const groups=[
 ['Kahraman',['Alp','Hatun','Şaman']],
 ['Yol arkadaşı',['Bozkurt','Kartal','Doruk At']],
 ['Vakit',['Sabah','Gün batımı','Gece']],
 ['Ne buldular?',['Kayıp ezgi','Gizemli harita','Minik tohum']],
 ['Nasıl çözdüler?',['İş birliği','Dikkat','Sabır']]
];
const stories=[
 ['Rüzgârın taşıdığı bir ezgi son notasına gelince hep yarıda kalıyordu.',
 'Obadaki herkes bir nota söyledi. Hep birlikte eksik sesi buldular.',
 'Kulak kabartınca derenin şırıltısında son notayı duydular.',
 'Rüzgârın yeniden esmesini beklediler. Bu kez ezgiyi sonuna kadar dinlediler.'],
 ['Bir kayanın dibinde yarısı silinmiş bir harita buldular.',
 'Obanın yaşlıları dağı, çocuklar dereyi çizdi. Harita tamamlandı.',
 'Kâğıdı ışığa tutunca kayıp yolun ince izlerini gördüler.',
 'Sisin dağılmasını beklediler. Karşılarındaki geçit haritadaki boşluğa tam uyuyordu.'],
 ['Bir avuç kuru toprağın içinde küçücük bir tohum buldular.',
 'Biri toprağı hazırladı, öteki su getirdi. Günler sonra ilk yaprak göründü.',
 'Toprağın nerede nemli kaldığına baktılar. Tohum orada filizlendi.',
 'Her gün biraz su verdiler. Haftalar sonra yeşil bir filiz onları selamladı.']
];
const valid=a=>Array.isArray(a)&&a.length===groups.length&&groups.every((g,i)=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<g[1].length);
function read(){
 const rows=DD.oku(key,[]);
 return Array.isArray(rows)?rows.filter(valid).slice(0,12):[];
}
const controls=groups.map(([name,options],i)=>{
 const label=document.createElement('label'),select=document.createElement('select');
 label.textContent=name;select.id='choice'+i;
 options.forEach((text,n)=>select.appendChild(Object.assign(document.createElement('option'),{textContent:text,value:String(n)})));
 select.selectedIndex=0;select.onchange=()=>{show();$('status').textContent=''};
 label.appendChild(select);$('choices').appendChild(label);return select;
});
const current=()=>controls.map(s=>s.selectedIndex);
const title=a=>groups[3][1][a[3]]+' · '+groups[0][1][a[0]]+' ve '+groups[1][1][a[1]];
function show(){
 const a=current();if(!valid(a))return;
 const [hero,pet,time,event,end]=a;
 const [h,p,t]=groups.map((g,i)=>g[1][a[i]]);
 $('title').textContent=title(a);
 $('story').textContent=['Güneş doğarken','Güneş batarken','Ay yükselirken'][time]+' '+h+' ve '+p+' vadide yürüyordu. '+stories[event][0]+' '+stories[event][1+end];
 const cv=$('scene'),g=cv.getContext('2d');
 cv.setAttribute('aria-label',t+' vakti vadide '+h+' ve '+p);
 g.fillStyle='#214465';g.fillRect(0,0,800,460);DDArt.valley(g,800,460);
 g.fillStyle=['#ffe19612','#fb752545','#051447a0'][time];g.fillRect(0,0,800,460);
 if(time===2){g.fillStyle='#fff2cb';g.beginPath();g.arc(635,76,30,0,Math.PI*2);g.fill()}
 DDArt.draw(g,hero,480,430,318);
 DDArt.draw(g,4+pet,226,pet===1?210:437,pet===2?218:175);
}
function choose(a){controls.forEach((s,i)=>s.selectedIndex=a[i]);show();$('status').textContent=''}
function write(rows){
 try{localStorage.setItem(key,JSON.stringify(rows))}
 catch{$('status').textContent='Tarayıcıya kaydedilemedi.';return}
 shelf();return true;
}
function shelf(){
 const rows=read(),box=$('shelf');box.replaceChildren();
 if(!rows.length)box.textContent='Raf boş. İlk öykünü oluştur!';
 rows.forEach(a=>{
  const row=document.createElement('div'),open=document.createElement('button'),del=document.createElement('button');
  open.textContent=title(a)+' · '+groups[2][1][a[2]]+' · '+groups[4][1][a[4]];
  open.onclick=()=>{choose(a);window.scrollTo(0,0)};
  del.textContent='Sil';del.setAttribute('aria-label',open.textContent+' öyküsünü sil');
  del.onclick=()=>{if(confirm('Öykü raftan kaldırılsın mı?')&&write(read().filter(b=>b.join()!==a.join())))$('status').textContent='Raftan kaldırıldı.'};
  row.append(open,del);box.appendChild(row);
 });
}
$('save').onclick=()=>{
 const a=current(),rows=read();if(!valid(a))return;
 if(rows.some(b=>b.join()===a.join())){$('status').textContent='Bu öykü zaten rafta.';return}
 if(rows.length>=12){$('status').textContent='Rafta 12 öykü var. Önce birine yer aç.';return}
 if(write([a,...rows]))$('status').textContent='Öykün bu tarayıcıdaki rafa eklendi.';
};
$('random').onclick=()=>choose(groups.map(g=>Math.floor(Math.random()*g[1].length)));
DDArt.sprite.onload=DDArt.land.onload=show;
show();shelf();
})();
