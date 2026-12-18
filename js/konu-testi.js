// Zaman çizelgesindeki olaylardan her turda beşini seç. Cevapları ayrıca saklamıyoruz.
(function () {
  'use strict';
  const kutu = document.getElementById('konu-testi');
  const olaylar = Array.from(document.querySelectorAll('.zaman details'), kart => {
    const tarih = kart.querySelector('time').textContent.trim();
    const baslik = kart.querySelector('summary').textContent.replace(tarih, '').trim();
    return { tarih, baslik, bilgi: kart.querySelector('p').textContent.trim(), kart };
  });
  if (!kutu || olaylar.length < 5) return;
  const baslat = document.getElementById('konu-baslat');
  const bolum = document.querySelector('h1').textContent;
  baslat.href = '#konu-testi';
  baslat.textContent = '🎯 Bu bölümü sına';
  function karistir(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function ekle(tur, metin, tikla) {
    const e = document.createElement(tur);
    e.textContent = metin;
    if (tikla) {
      e.type = 'button';
      e.className = 'btn-cerceve';
      e.addEventListener('click', tikla);
    }
    kutu.append(e);
    return e;
  }
  function baslik(metin) {
    kutu.replaceChildren();
    const e = ekle('h2', metin);
    e.tabIndex = -1;
    e.focus();
  }
  let tur, sira, hatalar;
  function basla(liste) {
    tur = karistir(liste).slice(0, 5);
    sira = 0;
    hatalar = [];
    soru();
  }
  function soru() {
    const olay = tur[sira];
    const tarihSor = sira % 2 === 0;
    baslik(bolum + ' · ' + (sira + 1) + '/' + tur.length);
    ekle('p', tarihSor ? '“' + olay.baslik + '” hangi tarihte gerçekleşti?' :
      olay.tarih + ' tarihinde hangi olay yaşandı?');
    const diger = karistir(olaylar.filter(x => x !== olay)).slice(0, 2);
    let kilit = false;
    const tuslar = karistir([olay, ...diger]).map(x =>
      ekle('button', tarihSor ? x.tarih : x.baslik, () => {
        if (kilit) return;
        kilit = true;
        tuslar.forEach(t => { t.disabled = true; });
        if (x !== olay) hatalar.push(olay);
        const sonuc = ekle('p', (x === olay ? '✅ Doğru! ' : '💡 Birlikte bakalım. ') +
          olay.tarih + ' · ' + olay.baslik + '. ' + olay.bilgi);
        sonuc.tabIndex = -1;
        sonuc.focus();
        if (x !== olay) ekle('p', 'Seçtiğin kart ise ' + x.tarih + ' · ' + x.baslik);
        ekle('button', sira + 1 === tur.length ? 'Sonucumu gör' : 'Sonraki soru', () => {
          if (++sira < tur.length) soru();
          else bitir();
        });
      }));
  }
  function bitir() {
    baslik('Tur tamamlandı · ' + (tur.length - hatalar.length) + '/' + tur.length + ' doğru');
    if (hatalar.length) {
      hatalar.forEach(x => ekle('p', x.tarih + ' · ' + x.baslik));
      ekle('button', 'Kaçırdıklarımı tekrarla', () => basla(hatalar));
    } else ekle('p', 'Tüm kartları eşleştirdin! Şimdi bir olayı kendi sözlerinle anlatabilir misin?');
    ekle('button', 'Yeni tur', () => basla(olaylar));
    ekle('button', 'Çizelgeye dön', () => {
      const kart = (hatalar[0] || tur[0]).kart;
      kart.open = true;
      kart.querySelector('summary').focus();
    });
  }
  kutu.hidden = false;
  ekle('h2', 'Zaman dedektifi');
  ekle('p', '5 soru · Süre yok. Olayları tarihlerle eşleştir. İpucu için yukarıdaki kartlara bakabilirsin.');
  ekle('button', 'Başla', () => basla(olaylar));
})();
