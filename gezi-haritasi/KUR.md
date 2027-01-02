# Gezi Haritası Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" dedi. Sade Türkçe anlat, komut ve teknik ayrıntı gösterme.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity gibi)

1. Klasörü indir: `git clone --depth 1 --filter=blob:none --sparse https://github.com/ibotoai/yapay-zeka-ekibi ekip`, sonra `ekip` içinde `git sparse-checkout set gezi-haritasi`.
2. `gezi-haritasi` klasörünü olduğu gibi (`veri/` dahil) kendi beceri klasörüne koy. Aynı adda başka bir beceri varsa kullanıcıya sor.
   - Claude Code: `~/.claude/skills/gezi-haritasi/`
   - Codex: `~/.agents/skills/gezi-haritasi/`
   - Antigravity: `~/.gemini/config/skills/gezi-haritasi/`
3. Python, numpy, Pillow ve ffmpeg yoksa kur (`pip install numpy pillow imageio-ffmpeg`).
4. `SKILL.md`'yi oku ve hemen başla: kullanıcıdan Google Zaman Çizelgesi dosyasını iste, dosyası yoksa ya da boşsa 2026'da gittiği şehirleri sırayla yazmasını söyle.

## Sohbet uygulamasıysan

Şu dosyanın tamamını oku ve bu sohbette o ajan ol: https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/gezi-haritasi/sohbet.txt

Açamıyorsan kullanıcıdan o sayfadaki yazıyı kopyalayıp buraya yapıştırmasını iste.
