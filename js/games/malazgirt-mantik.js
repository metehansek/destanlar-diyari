/* ===== Malazgirt Taktiği – oyun kuralları (ekrandan bağımsız, test edilebilir) =====
   26 Ağustos 1071. Alp Arslan'ın hafif atlı okçuları, ağır zırhlı Bizans ordusuna karşı.
   Her tur bir taktik kartı seçilir; Bizans da kendi hamlesini yapar. En fazla 7 tur sürer. */
(function (root) {
  'use strict';
  const TUR = 7;

  const KARTLAR = {
    ok:     { id: 'ok',     ad: 'Ok Yağmuru',         ikon: '🏹', aciklama: 'Atlı okçular uzaktan ok yağdırır.' },
    sahte:  { id: 'sahte',  ad: 'Sahte Geri Çekilme', ikon: '🐎', aciklama: 'Kaçar gibi yap, düşmanı peşinden koştur ve yor.' },
    baskin: { id: 'baskin', ad: 'Dümdüz Hücum',       ikon: '⚔️', aciklama: 'Bütün gücünle düşmanın üstüne yüklen.' },
    pusu:   { id: 'pusu',   ad: 'Kanatlardan Pusu',   ikon: '🌄', aciklama: 'Yan birlikler düşman kanadına ansızın saldırır.', gerek: 'Önce en az 1 tuzak hazırla.' },
    dinlen: { id: 'dinlen', ad: 'Dinlen ve Su İç',    ikon: '💧', aciklama: 'Atlar ve askerler soluklanır, moral yükselir.' },
    elci:   { id: 'elci',   ad: 'Barış Elçisi',       ikon: '📜', aciklama: 'Barış teklifi gönder. Düşman reddeder ve tedbirsiz kalır.', gerek: 'Yalnızca ilk iki turda, bir kez.' },
    hilal:  { id: 'hilal',  ad: 'Hilal Kuşatması',    ikon: '🌙', aciklama: 'Düşmanı yarım ay biçiminde çevirip her yönden ok yağdır.', gerek: 'Tuzak en az 2 ve düşman yorgunluğu en az 2 olmalı.' },
  };
  const SIRA = ['ok', 'sahte', 'baskin', 'pusu', 'dinlen', 'elci', 'hilal'];

  function yeni() {
    return { tur: 1, moral: 100, dMoral: 100, tuzak: 0, yorgun: 0, elciKullandi: false, bitti: false, son: null };
  }
  const kopya = (s) => Object.assign({}, s);
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));

  function kullanilabilir(s, id) {
    if (s.bitti) return { ok: false, neden: 'Savaş bitti.' };
    if (id === 'pusu' && s.tuzak < 1) return { ok: false, neden: KARTLAR.pusu.gerek };
    if (id === 'elci' && (s.elciKullandi || s.tur > 2)) return { ok: false, neden: KARTLAR.elci.gerek };
    if (id === 'hilal' && (s.tuzak < 2 || s.yorgun < 2)) return { ok: false, neden: KARTLAR.hilal.gerek };
    return { ok: true, neden: '' };
  }

  /* Bir kart oynar; yeni durumu ve olayı döndürür. Eski durumu değiştirmez. */
  function oyna(eski, id) {
    const k = kullanilabilir(eski, id);
    if (!k.ok) return { hata: k.neden, durum: eski };
    const s = kopya(eski);
    const once = { moral: s.moral, dMoral: s.dMoral };
    switch (id) {
      case 'ok':     s.dMoral -= 8 + 4 * s.yorgun; break;
      case 'sahte':  s.tuzak = Math.min(3, s.tuzak + 1); s.yorgun = Math.min(3, s.yorgun + 1); s.moral -= 2; s.dMoral -= 3; break;
      case 'baskin': s.moral -= 12; s.dMoral -= 12; break;
      case 'pusu':   s.dMoral -= 16 + 4 * s.yorgun; break;
      case 'dinlen': s.moral = Math.min(100, s.moral + 12); break;
      case 'elci':   s.tuzak = Math.min(3, s.tuzak + 1); s.elciKullandi = true; break;
      case 'hilal':  s.dMoral -= 30 + 10 * s.yorgun; s.moral -= 4; break;
    }
    s.dMoral = sinir(s.dMoral, 0, 100);
    const olay = { kart: id, dusman: null, bitisNedeni: null };

    if (s.dMoral <= 0) { s.bitti = true; s.son = id === 'hilal' ? 'buyuk' : 'zafer'; }
    else if (id === 'hilal' && s.dMoral <= 20) { s.bitti = true; s.son = 'buyuk'; }

    if (!s.bitti) {
      // Bizans'ın hamlesi
      if (s.dMoral > 55 || s.yorgun < 2) {
        olay.dusman = 'hucum';
        s.moral -= id === 'dinlen' ? 5 : id === 'sahte' ? 3 : id === 'hilal' ? 2 : 9;
      } else {
        olay.dusman = 'dagilma';
        s.moral -= 3;
      }
      s.moral = sinir(s.moral, 0, 100);
      if (s.moral <= 0) { s.bitti = true; s.son = 'yenilgi'; }
    }
    if (!s.bitti) {
      s.tur += 1;
      if (s.tur > TUR) {
        s.bitti = true;
        if (s.tuzak >= 2 && s.dMoral <= 35) s.son = 'zafer';
        else if (s.moral > s.dMoral) s.son = 'zorlu';
        else s.son = 'cekilis';
      }
    }
    olay.moralFark = s.moral - once.moral; olay.dMoralFark = s.dMoral - once.dMoral;
    return { durum: s, olay };
  }

  root.MALAZGIRT = { TUR, KARTLAR, SIRA, yeni, kullanilabilir, oyna };
})(typeof window !== 'undefined' ? window : globalThis);
