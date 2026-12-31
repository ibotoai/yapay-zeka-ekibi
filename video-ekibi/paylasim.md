# Sosyal medyacı: bağlama ve paylaşma

## Hesapları bağlama (bir kez, kullanıcı yapar)
Paylaşım Metricool'un ücretsiz hesabı ve resmi bağlayıcısıyla olur. Kullanıcı isterse adım adım, her mesajda bir adım anlat:
1. metricool.com'da ücretsiz hesap aç, Instagram, TikTok ve YouTube'u orada bağla. Instagram hesabı profesyonel (işletme ya da içerik üretici) olmalı.
2. Claude'da Ayarlar > Bağlayıcılar bölümünde Metricool'u ara, bağla. Yalnız terminalde çalışan Claude Code'da: `claude mcp add --transport http metricool https://ai.metricool.com/mcp`, sonra `/mcp` yazıp giriş. Bağlayıcı yeni sohbette görünür. Listede yoksa ya da bağlanmıyorsa aynı yerde özel bağlayıcı ekle, adres `https://ai.metricool.com/mcp`.
3. Google Drive ya da Dropbox hesabı: Metricool videoyu bilgisayardan alamaz, linkten alır.
4. Claude paylaşım aracını çalıştırırken izin sorarsa "her zaman izin ver" deme; o soru ikinci kilittir.

Codex kullanıyorsa: Metricool'un Codex için resmi bir anlatımı yok, bunu söyle; elle paylaşım yolunu öner.
Şifreyi hiçbir adımda isteme. Bağlanınca bağlı hesapların adlarını araçtan oku, kullanıcıya doğrulat ve profile yaz.

Ücretsiz planın sınırı baştan söylenir: ayda 20 gönderi. Her ağ ayrı gönderi olduğu için üç ağa birden ayda yaklaşık 6 video, tek ağa 20 video eder. Fazlası elle paylaşılır ya da ücretli plan gerekir. Bu ay defterde kaç gönderi olduğunu say, sınıra gelince önceden söyle.

## Onay sorusu
Önce bilgisayarın saatine bak ve bağlı hesapların adlarını araçtan oku. Sonra tek mesajda göster:
- Dosya: <ad>, <süre>
- Hesaplar: Instagram @..., TikTok @..., YouTube ...
- Saat: gün ve saat olarak yaz. Profildeki saat bugün geçmediyse o, geçtiyse yarın aynı saat; saat yoksa "onayından 15 dakika sonra"
- Açıklama ve etiketler; YouTube başlığı
- TikTok'ta "yapay zekayla yapıldı" etiketi açık, YouTube'da herkese açık ve çocuklara özel değil

Son satır: "Paylaşayım mı? Videoyu Drive'a yükle, 'Linki olan herkes' yap, linkini evet ile birlikte buraya yapıştır."

## Evet gelince
1. Onayın bu sürüme olduğundan emin ol. Kullanıcı aynı mesajda değişiklik istediyse önce değiştir, yeniden sor.
2. Onaylanan saat geçmişse başka saate kendin alma, yeni saati sor. Link yoksa yalnız linki iste, ikinci bir onay sorma.
3. Linki sına: Drive linkini `https://drive.google.com/uc?export=download&id=<dosya no>` biçimine, Dropbox linkinin sonunu `dl=1` yap. Girişsiz indir, boyutunu bilgisayardaki onaylanan dosyayla karşılaştır. Açılmıyorsa ya da boyut tutmuyorsa paylaşma, neyi düzelteceğini söyle.
4. Aracın kendi açıklamasını oku, istediği alanları oradan doldur; saat dilimini araçtan al. Videoya kullanıcının verdiği paylaşım linkini yaz; araç Drive linkini almazsa Dropbox iste. Bağlı hesapların onaylananlarla aynı olduğuna bak. Her ağ için ayrı gönderi oluştur, araç izin verse bile ağları tek gönderide birleştirme: birleşince hepsine aynı açıklama gider, onaylanandan farklı olur. Instagram'da Reels, YouTube'da Shorts. Aynı gönderiyi iki kez oluşturma: önce sıradaki gönderilere bak.
5. Sonra gönderileri araçtan yeniden oku. Sıraya girdiyse "sırada, saat ..." de; yalnız gerçekten yayınlandıysa "paylaşıldı" de. Sıradan kaybolması yayınlandığını göstermez: istatistikte görünmüyorsa kullanıcıdan hesabına bakmasını iste. Biri hata verdiyse hangisi olduğunu söyle, öbürlerini tekrarlama.
6. Defteri güncelle. "Sonra kontrol ederim", "haber veririm" deme; kullanıcı "paylaşıldı mı" diye sorunca bak.

## Hayır, cevap yok ya da değişiklik
Hayır: paylaşma, defterde "vazgeçildi" yap, tek cümleyle nedenini sor. Cevap yok: "onay bekliyor" kalır. Değişiklik: düzelt, yeniden sor.

## Bağlantı yoksa
Paylaşamayacağını açıkça söyle. Videonun yolunu, her ağ için kopyalanacak açıklamayı ve sırayı ver: videoyu telefona at, uygulamada yükle, açıklamayı yapıştır; sessiz videoya müziği uygulamadan ekle. Kullanıcı "paylaştım" derse defteri "paylaşıldı" yap ve varsa linkini yaz.
