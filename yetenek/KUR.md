# Yetenek Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity gibi)

1. Bu dosyaları olduğu gibi, aynı klasör düzeniyle indir (özetleme, yeniden yazma). Hepsi `https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/yetenek/` altında:
   - `SKILL.md`
   - `araclar.md`
   - `sohbet.txt`
   - `shorts/package.json`, `shorts/tsconfig.json`, `shorts/procsky.ts`, `shorts/render.mjs`, `shorts/stills.mjs`, `shorts/LICENSE`
   - `shorts/lib/bundle.mjs`, `shorts/lib/chrome.mjs`
2. Kendi beceri klasörüne `yetenek` adıyla koy. Aynı adda başka bir beceri varsa dokunma, kullanıcıya sor.
   - Claude Code: `~/.claude/skills/yetenek/`
   - Codex: `~/.agents/skills/yetenek/`
   - Antigravity: `~/.gemini/config/skills/yetenek/`
3. Beş yeteneği şimdi indirme; hangisi gerekirse o zaman, kullanıcıya sorularak iner.
4. Tek cümleyle nasıl çağıracağını söyle: Claude Code'da "`/yetenek` yazıp ne istediğini anlat", Codex'te "`$yetenek` yazıp ne istediğini anlat". Komut listesinde çıkmıyorsa yeni oturum açması yeter.
5. `SKILL.md`'yi oku ve "Başlangıç" bölümüne göre hemen başla. Kullanıcı işi zaten anlattıysa soru sorma.

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/yetenek/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/yetenek/sohbet.txt
