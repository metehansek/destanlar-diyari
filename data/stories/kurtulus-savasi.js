/* ===== Hikaye verisi: Kurtuluş Savaşı – Mustafa Kemal'in Gözünden =====
   Gerçek tarihî olaylara dayanır. Hikâye anlatıcısı ikinci tekil şahıs kullanır; kimseye uydurma konuşma yaptırılmaz.
   Yalnızca belgelenmiş sözler "Biliyor muydun?" kutularında, kaynağıyla birlikte yer alır.
   Not: Tarih değişmez. Seçimlerin farkı, bu süreçte hangi niteliklerinin öne çıktığıdır. */
window.STORIES = window.STORIES || {};

window.STORIES['kurtulus-savasi'] = {
  id: 'kurtulus-savasi',
  baslik: 'Kurtuluş Savaşı: Mustafa Kemal\'in Gözünden',
  emoji: '🇹🇷',
  rozet: { id: 'milli-mucadele', ad: '🇹🇷 Milli Mücadele Ruhu' },
  ustaRozet: { id: 'cumhuriyet-kurucusu', ad: '⭐ Cumhuriyet Yolcusu' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'azim',     ad: 'Azim',     ikon: '🔥', renk: '#ff6b35' },
    { key: 'birlik',   ad: 'Birlik',   ikon: '🤝', renk: '#34d399' },
    { key: 'strateji', ad: 'Strateji', ikon: '🧠', renk: '#38bdf8' },
  ],
  baslangic: { azim: 3, birlik: 3, strateji: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Bandırma Vapuru',
      emoji: '🚢',
      metin:
        'Mayıs 1919. Sen Mustafa Kemal Paşa\'sın. Birinci Dünya Savaşı kaybedilmiş, Osmanlı Devleti yenilmiş ve işgaller başlamış; bir gün önce, 15 Mayıs\'ta İzmir\'e Yunan askerleri çıkmış. Seni, Anadolu\'da düzeni sağlamak üzere 9. Ordu Müfettişi olarak görevlendirdiler. 16 Mayıs\'ta İstanbul\'dan Bandırma Vapuru\'yla yola çıkıyorsun ve 19 Mayıs\'ta Samsun\'a ayak basıyorsun. Önünde tek bir soru var: Ne yapmalı?',
      bilgi: '19 Mayıs 1919, Türk Kurtuluş Savaşı\'nın başlangıcı sayılır. Bugün her yıl 19 Mayıs\'ta Atatürk\'ü Anma, Gençlik ve Spor Bayramı kutlanır.',
      secenekler: [
        { yazi: '🗣️ Anadolu\'da halkla ve komutanlarla görüşerek örgütlenmeye başla', git: 'amasya', etki: { birlik: 2, azim: 1 }, bayrak: 'anadolu' },
        { yazi: '🔭 Önce çevreyi iyice tanı, durumu çözümle, sonra karar ver', git: 'amasya', etki: { strateji: 2 } },
        { yazi: '📨 İstanbul\'daki hükümetin yeni emirlerini bekle', git: 'cagri', etki: { azim: -1 } },
      ],
    },

    cagri: {
      baslik: 'İstanbul Seni Çağırıyor',
      emoji: '📨',
      metin:
        'Samsun\'da beklerken İstanbul\'daki hükümetten telgraflar geliyor: Seni geri çağırıyorlar. Emirleri uygularsan her şey başlamadan bitecek. İşgaller sürüyor, millet ise ne yapacağını bilmiyor. Karar vermek zorundasın.',
      bilgi: 'Tarihte Mustafa Kemal Paşa, geri çağrılmasına rağmen görevden ayrılarak Anadolu\'da kalmış ve milletin yanında mücadeleye devam etmiştir. Askerlik görevinden temmuz 1919\'da istifa etmiştir.',
      secenekler: [
        { yazi: '🔥 Geri dönmeyi reddet; gerekirse görevinden ayrılıp mücadeleye milletin bir ferdi olarak devam et', git: 'amasya', etki: { azim: 3 }, bayrak: 'istifa' },
        { yazi: '🧭 İstanbul\'a durumu anlatan bir rapor yaz, zaman kazan', git: 'amasya', etki: { strateji: 1 } },
      ],
    },

    amasya: {
      baslik: 'Amasya Genelgesi',
      emoji: '📜',
      metin:
        'Haziran 1919. Amasya\'da yazdığın genelgede şunları vurguluyorsun: İstanbul hükümeti görevini yapamıyor, milletin bağımsızlığını yine milletin kendi azmi ve kararı kurtaracak. Şimdi bu çağrıyı ülkeye ulaştırman gerek. Ancak telgraf hatları İstanbul\'un denetiminde.',
      bilgi: 'Amasya Genelgesi 22 Haziran 1919\'da yayımlandı. İçinde şu cümle yer alır: "Milletin istiklalini, yine milletin azim ve kararı kurtaracaktır." Bu genelge, Milli Mücadele\'nin ilk resmî belgesi sayılır.',
      secenekler: [
        { yazi: '📡 Genelgeyi kendi güvendiğin kişilerle gizlice telgraflatıp illere yay', git: 'kongre', etki: { strateji: 2 } },
        { yazi: '🏛️ Hemen bir kongre toplanmasını çağır', git: 'kongre', etki: { birlik: 2 }, bayrak: 'kongre' },
        { yazi: '✉️ Valilere ve komutanlara tek tek mektup yaz', git: 'kongre', etki: { birlik: 1, strateji: 1 } },
      ],
    },

    kongre: {
      baslik: 'Erzurum ve Sivas',
      emoji: '🏔️',
      metin:
        'Temmuz\'dan eylüle kadar Erzurum ve Sivas\'ta kongreler toplanıyor. Doğu\'dan, Batı\'dan gelen delegeler soruyor: "Sadece kendi bölgemizi mi savunalım, yoksa bütün ülke adına mı hareket edelim?" Kararın bundan sonraki bütün yolu belirleyecek.',
      bilgi: 'Erzurum Kongresi 23 Temmuz–7 Ağustos 1919, Sivas Kongresi 4–11 Eylül 1919 tarihlerinde yapıldı. İki kongrede de vatanın bir bütün olduğu ve milli iradenin egemen kılınacağı vurgulandı.',
      secenekler: [
        { yazi: '🇹🇷 Bütün vatan adına tek bir irade oluştur', git: 'meclis', etki: { birlik: 2, strateji: 1 }, bayrak: 'butunVatan' },
        { yazi: '🛡️ Önce bölgelerin kendi savunmasını güçlendirsin', git: 'meclis', etki: { azim: 1 } },
        { yazi: '🧭 Kuvâ-yi Millîye gruplarını düzenle ve birbirine bağla', git: 'meclis', etki: { strateji: 1, azim: 1 } },
      ],
    },

    meclis: {
      baslik: 'Ankara\'da Meclis',
      emoji: '🏛️',
      metin:
        '23 Nisan 1920. İstanbul fiilen işgal altında. Sen Ankara\'da Türkiye Büyük Millet Meclisi\'ni açıyorsun. Egemenliğin kimde olacağı büyük bir sorudur. Meclis\'i nasıl güçlendireceksin?',
      bilgi: 'Türkiye Büyük Millet Meclisi 23 Nisan 1920\'de Ankara\'da açıldı. Bu gün, dünyada ilk kez bir ülke tarafından çocuklara armağan edilen Ulusal Egemenlik ve Çocuk Bayramı olarak kutlanır.',
      secenekler: [
        { yazi: '🗳️ Egemenliğin kayıtsız şartsız milletin olduğu ilkesini Meclis\'e benimset', git: 'ordu', etki: { birlik: 2 }, bayrak: 'meclis' },
        { yazi: '🏗️ Önce ülkedeki bütün direniş gruplarını tek çatı altında topla', git: 'ordu', etki: { strateji: 2 } },
        { yazi: '⚔️ Hemen düzenli ordu kurulması için çağrı yap', git: 'ordu', etki: { strateji: 1, azim: 1 } },
      ],
    },

    ordu: {
      baslik: 'Düzenli Ordu',
      emoji: '🎖️',
      metin:
        'Başlangıçta direniş, yurdun dört bir yanındaki gönüllü gruplarla (Kuvâ-yi Millîye) yürüyordu. Fakat ordu karşısında bu yeterli değil: Daha düzenli, disiplinli bir yapı gerek. 1921\'in başında Batı Cephesi\'nde İnönü\'de Yunan ilerleyişi durduruluyor. Yeni askerî yapılanmayı nasıl kuracaksın?',
      bilgi: 'I. ve II. İnönü savaşları (Ocak ve Mart-Nisan 1921) Batı Cephesi\'nde İsmet (İnönü) komutasında kazanıldı. Bu başarılar, düzenli ordunun güçlenmesinde önemli bir dönüm noktasıydı. İsmet Paşa soyadını da bu zaferin yeri olan İnönü\'den aldı.',
      secenekler: [
        { yazi: '🎖️ Düzenli orduyu güçlendir, komutanlara tam görev ver', git: 'sakarya', etki: { strateji: 2 }, bayrak: 'duzenliOrdu' },
        { yazi: '🤝 Halkın her kesimini savunmaya katacak bir örgütlenme kur', git: 'sakarya', etki: { birlik: 2 } },
        { yazi: '🔥 Gönüllü birliklerin cesaretine güven, onları yüreklendir', git: 'sakarya', etki: { azim: 2 } },
      ],
    },

    sakarya: {
      baslik: 'Sakarya: 22 Gün, 22 Gece',
      emoji: '⚔️',
      metin:
        'Ağustos 1921. Düşman Ankara\'ya doğru ilerliyor. Meclis seni üç ay süreyle Başkomutan yapıyor. Düşmanı durdurmak için savaşı nasıl yöneteceksin?',
      bilgi: 'Sakarya Meydan Muharebesi 23 Ağustos–13 Eylül 1921 tarihleri arasında 22 gün 22 gece sürdü. Savaş öncesinde söylediği bilinen şu söz, savunma anlayışını özetler: "Hatt-ı müdafaa yoktur, sath-ı müdafaa vardır. O satıh bütün vatandır." Zaferin ardından Mustafa Kemal\'e Gazi unvanı ve Mareşal rütbesi verildi.',
      secenekler: [
        { yazi: '🗺️ Savunmayı tek bir hatta değil, bütün vatana yayarak kur', git: 'hazirlik', etki: { strateji: 2 }, bayrak: 'sath' },
        { yazi: '🔥 Düşmana karşı pes etmeden direnmeyi emret', git: 'hazirlik', etki: { azim: 2 } },
        { yazi: '🚶 Cephedeki askerlerin yanına git, onlarla aynı kaderi paylaş', git: 'hazirlik', etki: { birlik: 2 } },
      ],
    },

    hazirlik: {
      baslik: 'Büyük Hazırlık',
      emoji: '🌙',
      metin:
        'Sakarya\'dan sonra düşman geri çekildi ama hâlâ ülkenin içinde. 1922 yazına gelindiğinde nihai taarruzun zamanı yaklaşıyor. Yıllar süren savaşın yorgunluğuna rağmen herkes umutla bekliyor. Hazırlıkları nasıl yürüteceksin?',
      bilgi: 'Anadolu kadınları, bu yıllarda cepheye mühimmat ve yiyecek taşıdı; ağır kış koşullarında bile öküz arabalarıyla yolları aşan kadınlar zaferin görünmeyen kahramanları oldu.',
      secenekler: [
        { yazi: '🤫 Gizlilik içinde, sabırla planı olgunlaştır', git: 'taarruz', etki: { strateji: 2 }, bayrak: 'gizli' },
        { yazi: '🤝 Halkı da sürece katarak mühimmat ve erzak taşıma örgütü kur', git: 'taarruz', etki: { birlik: 2 } },
        { yazi: '⚡ Mümkün olan en kısa sürede saldırıya geç', git: 'taarruz', etki: { azim: 2 } },
      ],
    },

    taarruz: {
      baslik: 'Büyük Taarruz',
      emoji: '🌄',
      metin:
        '26 Ağustos 1922 sabaha karşı Afyon\'un Kocatepe\'sinden ilk top atışları geliyor. Büyük Taarruz başladı! Yürüyüş günlerce sürüyor. 30 Ağustos\'ta Dumlupınar\'da bütün düşman ordusu çevrelenip yenilgiye uğratılıyor. Sen bu süreçte nasıl bir yol izleyeceksin?',
      bilgi: '30 Ağustos 1922\'de kazanılan Başkomutan Meydan Muharebesi, Kurtuluş Savaşı\'nın en büyük zaferidir. Bu tarih her yıl Zafer Bayramı olarak kutlanır. 1 Eylül 1922\'de orduya şu emir verilmiştir: "Ordular! İlk hedefiniz Akdeniz\'dir. İleri!" İzmir 9 Eylül 1922\'de kurtarıldı.',
      secenekler: [
        { yazi: '🔥 Askere cesaretle ilerleme emri ver, durma', git: 'lozan', etki: { azim: 2 } },
        { yazi: '🧭 Taarruzu plana sadık kalarak adım adım yönet', git: 'lozan', etki: { strateji: 2 } },
        { yazi: '🌾 Cephe gerisinde halkla bağı güçlü tut, ordu ve millet birlikte yürüsün', git: 'lozan', etki: { birlik: 2 } },
      ],
    },

    lozan: {
      baslik: 'Barış ve Cumhuriyet',
      emoji: '🕊️',
      metin:
        'Savaş kazanıldı ama iş bitmedi. Ekim 1922\'de Mudanya Ateşkesi imzalanıyor, ardından uzun süren barış görüşmeleri başlıyor. Yeni bir devlet kurmak, savaşı kazanmak kadar zor. Barışı nasıl sağlayacaksın?',
      bilgi: 'Lozan Barış Antlaşması 24 Temmuz 1923\'te imzalandı ve yeni Türkiye Devleti\'nin sınırları uluslararası alanda tanındı. Cumhuriyet 29 Ekim 1923\'te ilan edildi ve Mustafa Kemal ilk Cumhurbaşkanı seçildi. "Yurtta sulh, cihanda sulh" ilkesi, dış politikanın temel ilkelerinden biri olarak bilinir.',
      secenekler: [
        { yazi: '💪 Müzakerelerde ilkelerden taviz vermeden kararlı dur', git: 'sonuc', etki: { azim: 2 } },
        { yazi: '🤝 Bütün kesimlerin katıldığı bir ulusal birlik kur', git: 'sonuc', etki: { birlik: 2 } },
        { yazi: '🧠 Akıllı bir diplomasiyle adım adım ilerle', git: 'sonuc', etki: { strateji: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s, b) {
    if (s.azim >= 8 && s.birlik >= 8 && s.strateji >= 8) return 'buyuk';
    if (b.has('sath') && b.has('gizli') && s.strateji >= 8) return 'komutan';
    const enYuksek = Object.entries(s).sort((a, c) => c[1] - a[1])[0];
    return enYuksek[0];
  },

  bitisler: {
    buyuk: {
      baslik: 'Cumhuriyet\'in Doğuşu',
      emoji: '⭐',
      metin:
        'Azmin, milletle kurduğun birlik ve planlı çalışman birleşti. Samsun\'da başlayan yolculuk 29 Ekim 1923\'te Cumhuriyet\'in ilanıyla taçlandı. Bu zaferin sahibi tek bir kişi değil, askerinden çiftçisine, kadınından çocuğuna kadar bütün bir milletti. Yeni bir devlet, yeni bir dönem başladı.',
      bilgi: 'Mustafa Kemal\'e "Atatürk" soyadı, 1934\'te Türkiye Büyük Millet Meclisi tarafından verildi. Atatürk, kurduğu Cumhuriyet\'in gençlere emanet edilmesini her zaman vurgulamıştır.',
    },
    komutan: {
      baslik: 'Başkomutan\'ın Planı',
      emoji: '🧭',
      metin:
        'Savunmayı bütün vatana yaydın, hazırlığı gizli ve sabırlı yürüttün; taarruzun zamanını ve yerini çok iyi seçtin. Düşman ne olduğunu anlamadan Dumlupınar\'da çevrelendi. Bu plan, kısa sürede kazanılan büyük bir zaferin anahtarı oldu.',
      bilgi: 'Büyük Taarruz, Türk askerî tarihinin en önemli harekâtlarından biri sayılır. Taarruzun ilk aşaması birkaç gün içinde büyük bir sonuca ulaştı.',
    },
    birlik: {
      baslik: 'Milletin Zaferi',
      emoji: '🤝',
      metin:
        'Sen, halkı ve orduyu tek bir irade altında topladın. Kadınlar cepheye cephane taşıdı, köylüler kıt kanaat yiyecek gönderdi, askerler gece gündüz yürüdü. Bu zaferin gücü silahlardan çok halkın birbirine duyduğu güvendi.',
      bilgi: 'Milli Mücadele boyunca Anadolu\'nun her köşesinden insanlar cepheye destek verdi. Bu yüzden Kurtuluş Savaşı "milletin savaşı" olarak anılır.',
    },
    strateji: {
      baslik: 'Aklın Zaferi',
      emoji: '🧠',
      metin:
        'Önce düşündün, plan yaptın, sonra harekete geçtin. Doğru zamanı bekledin, doğru yerde güçlerini topladın. Zafer, hem cesaretin hem de zekânın eseri oldu.',
      bilgi: 'Mustafa Kemal Atatürk, sadece asker değil, aynı zamanda büyük bir devlet kurucusu ve düşünür olarak da tanınır.',
    },
    azim: {
      baslik: 'Azmin Zaferi',
      emoji: '🔥',
      metin:
        'Umutsuz anlarda bile pes etmedin. Her yenilgiden ders çıkardın, her zorluktan sonra yeniden ayağa kalktın. Senin azmini gören millet de yılmadı. Bu inanç, en zor günleri aşmanın anahtarı oldu.',
      bilgi: 'Milli Mücadele\'nin en önemli özelliği, çok güçsüz başlayan bir direnişin büyük bir azimle zafere dönüşmesidir.',
    },
  },
};
