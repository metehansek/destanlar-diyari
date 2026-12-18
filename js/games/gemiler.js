/* ===== Gemiler Karadan – ekran katmanı ===== */
(function () {
  'use strict';
  const G = GEMILER;
  const $ = (id) => document.getElementById(id);
  const IKON = { K: '🪨', E: '🏠', T: '⛰️', Y: '🛢️', H: '⚓', S: '🌊' };
  const AD = { K: 'kaya', E: 'ev', T: 'tepe', Y: 'yağ kabı', H: 'Haliç', S: 'Boğaz kıyısı', '.': 'düzlük' };
  let s, no = 0, kayiyor = false, zaman = null;

  const acik = () => Math.min(G.BOLUMLER.length - 1, Object.keys(DD.oku('dd_gemiler', {})).length);

  function bolumAc(n) {
    clearTimeout(zaman);
    no = n; s = G.yeni(n); kayiyor = false;
    const tahta = $('tahta');
    tahta.style.setProperty('--sutun', s.b.C);
    tahta.replaceChildren(...Array.from({ length: s.b.R * s.b.C }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kare';
      b.addEventListener('click', () => bas(i));
      return b;
    }));
    $('sonuc').classList.add('gizli');
    mesaj('Parlayan kareye dokunarak 🌊 kıyıdan ⚓ Haliç\'e yol döşe. Bütün 🛢️ yağları topla.');
    ciz();
  }
  const mesaj = (m) => { $('mesaj').textContent = m; };

  function ciz(gemi) {
    const gemiYeri = gemi === undefined ? s.b.bas : gemi;
    const uc = s.yol[s.yol.length - 1];
    [...$('tahta').children].forEach((k, i) => {
      const h = s.b.hucre(i), yolda = s.yol.includes(i);
      const komsu = !yolda && !G.vardi(s) && h !== 'K' && h !== 'E' &&
        Math.abs(Math.floor(i / s.b.C) - Math.floor(uc / s.b.C)) + Math.abs((i % s.b.C) - (uc % s.b.C)) === 1;
      k.className = 'kare k-' + (h === '.' ? 'duz' : h) + (yolda ? ' yol' : '') + (komsu ? ' aday' : '');
      k.textContent = i === gemiYeri ? '⛵' : (IKON[h] || (yolda ? '🪵' : ''));
      if (i === gemiYeri) { k.classList.add('denizci'); k.innerHTML='<span aria-hidden="true" class="resim" style="--sheet:var(--oyun);--px:100%;--py:50%"></span>'; }
      k.setAttribute('aria-label', AD[h] + (yolda ? ', yolda' : '') + (i === gemiYeri ? ', gemi' : ''));
    });
    $('hudBolum').textContent = (no + 1) + '/' + G.BOLUMLER.length;
    $('hudKalas').textContent = s.kalas - G.harcanan(s);
    $('hudYag').textContent = G.toplanan(s) + '/' + s.b.yaglar.length;
    $('bolumAdi').textContent = G.BOLUMLER[no].ad;
    DD.xpGoster();
  }

  function bas(i) {
    if (kayiyor) return;
    const r = G.dokun(s, i);
    const uyari = { engel: 'Buradan gemi geçmez!', uzak: 'Yolun ucuna komşu bir kare seç.', kalas: 'Kalasın yetmiyor. Yoldaki bir kareye dokunup geri dön.', bitti: '' }[r];
    if (uyari !== undefined) { mesaj(uyari); return; }
    ciz();
    if (G.kazandi(s)) kaydir();
    else if (G.vardi(s)) mesaj('Haliç\'e vardın ama yağlar eksik! Yoldaki bir kareye dokunup geri dön.');
    else mesaj(r === 'geri' ? 'Geri alındı.' : 'Güzel, devam et.');
  }

  function kaydir() {
    kayiyor = true; mesaj('Heyamola! Gemi yürüyor...');
    let i = 0;
    (function adim() {
      ciz(s.yol[i]);
      if (++i < s.yol.length) zaman = setTimeout(adim, DD.reduced ? 0 : 260);
      else zaman = setTimeout(bitir, DD.reduced ? 0 : 400);
    })();
  }

  function bitir() {
    const y = G.yildiz(s), kayit = DD.oku('dd_gemiler', {});
    let xp = 0, rozet = false;
    if (!kayit[no]) xp = 20;
    kayit[no] = Math.max(kayit[no] || 0, y);
    DD.yaz('dd_gemiler', kayit);
    if (xp) DD.xpEkle(xp);
    if (Object.keys(kayit).length === G.BOLUMLER.length) rozet = DD.rozetVer('kizak-ustasi');
    mesaj('');
    const son = no === G.BOLUMLER.length - 1;
    $('sonuc').innerHTML = `
      <div class="son-emoji">${'⭐'.repeat(y)}${'☆'.repeat(3 - y)}</div>
      <h2 class="panel-baslik">${son ? 'Gemiler Haliç\'te!' : 'Gemi Haliç\'e indi!'}</h2>
      <p class="panel-metin">💡 ${G.BOLUMLER[no].bilgi}</p>
      <p class="panel-ince">Kullandığın kalas: ${G.harcanan(s)} · En az: ${s.enIyi}</p>
      ${xp ? `<p class="panel-xp">⭐ +${xp} XP</p>` : ''}
      ${rozet ? '<p class="panel-xp">🏅 Yeni rozet: 🪵 Kızak Ustası</p>' : ''}
      <div class="panel-butonlar">
        ${son ? '<a class="btn-ates" href="istanbul.html">🏰 Fetih Bölümü</a>' : '<button type="button" class="btn-ates" id="sonrakiBtn">Sonraki Bölüm ▶</button>'}
        <button type="button" class="btn-cerceve" id="yineBtn">↺ Tekrar Dene</button>
      </div>`;
    $('sonuc').classList.remove('gizli');
    if (!son) $('sonrakiBtn').addEventListener('click', () => bolumAc(no + 1));
    $('yineBtn').addEventListener('click', () => bolumAc(no));
    $('sonuc').scrollIntoView({ block: 'nearest', behavior: DD.reduced ? 'auto' : 'smooth' });
  }

  $('bastanBtn').addEventListener('click', () => bolumAc(no));
  bolumAc(acik());
})();
