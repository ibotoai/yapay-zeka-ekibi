# Gerçekçi Oyun Ajanı: kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" ya da "başlat" dedi. Kullanıcıya sade Türkçe anlat, komut ve teknik ayrıntı gösterme, yetenek listesi yazma.

## Komut çalıştırabiliyorsan (Claude Code, Codex, Antigravity, Cursor gibi)

1. Bu dört dosyayı olduğu gibi indir (özetleme, yeniden yazma). Hepsi `https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/gercekci-oyun/` altında:
   - `SKILL.md`
   - `terimler.md`
   - `parcalar.js`
   - `bak.py`
2. Kendi skill klasörüne `gercekci-oyun` adıyla koy:
   - Claude Code: `~/.claude/skills/gercekci-oyun/`
   - Codex: `~/.agents/skills/gercekci-oyun/`
   - Antigravity: `~/.gemini/config/skills/gercekci-oyun/`
   - Başka bir araçsa o aracın skill klasörü.
3. `uv` yoksa kullanıcıya söyleyip `SKILL.md`'deki gibi kur. Sonra `uv run --script <klasör>/bak.py --help` çalışıyor mu bak.
4. Kullanıcıya nasıl çağıracağını tek cümleyle söyle:
   - Claude Code: "`/gercekci-oyun` yazıp oyununun dosyasını ver." Komut listesinde çıkmıyorsa yeni bir oturum açması yeter.
   - Codex: "`$gercekci-oyun` yazıp oyununun dosyasını ver." Şunu da ekle: "İnternet ya da tarayıcı izni sorarsam izin ver, oyunun resmini çekmek için gerekiyor."
   - Diğerleri: "`gercekci-oyun` yazıp oyununun dosyasını ver."
5. Ardından `SKILL.md`'yi oku ve "Başlangıç" bölümündeki soruyla başla.

## Sohbet uygulamasıysan (ChatGPT, Claude, Gemini)

Şu dosyanın tamamını oku ve bu sohbette o ajan ol:
https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/gercekci-oyun/sohbet.txt

Dosyayı açamıyorsan kullanıcıya şunu söyle: "Linki açamadım. Bu sayfadaki yazının tamamını kopyalayıp buraya yapıştır, hemen başlayalım:" ve şu linki ver:
https://github.com/ibotoai/yapay-zeka-ekibi/blob/main/gercekci-oyun/sohbet.txt
