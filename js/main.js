/* ===== Destanlar Diyarı – ana sayfa betiği ===== */

/* ---------- 1) Mobil menü ---------- */
const menuBtn = document.getElementById('menuBtn');
const mobilMenu = document.getElementById('mobilMenu');
menuBtn.addEventListener('click', () => mobilMenu.classList.toggle('hidden'));
mobilMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobilMenu.classList.add('hidden'))
);

/* ---------- 2) Kaydırınca belirme ---------- */
const gozlemci = new IntersectionObserver((kayitlar) => {
  kayitlar.forEach(k => {
    if (k.isIntersecting) {
      k.target.classList.add('gorundu');
      gozlemci.unobserve(k.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => gozlemci.observe(el));

/* ---------- 3) Yıldızlı arka plan ---------- */
(function yildizAlani() {
  const canvas = document.getElementById('yildizlar');
  const ctx = canvas.getContext('2d');
  let w, h, yildizlar = [];

  function boyutla() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const adet = Math.min(140, Math.floor((w * h) / 12000));
    yildizlar = Array.from({ length: adet }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      hiz: Math.random() * 0.15 + 0.03,
      faz: Math.random() * Math.PI * 2,
    }));
  }

  function ciz(t) {
    ctx.clearRect(0, 0, w, h);
    for (const y of yildizlar) {
      const parlak = 0.4 + 0.6 * Math.abs(Math.sin(t / 1200 + y.faz));
      ctx.beginPath();
      ctx.arc(y.x, y.y, y.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${parlak})`;
      ctx.fill();
      y.y += y.hiz;
      if (y.y > h) { y.y = 0; y.x = Math.random() * w; }
    }
    requestAnimationFrame(ciz);
  }

  window.addEventListener('resize', boyutla);
  boyutla();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(ciz);
})();

/* ---------- 4) XP sayacı (localStorage) ---------- */
const xpSayac = document.getElementById('xpSayac');
function xpYukle() { try{return Number(localStorage.getItem('dd_xp') || 0)}catch{return 0} }
function xpEkle(miktar) {
  const yeni = xpYukle() + miktar;
  try{localStorage.setItem('dd_xp', yeni)}catch{}
  xpSayac.textContent = yeni;
}
xpSayac.textContent = xpYukle();

/* ---------- 4b) Destan kartlarında ilerleme, rozet vitrininde kazanılanlar ---------- */
(function ilerleme() {
  const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch (e) { return v; } };
  document.querySelectorAll('[data-story]').forEach((kart) => {
    const toplam = Number(kart.dataset.sonlar) || 0;
    const bulunan = oku('dd_endings_' + kart.dataset.story, []).length;
    const etiket = kart.querySelector('.etiket');
    if (etiket && bulunan > 0) etiket.textContent = bulunan + '/' + toplam + ' son';
  });
  const rozetler = oku('dd_badges', []);
  document.querySelectorAll('.rozet[data-rozet]').forEach((r) => {
    r.classList.add(rozetler.includes(r.dataset.rozet) ? 'kazanildi' : 'kilitli');
  });
})();

/* ---------- 5) Mini interaktif hikaye (Ergenekon demosu) ----------
   Hikaye bir "sahne grafı"dır: her sahnenin metni ve seçenekleri vardır.
   Yeni destanlar eklemek için sadece bu veri yapısını (ileride JSON dosyasını) çoğaltırsın. */
const ergenekon = {
  baslangic: {
    metin: 'Dört yanı yüksek dağlarla çevrili Ergenekon\'da yüzyıllardır yaşıyorsunuz. Nüfus arttı, vadi daraldı. Yaşlı bilge "Dışarıda bizi bekleyen bir dünya var" diyor. Ne yaparsın?',
    secenekler: [
      { yazi: '⛏️ Demir dağı delmeyi dene', git: 'demir' },
      { yazi: '🧭 Önce keşif kolu gönder', git: 'kesif' },
    ],
  },
  kesif: {
    metin: 'Keşif kolu dağın en ince yerini bulup döndü: "Orada demir damarı var; eritebilirsek geçit açılır!"',
    secenekler: [
      { yazi: '🔥 Hemen odun ve kömür topla', git: 'demir' },
      { yazi: '😴 Bir sonraki bahara bekle', git: 'bekle' },
    ],
  },
  bekle: {
    metin: 'Bahar geldi ama kıtlık da geldi. Halk telaşlı. Bilge fısıldıyor: "Zaman daralıyor evladım."',
    secenekler: [{ yazi: '🔥 Artık harekete geç!', git: 'demir' }],
  },
  demir: {
    metin: 'Bütün boy birlik oldu! Yetmiş kat körük, bin sepet odun... Demir kızarıyor, eriyor ve dağ ikiye ayrılıyor. Işık içeri doluyor!',
    secenekler: [
      { yazi: '🐺 Önce Bozkurt\'un izini ara', git: 'son', xp: 30 },
      { yazi: '🏃 Hemen koşarak çık', git: 'son', xp: 15 },
    ],
  },
  son: {
    metin: '🎉 Ergenekon\'dan çıktınız ve özgürlüğe kavuştunuz! Bazı anlatılar bu çıkışı Nevruz ile ilişkilendirir. Farklı ülkelerde Nevruz, baharın gelişiyle kutlanır. Tebrikler, bölümü tamamladın!',
    secenekler: [{ yazi: '↺ Tekrar oyna', git: 'baslangic' }],
    bitis: true,
  },
};

const metinEl = document.getElementById('hikayeMetin');
const secenekEl = document.getElementById('hikayeSecenekler');
const sifirlaBtn = document.getElementById('hikayeSifirla');

function sahneGoster(id) {
  const sahne = ergenekon[id];
  metinEl.classList.remove('yaz-efekt');
  void metinEl.offsetWidth;               // animasyonu yeniden başlat
  metinEl.classList.add('yaz-efekt');
  metinEl.textContent = sahne.metin;
  secenekEl.innerHTML = '';

  sahne.secenekler.forEach(sec => {
    const b = document.createElement('button');
    b.className = 'secenek';
    b.textContent = sec.yazi;
    b.addEventListener('click', () => {
      if (sec.xp) xpEkle(sec.xp);
      sahneGoster(sec.git);
    });
    secenekEl.appendChild(b);
  });
}
sifirlaBtn.addEventListener('click', () => sahneGoster('baslangic'));
sahneGoster('baslangic');

// Keşif defteri kendi kaydını tutar.
(() => {
  const baslik = document.querySelector('#destanlar h2') || document.querySelector('#destanlar');
  if (!baslik || document.getElementById('kesifGiris')) return;
  const a = document.createElement('a');
  a.id = 'kesifGiris';
  a.href = 'kesif/index.html';
  a.textContent = '✦ Keşif defteri · Hikâyeler, kaynaklar ve sınıf etkinlikleri →';
  a.style.cssText = 'display:block;margin:1rem auto;padding:1rem;max-width:45rem;text-align:center;color:#152238;background:#ffca77;border-radius:16px;font-weight:bold';
  if (baslik.tagName === 'H2') baslik.after(a); else baslik.prepend(a);
})();
