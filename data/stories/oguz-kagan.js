/* ===== Hikaye verisi: Oğuz Kağan Destanı =====
   Oğuz Kağan anlatılarından esinlenilmiştir (Gün, Ay, Yıldız / Gök, Dağ, Deniz; altın yay ve gümüş oklar; bozkurt rehberi). */
window.STORIES = window.STORIES || {};

window.STORIES['oguz-kagan'] = {
  id: 'oguz-kagan',
  baslik: 'Oğuz Kağan',
  emoji: '🏹',
  rozet: { id: 'oguz-yoldasi', ad: '🏹 Oğuz\'un Yoldaşı' },
  ustaRozet: { id: 'oguz-ustasi', ad: '👑 Büyük Kağan' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'cesaret',  ad: 'Cesaret',  ikon: '🦁', renk: '#ff6b35' },
    { key: 'adalet',   ad: 'Adalet',   ikon: '⚖️', renk: '#34d399' },
    { key: 'bilgelik', ad: 'Bilgelik', ikon: '📚', renk: '#38bdf8' },
  ],
  baslangic: { cesaret: 3, adalet: 3, bilgelik: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Korku Dolu Orman',
      emoji: '🌲',
      metin:
        'Sen Oğuz\'sun. Anlatıya göre doğduğunda yüzün gök mavisi, gözlerin kıpkırmızı, saçların ve kaşların kapkaraydı; kırk günde konuşmaya, çok kısa sürede at binmeye başlamıştın. Şimdi genç bir yiğitsin. Yurdun yakınındaki ormanda tek boynuzlu korkunç bir canavar yaşıyor ve sürüleri, avcıları tehdit ediyor. Halk korku içinde. Ne yapacaksın?',
      secenekler: [
        { yazi: '🪤 Canavarın yolunu inceleyip bir tuzak kur', git: 'canavar', etki: { bilgelik: 2 }, bayrak: 'tuzak' },
        { yazi: '🏹 Yayını al, doğrudan canavarın karşısına çık', git: 'canavar', etki: { cesaret: 2 } },
        { yazi: '🗣️ Önce halkı dinle, herkesin korkusunu anla', git: 'canavar', etki: { adalet: 1, bilgelik: 1 } },
      ],
    },

    canavar: {
      baslik: 'Tek Boynuzlu Canavar',
      emoji: '🦄',
      metin:
        'Ormanın derinliğinde canavarla göz göze geliyorsun. Hazırlığın, cesaretin ve dikkatin sayesinde onu yeniyorsun. Orman yeniden sessizleşiyor, kuşlar tekrar ötmeye başlıyor. Köye döndüğünde halk seni coşkuyla karşılıyor. Zaferin ardından bir karar vermelisin.',
      bilgi: 'Destanlarda canavar, halkın başındaki büyük bir tehlikeyi simgeler. Kahraman bu tehlikeyi yenerek liderliğini kanıtlar.',
      secenekler: [
        { yazi: '🍖 Av payını bütün halkla eşit paylaş', git: 'isik', etki: { adalet: 2 } },
        { yazi: '🔍 Canavarın inini incele, neden saldırdığını anla', git: 'isik', etki: { bilgelik: 2 } },
        { yazi: '🎉 Zaferi büyük bir törenle kutla', git: 'isik', etki: { cesaret: 1 } },
      ],
    },

    isik: {
      baslik: 'Gökten İnen Işık',
      emoji: '✨',
      metin:
        'Bir sabah, bir gölün kıyısında dururken gökyüzünden parlak bir ışık iniyor. Işığın içinde nur yüzlü bir genç duruyor. Onunla tanışıyorsun ve ailen büyüyor. Yıllar sonra, ormanda bir ağacın kovuğunda başka bir yol arkadaşıyla karşılaşıyorsun. Anlatıya göre toplam altı oğlun oluyor: Gün, Ay, Yıldız, Gök, Dağ ve Deniz.',
      bilgi: 'Destanda oğulların adları doğadan gelir: Gün, Ay, Yıldız, Gök, Dağ, Deniz. Bu adlar, Türklerin doğaya duyduğu saygıyı da gösterir.',
      secenekler: [
        { yazi: '🙏 Işığa saygıyla yaklaş ve kim olduğunu sor', git: 'ogullar', etki: { bilgelik: 1, adalet: 1 } },
        { yazi: '⏳ Sessizce bekle, ışığın gizemini çözmeye çalış', git: 'ogullar', etki: { bilgelik: 2 } },
        { yazi: '🏕️ Boyun büyüklerini çağır, birlikte karşılayın', git: 'ogullar', etki: { adalet: 2 } },
      ],
    },

    ogullar: {
      baslik: 'Altın Yay, Gümüş Oklar',
      emoji: '🏹',
      metin:
        'Büyük üç oğlun ava çıkmış. Dönüşlerinde ellerinde altın bir yay var! Küçük üç oğlun ise üç gümüş ok bulmuş. Büyük bir sevinçle sana geliyorlar. Bu armağanı nasıl paylaştıracaksın?',
      bilgi: 'Anlatıya göre yayı alan oğullara "Bozoklar", okları alan oğullara ise "Üçoklar" denmiş. Bozoklar sağ kolu, Üçoklar sol kolu oluşturmuş. Böylece Oğuz boyları iki ana koldan oluşmuş.',
      secenekler: [
        { yazi: '👑 Yayı büyük üç oğluna, okları küçük üç oğluna ver', git: 'toy', etki: { adalet: 1, bilgelik: 1 }, bayrak: 'yayOk' },
        { yazi: '🤝 Hepsini ortak kullanın, kimse ayrı kalmasın', git: 'toy', etki: { adalet: 2 }, bayrak: 'ortak' },
        { yazi: '🎯 Bir nişan yarışması yapın, en iyisi kazansın', git: 'toy', etki: { cesaret: 2 } },
      ],
    },

    toy: {
      baslik: 'Büyük Toy',
      emoji: '🏕️',
      metin:
        'Oğuz Kağan koca bir toy (şölen) veriyor. Boy beyleri, kamlar, çocuklar ve yaşlılar bir arada. Yaşlı bilge Ulu Türk yanına geliyor: "Kağanım, gücün büyük; ama bir kağan önce halkını sağlamlaştırır." Gözlerin ufka dalıyor: Yeryüzü çok büyük ve görülmemiş yerlerle dolu. Sırada ne var?',
      secenekler: [
        { yazi: '📜 Ulu Türk\'ün öğüdünü dinle, önce halkını güçlendir', git: 'kurt', etki: { bilgelik: 2 } },
        { yazi: '⚔️ Ordunu topla ve hemen sefere çık', git: 'kurt', etki: { cesaret: 2 } },
        { yazi: '🕊️ Komşu boylara elçi gönder', git: 'kurt', etki: { adalet: 2 } },
      ],
    },

    kurt: {
      baslik: 'Işıklı Gri Kurt',
      emoji: '🐺',
      metin:
        'Sefer sırasında yolda bir gece çadırına gökten bir ışık düşüyor. Işığın içinden gri tüylü, iri bir kurt çıkıyor ve bakışlarıyla "Peşimden gel" diyor. Ordu şaşkın; kimi korkuyor, kimi büyük bir işaret görüyor.',
      bilgi: 'Anlatıya göre Oğuz Kağan\'ın seferlerinde bozkurt, orduya yol gösteren bir öncü olarak görünür. Bu yüzden bozkurt Türk kültüründe kutsal sayılır.',
      secenekler: [
        { yazi: '🐺 Kurdun peşinden git, işarete güven', git: 'boylar', etki: { cesaret: 1, bilgelik: 1 }, bayrak: 'kurtRehber' },
        { yazi: '🔭 Önce bir keşif kolu gönder, yolu kontrol et', git: 'boylar', etki: { bilgelik: 2 } },
        { yazi: '🌙 Orduyu topla ve sabaha kadar bekle', git: 'boylar', etki: { adalet: 1, cesaret: 1 } },
      ],
    },

    boylar: {
      baslik: 'Yeni Boylar, Yeni Ülkeler',
      emoji: '🗺️',
      metin:
        'Yeni topraklara ulaşıyorsun ve farklı boylarla karşılaşıyorsun. Onların dilleri, adetleri ve inançları farklı. Bu boyları yönetmek için nasıl bir yol seçeceksin?',
      secenekler: [
        { yazi: '📜 Herkese eşit hak veren bir yasa ilan et', git: 'sonuc', etki: { adalet: 2 }, bayrak: 'yasa' },
        { yazi: '🏹 Güçlü ordunla herkese gücünü göster', git: 'sonuc', etki: { cesaret: 2 } },
        { yazi: '🧠 Bilge danışmanlardan oluşan bir kurul kur', git: 'sonuc', etki: { bilgelik: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s, b) {
    if (b.has('yayOk') && s.adalet >= 6) return 'altinyay';
    if (b.has('kurtRehber') && s.cesaret >= 6) return 'isik';
    const enYuksek = Object.entries(s).sort((a, c) => c[1] - a[1])[0];
    if (enYuksek[1] < 9) return 'dengeli';
    return enYuksek[0];
  },

  bitisler: {
    altinyay: {
      baslik: 'Altın Yayın Mirası',
      emoji: '🏹',
      metin:
        'Yayı ve okları adaletle paylaştırdığın için oğulların arasında kıskançlık değil gurur doğdu. Bozoklar da Üçoklar da kendilerini aynı ailenin iki koluyla özdeşleştirdi. Yüzyıllar sonra bile Oğuz boyları kendilerini bu iki koldan sayacaktı.',
      bilgi: 'Bozoklar ve Üçoklar, Oğuz Türklerinin iki büyük kolu olarak tarih boyunca bilinmiştir. Selçuklular ve Osmanlılar da Oğuz boylarından gelmiştir.',
    },
    isik: {
      baslik: 'Işığın Peşinde',
      emoji: '🌟',
      metin:
        'Kurdun peşinden cesurca gittin ve ordu seni izledi. Kurt, ordunu karanlık ormandan, zorlu dağ geçitlerinden geçirip bereketli ovalara çıkardı. Oradan bakınca yeryüzü gökyüzüne kadar uzanıyormuş gibiydi. O günden sonra işaretlere güvenen ama dikkatli olan bir kağan olarak tanındın.',
      bilgi: 'Türk destanlarında bozkurt, ordulara ve halka yol gösteren kutsal bir öncü olarak anlatılır.',
    },
    adalet: {
      baslik: 'Adil Kağan',
      emoji: '⚖️',
      metin:
        'Herkese eşit davranmayı ve haksızlığı önlemeyi hep ilke edindin. Zayıf güçlü, genç yaşlı, fark etmeksizin herkes sana güvendi. Halkın "Oğuz bizim için adildir" demesi, senin için en büyük ödül oldu.',
      bilgi: 'Eski Türk devlet geleneğinde töre, yani yazılı olmayan hukuk, kağanın bile uyması gereken kurallar bütünüydü.',
    },
    cesaret: {
      baslik: 'Korkusuz Kağan',
      emoji: '🦁',
      metin:
        'Canavarın karşısına çıkan, tehlikeye göğüs geren ve ordusuna örnek olan sen oldun. Boylar senin cesaretinle birleşti. Yürüdüğün her yerde "Oğuz geliyor!" sesi duyuldu ve insanlar önce korktu, sonra seni sevmeye başladı.',
      bilgi: 'Destanlarda kağanın en önemli özelliği, halkını koruyabilecek güç ve cesarete sahip olmasıdır.',
    },
    bilgelik: {
      baslik: 'Bilge Kağan',
      emoji: '📚',
      metin:
        'Önce düşündün, sonra harekete geçtin. Her kararında danışmanlarını dinledin, keşif kolları gönderdin ve doğru zamanı bekledin. Savaşmadan elde ettiğin başarılar, kılıçla elde edilenlerden çok daha kalıcı oldu.',
      bilgi: 'Orhun Yazıtları\'nda da bilge kağanların devleti akılla ve danışmayla yönettiği vurgulanır.',
    },
    dengeli: {
      baslik: 'Dengeli Kağan',
      emoji: '🌗',
      metin:
        'Cesaret, adalet ve bilgelik arasında hep denge kurdun. Hiçbirinde uç noktaya varmadın ama her duruma uyum sağladın. Altı oğlun, halkın ve ordun seninle birlikte büyüdü. Bir özelliğini öne çıkaran seçimler yaparsan Oğuz Kağan\'ın hikâyesi başka bir yöne gidebilir. Tekrar dene!',
      bilgi: 'Destanlar, kahramanların bir anda değil, farklı erdemleri birlikte geliştirerek büyüdüğünü anlatır.',
    },
  },
};
