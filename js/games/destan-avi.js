/* ===== Destan Avı – ekran katmanı =====
   Kahraman (alp) ve Bozkurt koşar; Erlik'in gölgesi peşlerindedir. Doğru cevap kahramanı Destan Ağacı'na yaklaştırır,
   yanlış cevap gölgeyi yaklaştırır. Gölge yetişirse oyun biter; 10 soru sonunda da biter. */
(function () {
  'use strict';
  const W = 960, H = 540, YER = 440, AGAC_X = 860;
  const { Cizim, Parcacik, clamp, lerp } = DD;
  const G = DESTANAVI;
  const cv = document.getElementById('oyunCanvas');
  const alan = document.querySelector('.soru-alan');
  const ctx = DD.canvasKur(cv, W, H);
  const $ = (id) => document.getElementById(id);
  const el = { panel: $('oyunPanel'), kat: $('soruKat'), soru: $('soruMetin'), sec: $('secenekler'), acik: $('aciklama'),
    sonraki: $('sonrakiBtn'), joker: $('jokerBtn'), sure: $('sureBar'), sureYazi: $('sureYazi'), sayac: $('hudSoru'), dogru: $('hudDogru') };

  const ayar = () => G.SEVIYELER[s.seviye];
  const sureSiniri = () => (s.sorular[s.sira].tip === 'sira' ? ayar().sureSira : ayar().sure);
  let seviye = 'orta';
  let secilen = [];                      // sıralama sorusunda seçilen şıklar
  const SONLAR = {
    kagan:     { emoji: '👑', baslik: 'Kağan! Destan Ağacı\'na Ulaştın', xp: 40, metin: 'Neredeyse hiç hata yapmadın. Gölge çok geride kaldı, Destan Ağacı seni ışıkla karşıladı.', rozetler: ['kagan', 'yigit-okcu', 'cirak-alp', 'destan-avcisi'] },
    yigit:     { emoji: '🏹', baslik: 'Yiğit Okçu', xp: 30, metin: 'Destan Ağacı\'na ulaştın ve gölgeyi geride bıraktın. Biraz daha öğrenirsen Kağan olabilirsin.', rozetler: ['yigit-okcu', 'cirak-alp', 'destan-avcisi'] },
    cirak:     { emoji: '🥉', baslik: 'Çırak Alp', xp: 20, metin: 'Zar zor da olsa Destan Ağacı\'na vardın. Hikâyeleri okuyup tekrar dene!', rozetler: ['cirak-alp'] },
    caylak:    { emoji: '🌱', baslik: 'Yolun Başındasın', xp: 10, metin: 'Ağaca vardın ama gölge hep nefesini ensende hissettirdi. Destanları okumak sana güç verir!', rozetler: [] },
    yakalandi: { emoji: '🌑', baslik: 'Gölge Yetişti', xp: 5, metin: 'Erlik\'in gölgesi seni yakaladı! Ama destanlarda kahramanlar yeniden denerdi. Hikâyeleri oku ve tekrar dene.', rozetler: [] },
  };
  const ROZET_AD = { kagan: '🥇 Kağan', 'yigit-okcu': '🥈 Yiğit Okçu', 'cirak-alp': '🥉 Çırak Alp', 'destan-avcisi': '🎯 Destan Avcısı' };

  let kahraman = null; try { if (window.DDKahraman) kahraman = DDKahraman.yukle(); } catch (e) {}
  let s, t = 0, kalan = 20, kilit = false, sonda = false, durum = 'bekle';
  let hero, golge, kurt, sarsinti = 0, zafer = 0;

  const heroX = () => 300 + s.dogru * 42;
  const golgeX = () => heroX() - s.aralik * 82;

  function yeniOyun() {
    s = G.yeni(undefined, seviye); kalan = 20; kilit = false; sonda = false; durum = 'bekle'; zafer = 0; sarsinti = 0;
    hero = { x: heroX(), ziplama: 0, kos: true, yon: 1 };
    golge = { x: golgeX(), ofke: 0 };
    kurt = { x: heroX() - 70, ziplama: 0 };
    Parcacik.temizle();
    soruGoster();
  }

  function soruGoster() {
    const q = s.sorular[s.sira];
    el.kat.textContent = q.kat; el.soru.textContent = q.soru; el.acik.textContent = ''; el.acik.className = 'acik-kutu';
    el.sonraki.classList.add('gizli'); el.sec.innerHTML = '';
    secilen = [];
    el.kat.textContent = q.kat + { secim: '', dy: ' · Doğru mu, yanlış mı?', sira: ' · Sırala: şıklara sırayla dokun' }[q.tip];
    q.sec.forEach((m, i) => {
      const b = document.createElement('button'); b.className = 'secenek'; b.dataset.i = i; b.type = 'button';
      const im = document.createElement('b');
      im.textContent = q.tip === 'secim' ? 'ABCD'[i] : q.tip === 'dy' ? ['✔️', '✖️'][i] : '○';
      b.append(im, ' ' + m);
      b.addEventListener('click', () => (q.tip === 'sira' ? sirala(i) : cevap(i)));
      el.sec.appendChild(b);
    });
    el.joker.textContent=({kartal:"🦅 Kartal İpucu",at:"🐎 At İpucu"})[kahraman?.yoldas]||"🐺 Bozkurt İpucu";
    el.joker.disabled = !s.jokerVar || q.tip !== 'secim';
    kalan = sureSiniri(); kilit = false; durum = 'soru'; hud();
  }
  // Seçili bir şıkka tekrar dokunmak, onu ve sonrakileri geri alır
  function sirala(i) {
    if (kilit) return;
    const yer = secilen.indexOf(i);
    if (yer >= 0) secilen.splice(yer); else secilen.push(i);
    el.sec.querySelectorAll('button').forEach((b) => {
      const n = secilen.indexOf(Number(b.dataset.i));
      b.querySelector('b').textContent = n >= 0 ? (n + 1) + '.' : '○';
      b.classList.toggle('secili', n >= 0);
    });
    if (secilen.length === s.sorular[s.sira].sec.length) cevap(secilen.slice());
  }
  function hud() { el.sayac.textContent = Math.min(s.sira + 1, G.SORU_SAYISI) + '/' + G.SORU_SAYISI; el.dogru.textContent = s.dogru; DD.xpGoster(); }

  function cevap(i) {
    if (kilit || durum !== 'soru') return; kilit = true; durum = 'cevap';
    const r = G.cevapla(s, i); if (r.hata) return;
    const q = s.sorular[s.sira];
    el.sec.querySelectorAll('button').forEach((b) => {
      b.disabled = true; const bi = Number(b.dataset.i);
      if (q.tip === 'sira') {      // doğru sıra numaralarını göster
        b.classList.remove('secili');
        b.querySelector('b').textContent = (q.dogru.indexOf(bi) + 1) + '.';
        b.classList.add(r.dogruMu ? 'dogru' : 'yanlis');
      }
      else if (bi === r.dogruIdx) b.classList.add('dogru'); else if (bi === i) b.classList.add('yanlis');
    });
    el.joker.disabled = true;
    const baslik = r.dogruMu ? '✅ Doğru! ' : (i === -1 ? '⏰ Süre doldu! ' : '❌ Yanlış. ');
    el.acik.textContent = baslik + q.acik; el.acik.className = 'acik-kutu ' + (r.dogruMu ? 'dogru' : 'yanlis');
    if (r.dogruMu) {
      hero.ziplama = 1; kurt.ziplama = 1;
      Parcacik.ekle(heroX(), YER - 40, 14, '#ffe066', 130, 0.7); Parcacik.yaz(heroX(), YER - 120, '+1', '#7cf08a');
    } else {
      sarsinti = 0.5; golge.ofke = 1;
      Parcacik.ekle(golgeX() + 30, YER - 40, 12, '#b07cff', 120, 0.7); Parcacik.yaz(golgeX() + 20, YER - 110, '😈', '#fff');
    }
    hud();
    el.sonraki.textContent = s.bitti ? 'Sonucumu gör' : 'Sonraki Soru ▶';
    el.sonraki.classList.remove('gizli');
    el.acik.tabIndex = -1;
    el.acik.focus();
  }
  el.sonraki.addEventListener('click', () => {
    if (durum !== 'cevap') return;
    if (s.bitti) {
      el.sonraki.classList.add('gizli');
      sonGoster();
      $('tekrarBtn').focus();
      return;
    }
    G.ilerle(s);
    soruGoster();
    el.soru.tabIndex = -1;
    el.soru.focus();
  });
  el.joker.addEventListener('click', () => {
    const e = G.joker(s); if (!e) return;
    e.forEach((i) => { const b = el.sec.querySelector('[data-i="' + i + '"]'); if (b) { b.disabled = true; b.classList.add('elendi'); } });
    el.joker.disabled = true;    // soru başına bir ipucu
    Parcacik.yaz(kurt.x, YER - 90, 'İpucu!', '#7dd3fc');
  });

  function sonGoster() {
    sonda = true; durum = 'son';
    const x = SONLAR[s.son], yeniler = [];
    // Kağan rozeti kolay seviyede verilmez
    x.rozetler.filter((r) => !(s.seviye === 'kolay' && r === 'kagan')).forEach((r) => { if (DD.rozetVer(r)) yeniler.push(ROZET_AD[r]); });
    const puan = s.dogru * 10 + (s.son === 'yakalandi' ? 0 : s.aralik * 5);
    const rk = DD.rekor(s.seviye === 'orta' ? 'destan-avi' : 'destan-avi-' + s.seviye, puan);
    const xp = x.xp + s.dogru * 2 + (s.seviye === 'zor' && s.son !== 'yakalandi' ? 20 : 0); DD.xpEkle(xp);
    el.panel.classList.remove('gizli');
    el.panel.innerHTML = `
      <div class="son-emoji">${x.emoji}</div>
      <h2 class="panel-baslik">${x.baslik}</h2>
      <p class="panel-ince">Seviye: ${ayar().ad}</p>
      <p class="panel-metin">${x.metin}</p>
      <div class="sonuc-izgara">
        <div><b>${s.dogru}</b><small>Doğru</small></div>
        <div><b>${s.yanlis}</b><small>Yanlış</small></div>
        <div><b>${puan}</b><small>Puan</small></div>
        <div><b>${rk.yeni ? puan : rk.eski}</b><small>${rk.yeni ? '🎉 Yeni rekor' : 'Rekor'}</small></div>
      </div>
      <p class="panel-xp">⭐ +${xp} XP${yeniler.map((m) => ' · 🏅 Yeni rozet: ' + m).join('')}</p>
      <div class="panel-butonlar"><button class="btn-ates" id="tekrarBtn">↺ Tekrar Oyna</button><button class="btn-cerceve" id="seviyeBtn" type="button">🎚️ Seviye Değiştir</button><a class="btn-cerceve" href="oyunlar.html">🎮 Oyunlara Dön</a></div>`;
    $('tekrarBtn').addEventListener('click', baslat);
    $('seviyeBtn').addEventListener('click', () => { yeniOyun(); durum = 'bekle'; girisPanel(); });
    hud();
  }

  function baslat() {
    el.panel.classList.add('gizli'); alan.classList.remove('gizli'); yeniOyun();
  }
  function girisPanel() {
    el.panel.classList.remove('gizli'); alan.classList.add('gizli');
    el.panel.innerHTML = `
      <h2 class="panel-baslik">🎯 Destan Avı</h2>
      <p class="panel-metin">Erlik'in gölgesi peşinde! Seviyeni seç:</p>
      <div class="panel-butonlar">
        <button class="btn-ates" type="button" data-seviye="kolay">🌱 Kolay</button>
        <button class="btn-ates" type="button" data-seviye="orta">🏹 Orta</button>
        <button class="btn-ates" type="button" data-seviye="zor">🔥 Zor</button>
      </div>
      <ul class="panel-liste">
        <li>🌱 Kolay: 30 saniye, sıralama yok, 2 ipucu</li>
        <li>🏹 Orta: 20 saniye, her tür soru, 1 ipucu</li>
        <li>🔥 Zor: 15 saniye, daha çok sıralama, gölge yakın</li>
        <li>✅ Doğru cevap kahramanı koşturur, ❌ yanlış cevap gölgeyi yaklaştırır</li>
      </ul>`;
    el.panel.querySelectorAll('[data-seviye]').forEach((b) =>
      b.addEventListener('click', () => { seviye = b.dataset.seviye; baslat(); }));
  }

  /* ---------- Güncelle ---------- */
  function adim(dt) {
    t += dt; Parcacik.guncelle(dt);
    if (durum === 'soru' && !kilit && el.panel.classList.contains('gizli')) {
      kalan -= dt;
      if (kalan <= 0) { kalan = 0; cevap(-1); }
    }
    el.sure.style.width = (kalan / sureSiniri() * 100) + '%';
    el.sure.style.background = kalan < 6 ? '#ef4444' : '#fbbf24';
    el.sureYazi.textContent = Math.ceil(kalan);
    const hz = Math.min(1, dt * 2.2);
    const bitisAgac = sonda && s.son !== 'yakalandi';
    hero.x += ((bitisAgac ? AGAC_X - 70 : heroX()) - hero.x) * hz;
    kurt.x += ((bitisAgac ? AGAC_X - 120 : heroX() - 75) - kurt.x) * hz;
    let gh = golgeX();
    if (s.son === 'yakalandi' && s.cevaplandi) gh = heroX() - 10;
    golge.x += (gh - golge.x) * Math.min(1, dt * (s.son === 'yakalandi' ? 3 : 2));
    golge.ofke = Math.max(0, golge.ofke - dt);
    hero.ziplama = Math.max(0, hero.ziplama - dt * 1.6); kurt.ziplama = Math.max(0, kurt.ziplama - dt * 1.6);
    sarsinti = Math.max(0, sarsinti - dt);
    hero.kos = Math.abs(hero.x - (bitisAgac ? AGAC_X - 70 : heroX())) > 3 || (s.son === 'yakalandi' && s.cevaplandi);
    if (sonda && s.son !== 'yakalandi') zafer += dt;
  }

  /* ---------- Çizim ---------- */
  const klasik=DDArt.classic();
  function ciz() {
    ctx.save();
    if (sarsinti > 0) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6);
    const tema = s && s.sira >= 7 ? 'aksam' : 'gunduz';
    if(!DDArt.valley(ctx,W,H)){
    Cizim.gokyuzu(ctx, W, H, t, tema);
    // uzak dağlar
    ctx.fillStyle = tema === 'aksam' ? '#4b3a6e' : '#6f8fb8';
    ctx.beginPath(); ctx.moveTo(0, YER - 20);
    for (let x = 0; x <= W; x += 60) ctx.lineTo(x, YER - 90 - Math.abs(Math.sin(x * 0.011 + 1)) * 90);
    ctx.lineTo(W, YER - 20); ctx.closePath(); ctx.fill();
    Cizim.zemin(ctx, W, YER - 6, H, t, tema);
    }else if(tema==='aksam'){ctx.fillStyle='#37255155';ctx.fillRect(0,0,W,H)}
    // yol izi
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 3; ctx.setLineDash([26, 22]);
    ctx.lineDashOffset = -t * 90; ctx.beginPath(); ctx.moveTo(0, YER + 38); ctx.lineTo(W, YER + 38); ctx.stroke(); ctx.setLineDash([]);
    // ağaç (ışık, ulaşıldığında parlar)
    if(!klasik&&DDArt.sprite.naturalWidth){
      ctx.save();
      if(s.dogru>=7||zafer>0){ctx.shadowBlur=24;ctx.shadowColor='#ffe771'}
      DDArt.draw(ctx,11,AGAC_X,YER+6,193);ctx.restore();
      DDArt.draw(ctx,7,golge.x,YER+Math.sin(t*4)*5,81+golge.ofke*14);
      const pet=DDArt.pet(kahraman),lift=z=>Math.sin(clamp(z,0,1)*Math.PI);
      Cizim.golge(ctx,hero.x,YER+6,30,6);
      DDArt.draw(ctx,DDArt.hero(kahraman),hero.x,YER+6-lift(hero.ziplama)*60,105);
      DDArt.draw(ctx,pet,kurt.x,YER+13-lift(kurt.ziplama)*50-(pet===5?98:0),pet===6?76:59);
    }else{
    Cizim.agac(ctx, AGAC_X, YER + 4, { olcek: 1.05, t, isik: zafer > 0 || (s.dogru >= 7) });
    // gölge (NPC)
    const gy = YER + 2 + Math.sin(t * 4) * 4;
    ctx.globalAlpha = 0.95; Cizim.hayalet(ctx, golge.x, gy, { olcek: 1 + golge.ofke * 0.25, t }); ctx.globalAlpha = 1;
    // Bozkurt
    if(!klasik||!kahraman)Cizim.kurt(ctx, kurt.x, YER + 8 - Math.sin(clamp(kurt.ziplama, 0, 1) * Math.PI) * 50, { olcek: 0.85, yon: 1, t, kos: hero.kos });
    // kahraman
    if(klasik&&kahraman)DDKahraman.ciz(ctx,hero.x,YER+6-Math.sin(clamp(hero.ziplama,0,1)*Math.PI)*60,kahraman,t,.46);
    else Cizim.alp(ctx, hero.x, YER + 6 - Math.sin(clamp(hero.ziplama, 0, 1) * Math.PI) * 60, { olcek: 1.35, yon: 1, t, kos: hero.kos, yay: true, tunik: kahraman ? DDKahraman.SECENEK.tunik[kahraman.tunik] : undefined, bork: kahraman ? DDKahraman.SECENEK.bork[kahraman.bork] : undefined });
    }
    // ilerleme noktaları
    for (let i = 0; i < G.SORU_SAYISI; i++) {
      ctx.fillStyle = i < s.sira + (s.cevaplandi ? 1 : 0) ? '#fbbf24' : 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.arc(330 + i * 52, 30, 7, 0, 7); ctx.fill();
    }
    Parcacik.ciz(ctx);
    ctx.restore();
  }

  let son = 0;
  function dongu(ts) { const dt = Math.min(0.05, (ts - son) / 1000 || 0.016); son = ts; adim(dt); ciz(); requestAnimationFrame(dongu); }

  yeniOyun(); durum = 'bekle'; girisPanel(); requestAnimationFrame(dongu);
  window.__avi = { get s() { return s; }, cevap, adim, ciz, yeniOyun, get kalan() { return kalan; } };
})();
