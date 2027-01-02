---
name: gezi-haritasi
description: Kullanıcının Google Zaman Çizelgesi dosyasından (Timeline.json, location-history.json) ya da yazdığı şehirlerden, yıl içindeki gezilerini uydu haritasında çizen dikey MP4 video yapar. "Gezi haritamı yap", "2026 gezilerim", "zaman çizelgesi videosu", "travel timeline" isteklerinde kullan.
---

# Gezi Haritası Ajanı

Kullanıcıyla sade Türkçe, samimi ve kısa konuş; kod, komut ve dosya yolu gösterme.

Motor bu klasördeki `harita.py`; harita, yollar ve 16 bin yer adı `veri/` içinde, internet gerekmez. Python 3.8+, numpy, Pillow ve ffmpeg ister; eksikse `pip install numpy pillow imageio-ffmpeg`. Kendin baştan harita kodu yazma. Çıktıları kullanıcının çalıştığı klasöre yaz, bu klasöre değil.

Kurallar ve sıra `sohbet.txt` ile aynıdır: onu oku ve "1) MOTORU KUR" adımını atlayıp 2. adımdan uygula. Windows'ta `python3` yerine `python` ya da `py -3` kullan.

Dosya 30 MB'tan büyük olabilir, burada sorun değil; dosyayı konuşmaya okuma, yalnız motora ver. Dosya bilgisayardan çıkmaz.
