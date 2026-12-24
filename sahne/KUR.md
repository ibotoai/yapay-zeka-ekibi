# 3D Sahne Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" ya da "başlat" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity, Cursor gibi)

1. Bu yedi dosyayı olduğu gibi indir (içeriğini özetleme, yeniden yazma). Hepsi `https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/sahne/` altında:
   - `SKILL.md`
   - `araclar.md`
   - `sahne.py`
   - `cizim.html`
   - `blender_ciz.py`
   - `ornek/sahne.sculta`
   - `ornek/sahne.json`
2. Aynı düzenle (`ornek` alt klasörü dahil) kendi skill klasörüne, `sahne` adıyla koy:
   - Claude Code: `~/.claude/skills/sahne/`
   - Codex: `~/.agents/skills/sahne/`
   - Antigravity: `~/.gemini/config/skills/sahne/`
   - Başka bir araçsa o aracın skill klasörü.
3. `SKILL.md`'deki "Hazırlık" adımını şimdi yap ki kullanıcı ilk sahnesinde beklemesin: `uv` yoksa kullanıcıya söyleyip kur, sonra `uv run --script <klasör>/sahne.py kontrol`. "Sahne motoru hazır" yazmalı. Blender'ı ve `araclar.md`'deki araçları bu adımda kurma; onlar gerektiğinde iner.
4. Kullanıcıya nasıl çağıracağını tek cümleyle söyle:
   - Claude Code: "`/sahne` yazıp istediğin sahneyi anlat." Komut listesinde `/sahne` çıkmıyorsa yeni bir oturum açması yeter.
   - Codex: "`$sahne` yazıp istediğin sahneyi anlat." Şunu da ekle: "İlk seferde internet ya da dosya izni sorarsam izin ver, çizim parçaları için gerekiyor."
   - Diğerleri: "`sahne` yazıp istediğin sahneyi anlat."
5. Ardından `SKILL.md`'yi oku ve "Başlangıç" bölümündeki soruyla başla.

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

3B videoyu sen yapamazsın. Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/sahne/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/sahne/sohbet.txt
