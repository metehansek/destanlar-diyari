/* ===== Destanlar Diyarı – İnteraktif Hikaye Motoru =====
   Veriyi window.STORIES[id] içinden okur. Yeni destan = yeni veri dosyası. */
(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 'ergenekon';
  const story = (window.STORIES || {})[id];

  const $ = (s) => document.getElementById(s);
  const el = {
    xp: $('xpSayac'), baslik: $('hikayeBaslik'), adim: $('adimBilgi'),
    statlar: $('statlar'), sahne: $('sahneKart'), sahneBaslik: $('sahneBaslik'),
    emoji: $('sahneEmoji'), metin: $('sahneMetin'), bilgi: $('bilgiKutu'),
    secenekler: $('secenekler'), son: $('sonKart'), basaBtn: $('basaBtn'),
    hata: $('hataKutu'),
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KAYIT = 'dd_story_' + id;
  let durum = null;       // { sahne, stats, adim }
  let timer = null;

  /* ---------- Depolama ---------- */
  const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const xpAl = () => Number(localStorage.getItem('dd_xp') || 0);
  function xpEkle(n) {
    try { localStorage.setItem('dd_xp', xpAl() + n); } catch {}
    el.xp.textContent = xpAl();
  }

  /* ---------- Başlat ---------- */
  if (!story) {
    el.hata.classList.remove('hidden');
    el.sahne.classList.add('hidden');
    return;
  }
  document.title = story.baslik + ' | Destanlar Diyarı';
  el.baslik.textContent = story.emoji + ' ' + story.baslik;
  el.xp.textContent = xpAl();
  el.basaBtn.addEventListener('click', () => { yeniOyun(); });

  const kayitli = oku(KAYIT, null);
  if (kayitli && story.sahneler[kayitli.sahne] && !story.sahneler[kayitli.sahne].bitis) {
    durum = kayitli;
  } else {
    durum = yeniDurum();
  }
  statlariCiz();
  sahneGoster(durum.sahne);

  function yeniDurum() {
    return { sahne: story.baslangicSahne, stats: { ...story.baslangic }, adim: 1 };
  }
  function yeniOyun() {
    durum = yeniDurum();
    yaz(KAYIT, durum);
    el.son.classList.add('hidden');
    el.sahne.classList.remove('hidden');
    statlariCiz();
    sahneGoster(durum.sahne);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- İstatistik çubukları ---------- */
  function statlariCiz(fark) {
    el.statlar.innerHTML = '';
    story.istatistikler.forEach((s) => {
      const v = Math.max(0, Math.min(10, durum.stats[s.key]));
      const d = fark && fark[s.key];
      const kutu = document.createElement('div');
      kutu.className = 'stat-kutu';
      kutu.innerHTML =
        `<div class="flex items-center justify-between text-sm font-bold">
           <span>${s.ikon} ${s.ad}</span>
           <span>${v}/10${d ? ` <span class="fark ${d > 0 ? 'art' : 'eks'}">${d > 0 ? '+' : ''}${d}</span>` : ''}</span>
         </div>
         <div class="bar"><div class="bar-ic" style="width:0;background:${s.renk}"></div></div>`;
      el.statlar.appendChild(kutu);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        kutu.querySelector('.bar-ic').style.width = (v * 10) + '%';
      }));
    });
  }

  /* ---------- Sahne ---------- */
  function sahneGoster(sahneId) {
    const sahne = story.sahneler[sahneId];
    if (!sahne) return;
    if (sahne.bitis) return bitisGoster();

    durum.sahne = sahneId;
    yaz(KAYIT, durum);

    el.adim.textContent = 'Bölüm ' + durum.adim;
    el.sahneBaslik.textContent = sahne.baslik;
    el.emoji.textContent = sahne.emoji;
    el.secenekler.innerHTML = '';
    el.bilgi.classList.add('hidden');
    el.sahne.classList.remove('sahne-gecis');
    void el.sahne.offsetWidth;
    el.sahne.classList.add('sahne-gecis');

    daktilo(sahne.metin, () => {
      if (sahne.bilgi) {
        el.bilgi.innerHTML = '<strong>💡 Biliyor muydun?</strong> ' + sahne.bilgi;
        el.bilgi.classList.remove('hidden');
      }
      sahne.secenekler.forEach((sec) => {
        const b = document.createElement('button');
        b.className = 'secenek secenek-gir';
        b.textContent = sec.yazi;
        b.addEventListener('click', () => secimYap(sec));
        el.secenekler.appendChild(b);
      });
    });
  }

  function secimYap(sec) {
    const etki = sec.etki || {};
    Object.keys(etki).forEach((k) => { durum.stats[k] = Math.max(0, Math.min(10, durum.stats[k] + etki[k])); });
    durum.adim += 1;
    statlariCiz(etki);
    sahneGoster(sec.git);
  }

  /* ---------- Daktilo efekti (tıklayınca atlar) ---------- */
  function daktilo(metin, bitti) {
    clearInterval(timer);
    el.secenekler.innerHTML = '';
    if (reduced) { el.metin.textContent = metin; bitti(); return; }
    let i = 0;
    const bitir = () => {
      clearInterval(timer); timer = null;
      el.metin.textContent = metin;
      el.metin.onclick = null;
      bitti();
    };
    el.metin.textContent = '';
    el.metin.onclick = bitir;
    timer = setInterval(() => {
      i += 2;
      el.metin.textContent = metin.slice(0, i);
      if (i >= metin.length) bitir();
    }, 16);
  }

  /* ---------- Bitiş ---------- */
  function bitisGoster() {
    const bitisAnahtar = story.bitisSec(durum.stats);
    const son = story.bitisler[bitisAnahtar];

    // İlerleme ve ödüller
    const bKey = 'dd_endings_' + id;
    const gorulen = oku(bKey, []);
    const yeni = !gorulen.includes(bitisAnahtar);
    const ilk = gorulen.length === 0;
    let kazanilanXP = 0;
    let yeniRozet = false;
    if (yeni) {
      gorulen.push(bitisAnahtar);
      yaz(bKey, gorulen);
      kazanilanXP = ilk ? story.ilkBitisXP : story.yeniBitisXP;
      xpEkle(kazanilanXP);
    }
    const rozetler = oku('dd_badges', []);
    if (!rozetler.includes(story.rozet.id)) {
      rozetler.push(story.rozet.id);
      yaz('dd_badges', rozetler);
      yeniRozet = true;
    }

    try { localStorage.removeItem(KAYIT); } catch {}
    el.sahne.classList.add('hidden');
    el.son.classList.remove('hidden');
    el.son.classList.remove('sahne-gecis'); void el.son.offsetWidth; el.son.classList.add('sahne-gecis');
    el.adim.textContent = 'Son';

    const ozet = story.istatistikler.map((s) =>
      `<span class="rozet !text-xs">${s.ikon} ${s.ad}: ${durum.stats[s.key]}</span>`).join('');

    el.son.innerHTML =
      `<div class="text-7xl mb-3">${son.emoji}</div>
       <h2 class="font-display font-extrabold text-3xl text-altin">${son.baslik}</h2>
       <p class="mt-4 text-lg leading-relaxed text-slate-200">${son.metin}</p>
       <div class="bilgi-kutu mt-6"><strong>💡 Biliyor muydun?</strong> ${son.bilgi}</div>
       <div class="mt-6 flex flex-wrap justify-center gap-2">${ozet}</div>
       <div class="mt-6 space-y-2">
         ${kazanilanXP ? `<p class="font-bold text-altin">⭐ +${kazanilanXP} XP kazandın!</p>` : '<p class="text-slate-400 text-sm">Bu sonu daha önce görmüştün, yeni bir son için farklı seçimler dene.</p>'}
         ${yeniRozet ? `<p class="font-bold text-yesil">🏅 Yeni rozet: ${story.rozet.ad}</p>` : ''}
         <p class="text-sm text-slate-400">Bulduğun son: ${gorulen.length} / ${Object.keys(story.bitisler).length}</p>
       </div>
       <div class="mt-8 flex flex-wrap justify-center gap-3">
         <button id="tekrarBtn" class="btn-ates">↺ Tekrar Oyna</button>
         <a href="../index.html" class="btn-cerceve">🏠 Ana Sayfa</a>
       </div>`;
    $('tekrarBtn').addEventListener('click', yeniOyun);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
})();
