# Montaj Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" ya da "başlat" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude uygulamasının kod kısmı, Claude Code, Codex, Antigravity, Cursor gibi)

1. Bu iki dosyayı olduğu gibi indir (içeriğini özetleme, yeniden yazma):
   - https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/montaj/SKILL.md
   - https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/montaj/montaj.py
2. İkisini de kendi skill klasörüne, `montaj` adıyla yan yana koy:
   - Claude Code ve Claude uygulaması: `~/.claude/skills/montaj/`
   - Codex: `~/.agents/skills/montaj/`
   - Antigravity: `~/.gemini/config/skills/montaj/`
   - Başka bir araçsa o aracın skill klasörü.
3. Kullanıcıya "Kesme, altyazı ve animasyon araçlarını kuruyorum, ilk seferde 5-15 dakika sürer" de, sonra `SKILL.md`'deki "Hazırlık" adımını yap: `uv` yoksa kur, ardından `uv run --script <klasör>/montaj.py kontrol`. 2-3 GB iner; arka planda ya da en uzun zaman sınırıyla çalıştır, yarıda kesilirse yeniden çalıştır (kaldığı yerden sürer). "Montaj motoru hazır" yazmalı, yazmadan kurulum bitti deme.
4. Bu arada `SKILL.md`'yi baştan sona oku ve "Başlangıç" bölümündeki mesajla devam et. Kullanıcı zaten video verdiyse sormadan işe geç.
5. Bir sonraki sefer nasıl çağıracağını tek cümleyle ekle:
   - Claude: "Sonraki videonda `/montaj` yazıp videonun adını söylemen yeter." Listede `/montaj` çıkmıyorsa yeni bir oturum açması yeter.
   - Codex: "Sonraki videonda `$montaj` yazıp videonun adını söylemen yeter. İnternet ya da dosya izni sorarsam izin ver, araçlar için gerekiyor."
   - Diğerleri: "Sonraki videonda `montaj` yazıp videonun adını söylemen yeter."

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

Videoyu sen kurgulayamazsın. Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/montaj/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/montaj/sohbet.txt
