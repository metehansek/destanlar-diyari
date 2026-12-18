// Bulunamazsa eski vektör çizimleri kullanılabilir.
window.DDArt=(()=>{
 const sprite=new Image(),land=new Image();
 sprite.src='../kesif/kahraman.webp';land.src='../kesif/vadi.webp';
 const boxes=[[3,5,326,350],[378,4,310,352],[728,4,348,352],[1170,6,226,350],
 [1,400,357,268],[365,364,351,305],[725,371,351,303],[1096,368,349,323],
 [1,686,329,390],[336,695,371,375],[709,694,367,377],[1084,692,364,385]];
 function draw(g,id,x,y,h,flip=false){
  if(!sprite.naturalWidth||!boxes[id])return false;
  const [a,b,w,r]=boxes[id],width=h*w/r;
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);
  g.drawImage(sprite,a,b,w,r,-width/2,-h,width,h);g.restore();return true;
 }
 function valley(g,w,h){
  if(!land.naturalWidth)return false;
  const sw=Math.min(land.naturalWidth,land.naturalHeight*w/h);
  g.drawImage(land,(land.naturalWidth-sw)/2,0,sw,land.naturalHeight,0,0,w,h);return true;
 }
 const hero=k=>({hatun:1,saman:2})[k?.sinif]??0;
 const pet=k=>({kartal:5,at:6})[k?.yoldas]??4;
 const classic=()=>window.DDProfile?DDProfile.read('dd_klasik')===true:DD.oku('dd_klasik',false);
 return {draw,valley,hero,pet,classic,sprite,land};
})();
