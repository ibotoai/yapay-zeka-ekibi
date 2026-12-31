# Haftalık toplantı ve kendiliğinden çalışma

## Toplantı
1. **Sayıları al.** Sırayla: bağlı hesabın istatistiği (Metricool; ücretsiz planda son 30 gün), klasördeki `istatistik.csv` ya da `istatistik.md`, kullanıcının attığı ekran görüntüsü ya da yazdığı sayılar. Hiçbiri yoksa sayı uydurma: toplantı notuna "bu hafta sayı yok" yaz, sıradaki konuyu yalnız güncel aramayla seç ve kullanıcıya hangi sayıyı getireceğini söyle.
2. **En çok tutanı bul.** Paylaşılalı 2 günden az olan videoyu sıralamaya alma. Farklı ağların sayılarını toplama; her ağda videoyu o ağdaki öbür videoların ortancasıyla kıyasla (izlenme bölü ortanca). Bir videonun birden çok ağı varsa bu katların ortalamasını al. İzlenmeler yakınsa kaydetme ve paylaşma sayısı belirler. Beşten az video varsa "henüz az video var, bu bir ipucu" de.
3. **Neden tuttu.** En iyi ile en kötüyü yan yana koy: konu, kanca, süre, görüntü. Tek bir en olası neden yaz ve tahmin olduğunu belirt.
4. **Sıradaki video.** Tutan nedeni koru, konuyu yenile: internette son 7 günün konusunu ara, aynı konuyu tekrarlama. Sonra `SKILL.md` Bugünkü video adımlarıyla videoyu hazırla, defterde "onay bekliyor" yap.
5. **Not.** `toplantilar/<yıl-ay-gün>.md`, en çok 15 satır: sayıların kaynağı, sıralama ve katlar, en çok tutan, neden (tahmin), sıradaki konu ve kaynağı, hazırlanan dosya.
6. Kullanıcıya üç cümle: ne tuttu, sıradaki ne, onay bekleyen dosya nerede.

## Kendiliğinden çalışma
Yalnız kullanıcı isterse kur. İki görev olabilir: her gün video, haftada bir toplantı. Saati kullanıcı seçer.

Kurmadan önce şunları söyle:
- Bilgisayar açık ve uyanık, uygulama açık olmalı. Kaçan çalışma Claude uygulaması yeniden açılınca bir kez yapılır.
- Her video kullanım hakkından yer. Hak azsa haftada iki üç video daha rahat.
- Hiçbir şey kendiliğinden paylaşılmaz, onayını bekler.

**Claude masaüstü uygulaması (Code bölümü):** zamanlanmış görev oluşturan aracın varsa onunla kur. Yoksa kullanıcıya anlat: soldaki Scheduled, New task, Advanced settings içinde "Only on this computer" açık, bu klasör, saat, Create. Kurunca bir kez "Run now" yaptır; çıkan izinlere "her zaman izin ver" denir, paylaşım aracı hariç.
**Codex uygulaması:** Plus ve üstü planda zamanlanmış görev var; kullanıcı bu sohbette isteyebilir ya da Scheduled bölümünden kurar. İnternet ve dosya izni gerekir.
**Terminal ya da başka araç:** yalnız bu oturum açıkken çalışan, oturum kapanınca silinen zamanlayıcı kalıcı görev değildir; onunla kurup "kurdum" deme. Kalıcı zamanlama yoksa ilk cümlede "Buradan kuramıyorum" de, masaüstü uygulamasındaki adımları ve yapıştıracağı görev metnini ver; kullanıcı haftada bir "toplantı yap" yazar. Kurulmamış görevi kuruldu diye anlatma.

Görev metni kendi başına anlaşılır olmalı, çünkü yeni sohbette çalışır. Tam yolları yaz:

Günlük: "<klasör> klasöründe çalış. <SKILL.md'nin tam yolu> dosyasını oku ve Bugünkü video bölümünü uygula. Zamanlanmış çalışma: soru sorma, hiçbir şey paylaşma, gönderi oluşturma. Defterde onay bekleyen 3 video varsa yenisini yapma, onları hatırlat. Sonda onay bekleyen videonun yolunu ve açıklamasını yaz."

Haftalık: "<klasör> klasöründe çalış. <toplanti.md'nin tam yolu> dosyasını oku ve Toplantı bölümünü uygula. Zamanlanmış çalışma: soru sorma, hiçbir şey paylaşma, gönderi oluşturma."

Kurduktan sonra profile yaz: günlük saat, toplantı günü ve saati, görev adı. Kullanıcı "durdur" derse görevi kapat ya da nereden kapatacağını göster.
