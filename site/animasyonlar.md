# Hazır animasyonlar

Hepsi ThreeUI Community'den (MIT, github.com/MengTo/threeui), internete bağlanmadan çalışan tek dosya. Canlı hali: https://ibotoai.github.io/yapay-zeka-ekibi/site/animasyonlar/

| Ad | Ne görünür | Zemin | Yakıştığı yer |
|---|---|---|---|
| `alev` | Noktalı baskı dokusunda akan sıcak dalgalar | koyu | restoran, kebapçı, bar, müzik |
| `altin-damar` | Siyah üstünde akan ince altın teller | koyu | kuyumcu, kuaför, parfüm, lüks |
| `altin-agac` | Dalları yavaşça büyüyen ağaç | koyu | mimar, danışman, vakıf, doğa |
| `yildiz-agi` | Birbirine bağlanan yıldızlar | koyu; `data-mod="light"` açık | yazılım, eğitim, danışmanlık |
| `gece-bulutu` | Ağır ağır dönen renkli duman | koyu | müzik, etkinlik, oyun, gece mekanı |
| `ipek` | İpek kumaş gibi akan yumuşak ışık | koyu | güzellik, moda, spa |
| `kuzey-isigi` | Alttan yükselen kuzey ışığı | koyu | teknoloji, turizm, uygulama |
| `renk-seridi` | Çapraz akan parlak renk şeritleri | koyu | ajans, tasarımcı, lansman |
| `cam-kure` | Renkli ışığı kıran cam küreler | koyu | teknoloji, sanat, ajans |
| `isik-halkasi` | Yazıyı çerçeveleyen ışık halkası | koyu | tek ürün, etkinlik, portfolyo |
| `isik-huzmesi` | Ortadan inen sisli ışık huzmesi | koyu | etkinlik, oto, spor salonu |
| `sivi-metal` | Dönen, dalgalanan sıvı metal küre | koyu gri | teknoloji, moda, takı |
| `basamak` | Yukarı çıkan renkli basamaklar | açık | finans, eğitim, mimar, danışman |
| `isinlar` | Merkezden yayılan ince ışınlar | açık | klinik, eğitim, uygulama |
| `foto-akisi` | Kullanıcının fotoğrafları havada kıvrılarak akar | açık | portfolyo, otel, düğün, mağaza |

## Yerleştirme
```html
<section class="acilis">
  <div class="animasyon" data-animasyon="alev" data-renk="#B4231F"></div>
  <div class="acilis-yazi">...</div>
</section>
```
```css
.acilis{position:relative;isolation:isolate}
.animasyon{position:absolute;inset:0;z-index:-1;background:#0b0b0b url(animasyon/alev.jpg) center/cover} /* marka rengi resme uzaksa yalnız düz koyu renk */
```
- Kutunun yüksekliği olmalı. Arkadaki resim, animasyon açılana kadar ve hareketi kapalı cihazda görünür; marka rengi hazır resimden uzaksa resim yerine o rengin koyusunu düz zemin yap.
- `data-renk` marka rengi (animasyon o renge döner, siyah, beyaz ve gride etkisi yok). İnce ayar: `data-parlaklik` 0.4 - 1.6, `data-doygunluk` 0 - 2; `data-hiz` 0.3 - 2 (yalnız altin-damar, yildiz-agi, isik-halkasi, renk-seridi, altin-agac, isik-huzmesi, isinlar, sivi-metal, kuzey-isigi, foto-akisi).
- **Yazı okunmalı:** yazının arkasına düz renkten saydama inen bir geçiş (`linear-gradient`) koy ya da animasyonu yalnız ekranın yarısında göster. Kontrol resminde yazıyı okumakta zorlanıyorsan karart.
- Koyu animasyon açık renkli bir sitede yalnız kendi bölümünde dursun; bölümün zeminini ve yazı rengini ona göre çevir.
- `foto-akisi` için önce `ARAC foto "<site>" resim1.jpg resim2.jpg ...` (3-10 fotoğraf) çalıştır; yazıyı görsellerin geçmediği yana koy.
- Görünmeyince kendisi durur, telefonu yormaz.
