/* ===== Hikaye verisi: Ergenekon =====
   Veri .js olarak tutuluyor: dosyaya çift tıklayınca (file://) da çalışsın diye. */
window.STORIES = window.STORIES || {};

window.STORIES.ergenekon = {
  id: 'ergenekon',
  baslik: 'Ergenekon',
  emoji: '⛰️',
  rozet: { id: 'ergenekon-kurtarici', ad: '🔥 Ergenekon Kurtarıcısı' },
  ustaRozet: { id: 'ergenekon-ustasi', ad: '⛰️ Ergenekon Ustası' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'birlik',   ad: 'Birlik',   ikon: '🤝', renk: '#34d399' },
    { key: 'cesaret',  ad: 'Cesaret',  ikon: '🦁', renk: '#ff6b35' },
    { key: 'bilgelik', ad: 'Bilgelik', ikon: '📚', renk: '#38bdf8' },
  ],
  baslangic: { birlik: 3, cesaret: 3, bilgelik: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Daralan Vadi',
      emoji: '🏔️',
      metin:
        'Rivayete göre düşmanlarla yapılan büyük savaştan sonra hayatta kalan Türkler, dört yanı yüksek dağlarla çevrili Ergenekon vadisine sığınmış. Yüzyıllar geçti; vadi yemyeşil ama artık herkese dar geliyor. Çocuklar büyüyor, sürüler çoğalıyor… Bir sabah yaşlı bilge seni çağırıyor: "Evladım, dışarıda bizi bekleyen bir dünya var. Bu dağları aşmanın bir yolunu bulmalıyız."',
      secenekler: [
        { yazi: '🗣️ Boyların büyüklerini toplayıp kurultay yap', git: 'kurultay', etki: { birlik: 2, bilgelik: 1 } },
        { yazi: '🧗 Genç alplerle dağları keşfe çık', git: 'kesif', etki: { cesaret: 2 } },
      ],
    },

    kurultay: {
      baslik: 'Kurultay',
      emoji: '🏕️',
      metin:
        'Kurultayda herkes aynı anda konuşuyor. Kimi "Dağı aşmak imkânsız!" diyor, kimi "Burada kalalım" diye ısrar ediyor. Sonra ellerinin kömürden kapkara olduğu yaşlı bir demirci ustası ayağa kalkıyor: "Bu dağ demirden. Demir ise ateşte erir. Yeter ki hepimiz birlikte çalışalım."',
      bilgi: 'Kurultay, eski Türk devletlerinde önemli kararların alındığı danışma meclisidir. Kağan bile büyük kararları tek başına almazdı.',
      secenekler: [
        { yazi: '🔨 Demirci ustasını dinle ve bir plan yap', git: 'plan', etki: { bilgelik: 2 }, bayrak: 'kurultay' },
        { yazi: '🔥 "Konuşmak yeter, hemen başlayalım!" de', git: 'hazirlik', etki: { cesaret: 1, birlik: 1 } },
      ],
    },

    kesif: {
      baslik: 'Dağın Eteğinde',
      emoji: '🧭',
      metin:
        'Genç alpler günlerce yürüdü ve dağın en ince görünen yerine ulaştı. Kayalar kızıl, kayalar ağır... Elini dokunduğunda demir kokusu burnuna doluyor. Tam o sırada karların arasında bir gölge beliriyor: Gri tüylü, gözleri parıldayan bir kurt! Sana bakıp yavaşça yürümeye başlıyor.',
      secenekler: [
        { yazi: '🐺 Kurdun izini takip et', git: 'kurt', etki: { cesaret: 1, bilgelik: 1 }, bayrak: 'kurtIzi' },
        { yazi: '🏃 Hemen geri dön, bulduğunu halka anlat', git: 'plan', etki: { birlik: 1, bilgelik: 1 } },
      ],
    },

    kurt: {
      baslik: 'Bozkurt',
      emoji: '🐺',
      metin:
        'Kurt seni dağın en incelmiş noktasına götürüyor ve orada oturup gökyüzüne bakıyor. Sanki "İşte burası" diyor. Geri dönüp bulduğun yeri boylara anlatıyorsun; herkes kurdun gösterdiği noktaya inanarak bakıyor.',
      bilgi: 'Bozkurt, Türk mitolojisinde yol gösteren, kurtarıcı ve kutsal bir semboldür. Ergenekon anlatılarının bir kısmında da halkı dışarı çıkaran öncü olarak görünür.',
      secenekler: [
        { yazi: '📣 Bütün boylara haber ver', git: 'hazirlik', etki: { birlik: 2 } },
      ],
    },

    plan: {
      baslik: 'Demircinin Planı',
      emoji: '⚒️',
      metin:
        'Demirci usta bir kayanın üstüne çizimler yapıyor: "Dağ yetmiş yerinden delinecek. Her delikte bir körük, her körüğün yanında koca bir odun ve kömür yığını olacak. Hepsini aynı anda yakıp aynı anda körüklemeliyiz." Gençler heyecanla bakıyor. Peki işi kimlere vereceksin?',
      secenekler: [
        { yazi: '👥 Her boydan, genç yaşlı gönüllü topla', git: 'hazirlik', etki: { birlik: 2 }, bayrak: 'gonullu' },
        { yazi: '💪 Sadece en güçlü alpleri seç', git: 'hazirlik', etki: { cesaret: 1, birlik: -1 } },
      ],
    },

    hazirlik: {
      baslik: 'Ay Ay Çalışma',
      emoji: '🪵',
      metin:
        'Aylar geçti. Dağın eteğinde odun dağları, kömür yığınları yükseldi. Çocuklar sepet taşıdı, kadınlar yemek pişirdi, alpler ağaç kesti. Tam hazırlık bittiği gece gökyüzü kararıyor ve korkunç bir fırtına kopuyor! Rüzgâr odun yığınlarını dağıtmaya başlıyor. Ne yaparsın?',
      secenekler: [
        { yazi: '🤝 Herkesi çağır, yığınları el birliğiyle koru', git: 'eritme', etki: { birlik: 2 } },
        { yazi: '⚡ Fırtınaya aldırma, cesurca ateşleri yak', git: 'eritme', etki: { cesaret: 2 } },
        { yazi: '🌧️ Fırtına dinene kadar sabırla bekle', git: 'eritme', etki: { bilgelik: 2 } },
      ],
    },

    eritme: {
      baslik: 'Demirin Eridiği An',
      emoji: '🔥',
      metin:
        'Fırtına sonunda dindi. Yetmiş yerde ateşler yanıyor, yetmiş körük aynı ritimle nefes alıyor. Sıcaklıktan kayalar kıpkırmızı kesilmiş, demir damarları parlayarak damlamaya başlıyor. Demirci usta bağırıyor: "Bir güç daha! Dağ eriyor!" Son kararı sen veriyorsun…',
      secenekler: [
        { yazi: '🐺 Karların arasında bekleyen gri kurda seslen', git: 'sonuc', gerek: 'kurtIzi', bayrak: 'kurtaSeslen' },
        { yazi: '🌬️ Körükleri son güçle çalıştır!', git: 'sonuc', etki: {} },
      ],
    },

    sonuc: { bitis: true },
  },

  /* Hangi sonla biteceğini istatistiklere ve bayraklara göre seçer */
  bitisSec(s, b) {
    if (b.has('kurtIzi') && b.has('kurtaSeslen')) return 'bozkurt';
    if (b.has('kurultay') && b.has('gonullu') && s.birlik >= 7) return 'nevruz';
    const enYuksek = Object.entries(s).sort((a, c) => c[1] - a[1])[0];
    if (enYuksek[1] < 7) return 'zorlu';
    return enYuksek[0];
  },

  bitisler: {
    bozkurt: {
      baslik: 'Bozkurt Önde Gidiyor',
      emoji: '🐺',
      metin:
        'Sen seslenince gri kurt karların arasından çıkıp erimiş geçide doğru koştu. Kurultaya, plana ya da hazırlığa ihtiyacı yoktu, yolu zaten biliyordu. Boylar onun arkasından, dağın ışıklı yarığından dışarı aktı. Gri kurt, en önde, tepeden bakıp onları bekledi. O günden sonra bozkurt, Türklerin yol göstericisi sayıldı.',
      bilgi: 'Birçok Türk anlatısında bozkurt, halkı karanlıktan aydınlığa çıkaran kutlu rehberdir. Bazı bayraklarda ve damgalarda da kurt başı görülür.',
    },
    nevruz: {
      baslik: 'İlk Nevruz',
      emoji: '🌸',
      metin:
        'Kurultayda karar aldınız, herkes görev aldı, genç yaşlı hep birlikte çalıştınız. Dağ ikiye ayrıldığında içeri ilkbaharın ışığı doldu. Çıkış gününü her yıl kutlamaya söz verdiniz: ateşler yakıldı, demirci ustanın çekici gibi davullar çalındı, çocuklar ateşin üstünden atladı. İlk Nevruz böyle doğdu.',
      bilgi: 'Rivayete göre Ergenekon\'dan çıkış ilkbaharda gerçekleşti ve bu olay Nevruz kutlamalarıyla ilişkilendirilir. Nevruz bugün de Türk dünyasında baharın gelişi olarak kutlanır.',
    },
    birlik: {
      baslik: 'Birliğin Zaferi',
      emoji: '🤝',
      metin:
        'Dağ ikiye ayrıldı ve içeri ışık doldu! Çıkışı birlikte açtığınız için hiç kimse geride kalmadı. Yaşlılar çocukları omuzlarında taşıdı, boylar el ele dışarı çıktı. "Birlik olursak dağlar bile yol verir" sözü o gün doğdu.',
      bilgi: 'Türk destanlarında en büyük zafer, çoğu zaman kuvvetle değil birlikle kazanılır. Ergenekon da bunun en bilinen örneğidir.',
    },
    cesaret: {
      baslik: 'Cesurların Zaferi',
      emoji: '🦁',
      metin:
        'Korkmadan ateşin başında durdun ve herkese örnek oldun. Demir kızardı, eridi ve dağda koca bir geçit açıldı. Alpler zafer naralarıyla öne atıldı, boylar onların arkasından dışarı çıktı. O gün cesaretin, umudun en büyük silahı olduğu görüldü.',
      bilgi: 'Türk destanlarında kahramanlık yalnızca savaşta değil; zor zamanda doğru olanı yapmak, halkını korumak ve yılmamak anlamına da gelir.',
    },
    bilgelik: {
      baslik: 'Bilgenin Zaferi',
      emoji: '📚',
      metin:
        'Acele etmeden, doğru planla çalıştığın için ateşler aynı anda, aynı ısıda yandı. Demirci ustanın bilgisiyle senin sabrın birleşti ve dağ tam olması gereken yerden açıldı. Akıl ile sabır, kuvvetten daha güçlü çıktı.',
      bilgi: 'Eski Türk toplumunda demircilik çok saygın bir işti. Demirciler hem silah hem araç yaptıkları için halkın en değerli ustaları arasında sayılırdı.',
    },
    zorlu: {
      baslik: 'Zorlu Zafer',
      emoji: '🌄',
      metin:
        'Yolculuk zordu, bazı kararlar eksik kaldı ama dağ sonunda açıldı ve boylar dışarı çıktı. Her şey kusursuz gitmedi; fakat vazgeçmediğin için özgürlüğe kavuştunuz. Bir dahaki sefere farklı seçimler yaparak başka bir son görmeyi deneyebilirsin!',
      bilgi: 'Destanlar çoğu zaman en zor anlarda bile vazgeçmeyenlerin hikâyesini anlatır.',
    },
  },
};
