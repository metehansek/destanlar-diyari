/* ===== Hikaye verisi: Bozkurt Destanı =====
   Göktürklerin (Aşina soyu) türeyiş efsanesinden esinlenilmiştir. Anlatımları kaynaktan kaynağa değişir. */
window.STORIES = window.STORIES || {};

window.STORIES.bozkurt = {
  id: 'bozkurt',
  baslik: 'Bozkurt Destanı',
  emoji: '🐺',
  rozet: { id: 'bozkurt-dostu', ad: '🐺 Bozkurt\'un Dostu' },
  ustaRozet: { id: 'bozkurt-ustasi', ad: '🌙 Kurdun Evladı' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'cesaret', ad: 'Cesaret', ikon: '🦁', renk: '#ff6b35' },
    { key: 'sefkat',  ad: 'Şefkat',  ikon: '💛', renk: '#fbbf24' },
    { key: 'sabir',   ad: 'Sabır',   ikon: '⏳', renk: '#38bdf8' },
  ],
  baslangic: { cesaret: 3, sefkat: 3, sabir: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Karlı Bataklık',
      emoji: '❄️',
      metin:
        'Rivayete göre bir zamanlar bir boy, düşmanlarının saldırısıyla darmadağın olmuş. Yalnızca küçük bir çocuk hayatta kalmış: Sensin. Yaralısın, üşüyorsun ve karlı bir bataklığın kenarında yatıyorsun. Gece çökerken karların arasından iri, gri tüylü, yeşil gözlü bir dişi kurt çıkıyor ve yavaş yavaş sana yaklaşıyor.',
      secenekler: [
        { yazi: '🤲 Kurda yavaşça elini uzat', git: 'kurt', etki: { sefkat: 2 }, bayrak: 'guven' },
        { yazi: '🧊 Kıpırdamadan bekle, ne yapacağını gör', git: 'kurt', etki: { sabir: 2 } },
        { yazi: '🦁 Doğrul ve kurdun gözlerinin içine dik dik bak', git: 'kurt', etki: { cesaret: 2 } },
      ],
    },

    kurt: {
      baslik: 'Kurdun Gözleri',
      emoji: '🐺',
      metin:
        'Kurt seni koklayıp bir adım geri çekiliyor. Sonra ağzında taze bir et parçasıyla geri dönüyor ve onu önüne bırakıyor. Sanki "Korkma, ben buradayım" diyor. Karın aç, ama karanlıkta başka gözler de parlıyor olabilir. Kurt başını kaldırıp ormana bakıyor: Seni daha güvenli bir yere götürmek istiyor.',
      bilgi: 'Kurdun çocuğu beslemesi, Türk destanlarının en eski ve en bilinen motiflerinden biridir. Kurt burada yok edici değil, koruyucu bir güçtür.',
      secenekler: [
        { yazi: '🍖 Yiyeceği kurtla paylaş', git: 'magara', etki: { sefkat: 1 }, bayrak: 'dost' },
        { yazi: '🙏 Yaralarını yalamasına izin ver ve sakin kal', git: 'magara', etki: { sabir: 1 }, bayrak: 'dost' },
        { yazi: '🏃 Kendi başına yürümeyi dene', git: 'magara', etki: { cesaret: 1 } },
      ],
    },

    magara: {
      baslik: 'Altay Mağarası',
      emoji: '⛰️',
      metin:
        'Günlerce yürüyorsunuz. Sonunda Altay dağlarının içinde, yüksek kayalıkların arasında saklı bir mağaraya ulaşıyorsunuz. Mağaranın ardında dört yanı dağlarla çevrili, çimenli ve otlu bir vadi uzanıyor. Burası güvenli, ama kış yaklaşıyor. İşe koyulmak gerek!',
      secenekler: [
        { yazi: '🌲 Vadiyi keşfet; bitkileri ve hayvanları tanı', git: 'kis', etki: { cesaret: 1, sabir: 1 } },
        { yazi: '🪵 Mağarayı onar ve kışlık odun biriktir', git: 'kis', etki: { sabir: 2 } },
        { yazi: '🐾 Vadideki yavru hayvanlara da yardım et', git: 'kis', etki: { sefkat: 2 } },
      ],
    },

    kis: {
      baslik: 'Uzun Kış',
      emoji: '🌨️',
      metin:
        'Kış beklediğinden sert geliyor. Günlerce kar yağıyor, rüzgâr mağaranın ağzında uluyor. Yiyecekler azalıyor. Kurt sana bakıyor; gözlerinde kararlı bir ışık var. Ne yapacaksın?',
      secenekler: [
        { yazi: '🐺 Kurtla birlikte ava çık', git: 'dusman', etki: { cesaret: 2 }, bayrak: 'avTakimi', gerek: 'dost' },
        { yazi: '🔥 Ateşi canlı tut, mağarada sabırla bekle', git: 'dusman', etki: { sabir: 2 } },
        { yazi: '🤝 Elindekini komşu hayvanlarla paylaş', git: 'dusman', etki: { sefkat: 2 } },
        { yazi: '🧭 Tek başına uzaklara ava çık', git: 'dusman', etki: { cesaret: 1 } },
      ],
    },

    dusman: {
      baslik: 'Düşmanın İzi',
      emoji: '👣',
      metin:
        'Bahar geldi ama vadide huzursuz bir sessizlik var. Karların erimesiyle birlikte yerde at nalı izleri ortaya çıkıyor: Düşmanlarının askerleri hâlâ hayatta kalanları arıyor! İzler mağaraya doğru yaklaşıyor. Çabuk karar vermen gerek.',
      secenekler: [
        { yazi: '🐺 Kurttan yardım iste; izleri başka yöne çevirin', git: 'yillar', etki: { cesaret: 1, sabir: 1 }, bayrak: 'kurtYardimi', gerek: 'dost' },
        { yazi: '🤫 Mağaranın girişini gizle ve sessizce bekle', git: 'yillar', etki: { sabir: 2 } },
        { yazi: '🗡️ Girişte durup savunmaya hazırlan', git: 'yillar', etki: { cesaret: 2 } },
        { yazi: '🐾 Yavru hayvanları güvenli yere sakla', git: 'yillar', etki: { sefkat: 2 } },
      ],
    },

    yillar: {
      baslik: 'Yıllar Geçiyor',
      emoji: '🌄',
      metin:
        'Tehlike geçti. Yıllar birbirini kovaladı. Kurdun soyundan gelen güçlü yavrular büyüdü; efsaneye göre on tane vardı ve her biri ileride bir boyun atası oldu. İçlerinden Aşina adlı olanı hepsinden bilgeydi. Yavrular senden bir şeyler öğrenmek istiyor. Onlara neyi öğreteceksin?',
      bilgi: 'Eski Çin kaynaklarına geçen anlatımlara göre Göktürk hanedanı Aşina soyundan gelmiştir ve soylarını bir kurda dayandırırlardı.',
      secenekler: [
        { yazi: '🏹 Onlara avlanmayı ve savunmayı öğret', git: 'agac', etki: { cesaret: 2 } },
        { yazi: '📖 Onlara eski hikâyeleri ve adetleri anlat', git: 'agac', etki: { sabir: 1, sefkat: 1 } },
        { yazi: '🌍 Onları vadinin dışındaki insanlarla tanıştır', git: 'agac', etki: { sefkat: 2 } },
      ],
    },

    agac: {
      baslik: 'Büyük Ağaç',
      emoji: '🌳',
      metin:
        'Bir gün kardeşler vadinin ortasındaki koca ağacın altında toplanıyor. Artık büyüdüler ve boyları yönetecek birine ihtiyaçları var. Kim lider olacak? Anlatıya göre en yükseğe sıçrayan lider seçilmiş. Ama sen, bilge dost olarak, kardeşlere nasıl karar vermelerini öğütleyeceksin?',
      bilgi: 'Eski anlatıların bir bölümünde, kardeşlerin büyük bir ağacın altında toplanıp en yükseğe sıçrayanı lider seçtiği söylenir.',
      secenekler: [
        { yazi: '🏁 Herkes yarışsın, en yükseğe sıçrayan lider olsun', git: 'sonuc', etki: { cesaret: 1 }, bayrak: 'yarisma' },
        { yazi: '🗳️ Hep birlikte konuşup ortak karar verin', git: 'sonuc', etki: { sefkat: 1 }, bayrak: 'ortakKarar' },
        { yazi: '⏳ Acele etmeyin, herkes yeteneğini göstersin', git: 'sonuc', etki: { sabir: 1 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s, b) {
    if (b.has('dost') && b.has('kurtYardimi') && s.cesaret >= 6 && s.sabir >= 6) return 'bozkurt';
    if (b.has('ortakKarar') && s.sefkat >= 6) return 'ortak';
    const enYuksek = Object.entries(s).sort((a, c) => c[1] - a[1])[0];
    if (enYuksek[1] < 8) return 'dengeli';
    return enYuksek[0];
  },

  bitisler: {
    bozkurt: {
      baslik: 'Bozkurt\'un Evladı',
      emoji: '🌙',
      metin:
        'Kurtla birlikte avlandın, düşmanı birlikte atlattınız ve sabırla beklemeyi öğrendin. Yıllar sonra boylar birleşirken kurdun silueti bayrağın üstünde, senin adın ise anlatılarda geçiyordu. Gri kurt, ölümsüz bir rehber olarak dağın tepesinde sonsuza dek beklemeye devam etti.',
      bilgi: 'Bozkurt, Türk kültüründe hem koruyucu hem öncü olarak kabul edilir. Göktürk dönemine ait bazı kaynaklarda bayrakların ve tuğların kurt başıyla süslendiği anlatılır.',
    },
    ortak: {
      baslik: 'Ağacın Gölgesinde Kurultay',
      emoji: '🌳',
      metin:
        'Kardeşler yarışmak yerine ağacın gölgesinde oturup konuştu. Herkes dinlendi, herkes söz aldı ve ortak bir lider seçildi. O günden sonra boylar önemli kararları böyle, ağacın altında toplanıp birlikte almaya başladı. Şefkatin ve sabrın bir halk kurdu.',
      bilgi: 'Eski Türk devletlerinde önemli kararların danışma meclisi olan kurultayda alınması bir gelenekti.',
    },
    sefkat: {
      baslik: 'Kurdun Dostu',
      emoji: '💛',
      metin:
        'Sen kurda, kurt sana, ikiniz de vadideki hayvanlara şefkat gösterdiniz. Vadi yıllar boyunca güvenli ve huzurlu kaldı. İnsanlar seninle konuşmaktan, kurdun yanına yaklaşmaktan çekinmedi. Kurt ile çocuğun dostluğu nesiller boyu anlatıldı.',
      bilgi: 'Türk kültüründe hayvanlarla dostluk, doğayla uyum ve şefkat önemli değerlerdir.',
    },
    cesaret: {
      baslik: 'Cesur Av Lideri',
      emoji: '🦁',
      metin:
        'Soğuk kış, düşman izleri ve zorlu avlar seni çelikleştirdi. Kardeşlere avı ve savunmayı öğretirken kendi cesaretini onlara da bulaştırdın. Boylar senin adınla yürüyüş yaptı; dağlar yankılandı. Sen cesur bir lider olarak anıldın.',
      bilgi: 'Eski Türk toplumunda avcılık sadece geçim değil, aynı zamanda cesaret ve ordu eğitiminin de önemli bir parçasıydı.',
    },
    sabir: {
      baslik: 'Sabır Taşı',
      emoji: '⏳',
      metin:
        'Acele etmedin. Kışı sabırla geçirdin, düşmanı beklemeyle atlattın, kardeşleri sabırla yetiştirdin. İnsanlar zaman geçtikçe senin gibi sabırlı olanın, en uzun süre yaşayanın olduğunu fark etti. Dağın tepesine oturdun ve sakince gelecek kuşakları izledin.',
      bilgi: 'Destanlarda sabır, güçlünün en önemli özelliği olarak sıkça övülür.',
    },
    dengeli: {
      baslik: 'Dengeli Yolcu',
      emoji: '🌗',
      metin:
        'Cesareti, şefkati ve sabrı eşit ölçüde kullandın. Hiçbirinde uç noktaya varmadın ama her duruma uyum sağladın. Yapayalnız bir çocuk olarak başladığın yolda hem kurdun hem insanların güvendiği biri oldun. İstersen bir özelliğini öne çıkaran seçimler yapıp başka bir son deneyebilirsin!',
      bilgi: 'Destanlarda kahramanlar çoğu zaman tek bir özellikle değil, farklı erdemlerin dengesiyle büyür.',
    },
  },
};
