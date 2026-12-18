/* ===== Hikaye verisi: Çanakkale Savaşı =====
   Gerçek tarihî olaylara dayanır. Sen hayalî bir genç ersin; olaylara tanık olursun.
   Gerçek kişilere uydurma söz söyletilmez. Tarih değişmez: seçimlerin farkı, hangi niteliğinin öne çıktığıdır. */
window.STORIES = window.STORIES || {};

window.STORIES['canakkale'] = {
  id: 'canakkale',
  baslik: 'Çanakkale: Bir Erin Günlüğü',
  emoji: '⚓',
  rozet: { id: 'canakkale-taniklari', ad: '⚓ Çanakkale Tanığı' },
  ustaRozet: { id: 'canakkale-ustasi', ad: '🕯️ Vefa Nişanı' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'cesaret',  ad: 'Cesaret',  ikon: '🔥', renk: '#ff6b35' },
    { key: 'dayanisma', ad: 'Dayanışma', ikon: '🤝', renk: '#34d399' },
    { key: 'dikkat',   ad: 'Dikkat',   ikon: '🧠', renk: '#38bdf8' },
  ],
  baslangic: { cesaret: 3, dayanisma: 3, dikkat: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Boğaz\'a Varış',
      emoji: '🎒',
      metin:
        '1915 yılının kışı. Birinci Dünya Savaşı sürüyor. Sen Anadolu\'nun bir köyünden Çanakkale\'ye gönderilen genç bir ersin. İngiliz ve Fransız donanmaları Boğaz\'ın girişini bombalıyor. Amaçları Boğaz\'ı geçip İstanbul\'a ulaşmak. İlk gününde ne yaparsın?',
      bilgi: 'İngiliz ve Fransız gemileri Boğaz girişindeki tabyalara ilk büyük saldırıyı 19 Şubat 1915\'te yaptı.',
      secenekler: [
        { yazi: '🗺️ Tabyaları, yolları ve siperleri dikkatle öğren', git: 'nusret', etki: { dikkat: 2 } },
        { yazi: '🤝 Bölüğündeki arkadaşlarınla tanış, ekmeğini paylaş', git: 'nusret', etki: { dayanisma: 2 } },
        { yazi: '🔥 En zor nöbet için gönüllü ol', git: 'nusret', etki: { cesaret: 2 } },
      ],
    },

    nusret: {
      baslik: 'Nusret\'in Gecesi',
      emoji: '🚢',
      metin:
        '7 Mart\'ı 8 Mart\'a bağlayan gece. Küçük mayın gemisi Nusret, Erenköy Koyu\'na sessizce yaklaşıp kıyıya paralel bir sıra mayın döküyor. Sen kıyıda nöbettesin. Ne yaparsın?',
      bilgi: 'Nusret\'in döktüğü 26 mayın, on gün sonraki deniz savaşının sonucunu etkileyen en önemli hamlelerden biri oldu.',
      secenekler: [
        { yazi: '🤫 Işık yakmadan, sessizce denizi gözetle', git: 'deniz', etki: { dikkat: 2 } },
        { yazi: '☕ Yorgun nöbet arkadaşına destek ol, nöbeti birlikte tutun', git: 'deniz', etki: { dayanisma: 2 } },
        { yazi: '🌊 Soğuğa aldırmadan en uçtaki nöbet yerine geç', git: 'deniz', etki: { cesaret: 2 } },
      ],
    },

    deniz: {
      baslik: '18 Mart 1915',
      emoji: '💥',
      metin:
        '18 Mart. Müttefik donanması bütün gücüyle Boğaz\'a giriyor. Tabyalar ateş altında. Topunuzun mermi kaldıran düzeneği bozuluyor. Herkes bir çözüm arıyor.',
      bilgi: 'Anlatılara göre Seyit Onbaşı, Rumeli Mecidiye Tabyası\'nda 200 kilogramdan ağır bir mermiyi sırtlayıp topa taşıdı. O gün Bouvet, Irresistible ve Ocean zırhlıları battı; donanma Boğaz\'ı geçemedi. 18 Mart bugün Çanakkale Deniz Zaferi ve Şehitleri Anma Günü\'dür.',
      secenekler: [
        { yazi: '💪 Mermi taşımaya omuz ver', git: 'cikarma', etki: { cesaret: 2 } },
        { yazi: '🩹 Yaralı arkadaşlarını güvenli yere taşı', git: 'cikarma', etki: { dayanisma: 2 } },
        { yazi: '🔭 Gemilerin yerini gözetleyip topçulara bildir', git: 'cikarma', etki: { dikkat: 2 } },
      ],
    },

    cikarma: {
      baslik: '25 Nisan: Arıburnu',
      emoji: '🌅',
      metin:
        'Denizden geçemeyenler bu kez karadan geliyor. 25 Nisan sabahı İngiliz, Avustralyalı, Yeni Zelandalı ve Fransız askerleri kıyılara çıkıyor. 19. Tümen Komutanı Yarbay Mustafa Kemal (Atatürk), Arıburnu savunmasında görev alıyor. Sen artık piyadesin ve 57. Alay ile tepelere doğru yürüyorsun.',
      bilgi: 'Yarbay Mustafa Kemal, 57. Alay\'ı kendi inisiyatifiyle ileri sürdü ve askerlerine şu emri verdi: "Ben size taarruzu emretmiyorum, ölmeyi emrediyorum." Alay, Arıburnu\'ndan ilerleyen kuvvetleri durdurdu.',
      secenekler: [
        { yazi: '🔥 Ön safta, tepeye doğru ilerle', git: 'siper', etki: { cesaret: 2 } },
        { yazi: '🤝 Geride kalan arkadaşının yükünü al, birlikte yürüyün', git: 'siper', etki: { dayanisma: 2 } },
        { yazi: '🧭 Arazinin kuytularından ilerleyip komutanını uyar', git: 'siper', etki: { dikkat: 2 } },
      ],
    },

    siper: {
      baslik: 'Siperde Yaz',
      emoji: '✉️',
      metin:
        'Aylar geçiyor. Yaz sıcağı, susuzluk ve hastalık da en az çatışmalar kadar zorlu. Karşı siperler bazı yerlerde yalnızca birkaç metre ötede. Akşam sakinleşince ne yaparsın?',
      bilgi: 'Çanakkale\'de iki tarafın askerlerinin siperlerden birbirine yiyecek ve küçük hediyeler attığı, ateşkeslerde yaralı ve ölülerin birlikte toplandığı anlatılır.',
      secenekler: [
        { yazi: '✉️ Okuma yazma bilmeyen arkadaşının mektubunu yaz', git: 'agustos', etki: { dayanisma: 2 } },
        { yazi: '💧 Suyu idareli kullan, siperi temiz tut', git: 'agustos', etki: { dikkat: 2 } },
        { yazi: '🌙 Gece su getirmek için gönüllü ol', git: 'agustos', etki: { cesaret: 2 } },
      ],
    },

    agustos: {
      baslik: 'Anafartalar ve Conkbayırı',
      emoji: '⛰️',
      metin:
        'Ağustos 1915. Yeni bir çıkarma daha yapılıyor. Albay Mustafa Kemal (Atatürk), Anafartalar Grubu komutanlığına getiriliyor. 10 Ağustos sabahı Conkbayırı\'nda büyük bir süngü hücumu hazırlanıyor.',
      bilgi: 'Conkbayırı\'nda bir şarapnel parçası Mustafa Kemal\'in göğsüne isabet etti; cebindeki saat parçalandı ve hayatını kurtardı.',
      secenekler: [
        { yazi: '🔥 İşaretle birlikte ileri atıl', git: 'veda', etki: { cesaret: 2 } },
        { yazi: '🤝 Heyecanlanan genç ere "Yanındayım" de', git: 'veda', etki: { dayanisma: 2 } },
        { yazi: '🤫 Sessizce hazırlan, işareti dikkatle bekle', git: 'veda', etki: { dikkat: 2 } },
      ],
    },

    veda: {
      baslik: 'Siperler Boşalıyor',
      emoji: '🌫️',
      metin:
        'Aralık 1915. Karşı siperlerden gelen sesler azalıyor. Müttefikler sessizce çekiliyor: Arıburnu ve Anafartalar 20 Aralık\'ta, Seddülbahir ise 9 Ocak 1916\'da boşalıyor. Sen ne yaparsın?',
      bilgi: 'Çanakkale Savaşı\'nda iki taraf da yüz binlerce kayıp verdi (ölü, yaralı, hasta ve kayıp). Bugün Gelibolu Yarımadası\'nda her milletten askerin anısı yaşatılır.',
      secenekler: [
        { yazi: '🕯️ Geri dönemeyen arkadaşlarının adlarını defterine yaz', git: 'sonuc', etki: { dayanisma: 2 } },
        { yazi: '🔭 Siperleri dikkatle kontrol edip durumu bildir', git: 'sonuc', etki: { dikkat: 2 } },
        { yazi: '🚩 Sıradaki görev nerede olursa olsun hazır ol', git: 'sonuc', etki: { cesaret: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s) {
    if (s.cesaret >= 7 && s.dayanisma >= 7 && s.dikkat >= 7) return 'gunluk';
    return Object.entries(s).sort((a, c) => c[1] - a[1])[0][0];
  },

  bitisler: {
    gunluk: {
      baslik: 'Günlüğün Tamamı', emoji: '📖',
      metin: 'Cesareti, dayanışmayı ve dikkati bir arada taşıdın. Yıllar sonra defterini torunlarına okurken en çok şunu söylüyorsun: Barış, kıymeti bilinmesi gereken bir şeydir.',
      bilgi: 'Askerlerin mektupları ve günlükleri, bugün Çanakkale\'yi öğrenmemizi sağlayan en değerli kaynaklar arasındadır.',
    },
    cesaret: {
      baslik: 'Cesur Er', emoji: '🔥',
      metin: 'En zor anlarda öne çıktın. Cesaretin, yanındakilere de güç verdi.',
      bilgi: 'Çanakkale\'deki direniş, "Çanakkale geçilmez" sözüyle anılır.',
    },
    dayanisma: {
      baslik: 'Siper Arkadaşı', emoji: '🤝',
      metin: 'Ekmeğini, suyunu ve umudunu paylaştın. Arkadaşların seni hiç unutmadı.',
      bilgi: 'Cephe gerisinde de halk yiyecek, giyecek ve sargı bezi göndererek askere destek oldu.',
    },
    dikkat: {
      baslik: 'Keskin Gözcü', emoji: '🔭',
      metin: 'Acele etmedin; gördün, düşündün ve haber verdin. Dikkatin arkadaşlarını korudu.',
      bilgi: 'Nusret\'in sessiz görevi, iyi düşünülmüş bir planın büyük bir gücü durdurabileceğini gösterdi.',
    },
  },
};
