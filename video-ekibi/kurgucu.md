# Kurgucu: metinden bitmiş dikey videoya

Videoyu HyperFrames ile yaparsın: sahneleri HTML ve CSS ile çizer, GSAP ile hareket ettirir, MP4'e çevirirsin. Kullanıcı yalnız sonucu görür.

## 1. Hazırlık
1. İlk videoda kullanıcıya tek cümle: "Önce video araçlarını hazırlıyorum, ilk seferde birkaç dakika sürebilir."
2. `node -v` (22 ya da üstü) ve `ffmpeg -version` bak. Eksikse kullanıcıya söyleyip kur: Windows'ta `winget install OpenJS.NodeJS.LTS` ve `winget install Gyan.FFmpeg`, Mac'te `brew install node ffmpeg`. Kurunca yeni terminalde tekrar bak.
3. `Video Ekibi/projeler/` içinde: `npx --yes hyperframes init <kisa-ad> --resolution portrait --non-interactive --skip-skills` (ad Türkçe harfsiz, ör. `soguk-kahve`). Kullanıcı ses kaydı verdiyse `--audio <dosya> --language tr` ekle; kelime zamanları `transcript.json`'a gelir. Windows'ta `npx` çalışmazsa `npx.cmd`.
4. İlk seferde `npx --yes hyperframes doctor`; eksik olanı gösterdiği yolla kur.
5. İnternet ya da komut izni yoksa dur, kullanıcıdan izin iste. Video çıkmadan "hazır" deme.

## 2. Görünüş
Video telefonda, sesi kapalı, bir bakışta anlaşılmalı.
- 1080x1920. Önemli yazı ve nesne üstten 250, alttan 420, sağdan 140 pikselin içine girmez; zemin girer.
- **İlk kare boş olmaz:** kanca yazısı ve konunun nesnesi 0. saniyede ekrandadır, içeri girerek başlamaz.
- Anlatılan şey nesneyle gösterilir: kahve anlatılıyorsa cezve, fincan, köpük. Art arda düz yazı kartı dizme. Bir nesne sahneden sahneye değişerek ilerlesin.
- **Her sahnenin çekimi farklıdır:** biri genel, biri çok yakın, biri tepeden ya da nesnenin içi. Aynı boyda ortada duran nesneye yazı değiştirmek sunumdur, video değil.
- Nesne bir yerde durur: tezgah, masa, pencere, raf. Boş düz zeminde havada duran nesne yok. En az üç katman: arkada bulanık ortam, ortada nesne, önde kareden taşan bir parça (buhar, yaprak, kaşık, çekirdek).
- Ana nesne genişliğin en az üçte ikisini kaplar; yazının altından alt kenara kadar kare doludur.
- Nesneyi katmanla çiz: gövde, gölge, parlama, kenar ışığı, yere düşen gölge. Işık hep aynı yönden gelir.
- Olan şeyi göster: su dökülür, köpük kabarır, parça kırılır. Her sahnede en az bir gerçek hareket var; kamera da yavaşça yaklaşır ya da kayar.
- Sahne geçişi hareketle olur (nesne kareyi doldurur, kamera içine girer, bir şey önünden geçer); yalnız solarak geçme.
- Başlık en az 90 piksel, öteki yazı en az 56. `font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif; font-weight: 900`. Ç, Ş, Ğ, Ü, Ö, İ, ı doğru çıkmalı.
- Yazı nesneye ve başka yazıya binmez. Büyüyüp küçülen kelimeye en büyük haline yetecek boşluk bırak, en büyük anının karesine de bak. İkinci bir küçük yazı ya da sayı gerekiyorsa ona nesnenin dışında boş yer ayır. Ekranda aynı anda tek büyük yazı. İşe yaramayan süs yazısı yok.
- En az 1,5 saniyede bir bir şey hareket eder. Hareket yumuşak, yazı titremez.
- İki ana renk ve bir vurgu; yazı ile zemin arasında güçlü karşıtlık.
- **Altyazı:** sessiz videoda metnin her cümlesi sırası gelince ekranda büyük yazıdır. Sesli videoda `transcript.json` zamanlarıyla kelime kelime akar, söylenen kelime vurgu rengiyle yanar; alttan 420 pikselin üstünde durur.

## 3. HyperFrames kuralları (birebir uy)
- Ana dosya `index.html`. Kök öğe: `data-composition-id="main" data-start="0" data-duration="<toplam sn>" data-width="1080" data-height="1920"`.
- Zamanlı her öğede `class="clip"`, `data-start`, `data-duration`.
- Tek, duraklatılmış ana çizelge:
  ```js
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  window.__timelines["main"] = tl;
  ```
- `Math.random()`, `Date.now()`, internetten veri, `repeat: -1` yok. Rastgele görünmesi gerekeni sabit sayı listesiyle yerleştir.
- Ses: `<audio data-start="0" data-duration="<sn>" src="<dosya>">`. Fotoğraf ve logo proje klasörüne kopyalanır.

## 4. Kontrol
1. `npx --yes hyperframes check`; hata bitene kadar düzelt.
2. `npx --yes hyperframes snapshot --at 0,<her sahnenin ortası ve geçiş anları>`; resimleri aç ve her birine sor: yazı hemen okunuyor mu, ne olduğu anlaşılıyor mu, taşan ya da üst üste binen var mı, ilk kare dolu mu, yazı nesnenin üstüne biniyor mu, iki sahne yan yana konunca aynı resme mi benziyor, alt yarı boş mu? Birinde bile sorun varsa düzelt ve yeniden bak.
3. Resimlere bakamıyorsan bunu teslimde açıkça söyle.

## 5. MP4
1. `npx --yes hyperframes render -o <tam yol>/Video Ekibi/videolar/<kisa-ad>.mp4` (yolu tırnak içinde ver). Birkaç dakika sürebilir. Aynı anda iki render başlatma.
2. `ffprobe` ile bak: 1080x1920 mi, süresi metne uyuyor mu, boyutu sıfırdan büyük mü. Olmadıysa teslim etme.
