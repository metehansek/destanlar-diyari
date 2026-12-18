/* ===== Malazgirt Taktiği – ekran katmanı =====
   Kuşbakışı 2D savaş alanı. Seçtiğin taktik kartına göre Türk atlı birlikleri ve Bizans safları sahada hareket eder.
   Kurallar js/games/malazgirt-mantik.js dosyasındadır. Oyun en geç 7 turda biter. */
(function () {
  'use strict';
  const W = 960, H = 540;
  const { Parcacik, clamp, lerp } = DD;
  const M = MALAZGIRT;
  const cv = document.getElementById('oyunCanvas');
  const ctx = DD.canvasKur(cv, W, H);
  const $ = (id) => document.getElementById(id);
  const el = { panel: $('oyunPanel'), kartlar: $('kartlar'), log: $('olayYazi'), bilgi: $('olayBilgi'),
    tur: $('hudTur'), barTurk: $('barTurk'), barBiz: $('barBiz'), tuzak: $('hudTuzak'), yorgun: $('hudYorgun'), turkSayi: $('sayiTurk'), bizSayi: $('sayiBiz') };

  const METIN = {
    ok:     { yazi: 'Atlı okçular hızla öne çıktı, uzaktan ok yağdırıp geri çekildi.', bilgi: 'Türk süvarisi hafif ve çevikti; yay ve okla uzaktan vurup hızla uzaklaşırdı.' },
    sahte:  { yazi: 'Türk atlıları dağılıp kaçar gibi yaptı. Bizans ordusu peşlerine düştü ve yorulmaya başladı.', bilgi: 'Sahte geri çekilme, Türk savaş sanatının en bilinen taktiklerinden biridir: düşmanı yorup dağıtır.' },
    baskin: { yazi: 'Hafif atlılar ağır zırhlı Bizans safına doğrudan çarptı ve ağır kayıp verdi.', bilgi: 'Hafif süvari, ağır zırhlı birliklere yüz yüze çarpışmak yerine çevikliğiyle üstünlük kurardı.' },
    pusu:   { yazi: 'Kanat birlikleri düşmanın yanından ansızın saldırdı.', bilgi: 'Kanatlardan ani baskın, düşman düzenini bozar ve komutayı şaşırtır.' },
    dinlen: { yazi: 'Atlar ve askerler su içip soluklandı. Moral yükseldi.', bilgi: 'Savaş ağustos sonunda, sıcakta yapıldı. Su ve dinlenme, ordular için hayati önemdeydi.' },
    elci:   { yazi: 'Elçi barış teklifini iletti. Romanos teklifi reddetti ve kendinden emin davrandı.', bilgi: 'Bazı kaynaklara göre Alp Arslan savaştan önce barış teklif etmiş, teklif kabul edilmemiştir.' },
    hilal:  { yazi: 'Türk birlikleri hilal biçiminde Bizans ordusunu çevirip her yönden ok yağdırdı.', bilgi: 'Hilal (yarım ay) düzeni, düşmanı yarım daire içine alıp her yönden ok yağdırma taktiğidir.' },
  };
  const DUSMAN_YAZI = {
    hucum: 'Bizans ağır süvarisi karşı hücuma geçti!',
    dagilma: 'Bizans safları yorgunluktan dağılmaya başladı.',
  };
  const SONLAR = {
    buyuk:   { emoji: '🌙', baslik: 'Hilal Kuşatması: Büyük Zafer', xp: 60, rozet: true,
      metin: 'Bizans ordusu hilalin içinde sıkıştı, düzeni bozuldu ve imparator Romanos Diogenes esir düştü. Alp Arslan ona saygıyla davrandı; bir anlaşma yapıp onu serbest bıraktı.',
      bilgi: 'Malazgirt Zaferi 26 Ağustos 1071\'de kazanıldı. Bu zaferden sonra Anadolu\'nun kapıları Türklere açıldı; Anadolu\'nun Türk yurdu olması bu dönemde hız kazandı.' },
    zafer:   { emoji: '🏆', baslik: 'Zafer!', xp: 45, rozet: true,
      metin: 'Taktiklerin işe yaradı. Yorulan Bizans ordusu toparlanamadı ve savaş alanını terk etti.',
      bilgi: 'Tarihte Alp Arslan\'ın ordusu sayıca daha az olmasına rağmen akıllı taktiklerle büyük bir ordunun karşısında zafer kazandı.' },
    zorlu:   { emoji: '⚖️', baslik: 'Zorlu Üstünlük', xp: 30, rozet: false,
      metin: 'Gün sonunda biraz önde bitirdin ama Bizans ordusu dağılmadı. Savaş başka bir güne kaldı. Tuzak kurup düşmanı yoracak olsaydın zafer çok daha net olabilirdi.',
      bilgi: 'Hilal taktiği için önce düşmanı yormak (sahte geri çekilme) ve tuzak hazırlamak gerekir.' },
    cekilis: { emoji: '🛡️', baslik: 'Geri Çekiliş', xp: 15, rozet: false,
      metin: 'Yalnızca ok atmak ağır Bizans ordusunu yıpratmaya yetmedi. Gücünü korumak için geri çekildin. Bir dahaki sefere düşmanı yormayı ve kanatlardan vurmayı dene.',
      bilgi: 'Türk ordusu gücünü yıpratmadan düşmanı yormayı ve çevirmeyi tercih ederdi.' },
    yenilgi: { emoji: '💥', baslik: 'Ağır Yenilgi', xp: 5, rozet: false,
      metin: 'Hafif atlılarla ağır zırhlı safa dümdüz hücum etmek büyük hata oldu. Moralin çöktü ve ordu dağıldı. Yeniden dene!',
      bilgi: 'Hafif süvarinin gücü hızı ve çevikliğindedir; ağır zırhlı birliklerle doğrudan çarpışmak onun işi değildir.' },
  };

  /* ---------- Durum ---------- */
  let s, t = 0, mesgul = false, bizOfs = 0;
  let anim = { t: 0, liste: [], bitis: null };
  let oklar = [], elciler = [], fm = {}; // fm: ek görsel efektler (hilal çizgisi, balonlar)
  const TURK0 = [{ ad: 'merkez', x: 235, y: 270 }, { ad: 'kuzey', x: 210, y: 135 }, { ad: 'guney', x: 210, y: 405 }];
  const BIZ0  = [{ ad: 'merkez', x: 705, y: 270 }, { ad: 'kuzey', x: 728, y: 150 }, { ad: 'guney', x: 728, y: 390 }];
  let turk = [], biz = [];

  function birimleriKur() {
    turk = TURK0.map((b) => ({ ad: b.ad, x: b.x, y: b.y, tx: b.x, ty: b.y, yon: 0, k: 3, hareket: false, parilti: 0 }));
    biz = BIZ0.map((b) => ({ ad: b.ad, x: b.x, y: b.y, tx: b.x, ty: b.y, yon: Math.PI, k: 3, hareket: false, parilti: 0 }));
    bizOfs = 0;
  }
  const hedef = (u, x, y, k) => { u.tx = x; u.ty = y; u.k = k || 3; };
  const bizMerkezX = () => 705 + bizOfs;
  function tabanaDon(k) {
    const bx = bizMerkezX();
    TURK0.forEach((b, i) => hedef(turk[i], b.x, b.y, k || 2));
    biz.forEach((u, i) => hedef(u, BIZ0[i].x + bizOfs, BIZ0[i].y, k || 2));
    turk.forEach((u) => { u.yonHedef = 0; });
    return bx;
  }

  function yeniOyun() {
    s = M.yeni(); mesgul = false; oklar = []; elciler = []; fm = {};
    Parcacik.temizle(); birimleriKur(); anim = { t: 0, liste: [], bitis: null };
    el.log.textContent = 'Taktik kartı seç. Düşmanı yormadan hilal kuşatması yapamazsın!';
    el.bilgi.textContent = '';
    kartlariCiz(); hudGuncelle();
  }

  /* ---------- Arayüz ---------- */
  function kartlariCiz() {
    el.kartlar.innerHTML = '';
    M.SIRA.forEach((id) => {
      const k = M.KARTLAR[id], u = M.kullanilabilir(s, id);
      const b = document.createElement('button');
      b.className = 'sec-kart'; b.disabled = !u.ok || mesgul;
      b.innerHTML = `<span class="sec-ikon">${k.ikon}</span><span><b>${k.ad}</b><small>${u.ok ? k.aciklama : '🔒 ' + u.neden}</small></span>`;
      b.addEventListener('click', () => kartOyna(id));
      el.kartlar.appendChild(b);
    });
  }
  const nokta = (n, tam) => '●'.repeat(n) + '○'.repeat(Math.max(0, tam - n));
  function hudGuncelle() {
    el.tur.textContent = Math.min(s.tur, M.TUR) + '/' + M.TUR;
    el.barTurk.style.width = s.moral + '%'; el.barBiz.style.width = s.dMoral + '%';
    el.turkSayi.textContent = s.moral; el.bizSayi.textContent = s.dMoral;
    el.tuzak.textContent = nokta(s.tuzak, 3); el.yorgun.textContent = nokta(s.yorgun, 3);
    DD.xpGoster();
  }

  /* ---------- Animasyon zaman çizelgesi ---------- */
  function zamanla(liste, bitis) { anim = { t: 0, liste: liste.sort((a, b) => a.t - b.t), bitis }; }
  function sahneOklari(kaynaklar, hedefler, adet, sure) {
    kaynaklar.forEach((u) => {
      for (let i = 0; i < adet; i++) {
        const h = hedefler[Math.floor(Math.random() * hedefler.length)];
        oklar.push({ x0: u.x + 12, y0: u.y + (Math.random() - 0.5) * 40, x1: h.x + (Math.random() - 0.5) * 60, y1: h.y + (Math.random() - 0.5) * 70,
          t: -Math.random() * 0.5, T: sure || 0.9, renk: '#f1e4c3' });
      }
    });
  }
  function toz(u, n) { Parcacik.ekle(u.x, u.y + 10, n || 8, '#cdb98a', 70, 0.8); }
  function metinGoster(u, yazi, renk) { Parcacik.yaz(u.x, u.y - 50, yazi, renk); }

  function kartOyna(id) {
    if (mesgul) return;
    const r = M.oyna(s, id);
    if (r.hata) return;
    mesgul = true; kartlariCiz();
    const eski = s; s = r.durum; const olay = r.olay;
    el.log.textContent = METIN[id].yazi; el.bilgi.textContent = '💡 ' + METIN[id].bilgi;
    const bx = bizMerkezX();
    const L = [];
    const dMoralYazi = olay.dMoralFark ? ('' + olay.dMoralFark) : '';
    // --- Kartın animasyonu (0 – 2.1 sn) ---
    if (id === 'ok') {
      L.push({ t: 0, fn: () => { hedef(turk[0], bx - 300, 270, 3.5); hedef(turk[1], bx - 285, 150, 3.5); hedef(turk[2], bx - 285, 390, 3.5); } });
      L.push({ t: 1.0, fn: () => { sahneOklari(turk, biz, 9, 0.8); } });
      L.push({ t: 1.9, fn: () => { biz.forEach((u) => { Parcacik.ekle(u.x, u.y, 8, '#fff1b0', 120, 0.5); u.parilti = 0.4; }); metinGoster(biz[0], dMoralYazi, '#7cf08a'); } });
    } else if (id === 'sahte') {
      L.push({ t: 0, fn: () => { turk.forEach((u, i) => { hedef(u, TURK0[i].x - 90, TURK0[i].y, 5); }); bizOfs = Math.max(-200, bizOfs - 70); biz.forEach((u, i) => hedef(u, BIZ0[i].x + bizOfs, BIZ0[i].y, 2.2)); toz(turk[0], 14); toz(turk[1], 10); toz(turk[2], 10); } });
      L.push({ t: 1.3, fn: () => { fm.balon = { x: bizMerkezX() - 10, y: 215, yazi: '💦 Yoruluyorlar!', om: 1.2 }; } });
    } else if (id === 'baskin') {
      L.push({ t: 0, fn: () => { turk.forEach((u, i) => hedef(u, bx - 90, [270, 190, 350][i], 6)); } });
      L.push({ t: 0.95, fn: () => { turk.concat(biz).forEach((u) => { u.parilti = 0.4; }); Parcacik.ekle(bx - 70, 270, 26, '#ff7a7a', 190, 0.7); metinGoster(turk[0], olay.moralFark - 0 + '', '#ff7a7a'); } });
      L.push({ t: 1.7, fn: () => { tabanaDon(4); } });
    } else if (id === 'pusu') {
      L.push({ t: 0, fn: () => { hedef(turk[0], 250, 270, 2); hedef(turk[1], bx - 120, 65, 3.4); hedef(turk[2], bx - 120, 475, 3.4); } });
      L.push({ t: 1.25, fn: () => { hedef(turk[1], bx - 85, 190, 5); hedef(turk[2], bx - 85, 350, 5); } });
      L.push({ t: 1.6, fn: () => { sahneOklari([turk[1], turk[2]], biz, 9, 0.5); } });
      L.push({ t: 2.15, fn: () => { biz.forEach((u) => { Parcacik.ekle(u.x, u.y, 8, '#fff1b0', 120, 0.5); u.parilti = 0.4; }); metinGoster(biz[0], dMoralYazi, '#7cf08a'); } });
    } else if (id === 'dinlen') {
      L.push({ t: 0, fn: () => { turk.forEach((u, i) => hedef(u, TURK0[i].x - 30, TURK0[i].y, 2)); } });
      L.push({ t: 0.7, fn: () => { turk.forEach((u) => { Parcacik.yaz(u.x, u.y - 40, '💧', '#7dd3fc'); }); metinGoster(turk[0], '+' + olay.moralFark.toString().replace('+', ''), '#7cf08a'); } });
    } else if (id === 'elci') {
      L.push({ t: 0, fn: () => { elciler.push({ x: turk[0].x + 40, y: 270, tx: bx - 105, ty: 270, faz: 0 }); } });
      L.push({ t: 1.5, fn: () => { fm.balon = { x: bx - 30, y: 215, yazi: '❌ Reddedildi!', om: 1.2 }; } });
      L.push({ t: 1.9, fn: () => { if (elciler[0]) { elciler[0].tx = turk[0].x + 40; elciler[0].faz = 1; } } });
    } else if (id === 'hilal') {
      L.push({ t: 0, fn: () => { hedef(turk[0], bx - 175, 270, 3); hedef(turk[1], bx - 55, 95, 3.2); hedef(turk[2], bx - 55, 445, 3.2); fm.hilal = { t: 0, om: 2.8 }; } });
      L.push({ t: 1.0, fn: () => { biz.forEach((u, i) => hedef(u, bx + (i ? 5 : 20), i === 0 ? 270 : (i === 1 ? 215 : 325), 2)); } });
      L.push({ t: 1.4, fn: () => { sahneOklari(turk, biz, 11, 0.85); } });
      L.push({ t: 2.3, fn: () => { biz.forEach((u) => { Parcacik.ekle(u.x, u.y, 12, '#fff1b0', 150, 0.6); u.parilti = 0.5; }); metinGoster(biz[0], dMoralYazi, '#7cf08a'); } });
    }
    // --- Bizans'ın karşılığı (kartın bitişinden sonra) ---
    const t0 = { ok: 2.1, sahte: 2.0, baskin: 2.3, pusu: 2.7, dinlen: 1.6, elci: 2.4, hilal: 3.0 }[id];
    if (!s.bitti || olay.dusman) {
      if (olay.dusman === 'hucum') {
        L.push({ t: t0, fn: () => {
          el.log.textContent = METIN[id].yazi + ' ' + DUSMAN_YAZI.hucum;
          bizOfs = Math.max(-220, bizOfs - 55);
          biz.forEach((u, i) => hedef(u, BIZ0[i].x + bizOfs - (id === 'sahte' ? 0 : 0), BIZ0[i].y, 4)); toz(biz[0], 12);
        } });
        L.push({ t: t0 + 0.7, fn: () => { turk.forEach((u) => { u.parilti = 0.3; }); Parcacik.ekle(bizMerkezX() - 40, 270, 14, '#ff7a7a', 150, 0.6); metinGoster(turk[0], olay.moralFark + '', '#ff7a7a'); } });
      } else if (olay.dusman === 'dagilma') {
        L.push({ t: t0, fn: () => {
          el.log.textContent = METIN[id].yazi + ' ' + DUSMAN_YAZI.dagilma;
          hedef(biz[1], BIZ0[1].x + bizOfs + 25, 120, 2); hedef(biz[2], BIZ0[2].x + bizOfs + 25, 420, 2);
          fm.balon = { x: bizMerkezX(), y: 215, yazi: '😵 Dağılıyorlar', om: 1.1 };
        } });
      }
    }
    zamanla(L, () => {
      L.length = 0;
      if (s.bitti) { setTimeout(sonGoster, 900); }
      else { tabanaDon(2.5); mesgul = false; kartlariCiz(); hudGuncelle(); }
    });
    // Süre: son öğeden 1.3 sn sonra bitiş
    anim.bitisT = Math.max(...L.map((x) => x.t)) + 1.3;
    hudGuncelle();
  }

  function sonGoster() {
    const x = SONLAR[s.son];
    const anahtar = 'dd_oyun_son_malazgirt';
    const gorulen = DD.oku(anahtar, []);
    let xp = 5; const yeniSon = !gorulen.includes(s.son);
    if (yeniSon) { gorulen.push(s.son); DD.yaz(anahtar, gorulen); xp = x.xp; }
    const rozetler = [];
    if (x.rozet && DD.rozetVer('malazgirt-komutani')) rozetler.push('⚔️ Malazgirt Komutanı');
    if (gorulen.length >= Object.keys(SONLAR).length && DD.rozetVer('malazgirt-ustasi')) rozetler.push('🌙 Hilal Ustası');
    DD.xpEkle(xp);
    el.panel.classList.remove('gizli');
    el.panel.innerHTML = `
      <div class="son-emoji">${x.emoji}</div>
      <h2 class="panel-baslik">${x.baslik}</h2>
      <p class="panel-metin">${x.metin}</p>
      <p class="panel-metin" style="color:#7dd3fc;font-size:.9rem">💡 ${x.bilgi}</p>
      <div class="sonuc-izgara">
        <div><b>${Math.min(s.tur, M.TUR)}</b><small>Tur</small></div>
        <div><b>${s.moral}</b><small>Türk morali</small></div>
        <div><b>${s.dMoral}</b><small>Bizans morali</small></div>
        <div><b>${gorulen.length}/5</b><small>Bulunan son</small></div>
      </div>
      <p class="panel-xp">${yeniSon ? '⭐ +' + xp + ' XP' : '⭐ +5 XP (bu sonu daha önce görmüştün)'}${rozetler.map((m) => ' · 🏅 Yeni rozet: ' + m).join('')}</p>
      <div class="panel-butonlar"><button class="btn-ates" id="tekrarBtn">↺ Tekrar Oyna</button><a class="btn-cerceve" href="oyunlar.html">🎮 Oyunlara Dön</a></div>`;
    $('tekrarBtn').addEventListener('click', () => { el.panel.classList.add('gizli'); yeniOyun(); });
    hudGuncelle();
  }

  function girisPanel() {
    el.panel.classList.remove('gizli');
    el.panel.innerHTML = `
      <h2 class="panel-baslik">⚔️ Malazgirt Taktiği</h2>
      <p class="panel-metin">26 Ağustos 1071. Sen Selçuklu Sultanı <b>Alp Arslan</b>'sın. Karşında ağır zırhlı, kalabalık bir Bizans ordusu var. Hafif atlı okçularınla savaşı kazanmalısın!</p>
      <ul class="panel-liste">
        <li>🃏 Her tur bir taktik kartı seç, birlikler sahada ona göre hareket eder</li>
        <li>🐎 Düşmanı önce <b>yor</b> ve <b>tuzak</b> hazırla</li>
        <li>🌙 Hilal Kuşatması için tuzak ≥ 2 ve yorgunluk ≥ 2 gerekir</li>
        <li>⏳ En çok 7 tur var. Morali sıfırlanan kaybeder</li>
      </ul>
      <div class="panel-butonlar"><button class="btn-ates" id="baslaBtn">⚔️ Savaşa Başla</button></div>`;
    $('baslaBtn').addEventListener('click', () => el.panel.classList.add('gizli'));
  }

  /* ---------- Güncelle ---------- */
  function adim(dt) {
    t += dt; Parcacik.guncelle(dt);
    // birimler hedefe yumuşakça gider
    turk.concat(biz).forEach((u) => {
      const dx = u.tx - u.x, dy = u.ty - u.y, m = Math.hypot(dx, dy);
      u.hareket = m > 3;
      if (m > 0.5) {
        const f = Math.min(1, dt * u.k); u.x += dx * f; u.y += dy * f;
        if (m > 6) { const a = Math.atan2(dy, dx); u.yon = a; }
      } else { u.yon = turk.includes(u) ? lerp(u.yon, 0, 0.1) : lerp(u.yon, Math.PI, 0.1); }
      u.parilti = Math.max(0, u.parilti - dt);
    });
    // zaman çizelgesi
    if (anim.liste.length || anim.bitis) {
      anim.t += dt;
      while (anim.liste.length && anim.liste[0].t <= anim.t) anim.liste.shift().fn();
      if (!anim.liste.length && anim.bitis && anim.t >= (anim.bitisT || 0)) { const b = anim.bitis; anim.bitis = null; b(); }
    }
    oklar.forEach((o) => { o.t += dt; });
    oklar = oklar.filter((o) => o.t < o.T + 0.25);
    elciler.forEach((e) => {
      const dx = e.tx - e.x, m = Math.abs(dx);
      if (m > 1) e.x += Math.sign(dx) * Math.min(m, 170 * dt);
    });
    if (fm.balon) { fm.balon.om -= dt; if (fm.balon.om <= 0) fm.balon = null; }
    if (fm.hilal) { fm.hilal.t += dt; if (fm.hilal.t > fm.hilal.om) fm.hilal = null; }
    if (!mesgul && elciler.length && !anim.liste.length) elciler = [];
  }

  /* ---------- Çizim ---------- */
  let zeminCv = null;
  function zeminHazirla() {
    zeminCv = document.createElement('canvas'); zeminCv.width = W; zeminCv.height = H;
    const g = zeminCv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#7d8f4a'); gr.addColorStop(1, '#a29a55');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { // çimen/toprak lekeleri
      const x = DD.tohum(i * 1.7) * W, y = DD.tohum(i * 4.3) * H, r = 14 + DD.tohum(i * 9.1) * 46;
      g.fillStyle = i % 3 ? 'rgba(90,110,50,.16)' : 'rgba(160,130,70,.14)';
      g.beginPath(); g.ellipse(x, y, r, r * 0.55, 0, 0, 7); g.fill();
    }
    g.fillStyle = '#4f9fd1'; g.beginPath(); g.ellipse(80, 40, 180, 55, 0, 0, 7); g.fill(); // göl
    g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(60, 32, 120, 28, 0, 0, 7); g.fill();
    g.fillStyle = '#8a7b63'; // kayalıklar
    [[860, 40, 70], [920, 90, 50], [800, 500, 60], [900, 480, 55]].forEach((r) => { g.beginPath(); g.ellipse(r[0], r[1], r[2], r[2] * 0.6, 0, 0, 7); g.fill(); });
    g.fillStyle = '#9a8b72'; [[870, 30, 40], [925, 80, 28], [810, 490, 34]].forEach((r) => { g.beginPath(); g.ellipse(r[0], r[1], r[2], r[2] * 0.55, 0, 0, 7); g.fill(); });
  }

  function atliUstten(x, y, aci, renk, takim, olcek, kos, faz) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(aci); ctx.scale(olcek, olcek);
    const sal = kos ? Math.sin(t * 14 + faz) * 1.2 : 0;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(1, 4, 12, 5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-17, sal * 2); ctx.stroke(); // kuyruk
    ctx.fillStyle = renk; ctx.beginPath(); ctx.ellipse(0, 0, 11, 5, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, 0, 5, 3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = takim; ctx.beginPath(); ctx.arc(-1, 0, 4.6, 0, 7); ctx.fill();
    ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, 7); ctx.fill();
    ctx.strokeStyle = '#6b3f1d'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(5, 5.5, 6, -1.2, 1.2); ctx.stroke(); // yay
    ctx.restore();
  }
  function askerUstten(x, y, aci, olcek, general) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(aci); ctx.scale(olcek, olcek);
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(18, 2); ctx.stroke(); // mızrak
    ctx.fillStyle = '#d5dae0'; ctx.beginPath(); ctx.moveTo(21, 2); ctx.lineTo(16, 0); ctx.lineTo(16, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = general ? '#e0b24a' : '#7b1e1e'; ctx.beginPath(); ctx.arc(0, 0, 6.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#e0b24a'; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, 7); ctx.fill();
    ctx.fillStyle = general ? '#c0392b' : '#9aa3ad'; ctx.beginPath(); ctx.arc(-3, -4, 3, 0, 7); ctx.fill();
    ctx.restore();
  }

  function turkCiz(u, i) {
    const n = Math.max(2, Math.ceil(8 * (0.3 + 0.7 * s.moral / 100)));
    const offs = [[-22, -15], [-22, 0], [-22, 15], [0, -15], [0, 0], [0, 15], [22, -8], [22, 8]];
    const c = Math.cos(u.yon), sn = Math.sin(u.yon);
    for (let k = 0; k < n; k++) {
      const o = offs[k], ox = o[0] * c - o[1] * sn, oy = o[0] * sn + o[1] * c;
      atliUstten(u.x + ox, u.y + oy, u.yon, k % 2 ? '#8b5a2b' : '#6b4423', '#1fa6a6', 1.05, u.hareket, k);
    }
    if(i===0)DDArt.draw(ctx,9,u.x,u.y+12,51,Math.cos(u.yon)<0);
    // sancak
    const fx = u.x - 8 * c, fy = u.y - 8 * sn - 24;
    ctx.strokeStyle = '#5b3a1c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx, fy + 22); ctx.lineTo(fx, fy - 8); ctx.stroke();
    ctx.fillStyle = '#12b5b5'; ctx.beginPath(); ctx.moveTo(fx, fy - 8); for (let j = 0; j <= 6; j++) ctx.lineTo(fx + 20 * j / 6, fy - 8 + Math.sin(t * 6 + j) * 2); for (let j = 6; j >= 0; j--) ctx.lineTo(fx + 20 * j / 6, fy + 4 + Math.sin(t * 6 + j) * 2); ctx.closePath(); ctx.fill();
    if (u.parilti > 0) { ctx.strokeStyle = 'rgba(255,255,255,' + u.parilti * 2 + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(u.x, u.y, 54, 38, 0, 0, 7); ctx.stroke(); }
  }
  function bizCiz(u, i) {
    const toplam = 12, n = Math.max(2, Math.ceil(toplam * (0.2 + 0.8 * s.dMoral / 100)));
    let k = 0;
    for (let col = 0; col < 4 && k < n; col++) for (let row = 0; row < 3 && k < n; row++, k++) {
      const jx = Math.sin(t * 2 + k) * (u.hareket ? 1.8 : 0.6);
      askerUstten(u.x + (col - 1.5) * 16 + jx, u.y + (row - 1) * 18, u.yon + Math.PI * 0 + (u.dag ? 0.2 : 0), 1.0, i === 0 && col === 1 && row === 1);
    }
    if(i===0)DDArt.draw(ctx,10,u.x,u.y+12,51,true);
    const fx = u.x + 8, fy = u.y - 34;
    ctx.strokeStyle = '#5b3a1c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx, fy + 22); ctx.lineTo(fx, fy - 8); ctx.stroke();
    ctx.fillStyle = '#8e1f3a'; ctx.beginPath(); ctx.moveTo(fx, fy - 8); for (let j = 0; j <= 6; j++) ctx.lineTo(fx - 20 * j / 6, fy - 8 + Math.sin(t * 6 + j) * 2); for (let j = 6; j >= 0; j--) ctx.lineTo(fx - 20 * j / 6, fy + 4 + Math.sin(t * 6 + j) * 2); ctx.closePath(); ctx.fill();
    if (u.parilti > 0) { ctx.strokeStyle = 'rgba(255,255,255,' + u.parilti * 2 + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(u.x, u.y, 44, 38, 0, 0, 7); ctx.stroke(); }
  }

  function ciz() {
    if (!zeminCv) zeminHazirla();
    ctx.drawImage(zeminCv, 0, 0, W, H);
    // hilal çizgisi
    if (fm.hilal) {
      const a = clamp(Math.min(fm.hilal.t / 0.6, (fm.hilal.om - fm.hilal.t) / 0.6), 0, 1);
      const bx = bizMerkezX();
      ctx.strokeStyle = 'rgba(255,230,120,' + 0.85 * a + ')'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(255,224,102,.9)'; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.moveTo(bx - 55, 95); ctx.quadraticCurveTo(bx - 260, 270, bx - 55, 445); ctx.stroke();
      ctx.shadowBlur = 0;
    }
    // birlikler (y'ye göre)
    turk.forEach(turkCiz);
    biz.forEach(bizCiz);
    // elçi
    elciler.forEach((e) => {
      atliUstten(e.x, e.y, e.faz ? Math.PI : 0, '#c9a36b', '#ffffff', 1.25, true, 0);
      ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(e.x, e.y - 4); ctx.lineTo(e.x, e.y - 34); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(e.x, e.y - 34); ctx.lineTo(e.x + (e.faz ? -18 : 18), e.y - 28); ctx.lineTo(e.x, e.y - 22); ctx.closePath(); ctx.fill();
    });
    // oklar
    oklar.forEach((o) => {
      if (o.t < 0) return;
      const u = clamp(o.t / o.T, 0, 1), yuk = 70 + Math.abs(o.x1 - o.x0) * 0.12;
      const x = lerp(o.x0, o.x1, u), y = lerp(o.y0, o.y1, u) - yuk * 4 * u * (1 - u);
      const dx = o.x1 - o.x0, dy = (o.y1 - o.y0) - yuk * 4 * (1 - 2 * u);
      if (o.t <= o.T) DD.Cizim.ok(ctx, x, y, Math.atan2(dy, dx), 15, o.renk);
    });
    Parcacik.ciz(ctx);
    if (fm.balon) {
      const b = fm.balon, a = clamp(b.om / 0.3, 0, 1);
      ctx.globalAlpha = a; ctx.font = '800 17px Rubik, sans-serif'; ctx.textAlign = 'center';
      const w = ctx.measureText(b.yazi).width + 24;
      ctx.fillStyle = 'rgba(15,18,38,.88)'; DD.yuvarlakDikdortgen(ctx, b.x - w / 2, b.y - 22, w, 32, 14); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillText(b.yazi, b.x, b.y); ctx.globalAlpha = 1;
    }
  }

  let son = 0;
  function dongu(ts) { const dt = Math.min(0.05, (ts - son) / 1000 || 0.016); son = ts; adim(dt); ciz(); requestAnimationFrame(dongu); }

  /* ---------- Başlat ---------- */
  yeniOyun(); girisPanel(); requestAnimationFrame(dongu);
  window.__malazgirt = { get s() { return s; }, get mesgul() { return mesgul; }, kartOyna, adim, ciz, yeniOyun };
})();
