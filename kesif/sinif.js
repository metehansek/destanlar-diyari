// Her konuya dört ek soru. İlk iki soru keşif kartından gelir.
const ek=[
[
['Örs üzerinde yapılan iş neyi hatırlatır?','Ergenekon’dan çıkışı','Bir deniz yolculuğunu','Bir yazıtın dikilişini'],
['Ergenekon hangi türde bir anlatıdır?','Destan','Gezi yazısı','Günlük'],
['Araştırmacılar anlatının hangi yönünü tartışır?','Kökenini','Oyuncunun puanını','Ekranın rengini'],
['İki araştırmacı farklı yorum yaparsa ilk neye bakarsın?','Dayandıkları kaynaklara','Hangisinin yazısı uzun diye','Hangisinin resmi renkli diye']],
[
['Bozkurt hangi türdeki kartlar arasında?','Destan','Tarihî belge','Hatıra'],
['Dişi kurt motifi hangi köken anlatılarında geçiyor?','Göktürk','Hitit','Sümer'],
['Anlatıda anlam taşıyan öğeye ne diyoruz?','Motif','Takvim','Ölçek'],
['Kartta hangi eski kaynaklardan söz ediliyor?','Çin kaynakları','Meclis tutanakları','Deniz haritaları']],
[
['Gök ve Dağ ile aynı grupta kim var?','Deniz','Gün','Ay'],
['Gün, Ay ve Yıldız hangi nesneyi bulur?','Altın yay','Gümüş kupa','Taş yazıt'],
['Hangi üçlü aynı gruptadır?','Gök, Dağ, Deniz','Ay, Deniz, Dağ','Gün, Ay, Gök'],
['Oyunda hangi özelliğin puanı tutulur?','Adalet','Yüzme','Harita çizme']],
[
['Ak Ana nereden çıkar?','Sudan','Bir kuleden','Bir mağaradan'],
['Karttaki anlatıyı derleyen kimdir?','Verbitskiy','Pîrî Reis','Mustafa Kemal'],
['Oyundaki kıvılcım kimin yanında doğar?','Kayra Han','Boğaç Han','Bilge Kağan'],
['İki anlatımda farklı kişiler geçmesi ne gösterebilir?','Anlatının değişik biçimleri olduğunu','İkisinin aynı metin olduğunu','Olayın tarihinin bilindiğini']],
[
['Boğaç hangi anlatı geleneğinde yer alır?','Dede Korkut','Manas üçlemesi','Orhon Yazıtları'],
['Boğaç’ın adı hangi olayla ilişkilidir?','Boğayı yenmesiyle','Bir harita çizmesiyle','Bir taşı okumasıyla'],
['Oyuna ait olanı seç.','Merhamet puanı','Dirse Han adı','Boğaç adı'],
['Oyundaki puanları hangi üç özellik belirler?','Yiğitlik, akıl, merhamet','Hız, güç, dikkat','Merak, sabır, denge']],
[
['İstanbul hangi padişah döneminde fethedildi?','II. Mehmed','I. Selim','II. Mahmud'],
['Kuşatma hangi ayda başladı?','Nisan','Mayıs','Mart'],
['Fetih hangi yılda gerçekleşti?','1453','1513','1915'],
['Hangisi oyun yazarının hayal gücünü yansıtır?','Çırağın konuşmaları','Fethin yılı','Kuşatmanın başladığı tarih']],
[
['25 Nisan 1915’te 19. Tümen Komutanı kimdi?','Mustafa Kemal Atatürk','İsmet İnönü','Fevzi Çakmak'],
['Mustafa Kemal ağustosta hangi grubun komutanı oldu?','Anafartalar','Kafkas','Yıldırım'],
['10 Ağustos 1915’te Mustafa Kemal’in birlikleri yönettiği yer neresidir?','Conkbayırı','Sakarya','İnönü'],
['Gelibolu’daki son tahliye hangi tarihte tamamlandı?','Ocak 1916','Mart 1915','Ağustos 1915']],
[
['23 Nisan 1920’de açılan kurum hangisi?','Büyük Millet Meclisi','Türk Dil Kurumu','Ankara Üniversitesi'],
['Milletvekilleri Mecliste kimi temsil eder?','Halkı','Yalnız kendi ailelerini','Yalnız belediye başkanlarını'],
['Oyundaki iç konuşmalar kimin bakış açısını hayal ettiriyor?','Mustafa Kemal’in','Pîrî Reis’in','Oğuz Kağan’ın'],
['Oyuncunun seçtiği bir cümle tarih ödevinde nasıl kullanılabilir?','Kurgu olduğu belirtilerek','Atatürk’ün gerçek sözü diye','Meclis tutanağı diye']],
[
['Üçlemenin son bölümü hangisidir?','Seytek','Semetey','Manas'],
['Üçlemenin ilk bölümü hangisidir?','Manas','Seytek','Semetey'],
['Bu anlatının önemli temalarından biri hangisidir?','Topluluğun birleşmesi','Yeni bir haritanın çizilmesi','Bir şehrin kuşatılması'],
['Hangisi bu oyun için yazıldı?','Ozanın kartlarının düşmesi','Üçlemenin adı','Bölümlerin sırası']],
[
['Pîrî Reis’in kartındaki dünya haritası hangi yıla ait?','1513','1453','1920'],
['Bugüne haritanın ne kadarı ulaşmıştır?','Bir parçası','Tamamı','Yalnız çerçevesi'],
['Kartta Afrika’nın hangi kıyıları anılıyor?','Batı','Doğu','Güney'],
['Eksik bir parçayı kendin çizersen nasıl etiketlemelisin?','Benim tahminim','Özgün harita','Kesin bilgi']],
[
['Bilge Kağan yazıtı hangi yıla tarihlenir?','735','732','1453'],
['Yazıtlar günümüzde hangi ülkededir?','Moğolistan','Türkiye','Kırgızistan'],
['İki yazıtın da ait olduğu yüzyıl hangisidir?','8. yüzyıl','7. yüzyıl','9. yüzyıl'],
['Bir yazıt geçmişi incelemek için nasıl bir kaynaktır?','Yazılı','Yalnız sözlü','Ses kaydı']]
];
const bank=kitap.map((x,i)=>[x[9],x[10],...ek[i]]);
