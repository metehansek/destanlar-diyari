/* ===== Hikaye verisi: Yaratılış Destanı =====
   Altay Türklerinin yaratılış anlatılarından esinlenilmiştir (Kayra Han, Ak Ana, Ay Atam, Erlik, dokuz dallı kutlu ağaç).
   Anlatıların birçok farklı derlemesi vardır; ayrıntılar kaynağa göre değişir. */
window.STORIES = window.STORIES || {};

window.STORIES.yaratilis = {
  id: 'yaratilis',
  baslik: 'Yaratılış Destanı',
  emoji: '🌳',
  rozet: { id: 'yaratilis-bilgesi', ad: '🌳 Yaratılış Bilgesi' },
  ustaRozet: { id: 'yaratilis-ustasi', ad: '🌌 Evrenin Bekçisi' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'merak',       ad: 'Merak',       ikon: '🔍', renk: '#38bdf8' },
    { key: 'denge',       ad: 'Denge',       ikon: '⚖️', renk: '#34d399' },
    { key: 'yaraticilik', ad: 'Yaratıcılık', ikon: '🎨', renk: '#fbbf24' },
  ],
  baslangic: { merak: 3, denge: 3, yaraticilik: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Sonsuz Sular',
      emoji: '🌊',
      metin:
        'Başlangıçta ne yer vardı ne gök, ne ay ne güneş. Yalnızca uçsuz bucaksız, karanlık bir su... Sen, Kayra Han\'ın yanında doğan küçük bir kıvılcımsın. Kayra Han suların üstünde süzülüyor; yanındaki Ak Ana\'nın sevgisi karanlığı yumuşatıyor. Kayra Han sana dönüp soruyor: "Bu karanlıktan bir dünya çıkarmak için ne yapalım?"',
      bilgi: 'Bu oyun farklı anlatılardan esinlenir. Burada Ak Ana ile Kayra Han birlikte. Verbitskiy’nin derlediği bir Altay anlatısında ise Ak Ana, Ülgen’e yol gösterir. <a href="https://dergipark.org.tr/tr/download/article-file/383601#page=6" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">Kaynağı incele (PDF)</a>',
      secenekler: [
        { yazi: '🔍 "Bu suyun altında ne var?" diye sor', git: 'toprak', etki: { merak: 2 } },
        { yazi: '✨ "Önce ışık yaratalım!" de', git: 'toprak', etki: { yaraticilik: 2 } },
        { yazi: '🧘 Sessizce dinle, suyun ritmini hisset', git: 'toprak', etki: { denge: 2 } },
      ],
    },

    toprak: {
      baslik: 'Dipteki Toprak',
      emoji: '🪨',
      metin:
        'Kayra Han suyun dibinde toprak olduğunu söylüyor ama oraya inmek gerek. Kim dalacak? Yaratılış anlatılarında Erlik de bu işe katılır: Kayra Han\'ın yarattığı varlıklardan biri olan Erlik, hırslı ve kıskançtır. Dalacak birini seçmen gerek.',
      bilgi: 'Anlatılardan birine göre dalıp toprak çıkaran Erlik, bir kısmını ağzında saklamış. Saklanan toprak büyüyünce bataklıklar ve dağlar oluşmuş.',
      secenekler: [
        { yazi: '🏊 Kendin dalmaya gönüllü ol', git: 'dunya', etki: { merak: 1, denge: 1 }, bayrak: 'dalan' },
        { yazi: '😈 Erlik\'e görev ver, ama gözün onun üstünde olsun', git: 'dunya', etki: { yaraticilik: 1, denge: 1 }, bayrak: 'erlikGorev' },
        { yazi: '🤱 Ak Ana\'dan öğüt iste', git: 'dunya', etki: { denge: 2 } },
      ],
    },

    dunya: {
      baslik: 'Yer Doğuyor',
      emoji: '🌍',
      metin:
        'Toprak suyun üstüne yayılıyor ve ilk kara ortaya çıkıyor. Kayra Han yeri, göğü ve ışığı birbirinden ayırıyor. Şimdi sıra, dünyayı şekillendirmekte. Sen nasıl yardım edeceksin?',
      secenekler: [
        { yazi: '⛰️ Dağlar, nehirler ve ormanlar hayal edip yarat', git: 'agac', etki: { yaraticilik: 2 } },
        { yazi: '🌗 Gece ile gündüzü dengeli paylaştır', git: 'agac', etki: { denge: 2 } },
        { yazi: '🔭 Yıldızların nasıl dizileceğini araştır', git: 'agac', etki: { merak: 2 } },
      ],
    },

    agac: {
      baslik: 'Dokuz Dallı Kutlu Ağaç',
      emoji: '🌳',
      metin:
        'Dünyanın ortasında dokuz dallı kutlu bir ağaç yükseliyor. Kökleri yeraltına, dalları göğe uzanıyor. Anlatılardan birine göre insanlar ve halklar bu ağacın altında, dallarından doğuyor. Ağacın başında kalmak ve onu korumak bir görev. Ne yaparsın?',
      bilgi: 'Türk mitolojisinde "hayat ağacı" göğü, yeri ve yeraltını birbirine bağlayan kutsal bir semboldür.',
      secenekler: [
        { yazi: '🛡️ Ağacın çevresinde nöbet tut', git: 'insan', etki: { denge: 1 }, bayrak: 'agacKoru' },
        { yazi: '🦅 Dallarına kuşları ve hayvanları çağır', git: 'insan', etki: { yaraticilik: 2 } },
        { yazi: '🧭 Köklerinin nereye uzandığını merak et', git: 'insan', etki: { merak: 2 } },
      ],
    },

    insan: {
      baslik: 'İlk İnsan',
      emoji: '🧑',
      metin:
        'Kayra Han ilk insanı yaratıyor. Bu oyunda ona Ay Atam diyoruz. İlk insan gözlerini açıyor, çevresine bakıyor. Kayra Han senden ona bir armağan vermeni istiyor.',
      bilgi: 'Bu sahne bir uyarlama. Sen ilk insana bir şey öğretebilseydin neyi seçerdin?',
      secenekler: [
        { yazi: '🔍 Ona sonsuz bir merak ver', git: 'erlik', etki: { merak: 2 } },
        { yazi: '🎨 Ona yaratıcı eller ver', git: 'erlik', etki: { yaraticilik: 2 } },
        { yazi: '⚖️ Ona dengeyi ve iyilik duygusunu ver', git: 'erlik', etki: { denge: 2 } },
      ],
    },

    erlik: {
      baslik: 'Erlik Han\'ın Kıskançlığı',
      emoji: '🌑',
      metin:
        'Erlik, ilk insanın ve yeni dünyanın ne kadar güzel olduğunu görünce kıskanıyor. Kayra Han kadar güçlü olmak istiyor ve karanlıktan bir tehdit olmaya başlıyor. Seni çağırıyor: "Sen bana yardım edersin, değil mi?" Ne yapacaksın?',
      bilgi: 'Anlatılarda Erlik, yeraltının ve karanlığın hükümdarı olarak geçer. Zamanla "kötülük" ile özdeşleştirilse de eski anlatılarda daha karmaşık bir karakterdir.',
      secenekler: [
        { yazi: '🕯️ Onunla konuş, korkularını ve öfkesini dinle', git: 'sonuc', etki: { merak: 1, denge: 1 }, bayrak: 'erlikDost' },
        { yazi: '⛓️ Kayra Han\'a haber ver; Erlik yeraltına gönderilsin', git: 'sonuc', etki: { denge: 2 } },
        { yazi: '🌌 Ona gece ve karanlığın bekçisi olma görevini öner', git: 'sonuc', etki: { yaraticilik: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s, b) {
    if (b.has('erlikDost') && s.denge >= 6) return 'baris';
    if (b.has('agacKoru') && s.denge >= 6) return 'agac';
    const enYuksek = Object.entries(s).sort((a, c) => c[1] - a[1])[0];
    if (enYuksek[1] < 8) return 'cokyonlu';
    return enYuksek[0];
  },

  bitisler: {
    baris: {
      baslik: 'Karanlıkla Barış',
      emoji: '🕯️',
      metin:
        'Erlik\'in öfkesinin ardında yalnızlık olduğunu fark ettin. Onu dinleyince karanlık da geceye yerleşti ve gün ile gece birbirini tamamladı. Yeryüzünde hem ışık hem gölge var ama ikisi birbirine düşman değil; dünya dengede kaldı.',
      bilgi: 'Birçok eski kültürde ışık ve karanlık birbirinin zıddı değil, birbirini tamamlayan iki yüz olarak görülür.',
    },
    agac: {
      baslik: 'Kutlu Ağacın Bekçisi',
      emoji: '🌳',
      metin:
        'Dokuz dallı kutlu ağacın başında nöbet tuttun. Rüzgârlar da fırtınalar da ağacı devirmedi, çünkü sen hep onun yanındaydın. Ağacın gölgesinde halklar çoğaldı, dalların arasında kuşlar ötüştü. Kayra Han seni evrenin bekçilerinden biri yaptı.',
      bilgi: 'Hayat ağacı, birçok Türk destanında ve halk anlatısında bereketin, doğuşun ve süreklilik fikrinin sembolüdür.',
    },
    merak: {
      baslik: 'Sonsuz Meraklı',
      emoji: '🔍',
      metin:
        'Her şeyin nedenini, her yerin sonunu sordun. Yıldızların yerini, suyun derinliğini, ağacın köklerini araştırdın. Merakın ilk insana da geçti. İnsanlık her sabah yeni bir soruyla uyanan bir soy oldu.',
      bilgi: 'Bilim de destanlar da aynı yerden doğar: "Neden?" sorusundan.',
    },
    denge: {
      baslik: 'Dengenin Koruyucusu',
      emoji: '⚖️',
      metin:
        'Gece ile gündüzü, karayla denizi, iyilikle sertliği birbirine dengeledin. Dünya senin sayende ne fazla sıcak ne fazla soğuk oldu. İnsanlar mevsimlerin düzenini sana borçlu olduğunu hiç bilmedi ama her bahar o dengenin tadını çıkardı.',
      bilgi: 'Türk mitolojisinde evren; gök, yer ve yeraltı olarak üç katmanlı ve dengeli bir bütün olarak düşünülürdü.',
    },
    yaraticilik: {
      baslik: 'Yaratıcı Eller',
      emoji: '🎨',
      metin:
        'Hayal ettin, çizdin ve yarattın: dağlar, nehirler, kuşlar, renkler... Dünya senin hayal gücünle bu kadar çeşitli ve güzel oldu. İlk insan da bu armağanı aldı; bu yüzden insanlar hâlâ şarkı söylüyor, resim yapıyor, destan anlatıyor.',
      bilgi: 'Destanlar sözlü gelenekle nesilden nesile aktarılan, halkın ortak yaratıcılığının ürünleridir.',
    },
    cokyonlu: {
      baslik: 'Çok Yönlü Yaratıcı',
      emoji: '🌈',
      metin:
        'Merakı, dengeyi ve yaratıcılığı birlikte kullandın. Hiçbirinde uç noktaya varmadın ama her şeyden biraz kattın dünyaya: biraz soru, biraz denge, biraz hayal. Yaratılış hiç bitmeyen bir iş; belki de bu yüzden hâlâ sürüyor. İstersen başa dönüp farklı bir dünya yaratabilirsin!',
      bilgi: 'Eski anlatılarda yaratılış tek seferlik değil, hâlâ devam eden bir süreç olarak da düşünülür.',
    },
  },
};
