# Destanlar Diyarı · 4.0

Ana site için index.html, resimli keşif defteri için kesif/index.html dosyasını açın. Sayfa stilleri yereldir. Dış kaynakları açmak için internet gerekir. Alternatif olarak python3 build33.py komutuyla tek dosyalık çevrimdışı keşif ve oyun ön izlemesi üretilebilir. Bu sürümde otomatik seslendirme ve Dinle düğmeleri kaldırıldı.

Stüdyoda resimli görünümde bir karakter ve yoldaş seçin. Kaydedip Destan Avı’na geçin. Klasik çizim ve renk ayarlarına görünüm düğmesinden dönebilirsiniz. Çizimler yapay zekâ ile üretilmiş temsili görsellerdir. Tarihî belge veya birebir portre olarak kullanılmamalıdır.

Bu arşiv inceleme için site dosyalarını içerir. Git geçmişini veya dağıtım ayarlarını içermez. Birleştirmeden önce güncel proje ile değişiklikleri karşılaştırın. Mantık testleri için node kontrol.cjs ve node test-kesif.cjs, tek dosyayı ürettikten sonra node single.cjs çalıştırın. Tarayıcı ve cihaz kontrollerini ayrıca yapın.

## Metehan için

- Harita çizimleri Natural Earth 1:10m ülke katmanının QGIS ile sadeleştirilmiş sürümünden üretildi. Her nokta enlem ve boylamdan yerleştirilir. Harita bugünkü konumları gösterir. Tarihî sınırlar çizilmedi. Türkiye, Marmara ve Moğolistan görünümlerinin ölçekleri farklıdır. [Harita verisi](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/) · [Orhon konumu, UNESCO](https://whc.unesco.org/uploads/nominations/1081rev.pdf#page=168)
- Yazıtlar dersinde dört işaret sekiz ünlüyle eşleştirilir. Örneklerde çağdaş Türkçe kelimelerin ilk sesine bakılır. Bu bir tarihî yazım veya çeviri aracı değildir. [Ankara Üniversitesi](https://acikders.ankara.edu.tr/mod/page/view.php?id=18806) · [Unicode işaret tablosu](https://www.unicode.org/Public/18.0.0/charts/PDF/U10C00.pdf#page=3)
- Keşif defterindeki ilk iki soru ile sinif.js içindeki dört ek soru her konu için altı soruluk bir havuz oluşturur. İlk seçenek doğru yanıttır. Oyun görüntülerken sıralamayı değiştirir. Karma test her konudan birer soru aldıktan sonra ikinci tura geçer. Toplam 66 ayrı soru vardır. Bu sayı ana sitedeki 75 soruluk Destan Avı havuzundan ayrıdır.
- Çanakkale metni Atatürk Araştırma Merkezi ve Tarihî Alan Başkanlığı yayınlarıyla güncellendi. Her kartın altında kaynaklarını açabilirsin. V3.0'daki kaynak listesi yerine bu paketteki listeyi kullan.
- Noto Sans Old Turkic lisansı OFL.txt dosyasında. Kapak görseli yapay zekâyla üretilmiş temsili bir çizimdir.

## 3.2 görsel güncellemesi

11 koleksiyon parçası ve beş yapının görselleri oyun için üretilmiş temsili çizimlerdir. Yazıt işaretleri ve deniz haritası belge olarak kullanılmaz. Eserler ve yapılar iki görsel tablosundan CSS ile gösterilir. Her bölümün iki sorusu çözülünce koleksiyon parçası açılır. 1, 2, 4, 7 ve 11 parçaya ulaşınca sırayla yeni yapılar kurulur. Tam hâlini gör düğmesi kayıtları etkilemez. İpucu oyunu beş parçayı tekrar etmeden seçer, ilk denemede doğru cevapları sayar ve koleksiyon kilidini etkilemez.

3.1 ve 3.2 kayıtları aynı site adresinde aynı tarayıcı depolamasını kullanır. Eski yapı listesi ilk açılışta boş yerlere sırayla yerleşir. Yerel HTML dosyaları arasında otomatik aktarım garanti edilmez.

## Öykü Atölyesi

Atölyede yalnızca hazır seçenekler var. Bu sürümde serbest çizim ve yazı girişi kapalı. Eski dd_eserler kayıtları okunmaz ve silinmez. Yeni raf aynı tarayıcı profilindeki herkes tarafından görülebilir ve değiştirilebilir. Sonuçlar herkese açık bir alana yüklenmez. Sunucuda inceleme ya da otomatik görsel tarama yoktur. Test için node atolye-test.cjs çalıştırın.

İleride ortak bir galeri açılırsa yeni ve düzenlenen eserleri inceleme tamamlanana kadar gizli tutun. Sunucu yalnızca yetkili yetişkinin onayladığı sürümü yayımlasın. Kişisel bilgi, zorbalık ve yaşa uygunluk kontrolü yapın. Bildirme ve yayından kaldırma seçeneklerini ekleyin.

## 3.5 · Stüdyo ve İller

Karakter adı, kahraman sınıfı, yoldaş ve renkler değişiklik anında dd_kahraman anahtarına yazılır. Görünüm seçimi dd_klasik anahtarında kalır. Kaydet düğmesi rozet için de kullanılabilir. Kalıcı depolama engellenirse tek dosyalık ön izleme sekme içi belleği kullanır. Bu durumda dosyayı kapatmak veya yenilemek kaydı silebilir. Farklı dosya adresleri ile canlı site arasında kayıtlar otomatik taşınmaz.

Harita menüsünde İller sekmesini açın. Dokunarak veya Tab ile ilerleyip Enter ya da boşluk tuşuna basarak bir nokta seçin. İl alanları ve merkezleri seçilebilir. Merkezler yaklaşık konumlardır. Koordinatların ana kaynağı Gazi Üniversitesi Mühendislik Mimarlık Fakültesi Dergisi 37(2), 783–798, Tablo 3 (https://dergipark.org.tr/tr/download/article-file/1254749#page=10). Ankara ve Kahramanmaraş eklendi. Hatay için Antakya, Kocaeli için İzmit, Sakarya için Adapazarı esas alındı.

node single.cjs ile 81 nokta, kayıt izni açık ve kapalıyken Stüdyo → Oyunlar → Destan Avı → Stüdyo geçişi ve gömülü sayfalar test edilebilir.

## 3.6 · Sınırlar ve tarih kartları

81 il için 111 seçili tarih kartı var. Tüm eserlerin envanteri değildir. Her kartta bilgi kaynağı, fotoğraf ve fotoğrafın kaynak bağlantısı bulunur. Fotoğraflar çevrimdışı gösterim için küçültülmüş ve WebP biçimine çevrilmiştir. Kaynak sayfalarına geçmek için internet gerekir. Fotoğrafların bazıları arşiv görüntüsüdür ve bugünkü durumu göstermeyebilir. Wikimedia Commons dosyalarının künyeleri kesif/miras.js içindedir. Sınırlar için SINIRLAR.md dosyasına bakın.

## 3.7 · İl ve eser arama

Harita → İller ekranında il veya eser adı yazın. Bir sonuca dokununca il seçilir ve ilgili kart açılır. Arama çevrimdışı çalışır. 81 ilin her biri için en az iki kart bulunur. Toplam 268 kartın listesini KAPSAM.md dosyasında bulabilirsiniz. Önceki baskıdaki su altında kalan köprü kartı çıkarıldı. Bandırma Vapuru için günümüzde görülebilen müze gemisi anlatıldı.

## 3.8 · Tarihî Eser Avcısı

Oyunlar bölümündeki Tarihî Eser Avcısı kartını açın. Karışık turda beş kez fotoğraftan adı, beş kez de addan fotoğrafı bulursunuz. Bu iki soru türünü ayrı ayrı oynayabilir veya il tahmini yapabilirsiniz. Her turda 30 ayrı ilden üçer seçenekli 10 soru hazırlanır. Her doğru yanıt 10 puandır. Tur puanı yalnızca bu oyunda gösterilir. Tur sonunda kaçırdığınız soruları yeniden deneyebilirsiniz.

Tarayıcı testi için Playwright kurulu bir ortamda python3 build33.py ardından CHROMIUM=/usr/bin/chromium node avci-test.cjs çalıştırın. CHROMIUM değerini kendi tarayıcı yolunuzla değiştirin.

## 4.0 · Defterim

Ana sayfadaki Günlük görevler ve pasaport bağlantısını açın. Keşif ekranından Defterim ile dönün. İki veya üç seçenekli çalışma, hikâye ve eser sorularını etkiler. Günlük üç farklı doğru cevap, bir hikâye kartı ve günün ilini açmak 100 XP kazandırır. Yanlış cevaplar önce hemen, düzeltilince 1, 3 ve 7 gün sonra çalışılır. Bildirim gönderilmez. Veriler aynı tarayıcıdaki kişiler arasında ortaktır. Damga için ili açın ve o ilin eser sorusunu doğru yanıtlayın. 81 damga sonunda belgeye stüdyo takma adı eklenir.

Bilgi bağlantıları başlangıç kaynağıdır. Özellikle Vikipedi maddelerini derste kullanmadan önce müze veya arşivden karşılaştırın. Fotoğraflar Wikimedia Commons bağlantılarındaki koşullara tabidir. WebP için boyutlandırılan fotoğraflar kendi kaynak lisanslarını korur.

Ana sayfa CSS dosyası Tailwind 3.4.17 ile derlendi. Yeniden üretmek için npx tailwindcss@3.4.17 -c tailwind.config.cjs -o css/tw.css --minify komutunu kullanın. Ardından python3 build33.py ve node defter-test.cjs çalıştırın.
