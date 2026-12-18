/* ===== Nusret'in Gecesi – ekran katmanı ===== */
(function () {
  'use strict';
  const N = NUSRET;
  const $ = (id) => document.getElementById(id);
  let s, no = 0;

  const acik = () => Math.min(N.BOLUMLER.length - 1, Object.keys(DD.oku('dd_nusret', {})).length);
  const mesaj = (m) => { $('mesaj').textContent = m; };

  function bolumAc(n) {
    no = n; s = N.yeni(n);
    $('tahta').replaceChildren(...Array.from({ length: N.SUTUN * N.SATIR }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kare';
      b.addEventListener('click', () => hamle(i));
      return b;
    }));
    $('sonuc').classList.add('gizli');
    $('bekleBtn').disabled = false;
    mesaj('Yeşil çerçeveli kareye dokun. 🔦 Sarı kareye gidersen yakalanırsın!');
    ciz();
  }

  function ciz() {
    const hedefler = N.noktalar(no);
    [...$('tahta').children].forEach((k, i) => {
      // Yalnızca bir sonraki hamlenin ışığı gösterilir: sarı kareye gidersen yakalanırsın
      const tehlike = !s.son && N.isikta(no, i, s.t + 1);
      const golge = Math.floor(i / N.SUTUN) === N.GOLGE;
      const birakildi = s.birakilan.includes(i), hedef = hedefler.includes(i);
      const komsu = !s.son && N.komsuMu(s.yer, i) && i !== s.yer;
      k.className = 'kare' + (golge ? ' golge' : '') + (tehlike ? ' tehlike' : '') +
        (hedef && !birakildi ? ' hedef' : '') + (komsu && !tehlike ? ' guvenli' : '') +
        (i === s.yer && N.isikta(no, i, s.t) ? ' yakalandi' : '');
      k.textContent = i === s.yer ? '🚢' : birakildi ? '💣' : hedef ? '🎯' : i === N.BASLA ? '🏠' : '';
      if (i === s.yer) { k.classList.add('denizci'); k.innerHTML='<span aria-hidden="true" class="resim" style="--sheet:var(--oyun);--px:0%;--py:100%"></span>'; }
      k.setAttribute('aria-label', [golge ? 'gölge' : 'deniz', i === s.yer ? 'gemi' : '', hedef ? (birakildi ? 'mayın bırakıldı' : 'mayın noktası') : '',
        tehlike ? 'tehlikeli' : '', komsu && !tehlike ? 'güvenli adım' : ''].filter(Boolean).join(', '));
    });
    $('bekleBtn').textContent = !s.son && N.isikta(no, s.yer, s.t + 1) ? '⚠️ Bekleme, ışık geliyor' : '⏸️ Bekle';
    $('hudBolum').textContent = (no + 1) + '/' + N.BOLUMLER.length;
    $('hudMayin').textContent = s.birakilan.length + '/' + hedefler.length;
    $('hudHak').textContent = '❤️'.repeat(Math.max(0, s.hak)) || '—';
    $('hudGece').textContent = s.sinir - s.t;
    $('bolumAdi').textContent = N.BOLUMLER[no].ad;
    DD.xpGoster();
  }

  function hamle(i) {
    const r = N.oyna(s, i);
    if (!r) { if (!s.son) mesaj('Yalnızca komşu bir kareye gidebilirsin.'); return; }
    ciz();
    if (s.son) { bitir(); return; }
    if (r.yakalandi) mesaj('🔦 Projektöre yakalandın! Bir hakkın gitti.');
    else if (r.birakti) mesaj(s.birakilan.length === N.noktalar(no).length ? '💣 Hepsi tamam! Şimdi 🏠 başladığın yere dön.' : '💣 Mayın bırakıldı. Sıradaki noktaya!');
    else mesaj('Sessizce ilerliyorsun...');
  }

  function bitir() {
    const kazandi = s.son === 'kazandi';
    $('bekleBtn').disabled = true;
    mesaj('');
    let ek = '', baslik, metin, ust;
    if (kazandi) {
      const y = N.yildiz(s), kayit = DD.oku('dd_nusret', {});
      if (!kayit[no]) { DD.xpEkle(20); ek += '<p class="panel-xp">⭐ +20 XP</p>'; }
      kayit[no] = Math.max(kayit[no] || 0, y);
      DD.yaz('dd_nusret', kayit);
      if (Object.keys(kayit).length === N.BOLUMLER.length && DD.rozetVer('gece-nobetcisi')) ek += '<p class="panel-xp">🏅 Yeni rozet: 🌙 Gece Nöbetçisi</p>';
      ust = '⭐'.repeat(y) + '☆'.repeat(3 - y); baslik = 'Görev tamam!'; metin = '💡 ' + N.BOLUMLER[no].bilgi;
    } else {
      ust = s.son === 'sabah' ? '🌅' : '🔦';
      baslik = s.son === 'sabah' ? 'Sabah oldu' : 'Fark edildin';
      metin = s.son === 'sabah' ? 'Hava aydınlanmadan dönmen gerekiyordu. Daha kısa bir yol dene.' : 'Işığın nereye gideceğine bak; gerekirse gölgede bekle.';
    }
    const son = no === N.BOLUMLER.length - 1;
    $('sonuc').innerHTML = `
      <div class="son-emoji">${ust}</div>
      <h2 class="panel-baslik">${baslik}</h2>
      <p class="panel-metin">${metin}</p>
      ${ek}
      <div class="panel-butonlar">
        ${!kazandi ? '' : son ? '<a class="btn-ates" href="canakkale.html">⚓ Çanakkale Bölümü</a>' : '<button type="button" class="btn-ates" id="sonrakiBtn">Sonraki Bölüm ▶</button>'}
        <button type="button" class="btn-cerceve" id="yineBtn">↺ Tekrar Dene</button>
      </div>`;
    $('sonuc').classList.remove('gizli');
    if (kazandi && !son) $('sonrakiBtn').addEventListener('click', () => bolumAc(no + 1));
    $('yineBtn').addEventListener('click', () => bolumAc(no));
    DD.xpGoster();
    $('sonuc').scrollIntoView({ block: 'nearest', behavior: DD.reduced ? 'auto' : 'smooth' });
  }

  $('bekleBtn').addEventListener('click', () => hamle(s.yer));
  $('bastanBtn').addEventListener('click', () => bolumAc(no));
  bolumAc(acik());
})();
