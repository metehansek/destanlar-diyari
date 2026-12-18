/* ===== Kahraman Stüdyosu =====
   Kendi destan kahramanını tasarla. Her şey yalnızca bu tarayıcıda (localStorage) saklanır; fotoğraf ya da kişisel bilgi istenmez. */
(function () {
  'use strict';
  const W = 480, H = 520, ANAHTAR = 'dd_kahraman';
  const SECENEK = {
    sinif:  [['alp', '⚔️ Alp'], ['saman', '🔮 Şaman'], ['hatun', '👑 Hatun']],
    ten:    ['#f6d3b3', '#e8b98f', '#c98f63', '#9a6641', '#6e452b'],
    sac:    ['#2a1a10', '#5b3a1c', '#9c6b30', '#d8b45a', '#b53a2a', '#c9c9d4'],
    tunik:  ['#2f80ed', '#1fa6a6', '#27ae60', '#8e44ad', '#e67e22', '#c0392b', '#34495e'],
    bork:   ['#c0392b', '#f1c40f', '#ecf0f1', '#2c3e50', '#16a085', '#8e44ad'],
    yoldas: [['kurt', '🐺 Bozkurt'], ['kartal', '🦅 Kartal'], ['at', '🐎 At']],
    sancak: ['#12b5b5', '#e74c3c', '#f1c40f', '#9b59b6', '#2ecc71', '#ecf0f1'],
  };
  const SINIF_BILGI = {
    alp: 'Alp: cesur savaşçı. Yayı ve kılıcıyla halkını korur.',
    saman: 'Şaman (Kam): bilge ve şifacı. Gök ile yer arasında haberci sayılır.',
    hatun: 'Hatun: güçlü yönetici. Kurultayda söz sahibidir, ordunun ve halkın dayanağıdır.',
  };
  const VARSAYILAN = { ad: 'Börte', sinif: 'alp', ten: 1, sac: 1, tunik: 0, bork: 0, yoldas: 'kurt', sancak: 0 };

  function temizle(k) { // dışarıdan/localStorage'dan gelen veriyi doğrula
    const r = Object.assign({}, VARSAYILAN), g = k && typeof k === 'object' ? k : {};
    const idx = (v, n, d) => (Number.isInteger(v) && v >= 0 && v < n ? v : d);
    r.ad = typeof g.ad === 'string' ? g.ad.replace(/[^\p{L}\p{N} '’-]/gu, '').slice(0, 16).trim() || VARSAYILAN.ad : VARSAYILAN.ad;
    r.sinif = SECENEK.sinif.some((x) => x[0] === g.sinif) ? g.sinif : r.sinif;
    r.yoldas = SECENEK.yoldas.some((x) => x[0] === g.yoldas) ? g.yoldas : r.yoldas;
    ['ten', 'sac', 'tunik', 'bork', 'sancak'].forEach((a) => { r[a] = idx(g[a], SECENEK[a].length, VARSAYILAN[a]); });
    return r;
  }
  function yukle() { try { return temizle(DDProfile.read(ANAHTAR)); } catch (e) { return temizle(null); } }
  function kaydet(k) { try { return DDProfile.write(ANAHTAR,temizle(k)); } catch (e) { return false; } }

  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

  function yoldasCiz(c, k, x, y, t) {
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 2, 44, 8, 0, 0, 7); c.fill();
    if (k.yoldas === 'kurt') {
      const g = '#9ba3ad'; c.strokeStyle = '#6d747d'; c.lineWidth = 6; c.lineCap = 'round';
      [[-26, 0], [-14, 3], [16, 0], [28, 3]].forEach((p, i) => { c.beginPath(); c.moveTo(p[0], -22); c.lineTo(p[0] + Math.sin(t * 2 + i) * 2, p[1]); c.stroke(); });
      c.fillStyle = g; c.beginPath(); c.ellipse(0, -30, 38, 16, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(40, -38, 15, 11, 0.2, 0, 7); c.fill();
      c.beginPath(); c.moveTo(34, -47); c.lineTo(37, -62); c.lineTo(45, -48); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(50, -40); c.lineTo(64, -34); c.lineTo(50, -32); c.closePath(); c.fill();
      c.strokeStyle = g; c.lineWidth = 9; c.beginPath(); c.moveTo(-36, -32); c.quadraticCurveTo(-58, -42 + Math.sin(t * 3) * 4, -62, -22); c.stroke();
      c.fillStyle = '#ffd54a'; c.beginPath(); c.arc(43, -41, 2.4, 0, 7); c.fill();
    } else if (k.yoldas === 'kartal') {
      const fl = Math.sin(t * 4) * 10 - 22;
      c.fillStyle = '#6b4a2a'; c.beginPath(); c.ellipse(0, -40 + Math.sin(t * 3) * 3, 20, 28, 0.3, 0, 7); c.fill();
      c.fillStyle = '#4e351c'; c.beginPath(); c.moveTo(-6, -54); c.quadraticCurveTo(-60, -80 + fl, -64, -30); c.quadraticCurveTo(-30, -48, -6, -30); c.fill();
      c.fillStyle = '#f2f2f2'; c.beginPath(); c.arc(14, -66 + Math.sin(t * 3) * 3, 11, 0, 7); c.fill();
      c.fillStyle = '#f1c40f'; c.beginPath(); c.moveTo(22, -66); c.lineTo(36, -61); c.lineTo(22, -58); c.closePath(); c.fill();
      c.fillStyle = '#222'; c.beginPath(); c.arc(17, -68, 2, 0, 7); c.fill();
    } else {
      c.strokeStyle = '#5b3a1c'; c.lineWidth = 7; c.lineCap = 'round';
      [[-30, 0], [-18, 3], [20, 0], [32, 3]].forEach((p, i) => { c.beginPath(); c.moveTo(p[0], -30); c.lineTo(p[0] + Math.sin(t * 2 + i) * 2, p[1]); c.stroke(); });
      c.fillStyle = '#8b5a2b'; c.beginPath(); c.ellipse(0, -42, 42, 19, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(42, -62, 11, 18, 0.5, 0, 7); c.fill();
      c.fillStyle = '#3a2412'; c.beginPath(); c.moveTo(34, -78); c.quadraticCurveTo(24, -52, 30, -38); c.lineTo(36, -42); c.closePath(); c.fill();
      c.strokeStyle = '#3a2412'; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, -46); c.quadraticCurveTo(-60, -40 + Math.sin(t * 3) * 4, -58, -18); c.stroke();
    }
    c.restore();
  }

  // (x,y) = kahramanın ayak altı
  function ciz(c, x, y, kr, t, olcek) {
    const k = temizle(kr), s = olcek || 1, nefes = Math.sin(t * 2.2) * 1.5;
    c.save(); c.translate(x, y); c.scale(s, s);
    const tunik = SECENEK.tunik[k.tunik], bork = SECENEK.bork[k.bork], ten = SECENEK.ten[k.ten], sac = SECENEK.sac[k.sac];
    c.lineCap = 'round';
    yoldasCiz(c, k, -95, 0, t);
    // sancak
    c.strokeStyle = '#6b4a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(95, 0); c.lineTo(95, -190); c.stroke();
    c.fillStyle = SECENEK.sancak[k.sancak]; c.beginPath(); c.moveTo(95, -190);
    for (let i = 0; i <= 8; i++) c.lineTo(95 + 52 * i / 8, -190 + Math.sin(t * 5 + i * .8) * 4);
    for (let i = 8; i >= 0; i--) c.lineTo(95 + 52 * i / 8, -150 + Math.sin(t * 5 + i * .8) * 4);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 3, 38, 9, 0, 0, 7); c.fill();
    // bacak + çizme
    c.strokeStyle = '#3b2a1a'; c.lineWidth = 13; c.beginPath(); c.moveTo(-10, -62); c.lineTo(-10, -4); c.moveTo(10, -62); c.lineTo(10, -4); c.stroke();
    c.fillStyle = '#2a1a10'; rr(c, -19, -9, 17, 9, 4); c.fill(); rr(c, 2, -9, 17, 9, 4); c.fill();
    c.translate(0, nefes * 0.4);
    // gövde / kıyafet
    if (k.sinif === 'hatun') { c.fillStyle = tunik; c.beginPath(); c.moveTo(-22, -125); c.lineTo(22, -125); c.lineTo(34, -22); c.lineTo(-34, -22); c.closePath(); c.fill(); }
    else if (k.sinif === 'saman') { c.fillStyle = tunik; c.beginPath(); c.moveTo(-24, -125); c.lineTo(24, -125); c.lineTo(30, -26); c.lineTo(-30, -26); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-20 + i * 10, -34, 2.2, 0, 7); c.fill(); } }
    else { c.fillStyle = tunik; rr(c, -24, -126, 48, 70, 12); c.fill(); }
    c.fillStyle = '#e0b24a'; c.fillRect(-24, -86, 48, 6); c.fillStyle = '#fff3'; c.fillRect(-3, -126, 6, 40);
    // kollar
    c.strokeStyle = ten; c.lineWidth = 10; c.beginPath(); c.moveTo(-23, -116); c.lineTo(-33, -86); c.stroke();
    if (k.sinif === 'saman') { c.beginPath(); c.moveTo(23, -116); c.lineTo(38, -128 - Math.sin(t * 2) * 3); c.stroke(); }
    else { c.beginPath(); c.moveTo(23, -116); c.lineTo(40, -98); c.stroke(); }
    // elde tutulan
    if (k.sinif === 'alp') { // yay
      c.strokeStyle = '#6b3f1d'; c.lineWidth = 4; c.beginPath(); c.arc(40, -98, 34, -1.2, 1.2); c.stroke();
      c.strokeStyle = '#eee'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(40 + 34 * Math.cos(-1.2), -98 + 34 * Math.sin(-1.2)); c.lineTo(40 + 34 * Math.cos(1.2), -98 + 34 * Math.sin(1.2)); c.stroke();
    } else if (k.sinif === 'saman') { // asa + kopuz ışığı
      c.strokeStyle = '#6b4a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(38, -128); c.lineTo(38, 0); c.stroke();
      c.fillStyle = '#ffe066'; c.beginPath(); c.arc(38, -138, 8 + Math.sin(t * 4), 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,224,102,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(38, -138, 15 + Math.sin(t * 4) * 2, 0, 7); c.stroke();
    } else { // hatun: asa-sancak
      c.fillStyle = '#e0b24a'; c.beginPath(); c.arc(46, -98, 9, 0, 7); c.fill(); c.strokeStyle = '#e0b24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(46, -90); c.lineTo(46, -40); c.stroke();
    }
    // baş
    c.fillStyle = sac;
    if (k.sinif === 'hatun') { c.beginPath(); c.ellipse(-17, -118, 7, 22, 0.12, 0, 7); c.fill(); c.beginPath(); c.ellipse(17, -118, 7, 22, -0.12, 0, 7); c.fill(); }
    c.fillStyle = ten; c.beginPath(); c.arc(0, -146, 19, 0, 7); c.fill();
    c.fillStyle = sac; c.beginPath(); c.arc(0, -152, 19, Math.PI, 0); c.fill();
    c.fillStyle = '#222'; c.beginPath(); c.arc(7, -146, 2.4, 0, 7); c.arc(-7, -146, 2.4, 0, 7); c.fill();
    c.strokeStyle = '#a34a3a'; c.lineWidth = 2; c.beginPath(); c.arc(0, -140, 6, 0.2, Math.PI - 0.2); c.stroke();
    // başlık
    c.fillStyle = bork;
    if (k.sinif === 'alp') { c.beginPath(); c.moveTo(-20, -156); c.quadraticCurveTo(0, -196, 20, -156); c.closePath(); c.fill(); c.fillStyle = '#e0b24a'; c.fillRect(-20, -158, 40, 4); }
    else if (k.sinif === 'saman') { c.beginPath(); c.moveTo(-21, -156); c.lineTo(0, -190); c.lineTo(21, -156); c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-5 + i * 5, -158); c.lineTo(-5 + i * 5 + Math.sin(t * 3 + i) * 3, -178); c.stroke(); } }
    else { rr(c, -19, -172, 38, 20, 8); c.fill(); c.fillStyle = '#e0b24a'; c.beginPath(); c.arc(0, -176, 5, 0, 7); c.fill(); }
    c.restore();
  }

  window.DDKahraman = { SECENEK, SINIF_BILGI, yukle, kaydet, temizle, ciz, ANAHTAR };

  /* ----- Stüdyo sayfası (yalnızca canvas varsa) ----- */
  const cv = document.getElementById('kahramanCanvas'); if (!cv) return;
  const ctx = DD.canvasKur(cv, W, H);
  const $ = (id) => document.getElementById(id);
  let k = yukle(), t = 0, kayitli = JSON.stringify(k), mesaj = 0;

  let klasik=DDArt.classic();
  function gorselSec(){
    $('artSwitch').textContent=klasik?'Resimli görünüme geç':'Klasik renkleri düzenle';
    for(const field of ['ten','sac','tunik','bork','sancak'])$(field+'Sec').closest('.grup').hidden=!klasik;
  }
  $('artSwitch').onclick=()=>{klasik=!klasik;DDProfile.write('dd_klasik',klasik);gorselSec();autoSave()};
  gorselSec();
  function portre(g){
    if(klasik||!DDArt.sprite.naturalWidth||!DDArt.valley(g,W,H))return false;
    const shade=g.createLinearGradient(0,0,0,160);
    shade.addColorStop(0,'#08152bf2');shade.addColorStop(1,'#08152b00');g.fillStyle=shade;g.fillRect(0,0,W,160);
    DD.Cizim.golge(g,288,443,100,13);
    DDArt.draw(g,DDArt.hero(k),288,448,305);
    DDArt.draw(g,DDArt.pet(k),109,k.yoldas==='kartal'?224:465,k.yoldas==='at'?155:126);
    return true;
  }
  function renkSatiri(kimlik, anahtar) {
    const kap = $(kimlik); kap.innerHTML = '';
    SECENEK[anahtar].forEach((r, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'renk-dugme'; b.style.background = r;
      b.setAttribute('aria-label', anahtar + ' ' + (i + 1)); b.setAttribute('aria-pressed', k[anahtar] === i);
      b.addEventListener('click', () => { k[anahtar] = i; arayuz(); });
      kap.appendChild(b);
    });
  }
  function secimSatiri(kimlik, anahtar) {
    const kap = $(kimlik); kap.innerHTML = '';
    SECENEK[anahtar].forEach((o) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sec-dugme'; b.textContent = o[1]; b.setAttribute('aria-pressed', k[anahtar] === o[0]);
      b.addEventListener('click', () => { k[anahtar] = o[0]; arayuz(); });
      kap.appendChild(b);
    });
  }
  function autoSave(){
    const raw=JSON.stringify(k);
    if(raw!==kayitli){kaydet(k);kayitli=raw}
    $('kayitDurum').textContent=DDProfile.temporary()?(window.parent!==window?'Yalnızca bu sekmede saklanıyor.':'Kayıt kapalı. Sayfadan çıkınca değişiklikler kaybolabilir.'):'✓ Otomatik kayıt açık';
  }
  function arayuz() {
    secimSatiri('sinifSec', 'sinif'); secimSatiri('yoldasSec', 'yoldas');
    ['ten', 'sac', 'tunik', 'bork', 'sancak'].forEach((a) => renkSatiri(a + 'Sec', a));
    $('sinifBilgi').textContent = SINIF_BILGI[k.sinif];
    $('kartAd').textContent = k.ad; $('kartSinif').textContent = SECENEK.sinif.find((x) => x[0] === k.sinif)[1];
    $('adGiris').value !== k.ad && ($('adGiris').value = k.ad);
    autoSave();
  }
  $('adGiris').addEventListener('input', (e) => { k.ad = e.target.value.replace(/[^\p{L}\p{N} '’-]/gu, '').slice(0, 16); $('kartAd').textContent = k.ad.trim() || 'Adsız Kahraman';autoSave(); });
  $('adGiris').addEventListener('blur', () => { k.ad = k.ad.trim(); if (!k.ad) k.ad = VARSAYILAN.ad; $('adGiris').value = k.ad; $('kartAd').textContent = k.ad; autoSave(); });
  $('kaydetBtn').addEventListener('click', () => {
    k = temizle(k); if(!kaydet(k)){ autoSave();return; } { kayitli = JSON.stringify(k); DD.rozetVer('kahraman-yaratici') && (mesaj = 1); DD.xpGoster(); }
    $('kayitDurum').textContent = mesaj ? '🏅 Yeni rozet: Kahraman Yaratıcı!' : '✔ Kaydedildi, oyunlarda kullanılacak';
    if (mesaj) { DD.xpEkle(20); DD.xpGoster(); mesaj = 0; } arayuz();
  });
  $('rastgeleBtn').addEventListener('click', () => {
    const r = (n) => Math.floor(Math.random() * n);
    k.sinif = SECENEK.sinif[r(3)][0]; k.yoldas = SECENEK.yoldas[r(3)][0];
    ['ten', 'sac', 'tunik', 'bork', 'sancak'].forEach((a) => { k[a] = r(SECENEK[a].length); }); arayuz();
  });
  $('indirBtn').addEventListener('click', () => {
    const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; const g = c.getContext('2d'); g.scale(2, 2);
    g.fillStyle = '#12162e'; g.fillRect(0, 0, W, H); if(!portre(g)) ciz(g, W / 2, 440, k, 0, 1.45);
    g.fillStyle = '#fbbf24'; g.font = '800 26px Rubik, sans-serif'; g.textAlign = 'center'; g.fillText(k.ad || 'Kahraman', W / 2, 40);
    const a = document.createElement('a'); a.download = 'kahramanim.png'; a.href = c.toDataURL('image/png'); a.click();
  });

  function dongu(ms) {
    t = ms / 1000;
    if(portre(ctx)){requestAnimationFrame(dongu);return}
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2250'); g.addColorStop(1, '#3a2a5e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.5 * Math.abs(Math.sin(t + i))) + ')'; ctx.fillRect((i * 97) % W, (i * 53) % 260, 2, 2); }
    ctx.fillStyle = '#2f5d3a'; ctx.fillRect(0, 440, W, H - 440);
    ciz(ctx, W / 2, 440, k, t, 1.45);
    requestAnimationFrame(dongu);
  }
  window.addEventListener('pageshow',e=>{
    if(e.persisted){k=yukle();kayitli=JSON.stringify(k);klasik=DDArt.classic();gorselSec();arayuz()}
  });
  arayuz(); requestAnimationFrame(dongu); DD.xpGoster();
  window.__studyo = { get k() { return k; } };
})();
