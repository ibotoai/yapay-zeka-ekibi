# Efekt Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" ya da "başlat" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity, Cursor gibi)

1. Bu iki dosyayı olduğu gibi indir (içeriğini özetleme, yeniden yazma):
   - https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/efekt/SKILL.md
   - https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/efekt/efektler.py
2. İkisini de kendi skill klasörüne, `efekt` adıyla yan yana koy:
   - Claude Code: `~/.claude/skills/efekt/`
   - Codex: `~/.agents/skills/efekt/`
   - Antigravity: `~/.gemini/config/skills/efekt/`
   - Başka bir araçsa o aracın skill klasörü.
3. `SKILL.md`'deki "Hazırlık" adımını şimdi yap ki kullanıcı ilk videosunda beklemesin: `uv` yoksa kullanıcıya söyleyip kur, sonra `uv run --script <klasör>/efektler.py kontrol`. "Efekt motoru hazır" yazmalı.
4. Kullanıcıya nasıl çağıracağını tek cümleyle söyle:
   - Claude Code: "Videonu bırakıp `/efekt cam` yaz." Komut listesinde `/efekt` çıkmıyorsa yeni bir oturum açması yeter.
   - Codex: "Videonu bırakıp `$efekt cam` yaz." (Codex'te skill `$` ile çağrılır.) Şunu da ekle: "İlk seferde internet ya da dosya izni sorarsam izin ver, efekt motoru ve haber sayfaları için gerekiyor."
   - Diğerleri: "Videonu bırakıp `efekt cam` yaz."
5. Ardından `SKILL.md`'yi oku ve tanışma cümlesiyle başla.

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

Videoyu sen işleyemezsin. Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/efekt/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/efekt/sohbet.txt
