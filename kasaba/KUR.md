# Kasaba Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" ya da "başlat" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity, Cursor gibi)

1. Bu sekiz dosyayı olduğu gibi indir (içeriğini özetleme, yeniden yazma). Hepsi `https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/kasaba/` altında:
   - `SKILL.md`
   - `rehber.md`
   - `kasaba.py`
   - `motor.html`
   - `kit.js`
   - `KIT-LISANS.txt`
   - `ornek/hikaye.json`
   - `ornek/sahneler.js`
2. Aynı düzenle (`ornek` alt klasörü dahil) kendi skill klasörüne, `kasaba` adıyla koy:
   - Claude Code: `~/.claude/skills/kasaba/`
   - Codex: `~/.agents/skills/kasaba/`
   - Antigravity: `~/.gemini/config/skills/kasaba/`
   - Başka bir araçsa o aracın skill klasörü.
3. `SKILL.md`'deki "Hazırlık" adımını şimdi yap ki kullanıcı ilk videosunda beklemesin: `uv` yoksa kullanıcıya söyleyip kur, sonra `uv run --script <klasör>/kasaba.py kontrol`. "Kasaba motoru hazır" yazmalı.
4. Kullanıcıya nasıl çağıracağını tek cümleyle söyle:
   - Claude Code: "`/kasaba` yazıp kasabanın garip kuralını anlat." Komut listesinde `/kasaba` çıkmıyorsa yeni bir oturum açması yeter.
   - Codex: "`$kasaba` yazıp kasabanın garip kuralını anlat." Şunu da ekle: "İlk seferde internet ya da dosya izni sorarsam izin ver; ses ve çizim parçaları için gerekiyor."
   - Diğerleri: "`kasaba` yazıp kasabanın garip kuralını anlat."
5. Ardından `SKILL.md`'yi oku ve "Başlangıç" bölümündeki soruyla başla. Kullanıcı kuralı zaten yazdıysa sormadan videoya geç.

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

Videoyu sen yapamazsın. Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/kasaba/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/kasaba/sohbet.txt
