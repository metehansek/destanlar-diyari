/* ===== Destanlar Diyarı – İnteraktif Hikaye Motoru =====
   - Hikaye verisi data/stories/<id>.js dosyasından yüklenir (id adres çubuğundan gelir).
   - Seçimler istatistikleri değiştirir ve "bayrak" bırakabilir; son, bunlara göre seçilir.
   - Bir seçenekte `gerek: 'bayrak'` varsa yalnızca o bayrak alınmışsa görünür. */
(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const id = (params.get('id') || 'ergenekon').toLowerCase();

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
  let story = null;
  let durum = null;       // { sahne, stats, adim, bayraklar: [] }
  let timer = null;

  /* ---------- Depolama ---------- */
  const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch (e) { return v; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const xpAl = () => Number(oku('dd_xp', 0)) || 0;
  function xpEkle(n) {
    try { localStorage.setItem('dd_xp', xpAl() + n); } catch (e) {}
    el.xp.textContent = xpAl();
  }

  /* ---------- Başlangıç: hikaye dosyasını yükle ---------- */
  el.xp.textContent = xpAl();
  el.basaBtn.addEventListener('click', () => { if (story) yeniOyun(); });

  function hataGoster() {
    el.hata.classList.remove('hidden');
    el.sahne.classList.add('hidden');
    el.statlar.innerHTML = '';
  }

  if (!/^[a-z0-9-]+$/.test(id)) {
    hataGoster();
  } else {
    const s = document.createElement('script');
    s.src = '../data/stories/' + id + '.js';
    s.onload = () => {
      story = (window.STORIES || {})[id];
      if (story) basla(); else hataGoster();
    };
    s.onerror = hataGoster;
    document.head.appendChild(s);
  }

  function basla() {
    document.title = story.baslik + ' | Destanlar Diyarı';
    el.baslik.textContent = story.emoji + ' ' + story.baslik;

    const resimler = {'ergenekon': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:0%;--py:0%"></span>', 'bozkurt': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:100%;--py:0%"></span>', 'oguz-kagan': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:0%;--py:50%"></span>', 'yaratilis': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:100%;--py:50%"></span>', 'bogac-han': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:0%;--py:100%"></span>', 'istanbul-fethi': '<span aria-hidden="true" class="resim" style="--sheet:var(--destan);--px:100%;--py:100%"></span>', 'canakkale': '<span aria-hidden="true" class="resim" style="--sheet:var(--tarih);--px:0%;--py:0%"></span>', 'kurtulus-savasi': '<span aria-hidden="true" class="resim" style="--sheet:var(--tarih);--px:100%;--py:0%"></span>', 'manas': '<span aria-hidden="true" class="resim" style="--sheet:var(--tarih);--px:0%;--py:50%"></span>', 'piri': '<span aria-hidden="true" class="resim" style="--sheet:var(--tarih);--px:100%;--py:50%"></span>', 'orhon': '<span aria-hidden="true" class="resim" style="--sheet:var(--tarih);--px:0%;--py:100%"></span>'};
    if(resimler[id]) el.sahne.insertAdjacentHTML('afterbegin',resimler[id]);
    const kaynak = document.createElement('a');
    kaynak.href = '../kesif/index.html#' + id;
    kaynak.textContent = 'Kaynak ve oyun uyarlaması ↗';
    kaynak.style.cssText = 'display:block;color:#ffca77;text-decoration:underline;text-align:center;margin:.6rem';
    el.baslik.after(kaynak);
    const kayitli = oku(KAYIT, null);
    if (kayitli && story.sahneler[kayitli.sahne] && !story.sahneler[kayitli.sahne].bitis) {
      durum = kayitli;
      durum.bayraklar = durum.bayraklar || [];
    } else {
      durum = yeniDurum();
    }
    statlariCiz();
    sahneGoster(durum.sahne);
  }

  function yeniDurum() {
    return { sahne: story.baslangicSahne, stats: { ...story.baslangic }, adim: 1, bayraklar: [] };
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
  function gorunenSecenekler(sahne) {
    return sahne.secenekler.filter((sec) => !sec.gerek || durum.bayraklar.includes(sec.gerek));
  }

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
      gorunenSecenekler(sahne).forEach((sec) => {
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
    Object.keys(etki).forEach((k) => {
      durum.stats[k] = Math.max(0, Math.min(10, durum.stats[k] + etki[k]));
    });
    if (sec.bayrak && !durum.bayraklar.includes(sec.bayrak)) durum.bayraklar.push(sec.bayrak);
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
    const bitisAnahtar = story.bitisSec(durum.stats, new Set(durum.bayraklar));
    const son = story.bitisler[bitisAnahtar];
    const toplamSon = Object.keys(story.bitisler).length;

    const bKey = 'dd_endings_' + id;
    const gorulen = oku(bKey, []);
    const yeni = !gorulen.includes(bitisAnahtar);
    const ilk = gorulen.length === 0;
    let kazanilanXP = 0;
    const yeniRozetler = [];

    if (yeni) {
      gorulen.push(bitisAnahtar);
      yaz(bKey, gorulen);
      kazanilanXP += ilk ? story.ilkBitisXP : story.yeniBitisXP;
    }
    const tumuBulundu = gorulen.length >= toplamSon;
    const rozetler = oku('dd_badges', []);
    const rozetVer = (r) => {
      if (r && !rozetler.includes(r.id)) { rozetler.push(r.id); yeniRozetler.push(r.ad); }
    };
    rozetVer(story.rozet);
    if (tumuBulundu && story.ustaRozet) {
      const onceki = rozetler.includes(story.ustaRozet.id);
      rozetVer(story.ustaRozet);
      if (!onceki) kazanilanXP += story.tumSonlarXP || 0;
    }
    yaz('dd_badges', rozetler);
    if (kazanilanXP) xpEkle(kazanilanXP);

    try { localStorage.removeItem(KAYIT); } catch (e) {}
    el.sahne.classList.add('hidden');
    el.son.classList.remove('hidden');
    el.son.classList.remove('sahne-gecis'); void el.son.offsetWidth; el.son.classList.add('sahne-gecis');
    el.adim.textContent = 'Son';

    const ozet = story.istatistikler.map((s) =>
      `<span class="rozet !text-xs">${s.ikon} ${s.ad}: ${durum.stats[s.key]}</span>`).join('');

    // Bulunan / bulunmayan sonlar
    const sonlar = Object.keys(story.bitisler).map((k) => {
      const b = story.bitisler[k];
      return gorulen.includes(k)
        ? `<span class="son-etiket bulundu" title="${b.baslik}">${b.emoji} ${b.baslik}</span>`
        : `<span class="son-etiket kilitli" title="Henüz bulunmadı">❓ ???</span>`;
    }).join('');

    el.son.innerHTML =
      `<div class="text-7xl mb-3">${son.emoji}</div>
       <h2 class="font-display font-extrabold text-3xl text-altin">${son.baslik}</h2>
       <p class="mt-4 text-lg leading-relaxed text-slate-200">${son.metin}</p>
       <div class="bilgi-kutu mt-6"><strong>💡 Biliyor muydun?</strong> ${son.bilgi}</div>
       <div class="mt-6 flex flex-wrap justify-center gap-2">${ozet}</div>
       <div class="mt-6 space-y-2">
         ${kazanilanXP ? `<p class="font-bold text-altin">⭐ +${kazanilanXP} XP kazandın!</p>` : '<p class="text-slate-400 text-sm">Bu sonu daha önce görmüştün. Yeni bir son için farklı seçimler dene.</p>'}
         ${yeniRozetler.map((r) => `<p class="font-bold text-yesil">🏅 Yeni rozet: ${r}</p>`).join('')}
         ${tumuBulundu ? '<p class="font-bold text-bozkurt">🌟 Bu destanın bütün sonlarını buldun!</p>' : ''}
       </div>
       <div class="mt-6">
         <p class="text-sm text-slate-400 mb-2">Bulduğun sonlar: ${gorulen.length} / ${toplamSon}</p>
         <div class="flex flex-wrap justify-center gap-2">${sonlar}</div>
       </div>
       <div class="mt-8 flex flex-wrap justify-center gap-3">
         <button id="tekrarBtn" class="btn-ates">↺ Tekrar Oyna</button>
         <a href="../index.html#destanlar" class="btn-cerceve">📜 Diğer Destanlar</a>
       </div>`;
    $('tekrarBtn').addEventListener('click', yeniOyun);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
})();
