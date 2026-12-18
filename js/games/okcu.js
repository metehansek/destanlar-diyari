/* ===== Mete Han'ın Okçuları – refleks oyunu =====
   Sen Mete Han'sın. Işıklı ok (ıslıklı ok) attığın yere bütün okçuların da ok yağdırır.
   3 dalga, her dalgadan önce okçu dizilişini seçersin; NPC okçular seçtiğin dizilişe göre yer değiştirir.
   Hedefi vur, dost süvarilere dokunma. 3. dalgadan sonra oyun biter. */
(function () {
  'use strict';
  const W = 960, H = 540;
  const { Cizim, Parcacik, clamp, lerp } = DD;
  const cv = document.getElementById('oyunCanvas');
  const ctx = DD.canvasKur(cv, W, H);
  const $ = (id) => document.getElementById(id);
  const el = { panel: $('oyunPanel'), dalga: $('hudDalga'), sure: $('hudSure'), puan: $('hudPuan'), kombo: $('hudKombo') };

  /* ---------- Ayarlar ---------- */
  const DIZILIS = {
    sik:   { ad: 'Sık Saf',     ikon: '🛡️', aciklama: 'Okçular Mete\'nin arkasında sıkışık durur. Yağmur oku dar ve isabetli düşer; atış biraz yavaş.', bonus: 6,  sacilma: 26, bekleme: 0.80 },
    genis: { ad: 'Geniş Saf',   ikon: '🌾', aciklama: 'Okçular sahaya yayılır. Ok yağmuru geniş alana dağılır ve hedefi kaçırması zorlaşır.',            bonus: 18, sacilma: 70, bekleme: 0.95 },
    hizli: { ad: 'Hızlı Atış',  ikon: '⚡', aciklama: 'Okçular öne çıkar. Çok hızlı atarsın ama ok yağmuru dağınık olur; tam isabet gerekir.',         bonus: 0,  sacilma: 46, bekleme: 0.42 },
  };
  function konum(k, i) {
    if (k === 'sik')   return { x: 175 + i * 20, y: 466 + (i % 2 ? 12 : -2) };
    if (k === 'genis') return { x: 160 + i * 16, y: 425 + i * 30 };
    return { x: 255 + i * 28, y: 462 + (i % 2 ? 14 : -4) }; // hizli
  }
  const DALGALAR = [
    { ad: 'Eğitim Alanı', sure: 22, tema: 'gunduz', aralik: 1.25, hiz: 1.0,  agirlik: { tabak: 6, atli: 2, kalkanli: 0, dost: 0 } },
    { ad: 'Bozkır Akını', sure: 24, tema: 'aksam',  aralik: 1.05, hiz: 1.25, agirlik: { tabak: 4, atli: 4, kalkanli: 1, dost: 0 } },
    { ad: 'Şafak Baskını', sure: 26, tema: 'gece',  aralik: 0.92, hiz: 1.4,  agirlik: { tabak: 3, atli: 4, kalkanli: 2, dost: 2 } },
  ];
  const RUTBE = [
    { id: 'acemi', ad: 'Acemi Okçu',  emoji: '🏹', esik: 0,    xp: 10, rozet: null,        metin: 'İlk dalgalar zor geçti ama bozkırda herkes böyle başlar. Hedefleri biraz önünden vurmayı dene: ok uçarken hedef yer değiştirir.' },
    { id: 'cirak', ad: 'Çırak Alp',   emoji: '🥉', esik: 2000, xp: 25, rozet: 'cirak-alp',  metin: 'Okun yönünü bulmaya başladın. Mete Han\'ın okçuları sana güvenmeye başladı; biraz daha pratikle ordunun gözdesi olursun.' },
    { id: 'yigit', ad: 'Yiğit Okçu',  emoji: '🥈', esik: 4500, xp: 40, rozet: 'yigit-okcu', metin: 'Hedefi tam önünden vurdun, saflar seni izledi. Orduda herkes ıslıklı okuna kulak verdi. Bu başarı sıkı bir disiplin ister.' },
    { id: 'kagan', ad: 'Kağan Okçusu', emoji: '🥇', esik: 8000, xp: 60, rozet: 'kagan',     metin: 'Okun nereye giderse bütün ordu oraya yöneldi! Disiplinin ve isabetin, Mete Han\'ın ordusuna yakışır. Sen bu bozkırın gerçek komutanısın.' },
  ];

  /* ---------- Durum ---------- */
  let d, t = 0, fare = { x: 600, y: 250 };
  const archers = [0, 1, 2, 3].map((i) => ({ x: 175 + i * 20, y: 470, tx: 175, ty: 470, cekis: 0, faz: i * 1.3 }));
  const mete = { x: 92, y: 478, cekis: 0 };

  function yeniOyun() {
    d = { faz: 'giris', dalga: 0, kalan: 0, puan: 0, kombo: 0, enKombo: 0, bekle: 0, hazir: 0,
      dizilis: 'sik', hedefler: [], oklar: [], spawn: 0, uretilen: 0,
      meteAtis: 0, meteIsabet: 0, dostaVurus: 0, toplamVurus: 0, kacan: 0, dalgaPuan: [] };
    archers.forEach((a, i) => { const k = konum('sik', i); a.x = a.tx = k.x; a.y = a.ty = k.y; });
    Parcacik.temizle();
    hudGuncelle();
  }

  const secAgirlikli = (ag) => { const toplam = Object.values(ag).reduce((a, b) => a + b, 0); let r = Math.random() * toplam; for (const k in ag) { if ((r -= ag[k]) < 0) return k; } return 'tabak'; };

  function hedefUret() {
    const dg = DALGALAR[d.dalga];
    const tip = secAgirlikli(dg.agirlik);
    const hz = (Math.random() * 40 + 105) * dg.hiz;
    const h = { tip, x: W + 60, hiz: hz, hp: tip === 'kalkanli' ? 2 : 1, faz: Math.random() * 6, olu: 0, yan: 0 };
    if (tip === 'tabak') { h.y = 110 + Math.random() * 200; h.r = 24; h.hiz *= 1.05; h.bob = 20 + Math.random() * 25; h.y0 = h.y; }
    else { h.ayak = 440 + Math.random() * 70; h.r = tip === 'kalkanli' ? 42 : 38; h.hiz *= tip === 'kalkanli' ? 0.7 : (tip === 'dost' ? 0.95 : 1.35); h.y = h.ayak - 52; }
    d.hedefler.push(h); d.uretilen++;
  }

  const ucusSuresi = (x, y) => 0.32 + Math.hypot(x - 110, y - 430) / 3300;

  function ates(x, y) {
    if (d.faz !== 'oyun' || d.bekle > 0) return false;
    const dz = DIZILIS[d.dizilis];
    d.bekle = dz.bekleme;
    d.meteAtis++;
    mete.cekis = 1;
    const T = ucusSuresi(x, y);
    d.oklar.push({ x0: mete.x + 22, y0: mete.y - 66, x1: x, y1: y, t: 0, T, mete: true });
    archers.forEach((a, i) => {
      const ang = Math.random() * 6.283, r = Math.sqrt(Math.random()) * dz.sacilma;
      const tx = clamp(x + Math.cos(ang) * r, 0, W), ty = clamp(y + Math.sin(ang) * r, 20, H - 20);
      d.oklar.push({ x0: a.x + 22, y0: a.y - 66, x1: tx, y1: ty, t: -(0.05 + i * 0.045), T: T + 0.08 + Math.random() * 0.1, mete: false });
      a.cekis = 1;
    });
    Parcacik.ekle(mete.x + 28, mete.y - 66, 5, '#fff1b0', 90, 0.35);
    return true;
  }

  function isabetBak(ok) {
    const dz = DIZILIS[d.dizilis];
    const bonus = ok.mete ? dz.bonus : dz.bonus * 0.7;
    let en = null, enMesafe = 1e9;
    for (const h of d.hedefler) {
      if (h.olu > 0) continue;
      const dist = Math.hypot(ok.x1 - h.x, ok.y1 - h.y);
      if (dist <= h.r + bonus && dist < enMesafe) { en = h; enMesafe = dist; }
    }
    if (!en) {
      if (ok.mete) { d.kombo = 0; Parcacik.ekle(ok.x1, ok.y1, 4, '#c9b79c', 60, 0.4); }
      return;
    }
    en.hp--; d.toplamVurus++;
    if (en.tip === 'dost') {
      en.olu = 0.01; en.hp = 0;
      d.puan = Math.max(0, d.puan - 150); d.kombo = 0; d.dostaVurus++;
      Parcacik.yaz(en.x, en.y - 70, '−150 Dost!', '#ff7a7a');
      Parcacik.ekle(en.x, en.y, 14, '#ff7a7a', 150);
      return;
    }
    const cmul = 1 + Math.min(2, Math.floor(d.kombo / 3) * 0.5);
    if (ok.mete) { d.meteIsabet++; d.kombo++; d.enKombo = Math.max(d.enKombo, d.kombo); }
    if (en.hp > 0) { // kalkan çatladı
      const p = ok.mete ? Math.round(50 * cmul) : 10; d.puan += p;
      Parcacik.yaz(en.x, en.y - 74, '+' + p, '#ffe066'); Parcacik.ekle(en.x + 10, en.y, 8, '#e0b24a', 120);
      return;
    }
    const taban = en.tip === 'tabak' ? 100 : en.tip === 'atli' ? 150 : 250;
    const p = ok.mete ? Math.round(taban * cmul) : 20;
    d.puan += p; en.olu = 0.28;
    Parcacik.yaz(en.x, en.y - (en.tip === 'tabak' ? 30 : 74), '+' + p, ok.mete ? '#ffe066' : '#c8f7c5');
    Parcacik.ekle(en.x, en.y, en.tip === 'tabak' ? 12 : 16, en.tip === 'tabak' ? '#d35400' : '#fff1b0', 170);
  }

  /* ---------- Akış ---------- */
  function dalgaBasla(dizilisKey) {
    d.dizilis = dizilisKey;
    d.faz = 'hazirlik'; d.hazir = 1.5;
    d.hedefler = []; d.oklar = []; d.spawn = 0.3; d.kombo = 0; d.bekle = 0;
    d.kalan = DALGALAR[d.dalga].sure;
    archers.forEach((a, i) => { const k = konum(dizilisKey, i); a.tx = k.x; a.ty = k.y; });
    panelKapat(); hudGuncelle();
  }

  function dalgaBitir() {
    d.faz = 'ara';
    d.dalgaPuan.push(d.puan);
    d.hedefler.forEach((h) => { if (h.olu <= 0) d.kacan++; });
    d.hedefler = [];
    if (d.dalga >= DALGALAR.length - 1) { setTimeout(sonGoster, 600); return; }
    setTimeout(aralikPanel, 400);
  }

  function rutbeBul(p) { let r = RUTBE[0]; for (const x of RUTBE) if (p >= x.esik) r = x; return r; }

  /* ---------- Paneller ---------- */
  function panelAc(html) { el.panel.innerHTML = html; el.panel.classList.remove('gizli'); }
  function panelKapat() { el.panel.classList.add('gizli'); el.panel.innerHTML = ''; }

  function dizilisKartlari() {
    return Object.keys(DIZILIS).map((k) => {
      const x = DIZILIS[k];
      return `<button class="sec-kart" data-dizilis="${k}"><span class="sec-ikon">${x.ikon}</span><span><b>${x.ad}</b><small>${x.aciklama}</small></span></button>`;
    }).join('');
  }
  function paneleBagla() {
    el.panel.querySelectorAll('[data-dizilis]').forEach((b) => b.addEventListener('click', () => dalgaBasla(b.dataset.dizilis)));
    const bs = el.panel.querySelector('[data-basla]'); if (bs) bs.addEventListener('click', () => { yeniOyun(); girisPanel(true); });
  }

  function girisPanel(sadeceSec) {
    const dg = DALGALAR[d.dalga];
    panelAc(`
      ${sadeceSec ? '' : `<h2 class="panel-baslik">🏹 Mete Han'ın Okçuları</h2>
      <p class="panel-metin">Sen Mete Han'sın. Tarihe göre Mete Han, askerlerini <b>ıslıklı okunun</b> gittiği yöne ok atmaya alıştırmıştı: hepsi aynı anda, aynı hedefe! Hedef üstünde bir yere dokun ya da tıkla; okun uçarken hedefler ilerler, bu yüzden <b>biraz önüne</b> nişan al.</p>
      <ul class="panel-liste"><li>🎯 Uçan tabaklar ve düşman süvarileri vur</li><li>🛡️ Kalkanlı süvari iki isabet ister</li><li>🏳️ Beyaz bayraklı <b>dost</b> süvariye dokunma (−150)</li><li>⚡ Art arda isabet kombo çarpanı kazandırır</li></ul>`}
      <h3 class="panel-alt">${dg.ad} için okçu dizilişini seç:</h3>
      <div class="sec-izgara">${dizilisKartlari()}</div>`);
    paneleBagla();
  }

  function aralikPanel() {
    const sonraki = DALGALAR[d.dalga + 1];
    const kmetin = `Bu dalganın puanı: <b>${d.puan - (d.dalgaPuan.length > 1 ? d.dalgaPuan[d.dalgaPuan.length - 2] : 0)}</b> · Toplam: <b>${d.puan}</b>`;
    d.dalga++;
    panelAc(`<h2 class="panel-baslik">✅ Dalga tamam!</h2><p class="panel-metin">${kmetin}</p>
      <p class="panel-metin">Sıradaki: <b>${sonraki.ad}</b>${d.dalga === 2 ? ' · Dikkat: <b>dost süvariler</b> geliyor!' : ''}</p>
      <h3 class="panel-alt">Okçu dizilişini seç:</h3><div class="sec-izgara">${dizilisKartlari()}</div>`);
    paneleBagla();
    hudGuncelle();
  }

  function sonGoster() {
    d.faz = 'son';
    const r = rutbeBul(d.puan);
    const oncekiRutbe = DD.oku('dd_okcu_rutbe', 0);
    const rIdx = RUTBE.indexOf(r);
    const rek = DD.rekor('okcu', d.puan);
    let xp = 5; const rozetMsj = [];
    if (rIdx > oncekiRutbe) { xp = r.xp; DD.yaz('dd_okcu_rutbe', rIdx); }
    // alt rütbelerin rozetleri de birlikte verilir
    for (let i = 1; i <= rIdx; i++) { const rz = RUTBE[i].rozet; if (rz && DD.rozetVer(rz)) rozetMsj.push(RUTBE[i].emoji + ' ' + RUTBE[i].ad); }
    DD.xpEkle(xp);
    const oran = d.meteAtis ? Math.round((d.meteIsabet / d.meteAtis) * 100) : 0;
    const sonrakiEsik = RUTBE[rIdx + 1] ? RUTBE[rIdx + 1].esik : null;
    panelAc(`
      <div class="son-emoji">${r.emoji}</div>
      <h2 class="panel-baslik">${r.ad}</h2>
      <p class="panel-metin">${r.metin}</p>
      <div class="sonuc-izgara">
        <div><b>${d.puan}</b><small>Toplam puan</small></div>
        <div><b>%${oran}</b><small>Isabet oranı</small></div>
        <div><b>${d.enKombo}</b><small>En uzun kombo</small></div>
        <div><b>${d.dostaVurus}</b><small>Dosta isabet</small></div>
      </div>
      <p class="panel-ince">${rek.yeni ? '🏆 Yeni rekor!' : 'Rekorun: ' + rek.eski}${sonrakiEsik ? ' · Sıradaki rütbe için ' + sonrakiEsik + ' puan gerekir.' : ' · En yüksek rütbedesin!'}</p>
      <p class="panel-xp">⭐ +${xp} XP${rozetMsj.map((m) => ` · 🏅 Yeni rozet: ${m}`).join('')}</p>
      <div class="panel-butonlar"><button class="btn-ates" data-basla>↺ Tekrar Oyna</button><a class="btn-cerceve" href="oyunlar.html">🎮 Oyunlara Dön</a></div>`);
    paneleBagla();
    hudGuncelle();
  }

  function hudGuncelle() {
    if (!d) return;
    el.dalga.textContent = Math.min(d.dalga + 1, 3) + '/3';
    el.sure.textContent = Math.max(0, Math.ceil(d.kalan));
    el.puan.textContent = d.puan;
    el.kombo.textContent = 'x' + (1 + Math.min(2, Math.floor(d.kombo / 3) * 0.5));
    DD.xpGoster();
  }

  /* ---------- Güncelle & Çiz ---------- */
  function adim(dt) {
    t += dt;
    Parcacik.guncelle(dt);
    mete.cekis = Math.max(0, mete.cekis - dt * 4);
    archers.forEach((a) => {
      a.cekis = Math.max(0, a.cekis - dt * 4);
      const dx = a.tx - a.x, dy = a.ty - a.y, m = Math.hypot(dx, dy);
      a.hareket = m > 2;
      if (m > 2) { const v = Math.min(m, 230 * dt); a.x += (dx / m) * v; a.y += (dy / m) * v; }
    });
    if (d.faz === 'hazirlik') { d.hazir -= dt; if (d.hazir <= 0) d.faz = 'oyun'; }
    if (d.faz === 'oyun') {
      d.kalan -= dt; d.bekle = Math.max(0, d.bekle - dt);
      d.spawn -= dt;
      if (d.spawn <= 0) { hedefUret(); d.spawn = DALGALAR[d.dalga].aralik * (0.75 + Math.random() * 0.5); }
      if (d.kalan <= 0) { d.kalan = 0; dalgaBitir(); }
    }
    if (d.faz === 'oyun' || d.faz === 'hazirlik') {
      for (const h of d.hedefler) {
        if (h.olu > 0) { h.olu -= dt; continue; }
        h.x -= h.hiz * dt;
        if (h.tip === 'tabak') h.y = h.y0 + Math.sin(t * 2.4 + h.faz) * h.bob;
      }
      d.hedefler = d.hedefler.filter((h) => h.x > (h.tip === 'tabak' ? -40 : 270)); // yer süvarileri okçu hattına varmadan sahadan çıkar
      d.hedefler = d.hedefler.filter((h) => !(h.hp <= 0 && h.olu <= 0));
    }
    for (const ok of d.oklar) { ok.t += dt; if (!ok.bitti && ok.t >= ok.T) { ok.bitti = true; isabetBak(ok); } }
    d.oklar = d.oklar.filter((o) => o.t < o.T + 0.35);
    hudGuncelle();
  }

  function okKonum(o) {
    const u = clamp(o.t / o.T, 0, 1);
    const yuk = 60 + Math.hypot(o.x1 - o.x0, o.y1 - o.y0) * 0.16;
    const x = lerp(o.x0, o.x1, u), y = lerp(o.y0, o.y1, u) - yuk * 4 * u * (1 - u);
    const dx = o.x1 - o.x0, dy = (o.y1 - o.y0) - yuk * 4 * (1 - 2 * u);
    return { x, y, aci: Math.atan2(dy, dx) };
  }

  function ciz() {
    const tema = DALGALAR[Math.min(d.dalga, 2)].tema;
    if(!DDArt.valley(ctx,W,H)){
    Cizim.gokyuzu(ctx, W, H, t, tema);
    Cizim.zemin(ctx, W, 392, H, t, tema);
    }else{ctx.fillStyle=tema==='gece'?'#0d204990':tema==='aksam'?'#55213855':'#11204425';ctx.fillRect(0,0,W,H)}
    // eğitim çiti
    ctx.strokeStyle = 'rgba(80,50,20,.55)'; ctx.lineWidth = 4;
    for (let x = 330; x < W; x += 54) { ctx.beginPath(); ctx.moveTo(x, 396); ctx.lineTo(x, 380); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(330, 386); ctx.lineTo(W, 386); ctx.stroke();

    // hedefler (arkadan öne)
    const sirali = d.hedefler.slice().sort((a, b) => (a.ayak || a.y) - (b.ayak || b.y));
    for (const h of sirali) {
      ctx.save();
      if (h.olu > 0) ctx.globalAlpha = clamp(h.olu / 0.28, 0, 1);
      if (h.tip === 'tabak') Cizim.tabak(ctx, h.x, h.y, h.r, t + h.faz);
      else {
        const o = { yon: -1, olcek: 0.86, t: t + h.faz, kos: true };
        if (h.tip === 'atli') Object.assign(o, { renk: '#4a2f1a', tunik: '#6c3483', bork: '#1c1c1c', mizrak: true });
        if (h.tip === 'kalkanli') Object.assign(o, { renk: '#2b2b2b', tunik: '#7b241c', zirh: true, kalkan: true, mizrak: true, olcek: 0.92 });
        if (h.tip === 'dost') Object.assign(o, { renk: '#b9854a', tunik: '#27ae60', bork: '#ffffff' });
        Cizim.atli(ctx, h.x, h.ayak, o);
        if (h.tip === 'dost') Cizim.bayrak(ctx, h.x - 6, h.ayak - 90, { renk: '#ffffff', yukseklik: 52, genislik: 30, t });
        if (h.tip === 'kalkanli' && h.hp === 1) { ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x - 12, h.ayak - 72, 16, 0, 7); ctx.stroke(); }
      }
      ctx.restore();
    }

    // okçular (aşağıdakiler öne), Mete en önde
    const grup = archers.map((a, i) => ({ a, i })).sort((p, q) => p.a.y - q.a.y);
    for (const { a, i } of grup) {
      const olcek = 0.82 + (a.y - 420) / 420;
      Cizim.alp(ctx, a.x, a.y, { olcek, t, kos: a.hareket, tunik: '#2f80ed', bork: '#1e3a8a', cekis: a.cekis, faz: a.faz });
    }
    if(!DDArt.draw(ctx,8,mete.x,mete.y,95))Cizim.alp(ctx, mete.x, mete.y, { olcek: 1.34, t, tunik: '#c0392b', bork: '#f1c40f', cekis: mete.cekis });
    Cizim.bayrak(ctx, 48, 505, { renk: '#c0392b', yukseklik: 96, genislik: 46, t });

    // oklar
    for (const o of d.oklar) {
      if (o.t < 0) continue;
      const p = okKonum(o);
      if (o.t <= o.T) {
        if (o.mete) { ctx.fillStyle = 'rgba(255,230,120,.28)'; ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, 7); ctx.fill(); }
        Cizim.ok(ctx, p.x, p.y, p.aci, o.mete ? 34 : 24, o.mete ? '#ffe066' : '#f1e4c3');
      } else { Cizim.ok(ctx, o.x1, o.y1, Math.PI / 2 + 0.3, 14, 'rgba(241,228,195,' + clamp(1 - (o.t - o.T) / 0.35, 0, 1) + ')'); }
    }
    Parcacik.ciz(ctx);

    // nişangâh
    if (d.faz === 'oyun') {
      const hazir = d.bekle <= 0;
      ctx.strokeStyle = hazir ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(fare.x, fare.y, 18, 0, 7); ctx.moveTo(fare.x - 26, fare.y); ctx.lineTo(fare.x - 8, fare.y); ctx.moveTo(fare.x + 8, fare.y); ctx.lineTo(fare.x + 26, fare.y); ctx.moveTo(fare.x, fare.y - 26); ctx.lineTo(fare.x, fare.y - 8); ctx.moveTo(fare.x, fare.y + 8); ctx.lineTo(fare.x, fare.y + 26); ctx.stroke();
      if (!hazir) { const o = 1 - d.bekle / DIZILIS[d.dizilis].bekleme; ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fare.x, fare.y, 24, -Math.PI / 2, -Math.PI / 2 + o * 6.283); ctx.stroke(); }
    }
    if (d.faz === 'hazirlik') {
      ctx.font = '800 54px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,.5)';
      const m = d.hazir > 0.6 ? DALGALAR[d.dalga].ad : 'Hazır!';
      ctx.strokeText(m, W / 2, 200); ctx.fillStyle = '#fff'; ctx.fillText(m, W / 2, 200);
    }
  }

  let son = 0;
  function dongu(ts) {
    const dt = Math.min(0.05, (ts - son) / 1000 || 0.016); son = ts;
    adim(dt); ciz(); requestAnimationFrame(dongu);
  }

  /* ---------- Girdi ---------- */
  cv.addEventListener('pointermove', (e) => { fare = DD.imlec(cv, e, W, H); });
  cv.addEventListener('pointerdown', (e) => { fare = DD.imlec(cv, e, W, H); ates(fare.x, fare.y); e.preventDefault(); });

  /* ---------- Başlat ---------- */
  yeniOyun();
  girisPanel(false);
  requestAnimationFrame(dongu);

  // Test için dışarı açılan arayüz (oyunun işleyişini etkilemez)
  window.__okcu = { get d() { return d; }, get t() { return t; }, adim, ates, ucusSuresi, dalgaBasla, DALGALAR, RUTBE, archers, mete, ciz };
})();
