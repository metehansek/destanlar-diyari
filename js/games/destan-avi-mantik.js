/* ===== Destan Avı – kurallar (ekrandan bağımsız, test edilebilir) =====
   10 soru, her doğru cevap kahramanı ileri taşır, her yanlış gölgeyi yaklaştırır.
   Gölge yetişirse oyun erken biter. Her halükârda oyunun sonu vardır. */
(function (root) {
  'use strict';
  const SORU_SAYISI = 10, BASLANGIC_ARALIK = 3, EN_FAZLA_ARALIK = 5;
  const D = 'Destanlar', M = 'Mitoloji', T = 'Tarih';
  const HAVUZ = [
    [D, 'Ergenekon Destanı\'nda Türkler dağlardan nasıl çıktı?', ['Demir dağı eriterek', 'Denizi aşarak', 'Gizli bir mağaradan', 'Kervanla'], 0, 'Efsaneye göre demirci bir usta ve boylar demir dağı eritip geçit açtı.'],
    [D, 'Nevruz hangi mevsimin başlangıcında kutlanır?', ['Kış', 'İlkbahar', 'Yaz', 'Sonbahar'], 1, 'Nevruz, ilkbaharın gelişini kutlar ve Ergenekon\'dan çıkışla da anılır.'],
    [D, 'Türk destanlarında Bozkurt genellikle neyi simgeler?', ['Korkuyu', 'Yol gösterici ve kurtarıcıyı', 'Kıtlığı', 'Denizi'], 1, 'Bozkurt, destanlarda yol gösteren ve kurtaran kutsal bir varlıktır.'],
    [D, 'Oğuz Kağan\'ın kaç oğlu vardı?', ['3', '4', '6', '9'], 2, 'Oğuz Kağan\'ın altı oğlu vardı: Gün, Ay, Yıldız, Gök, Dağ ve Deniz.'],
    [M, 'Altay inancında yaratılıştan önce her yeri ne kaplıyordu?', ['Ateş', 'Buz', 'Su', 'Bulut'], 2, 'Anlatıya göre başlangıçta yalnızca uçsuz bucaksız su vardı.'],
    [M, 'Altay yaratılış anlatısında yaratıcı olarak bilinen varlık kimdir?', ['Kayra Han', 'Erlik Han', 'Mete Han', 'Atilla'], 0, 'Kayra Han, yaratıcı kabul edilir.'],
    [M, 'Türk mitolojisinde yeraltı dünyasının hükümdarı kimdir?', ['Umay', 'Kayra Han', 'Erlik Han', 'Ülgen'], 2, 'Erlik Han, yeraltı dünyasının ve karanlığın hükümdarıdır.'],
    [T, 'Mete Han ordusuna emir verirken hangi aracı kullanırdı?', ['Davul', 'Islıklı ok', 'Zil', 'Kılıç'], 1, 'Mete Han\'ın askerlerini ıslıklı okla eğittiği anlatılır.'],
    [T, 'Orhun Yazıtları hangi Türk devletine aittir?', ['Hunlar', 'Göktürkler', 'Selçuklular', 'Osmanlılar'], 1, 'Orhun Yazıtları Göktürk Devleti döneminde dikilmiştir.'],
    [T, 'Malazgirt Savaşı hangi yılda yapıldı?', ['1071', '1299', '1453', '1923'], 0, 'Malazgirt Savaşı 26 Ağustos 1071\'de yapıldı.'],
    [T, 'Malazgirt Savaşı\'nda Selçuklu ordusunun komutanı kimdi?', ['Tuğrul Bey', 'Alp Arslan', 'Osman Bey', 'Mete Han'], 1, 'Selçuklu Sultanı Alp Arslan ordunun başındaydı.'],
    [T, 'Malazgirt\'te esir düşen Bizans imparatoru kimdir?', ['Romanos Diogenes', 'Konstantin', 'Justinianus', 'Herakleios'], 0, 'İmparator Romanos Diogenes esir alındı ve sonra bir anlaşmayla serbest bırakıldı.'],
    [T, 'Büyük Selçuklu Devleti\'nin kurucusu olarak bilinen hükümdar kimdir?', ['Tuğrul Bey', 'Kılıç Arslan', 'Bumin Kağan', 'Oğuz Kağan'], 0, 'Selçuklu Devleti\'nin ilk sultanı Tuğrul Bey\'dir.'],
    [T, 'İstanbul hangi yılda fethedildi?', ['1071', '1299', '1453', '1517'], 2, 'Fatih Sultan Mehmet İstanbul\'u 1453\'te fethetti.'],
    [T, 'Osmanlı Devleti\'ni kuran kişi kimdir?', ['Osman Bey', 'Alp Arslan', 'Tuğrul Bey', 'Bumin Kağan'], 0, 'Osmanlı Devleti Osman Bey tarafından kuruldu.'],
    [T, 'Mustafa Kemal Atatürk Samsun\'a hangi tarihte çıktı?', ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], 0, '19 Mayıs 1919, Kurtuluş Savaşı\'nın başlangıcı sayılır.'],
    [T, 'Türkiye Büyük Millet Meclisi hangi tarihte açıldı?', ['19 Mayıs 1919', '23 Nisan 1920', '26 Ağustos 1922', '29 Ekim 1923'], 1, 'TBMM 23 Nisan 1920\'de Ankara\'da açıldı.'],
    [T, 'Sakarya Meydan Muharebesi kaç gün kaç gece sürdü?', ['3 gün 3 gece', '10 gün 10 gece', '22 gün 22 gece', '40 gün 40 gece'], 2, 'Sakarya Meydan Muharebesi 22 gün 22 gece sürdü.'],
    [T, 'Büyük Taarruz hangi tarihte başladı?', ['26 Ağustos 1922', '30 Ağustos 1922', '9 Eylül 1922', '29 Ekim 1923'], 0, 'Büyük Taarruz 26 Ağustos 1922\'de başladı.'],
    [T, 'Cumhuriyet hangi tarihte ilan edildi?', ['23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923', '10 Kasım 1938'], 2, 'Cumhuriyet 29 Ekim 1923\'te ilan edildi.'],
    [T, 'Eski Türk devletlerinde önemli kararların alındığı toplantıya ne denirdi?', ['Divan', 'Kurultay', 'Senato', 'Loca'], 1, 'Kurultay (Toy), hükümdarın ve beylerin katıldığı danışma meclisiydi.'],
    [D, 'Dede Korkut Hikâyeleri hangi Türk boyunun hayatını anlatır?', ['Oğuz Türkleri', 'Hunlar', 'Kırgızlar', 'Uygurlar'], 0, 'Dede Korkut Hikâyeleri Oğuz Türklerinin yaşamını anlatır.'],
    [T, 'Divanü Lügati\'t-Türk adlı eseri kim yazdı?', ['Kaşgarlı Mahmud', 'Yusuf Has Hacib', 'Dede Korkut', 'Bilge Kağan'], 0, 'Kaşgarlı Mahmud, Türkçenin ilk sözlüğünü yazdı.'],
    [T, 'Kutadgu Bilig adlı eserin yazarı kimdir?', ['Kaşgarlı Mahmud', 'Yusuf Has Hacib', 'Yunus Emre', 'Ahmet Yesevi'], 1, 'Kutadgu Bilig\'i Yusuf Has Hacib yazdı.'],
    [M, 'Eski Türklerin inandığı yüce tanrı hangisidir?', ['Zeus', 'Odin', 'Tengri (Gök Tanrı)', 'Ra'], 2, 'Eski Türkler Tengri\'ye, yani Gök Tanrı\'ya inanırdı.'],
    [T, 'Anadolu Selçuklu Devleti\'nin uzun süre başkenti olan şehir hangisidir?', ['Konya', 'Bursa', 'Edirne', 'Samsun'], 0, 'Konya, Anadolu Selçuklularının en bilinen başkentidir.'],
    [T, 'Başkomutanlık Meydan Muharebesi hangi yerde sona erdi?', ['Sakarya', 'Dumlupınar', 'İnönü', 'Çanakkale'], 1, 'Muharebe, 30 Ağustos 1922\'de Dumlupınar\'da kazanıldı.'],
    [M, 'Türk mitolojisinde yer ile göğü birbirine bağlayan kutsal ağaç hangisidir?', ['Hayat Ağacı (Ulu Ağaç)', 'Zeytin Ağacı', 'Çınar', 'Söğüt'], 0, 'Hayat Ağacı, yeri göğe bağlayan kutsal bir sembol olarak anlatılır.'],
    [T, 'Göktürk Devleti\'nin kurucusu olarak bilinen kağan kimdir?', ['Bumin Kağan', 'Mete Han', 'Atilla', 'Oğuz Kağan'], 0, 'Göktürk Devleti Bumin Kağan önderliğinde kuruldu.'],
  ];

  function karistir(a, rng) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }

  function yeni(rng) {
    rng = rng || Math.random;
    const sorular = karistir(HAVUZ, rng).slice(0, SORU_SAYISI).map((q) => {
      const idx = karistir([0, 1, 2, 3], rng);
      return { kat: q[0], soru: q[1], sec: idx.map((i) => q[2][i]), dogru: idx.indexOf(q[3]), acik: q[4] };
    });
    return { sira: 0, sorular, dogru: 0, yanlis: 0, aralik: BASLANGIC_ARALIK, bitti: false, son: null, jokerVar: true, cevaplandi: false };
  }
  function sonBelirle(d) { return d >= 9 ? 'kagan' : d >= 7 ? 'yigit' : d >= 5 ? 'cirak' : 'caylak'; }

  // secim: 0-3, ya da -1 (süre doldu)
  function cevapla(s, secim) {
    if (s.bitti || s.cevaplandi) return { hata: 'Cevap zaten verildi.' };
    const q = s.sorular[s.sira], ok = secim === q.dogru;
    s.cevaplandi = true;
    if (ok) { s.dogru++; s.aralik = Math.min(EN_FAZLA_ARALIK, s.aralik + 1); } else { s.yanlis++; s.aralik--; }
    if (s.aralik <= 0) { s.bitti = true; s.son = 'yakalandi'; }
    else if (s.sira === s.sorular.length - 1) { s.bitti = true; s.son = sonBelirle(s.dogru); }
    return { dogruMu: ok, dogruIdx: q.dogru };
  }
  function ilerle(s) { if (!s.bitti && s.cevaplandi) { s.sira++; s.cevaplandi = false; } return s; }
  // Bozkurt ipucu: iki yanlış seçeneği eler
  function joker(s, rng) {
    rng = rng || Math.random;
    if (!s.jokerVar || s.cevaplandi || s.bitti) return null;
    s.jokerVar = false;
    const q = s.sorular[s.sira];
    return karistir([0, 1, 2, 3].filter((i) => i !== q.dogru), rng).slice(0, 2);
  }
  root.DESTANAVI = { SORU_SAYISI, HAVUZ, yeni, cevapla, ilerle, joker, sonBelirle };
  if (typeof module !== 'undefined') module.exports = root.DESTANAVI;
})(typeof window !== 'undefined' ? window : globalThis);
