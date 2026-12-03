/* ===== Destanlar Diyarı – Oyunlar için ortak altyapı =====
   - XP, rozet, rekor kaydı (localStorage)
   - Canvas kurulumu ve işaretçi koordinatları
   - 2D karakter çizimleri: alp, atlı, bozkurt, gölge, hedefler, ağaç, bayrak
   Görsellerin hepsi kodla çizilir; dış resim dosyası gerekmez. */
window.DD = (function () {
  'use strict';

  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Depolama ---------- */
  const oku = (k, v) => { try { const x = JSON.parse(localStorage.getItem(k)); return x === null || x === undefined ? v : x; } catch (e) { return v; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const xpAl = () => Number((function () { try { return localStorage.getItem('dd_xp'); } catch (e) { return 0; } })() || 0);
  function xpGoster() { const e = document.getElementById('xpSayac'); if (e) e.textContent = xpAl(); }
  function xpEkle(n) { try { localStorage.setItem('dd_xp', xpAl() + n); } catch (e) {} xpGoster(); }
  function rozetVer(id) {
    const r = oku('dd_badges', []);
    if (r.includes(id)) return false;
    r.push(id); yaz('dd_badges', r); return true;
  }
  function rekor(anahtar, skor) {
    const k = 'dd_rekor_' + anahtar;
    const eski = Number(oku(k, 0));
    if (skor > eski) { yaz(k, skor); return { yeni: true, eski }; }
    return { yeni: false, eski };
  }

  /* ---------- Canvas ---------- */
  function canvasKur(cv, W, H) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }
  function imlec(cv, ev, W, H) {
    const r = cv.getBoundingClientRect();
    const t = ev.touches && ev.touches[0] ? ev.touches[0] : ev;
    return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height };
  }

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  // Tohumlu sahte rastgele: arka plan çimleri her karede aynı kalsın
  const tohum = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

  function yuvarlakDikdortgen(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------- Çizimler ---------- */
  const Cizim = {};

  Cizim.gokyuzu = function (ctx, W, H, t, tema) {
    tema = tema || 'gunduz';
    const renk = { gunduz: ['#3d8bf0', '#cfe9ff'], aksam: ['#35245f', '#ff9a5a'], gece: ['#060917', '#2a3470'] }[tema];
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.85);
    g.addColorStop(0, renk[0]); g.addColorStop(1, renk[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // güneş / ay
    if (tema === 'gece') {
      ctx.fillStyle = '#f4f1d0'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.16, 26, 0, 7); ctx.fill();
      ctx.fillStyle = renk[0]; ctx.beginPath(); ctx.arc(W * 0.82 + 10, H * 0.16 - 4, 24, 0, 7); ctx.fill();
      for (let i = 0; i < 40; i++) {
        const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i));
        ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
        ctx.fillRect(tohum(i) * W, tohum(i + 50) * H * 0.55, 2, 2);
      }
    } else {
      ctx.fillStyle = tema === 'aksam' ? '#ffd27a' : '#fff6b0';
      ctx.beginPath(); ctx.arc(W * 0.8, H * (tema === 'aksam' ? 0.34 : 0.17), 34, 0, 7); ctx.fill();
    }
    // uzak dağlar
    ctx.fillStyle = tema === 'gece' ? '#10153a' : tema === 'aksam' ? '#4a2f6e' : '#6f93c4';
    ctx.beginPath(); ctx.moveTo(0, H * 0.78);
    for (let x = 0; x <= W; x += 30) ctx.lineTo(x, H * 0.78 - 55 - 38 * Math.sin(x * 0.011 + 1) - 22 * Math.sin(x * 0.029));
    ctx.lineTo(W, H * 0.78); ctx.closePath(); ctx.fill();
    // bulutlar
    if (tema !== 'gece') {
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 290 + t * 12 * (0.6 + i * 0.15)) % (W + 200)) - 100, cy = 50 + i * 38;
        ctx.beginPath(); ctx.ellipse(cx, cy, 52, 15, 0, 0, 7); ctx.ellipse(cx + 28, cy - 9, 34, 14, 0, 0, 7); ctx.fill();
      }
    }
  };

  Cizim.zemin = function (ctx, W, yUst, H, t, tema) {
    tema = tema || 'gunduz';
    const renk = { gunduz: ['#5fae4f', '#2f7a36'], aksam: ['#6b6a3a', '#3b3a22'], gece: ['#183a2c', '#0b1b16'] }[tema];
    const g = ctx.createLinearGradient(0, yUst, 0, H);
    g.addColorStop(0, renk[0]); g.addColorStop(1, renk[1]);
    ctx.fillStyle = g; ctx.fillRect(0, yUst, W, H - yUst);
    ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = 2;
    for (let i = 0; i < 70; i++) {
      const x = tohum(i * 3.1) * W, y = yUst + 6 + tohum(i * 7.7) * (H - yUst - 8);
      const sal = Math.sin(t * 2 + i) * 2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sal, y - 7); ctx.stroke();
    }
  };

  Cizim.golge = function (ctx, x, y, rx, ry) {
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
  };

  // Ayakta okçu / yiğit. (x,y) = ayak altı. o: olcek, yon(1 sağa bakar), t, kos, tunik, bork, cekis(0..1), yay
  Cizim.alp = function (ctx, x, y, o) {
    o = o || {};
    const s = o.olcek || 1, yon = o.yon || 1, t = o.t || 0, cekis = o.cekis || 0;
    const kos = o.kos ? Math.sin(t * 13) : 0;
    const bob = o.kos ? -Math.abs(Math.sin(t * 13)) * 3 : Math.sin(t * 2.2 + (o.faz || 0)) * -1;
    Cizim.golge(ctx, x, y + 2, 15 * s, 4 * s);
    ctx.save(); ctx.translate(x, y + bob * s); ctx.scale(yon * s, s);
    ctx.lineCap = 'round';
    // bacaklar
    ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-4, -24); ctx.lineTo(-4 + kos * 8, -1); ctx.moveTo(4, -24); ctx.lineTo(4 - kos * 8, -1); ctx.stroke();
    // gövde
    ctx.fillStyle = o.tunik || '#2f80ed'; yuvarlakDikdortgen(ctx, -11, -52, 22, 32, 7); ctx.fill();
    ctx.fillStyle = '#e0b24a'; ctx.fillRect(-11, -34, 22, 4);
    // baş
    ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(0, -62, 9, 0, 7); ctx.fill();
    ctx.fillStyle = o.bork || '#c0392b';
    ctx.beginPath(); ctx.moveTo(-10, -65); ctx.quadraticCurveTo(0, -92, 10, -65); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(3, -63, 2, 2.4); ctx.fillRect(1, -57, 8, 2); // göz, bıyık
    // kol
    ctx.strokeStyle = '#f0c8a0'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(5, -46); ctx.lineTo(19 - cekis * 2, -48); ctx.stroke();
    if (o.yay !== false) {
      const R = 22, cx = 17;
      ctx.strokeStyle = '#6b3f1d'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(cx, -48, R, -1.15, 1.15); ctx.stroke();
      const ux = cx + R * Math.cos(-1.15), uy = -48 + R * Math.sin(-1.15), lx = cx + R * Math.cos(1.15), ly = -48 + R * Math.sin(1.15);
      ctx.strokeStyle = '#f3f3f3'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(ux, uy); ctx.lineTo(cx - cekis * 16 + 8, -48); ctx.lineTo(lx, ly); ctx.stroke();
      if (cekis > 0.05) { ctx.strokeStyle = '#d9c9a0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx - cekis * 16 + 8, -48); ctx.lineTo(cx + 26, -48); ctx.stroke(); }
    }
    ctx.restore();
  };

  // Atlı: (x,y) = toynak hizası. o: olcek, yon, t, kos, renk (at), tunik, bork, yay, kalkan, zirh, cekis
  Cizim.atli = function (ctx, x, y, o) {
    o = o || {};
    const s = o.olcek || 1, yon = o.yon || 1, t = o.t || 0;
    const ph = t * (o.kos ? 15 : 2.4) + (o.faz || 0);
    const renk = o.renk || '#8b5a2b';
    Cizim.golge(ctx, x, y + 2, 40 * s, 6 * s);
    ctx.save(); ctx.translate(x, y); ctx.scale(yon * s, s); ctx.lineCap = 'round';
    // bacaklar
    ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 5.5;
    const sal = o.kos ? 13 : 2.5;
    [[-22, 0], [-14, 2.2], [20, 1.1], [28, 3.3]].forEach((b) => {
      ctx.beginPath(); ctx.moveTo(b[0], -32); ctx.lineTo(b[0] + Math.sin(ph + b[1]) * sal, -1 - Math.max(0, Math.cos(ph + b[1])) * (o.kos ? 6 : 0)); ctx.stroke();
    });
    // kuyruk
    ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-31, -46); ctx.quadraticCurveTo(-46, -40 + Math.sin(ph) * 5, -50, -24 + Math.sin(ph + 1) * 5); ctx.stroke();
    // gövde
    ctx.fillStyle = renk; ctx.beginPath(); ctx.ellipse(0, -42, 33, 14, 0, 0, 7); ctx.fill();
    // boyun + baş
    ctx.strokeStyle = renk; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(22, -48); ctx.lineTo(37, -70); ctx.stroke();
    ctx.fillStyle = renk; ctx.beginPath(); ctx.ellipse(45, -73, 12, 6.5, 0.55, 0, 7); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(46, -75, 1.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(30, -70); ctx.lineTo(36, -52); ctx.stroke(); // yele
    // eyer
    ctx.fillStyle = o.eyer || '#b03a2e'; ctx.fillRect(-9, -57, 18, 7);
    // binici
    const bx = -2;
    ctx.fillStyle = o.tunik || '#2f80ed'; yuvarlakDikdortgen(ctx, bx - 8, -86, 16, 30, 6); ctx.fill();
    if (o.zirh) { ctx.fillStyle = 'rgba(210,210,220,.8)'; yuvarlakDikdortgen(ctx, bx - 8, -86, 16, 18, 5); ctx.fill(); }
    ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(bx + 1, -94, 7.5, 0, 7); ctx.fill();
    ctx.fillStyle = o.zirh ? '#9aa3ad' : (o.bork || '#c0392b');
    ctx.beginPath(); ctx.moveTo(bx - 8, -96); ctx.quadraticCurveTo(bx + 1, o.zirh ? -108 : -117, bx + 10, -96); ctx.closePath(); ctx.fill();
    if (o.zirh) { ctx.fillStyle = '#c0392b'; ctx.fillRect(bx - 1, -112, 4, 8); }
    if (o.kalkan) {
      ctx.fillStyle = o.kalkanRenk || '#7b1e1e'; ctx.beginPath(); ctx.arc(bx + 12, -72, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#e0b24a'; ctx.beginPath(); ctx.arc(bx + 12, -72, 4.5, 0, 7); ctx.fill();
    }
    if (o.yay) {
      const cekis = o.cekis || 0;
      ctx.strokeStyle = '#f0c8a0'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(bx + 4, -80); ctx.lineTo(bx + 20, -82); ctx.stroke();
      ctx.strokeStyle = '#6b3f1d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx + 22, -82, 20, -1.15, 1.15); ctx.stroke();
      ctx.strokeStyle = '#f3f3f3'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx + 22 + 20 * Math.cos(-1.15), -82 + 20 * Math.sin(-1.15)); ctx.lineTo(bx + 14 - cekis * 14, -82); ctx.lineTo(bx + 22 + 20 * Math.cos(1.15), -82 + 20 * Math.sin(1.15)); ctx.stroke();
    }
    if (o.mizrak) {
      ctx.strokeStyle = '#6b3f1d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 4, -66); ctx.lineTo(bx + 60, -100); ctx.stroke();
      ctx.fillStyle = '#cfd5db'; ctx.beginPath(); ctx.moveTo(bx + 60, -100); ctx.lineTo(bx + 50, -101); ctx.lineTo(bx + 56, -92); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };

  // Bozkurt. (x,y) = ayak altı
  Cizim.kurt = function (ctx, x, y, o) {
    o = o || {};
    const s = o.olcek || 1, yon = o.yon || 1, t = o.t || 0;
    const ph = t * (o.kos ? 14 : 2);
    const gov = o.renk || '#9ba3ad';
    Cizim.golge(ctx, x, y + 2, 28 * s, 5 * s);
    ctx.save(); ctx.translate(x, y); ctx.scale(yon * s, s); ctx.lineCap = 'round';
    ctx.strokeStyle = '#6d747d'; ctx.lineWidth = 5;
    const sal = o.kos ? 10 : 1.5;
    [[-15, 0], [-8, 2.2], [12, 1.1], [19, 3.3]].forEach((b) => {
      ctx.beginPath(); ctx.moveTo(b[0], -17); ctx.lineTo(b[0] + Math.sin(ph + b[1]) * sal, -1); ctx.stroke();
    });
    ctx.strokeStyle = gov; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-22, -26); ctx.quadraticCurveTo(-36, -20 + Math.sin(ph) * 3, -38, -8 + Math.sin(ph + 1) * 3); ctx.stroke();
    ctx.fillStyle = gov; ctx.beginPath(); ctx.ellipse(0, -26, 25, 11, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(24, -35, 11, 9, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(30, -38); ctx.lineTo(46, -32); ctx.lineTo(31, -28); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(20, -42); ctx.lineTo(23, -54); ctx.lineTo(28, -42); ctx.closePath(); ctx.fill(); // kulak
    ctx.fillStyle = o.parilti ? '#ffe066' : '#f3d14a'; ctx.beginPath(); ctx.arc(28, -37, 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(45, -32, 2, 0, 7); ctx.fill();
    if (o.parilti) {
      ctx.strokeStyle = 'rgba(255,224,102,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(2, -28, 34, 20, 0, 0, 7); ctx.stroke();
    }
    ctx.restore();
  };

  // Karanlık gölge (Erlik'in uşağı) – kıyafetsiz, korkutmayan bir bulut-hayalet
  Cizim.hayalet = function (ctx, x, y, o) {
    o = o || {};
    const s = o.olcek || 1, t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const boy = 78 + Math.sin(t * 3) * 4;
    ctx.fillStyle = 'rgba(40,16,70,.88)';
    ctx.beginPath(); ctx.moveTo(-26, 0);
    ctx.quadraticCurveTo(-34, -boy * 0.8, 0, -boy);
    ctx.quadraticCurveTo(34, -boy * 0.8, 26, 0);
    for (let i = 4; i >= 0; i--) ctx.lineTo(-26 + i * 13, 0 + (i % 2 ? 9 : 0) + Math.sin(t * 5 + i) * 3);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,60,80,.95)';
    ctx.beginPath(); ctx.arc(-9, -boy * 0.62, 4.5, 0, 7); ctx.arc(9, -boy * 0.62, 4.5, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(180,120,255,.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -boy * 0.45, 34 + Math.sin(t * 4) * 3, 0, 7); ctx.stroke();
    ctx.restore();
  };

  Cizim.agac = function (ctx, x, y, o) {
    o = o || {};
    const s = o.olcek || 1, t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.isik) {
      const g = ctx.createRadialGradient(0, -110, 10, 0, -110, 120);
      g.addColorStop(0, 'rgba(255,224,102,.6)'); g.addColorStop(1, 'rgba(255,224,102,0)');
      ctx.fillStyle = g; ctx.fillRect(-130, -240, 260, 260);
    }
    ctx.fillStyle = '#5b3a1c'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-7, -90); ctx.lineTo(7, -90); ctx.lineTo(12, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5b3a1c'; ctx.lineWidth = 5;
    for (let i = 0; i < 9; i++) { // dokuz dal
      const a = -Math.PI / 2 + (i - 4) * 0.34;
      ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(Math.cos(a) * 62, -80 + Math.sin(a) * 62); ctx.stroke();
    }
    ctx.fillStyle = '#2f9e44';
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.34;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 66, -80 + Math.sin(a) * 66 + Math.sin(t * 2 + i) * 1.5, 16, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#37b24d'; ctx.beginPath(); ctx.arc(0, -120, 24, 0, 7); ctx.fill();
    ctx.restore();
  };

  Cizim.bayrak = function (ctx, x, y, o) {
    o = o || {};
    const t = o.t || 0, h = o.yukseklik || 60, w = o.genislik || 34;
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
    ctx.fillStyle = o.renk || '#e74c3c';
    ctx.beginPath(); ctx.moveTo(x, y - h);
    for (let i = 0; i <= 8; i++) ctx.lineTo(x + (w * i) / 8, y - h + Math.sin(t * 6 + i * 0.8) * 3);
    for (let i = 8; i >= 0; i--) ctx.lineTo(x + (w * i) / 8, y - h + h * 0.38 + Math.sin(t * 6 + i * 0.8) * 3);
    ctx.closePath(); ctx.fill();
  };

  // Hedefler
  Cizim.tabak = function (ctx, x, y, r, t) { // havada uçan kil tabak
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 4) * 0.12);
    ctx.fillStyle = '#d35400'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f5cba7'; ctx.beginPath(); ctx.ellipse(0, -1, r * 0.65, r * 0.32, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#d35400'; ctx.beginPath(); ctx.ellipse(0, -1, r * 0.3, r * 0.15, 0, 0, 7); ctx.fill();
    ctx.restore();
  };
  Cizim.ok = function (ctx, x, y, aci, uz, renk) {
    uz = uz || 26;
    ctx.save(); ctx.translate(x, y); ctx.rotate(aci);
    ctx.strokeStyle = renk || '#f1e4c3'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-uz, 0); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillStyle = '#cfd5db'; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-3, -3.5); ctx.lineTo(-3, 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c0392b'; ctx.fillRect(-uz, -2.4, 5, 1.6); ctx.fillRect(-uz, 0.8, 5, 1.6);
    ctx.restore();
  };

  // Küçük 2D bulut efekti ve parçacıklar
  const Parcacik = {
    liste: [],
    ekle(x, y, n, renk, hiz, omur) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, v = (hiz || 120) * (0.3 + Math.random() * 0.9);
        this.liste.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, om: omur || 0.7, t: 0, renk: renk || '#fbbf24', r: 2 + Math.random() * 3 });
      }
    },
    yaz(x, y, metin, renk) { this.liste.push({ x, y, vx: 0, vy: -50, om: 0.9, t: 0, metin, renk: renk || '#fff', yazi: true }); },
    guncelle(dt) {
      for (const p of this.liste) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (!p.yazi) p.vy += 260 * dt; }
      this.liste = this.liste.filter((p) => p.t < p.om);
    },
    ciz(ctx) {
      for (const p of this.liste) {
        const a = 1 - p.t / p.om;
        ctx.globalAlpha = clamp(a, 0, 1);
        if (p.yazi) {
          ctx.font = '800 22px Rubik, sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.strokeText(p.metin, p.x, p.y);
          ctx.fillStyle = p.renk; ctx.fillText(p.metin, p.x, p.y);
        } else { ctx.fillStyle = p.renk; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    },
    temizle() { this.liste = []; },
  };

  xpGoster();
  return { reduced, oku, yaz, xpAl, xpEkle, xpGoster, rozetVer, rekor, canvasKur, imlec, clamp, lerp, ease, tohum, Cizim, Parcacik, yuvarlakDikdortgen };
})();
