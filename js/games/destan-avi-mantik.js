/* ===== Destan Avı – kurallar (ekrandan bağımsız, test edilebilir) =====
   10 soru, her doğru cevap kahramanı ileri taşır, her yanlış gölgeyi yaklaştırır.
   Gölge yetişirse oyun erken biter. Her halükârda oyunun sonu vardır. */
(function (root) {
  'use strict';
  const SORU_SAYISI = 10, EN_FAZLA_ARALIK = 5;
  const D = 'Destanlar', M = 'Mitoloji', T = 'Tarih';
  const HAVUZ = [
    [D, 'Ergenekon Destanı\'nda Türkler dağlardan nasıl çıktı?', ['Demir dağı eriterek', 'Denizi aşarak', 'Gizli bir mağaradan', 'Kervanla'], 0, 'Efsaneye göre demirci bir usta ve boylar demir dağı eritip geçit açtı.'],
    [D, 'Nevruz hangi mevsimin başlangıcında kutlanır?', ['Kış', 'İlkbahar', 'Yaz', 'Sonbahar'], 1, 'Nevruz, ilkbaharın gelişini kutlar ve Ergenekon\'dan çıkışla da anılır.'],
    [D, 'Bozkurt hikâyemizde hayatta kalan çocuğa hangi hayvan yaklaşır?', ['Geyik', 'Dişi kurt', 'Kartal', 'Tay'], 1, 'Dişi kurt motifi Göktürk köken anlatılarında da görülür.'],
    [D, 'Oğuz Kağan\'ın kaç oğlu vardı?', ['3', '4', '6', '9'], 2, 'Oğuz Kağan\'ın altı oğlu vardı: Gün, Ay, Yıldız, Gök, Dağ ve Deniz.'],
    [M, 'Oyundaki Altay yaratılış anlatısında başlangıçta her yeri ne kaplıyordu?', ['Ateş', 'Buz', 'Su', 'Bulut'], 2, 'Anlatıya göre başlangıçta yalnızca uçsuz bucaksız su vardı.'],
    [M, 'Sitemizdeki Yaratılış hikâyesinde küçük kıvılcım kimin yanında doğar?', ['Kayra Han', 'Erlik Han', 'Mete Han', 'Attila'], 0, 'Oyundaki kıvılcım Kayra Han’ın yanında doğar. Farklı anlatılarda kahramanlar değişebilir.'],
    [M, 'Türk mitolojisinde yeraltı dünyasının hükümdarı kimdir?', ['Umay', 'Kayra Han', 'Erlik Han', 'Ülgen'], 2, 'Erlik Han, yeraltı dünyasının ve karanlığın hükümdarıdır.'],
    [T, 'Çanakkale Deniz Zaferi hangi tarihte kazanıldı?', ['18 Mart 1915', '25 Nisan 1915', '10 Ağustos 1915', '29 Ekim 1923'], 0, '18 Mart 1915 deniz zaferinin tarihidir. 25 Nisan 1915 ise kara çıkarmalarının başladığı gündür.'],
    [T, 'Pîrî Reis 1513 tarihli dünya haritasını nerede çizdi?', ['Ankara', 'Gelibolu', 'Samsun', 'Konya'], 1, 'Pîrî Reis haritayı Gelibolu’da çizdi. Günümüze bir parçası ulaştı.'],
    [T, 'Önce hangi olay yaşandı?', ['Çanakkale Deniz Zaferi', 'Gelibolu’ya kara çıkarmaları', 'Anafartalar muharebeleri', 'Gelibolu’nun son tahliyesi'], 0, '18 Mart 1915’teki deniz zaferini 25 Nisan’daki kara çıkarmaları izledi.'],
    [T, 'Müttefikler Gelibolu Yarımadası\'na kara çıkarmasını hangi tarihte başlattı?', ['18 Mart 1915', '25 Nisan 1915', '23 Nisan 1920', '19 Mayıs 1919'], 1, 'Kara çıkarmaları 25 Nisan 1915 sabahı başladı.'],
    [T, 'Arıburnu\'nda Mustafa Kemal\'in ileri sürdüğü alay hangisidir?', ['27. Süvari', '57. Alay', '99. Alay', '10. Alay'], 1, '57. Alay, ilerleyişin durdurulmasında büyük rol oynadı.'],
    [T, 'Gelibolu’daki son tahliye hangi yıl tamamlandı?', ['1916', '1914', '1915', '1918'], 0, 'Cephedeki son tahliye Ocak 1916’da tamamlandı.'],
    [T, 'Çanakkale Savaşı sırasında Mustafa Kemal Ağustos 1915\'te hangi grubun komutanı oldu?', ['Anafartalar Grubu', 'Kafkas Grubu', 'Yıldırım Grubu', 'Batı Grubu'], 0, 'Albay Mustafa Kemal Anafartalar Grubu komutanlığına getirildi.'],
    [T, 'Aşağıdakilerden hangisi 18 Mart\'ta batan gemilerden biridir?', ['Bouvet', 'Nusret', 'Bandırma', 'Ertuğrul'], 0, 'Bouvet, mayına çarparak battı.'],
    [D, '⛰️🔥⚒️ Bu resimler hangi destanı anlatır?', ['Ergenekon', 'Yaratılış', 'Manas', 'Oğuz Kağan'], 0, 'Demir dağın eritilmesi Ergenekon Destanı\'nın en bilinen sahnesidir.'],
    [D, '🏹🌟 Altın yay ve gümüş oklar hangi destanda geçer?', ['Ergenekon', 'Oğuz Kağan', 'Bozkurt', 'Yaratılış'], 1, 'Oğuz Kağan Destanı\'nda altın yay ve üç gümüş ok oğullara paylaştırılır.'],
    [M, '🌳 Göğe uzanan bu ağaç Türk mitolojisinde neyi simgeler?', ['Savaşı', 'Yer ile göğün bağını', 'Kışı', 'Susuzluğu'], 1, 'Hayat Ağacı yer ile göğü birbirine bağlar.'],
    [D, 'Manas üçlemesinde Manas’tan sonra hangi bölüm gelir?', ['Semetey', 'Seytek', 'Boğaç Han', 'Ergenekon'], 0, 'Üçlemenin sırası Manas, Semetey ve Seytek şeklindedir.'],
    [T, '🚢🌅 Mustafa Kemal Samsun\'a hangi vapurla gitti?', ['Nusret', 'Bandırma', 'Ertuğrul', 'Hamidiye'], 1, '16 Mayıs 1919\'da İstanbul\'dan Bandırma Vapuru\'yla yola çıktı.'],
    [D, 'Manas Destanı hangi Türk topluluğunun destanıdır?', ['Kırgızlar', 'Uygurlar', 'Oğuzlar', 'Hunlar'], 0, 'Manas, Kırgızların dünyanın en uzun destanlarından biri sayılan büyük destanıdır.'],
    [D, 'Dede Korkut Hikâyeleri\'nde bir boğayı yenerek adını alan yiğit kimdir?', ['Boğaç Han', 'Deli Dumrul', 'Bamsı Beyrek', 'Tepegöz'], 0, 'Boğaç Han, boğayı yendiği için bu adı aldı.'],
    [T, 'Bilge Kağan döneminin ünlü bilge veziri kimdir?', ['Tonyukuk', 'Nizamülmülk', 'Sokollu', 'Dede Korkut'], 0, 'Tonyukuk\'un adına dikilen yazıtlar da günümüze ulaşmıştır.'],
    [T, 'TBMM hangi şehirde açıldı?', ['İstanbul', 'Ankara', 'Sivas', 'Erzurum'], 1, 'Meclis 23 Nisan 1920\'de Ankara\'da açıldı.'],
    [T, 'Lozan Barış Antlaşması hangi tarihte imzalandı?', ['30 Ağustos 1922', '24 Temmuz 1923', '29 Ekim 1923', '23 Nisan 1920'], 1, 'Lozan 24 Temmuz 1923\'te imzalandı.'],
    [T, 'İzmir hangi tarihte kurtarıldı?', ['26 Ağustos 1922', '30 Ağustos 1922', '9 Eylül 1922', '19 Mayıs 1919'], 2, 'İzmir 9 Eylül 1922\'de kurtarıldı.'],
    [T, 'İnönü savaşlarında Batı Cephesi komutanı kimdi?', ['İsmet Paşa', 'Kâzım Karabekir', 'Fevzi Paşa', 'Enver Paşa'], 0, 'İsmet Bey, İnönü muharebelerinde Batı Cephesi’ne komuta etti. Daha sonra İnönü soyadını aldı.'],
    [T, '23 Nisan hangi bayram olarak kutlanır?', ['Zafer Bayramı', 'Cumhuriyet Bayramı', 'Ulusal Egemenlik ve Çocuk Bayramı', 'Gençlik ve Spor Bayramı'], 2, 'Atatürk bu günü çocuklara armağan etti.'],
    [T, 'Kurtuluş Savaşı\'nı ve Cumhuriyet\'in kuruluşunu anlatan Atatürk eseri hangisidir?', ['Nutuk', 'Safahat', 'Divan', 'Seyahatname'], 0, 'Atatürk Nutuk\'u 1927\'de okudu.'],
    [T, 'İstanbul\'u fetheden padişah kimdir?', ['II. Mehmed', 'Osman Bey', 'Yavuz Sultan Selim', 'Kanuni Sultan Süleyman'], 0, 'II. Mehmed fetihten sonra "Fatih" unvanıyla anıldı.'],
    [T, 'Fetihten önce Boğaz\'a yapılan kale hangisidir?', ['Rumeli Hisarı', 'Galata Kulesi', 'Yedikule', 'Kız Kulesi'], 0, 'Rumeli Hisarı 1452\'de Anadolu Hisarı\'nın karşısına yapıldı.'],
    [T, 'Haliç\'in girişi neyle kapatılmıştı?', ['Zincirle', 'Duvarla', 'Ağaçlarla', 'Buzla'], 0, 'Bizanslılar Haliç\'i kalın bir zincirle kapatmıştı.'],
    [T, 'Osmanlılar gemilerini Haliç\'e nasıl indirdi?', ['Karadan yürüterek', 'Zinciri keserek', 'Tünel kazarak', 'Geceleyin zincirin altından'], 0, 'Gemiler kızaklarla tepelerden aşırıldı.'],
    [T, 'Hangi yazıt daha önce dikildi?', ['Bilge Kağan', 'Kül Tigin', 'Aynı yıl dikildiler', 'İkisinin de tarihi bilinmiyor'], 1, 'Kül Tigin yazıtı 732, Bilge Kağan yazıtı 735 yılına tarihlenir.'],
    [T, 'Orhun Yazıtları hangi Türk devletine aittir?', ['Hunlar', 'Göktürkler', 'Selçuklular', 'Osmanlılar'], 1, 'Orhun Yazıtları Göktürk Devleti döneminde dikilmiştir.'],
    [T, 'Malazgirt Savaşı hangi yılda yapıldı?', ['1071', '1299', '1453', '1923'], 0, 'Malazgirt Savaşı 26 Ağustos 1071\'de yapıldı.'],
    [T, 'Malazgirt Savaşı\'nda Selçuklu ordusunun komutanı kimdi?', ['Tuğrul Bey', 'Alp Arslan', 'Osman Bey', 'Mete Han'], 1, 'Selçuklu Sultanı Alp Arslan ordunun başındaydı.'],
    [T, 'Malazgirt\'te esir düşen Bizans imparatoru kimdir?', ['Romanos Diogenes', 'Konstantin', 'Justinianus', 'Herakleios'], 0, 'İmparator Romanos Diogenes esir alındı ve sonra bir anlaşmayla serbest bırakıldı.'],
    [T, 'Çağrı Bey ile birlikte Büyük Selçuklu Devleti’nin kuruluşunda rol alan kardeşi kimdir?', ['Tuğrul Bey', 'Kılıç Arslan', 'Bumin Kağan', 'Oğuz Kağan'], 0, 'Selçuklu Devleti\'nin ilk sultanı Tuğrul Bey\'dir.'],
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
    [T, 'Göktürk Devleti\'nin kurucusu olarak bilinen kağan kimdir?', ['Bumin Kağan', 'Mete Han', 'Attila', 'Oğuz Kağan'], 0, 'Göktürk Devleti Bumin Kağan önderliğinde kuruldu.'],
  ];

  // Doğru mu yanlış mı: [kategori, cümle, doğruMu, açıklama]
  const DY = [
    [T, 'İstanbul\'un Fethi 29 Mayıs 1453\'te gerçekleşti.', true, 'Fetih 29 Mayıs 1453 sabahı tamamlandı.'],
    [D, 'Ergenekon Destanı\'nda Türkler demir dağı eriterek dışarı çıkar.', true, 'Demir dağ eritilerek geçit açılır.'],
    [D, 'Oğuz Kağan\'ın üç oğlu vardı.', false, 'Altı oğlu vardı: Gün, Ay, Yıldız, Gök, Dağ ve Deniz.'],
    [D, 'Manas Destanı bir Kırgız destanıdır.', true, 'Manas, Kırgız Türklerinin destanıdır.'],
    [M, 'Erlik Han gökyüzünün iyilik tanrısıdır.', false, 'Erlik Han yeraltı dünyasının hükümdarıdır.'],
    [M, 'Altay yaratılış anlatısına göre başlangıçta her yer suyla kaplıydı.', true, 'Anlatı uçsuz bucaksız sularla başlar.'],
    [T, 'Orhun Yazıtları Göktürklerden kalmıştır.', true, 'Yazıtlar II. Göktürk Devleti döneminde dikildi.'],
    [T, 'İstanbul 1071 yılında fethedildi.', false, 'İstanbul 1453\'te fethedildi; 1071 Malazgirt Savaşı\'nın yılıdır.'],
    [T, 'Pîrî Reis’in 1513 tarihli haritasının tamamı günümüze ulaştı.', false, 'Haritanın yalnızca bir parçası günümüze ulaşmıştır.'],
    [T, '18 Mart 1915\'te Müttefik donanması Çanakkale Boğazı\'nı geçemedi.', true, 'Bu yüzden 18 Mart Deniz Zaferi olarak anılır.'],
    [T, '57. Alay, Arıburnu\'ndaki savunmada görev yaptı.', true, '57. Alay 25 Nisan\'da Arıburnu\'na ileri sürüldü.'],
    [T, 'Çanakkale\'de kara savaşları 25 Nisan 1915\'te başladı.', true, 'Müttefikler o sabah kıyılara çıktı.'],
    [T, 'Cumhuriyet, TBMM açılmadan önce ilan edildi.', false, 'Meclis 1920\'de açıldı, Cumhuriyet 1923\'te ilan edildi.'],
  ];

  // Sıralama: [kategori, yönerge, doğru sıradaki 4 öge, açıklama]
  const SIRA = [
    [T, 'Fetih olaylarını sırala.', ['Rumeli Hisarı\'nın yapılışı', 'Kuşatmanın başlaması', 'Gemilerin karadan yürütülmesi', 'Şehrin fethi'], '1452, 6 Nisan, 22 Nisan ve 29 Mayıs 1453.'],
    [T, 'Çanakkale olaylarını en eskiden en yeniye sırala.', ['18 Mart Deniz Zaferi', 'Kara çıkarmalarının başlaması', 'Anafartalar muharebeleri', 'Son tahliye'], 'Mart, Nisan ve Ağustos 1915 ile Ocak 1916.'],
    [T, 'Milli Mücadele\'nin ilk adımlarını sırala.', ['Samsun\'a çıkış', 'Erzurum Kongresi', 'Sivas Kongresi', 'TBMM\'nin açılışı'], 'Mayıs 1919, Temmuz 1919, Eylül 1919 ve Nisan 1920.'],
    [T, 'Zafere giden yolu sırala.', ['Sakarya Meydan Muharebesi', 'Büyük Taarruz', 'İzmir\'in kurtuluşu', 'Cumhuriyet\'in ilanı'], '1921, 26 Ağustos 1922, 9 Eylül 1922 ve 29 Ekim 1923.'],
    [T, 'Bu olayları en eskiden en yeniye sırala.', ['Malazgirt Savaşı', 'Osmanlı\'nın kuruluşu', 'İstanbul\'un fethi', 'Cumhuriyet\'in ilanı'], '1071, Osmanlı Beyliği’nin ortaya çıktığı dönem, 1453 ve 1923.'],
    [T, 'İki yazıt ve iki tarihî olayı eskiden yeniye sırala.', ['Kül Tigin yazıtı', 'Bilge Kağan yazıtı', 'Malazgirt Muharebesi', 'İstanbul’un fethi'], '732, 735, 1071 ve 1453.'],
    [T, 'Bu belgeleri ve antlaşmaları sırala.', ['Amasya Genelgesi', 'Mudanya Ateşkesi', 'Lozan Antlaşması', 'Nutuk\'un okunması'], '1919, 1922, 1923 ve 1927.'],
  ];

  // Her turda kaç doğru/yanlış ve sıralama sorusu gelir (kalanlar dört şıklı), süre, gölge uzaklığı, ipucu hakkı
  const SEVIYELER = {
    kolay: { ad: 'Kolay', dy: 4, sira: 0, sure: 30, sureSira: 45, aralik: 4, joker: 2 },
    orta:  { ad: 'Orta',  dy: 2, sira: 2, sure: 20, sureSira: 35, aralik: 3, joker: 1 },
    zor:   { ad: 'Zor',   dy: 2, sira: 4, sure: 15, sureSira: 25, aralik: 2, joker: 1 },
  };
  // Kolay seviyede yalnızca iyi bilinen konular sorulur (sorunun içinde geçen parça)
  const KOLAY = ['Demir dağı', 'Nevruz', 'Bozkurt hikâyemizde', 'kaç oğlu', 'yüce tanrı', 'İstanbul hangi yılda', 'Samsun\'a hangi tarihte',
    'Meclisi hangi tarihte', 'Cumhuriyet hangi tarihte', '⛰️🔥⚒️', '🏹🌟', 'Manas üçlemesinde', '🚢🌅', 'bir boğayı', 'hangi şehirde', '23 Nisan hangi',
    'fetheden padişah', 'neyle kapatılmıştı', 'Önce hangi olay', '1513 tarihli dünya', 'Deniz Zaferi hangi',
    'demir dağı eriterek', 'üç oğlu', 'haritasının tamamı', 'İstanbul 1071', 'Cumhuriyet, TBMM', 'Manas Destanı bir'];
  const kolayMi = (q) => KOLAY.some((k) => q[1].includes(k));
  const seviyeSec = (ad) => SEVIYELER[ad] || SEVIYELER.orta;

  function karistir(a, rng) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }

  function yeni(rng, seviye) {
    rng = rng || Math.random;
    seviye = SEVIYELER[seviye] ? seviye : 'orta';
    const ayar = seviyeSec(seviye);
    // zorda bilinen sorular çıkar, kolayda yalnızca onlar kalır
    const havuz = (liste) => (seviye === 'kolay' ? liste.filter(kolayMi) : seviye === 'zor' ? liste.filter((q) => !kolayMi(q)) : liste);
    const sec4 = karistir(havuz(HAVUZ), rng).slice(0, SORU_SAYISI - ayar.dy - ayar.sira).map((q) => {
      const idx = karistir([0, 1, 2, 3], rng);
      return { tip: 'secim', kat: q[0], soru: q[1], sec: idx.map((i) => q[2][i]), dogru: idx.indexOf(q[3]), acik: q[4] };
    });
    const dy = karistir(havuz(DY), rng).slice(0, ayar.dy).map((q) =>
      ({ tip: 'dy', kat: q[0], soru: q[1], sec: ['Doğru', 'Yanlış'], dogru: q[2] ? 0 : 1, acik: q[3] }));
    const sirala = karistir(SIRA, rng).slice(0, ayar.sira).map((q) => {
      let idx = karistir([0, 1, 2, 3], rng);
      if (idx.every((v, i) => v === i)) idx = idx.reverse();   // hazır sıralı gelmesin
      // dogru: ekrandaki şıkların, doğru sıraya göre numaraları
      return { tip: 'sira', kat: q[0], soru: q[1], sec: idx.map((i) => q[2][i]), dogru: [0, 1, 2, 3].map((i) => idx.indexOf(i)), acik: q[3] };
    });
    const sorular = karistir(sec4.concat(dy, sirala), rng);
    return { sira: 0, sorular, dogru: 0, yanlis: 0, aralik: ayar.aralik, bitti: false, son: null, seviye, jokerHak: ayar.joker, jokerVar: true, cevaplandi: false };
  }
  function sonBelirle(d) { return d >= 9 ? 'kagan' : d >= 7 ? 'yigit' : d >= 5 ? 'cirak' : 'caylak'; }

  // secim: şık numarası; sıralamada numara dizisi; -1 süre doldu
  function cevapla(s, secim) {
    if (s.bitti || s.cevaplandi) return { hata: 'Cevap zaten verildi.' };
    const q = s.sorular[s.sira];
    const ok = q.tip === 'sira' ? Array.isArray(secim) && secim.join() === q.dogru.join() : secim === q.dogru;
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
    const q = s.sorular[s.sira];
    if (q.tip !== 'secim') return null;      // ipucu yalnızca dört şıklı sorularda
    s.jokerHak -= 1; s.jokerVar = s.jokerHak > 0;
    return karistir([0, 1, 2, 3].filter((i) => i !== q.dogru), rng).slice(0, 2);
  }
  root.DESTANAVI = { SORU_SAYISI, HAVUZ, DY, SIRA, SEVIYELER, yeni, cevapla, ilerle, joker, sonBelirle };
  if (typeof module !== 'undefined') module.exports = root.DESTANAVI;
})(typeof window !== 'undefined' ? window : globalThis);
