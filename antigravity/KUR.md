# Kurulum talimatı (yapay zeka için)

Bu dosyayı okuyan yapay zeka asistanısın. Kullanıcı sana bu linki verip "kur" dedi. Sade Türkçe konuş; komut, dosya yolu ve yetenek listesi anlatma.

## Komut çalıştırabiliyorsan (Antigravity, Claude Code, Codex)

Ajan yalnız açık olan klasöre kurulur, bilgisayarın başka yerine dokunmaz. Açık bir klasör yoksa dur ve söyle: "Önce boş bir klasör aç: İndirilenler'in içinde 'Reels Stüdyom' diye bir klasör oluştur, sonra Antigravity'de Projects'in yanındaki yeni proje düğmesine basıp Add Folder ile onu seç."

1. Çalışma klasöründe, sistemine uyan **tek** komutu olduğu gibi çalıştır. Dosyaları özetleme, yeniden yazma.

Windows:
```
curl.exe -fsSL --create-dirs --output-dir .agents/skills/antigravity-reels --remote-name-all "https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/antigravity/{SKILL.md,motor.mjs,motor.cmd,motor.sh,altyazi.js,sablon.html}"
```
Mac:
```
curl -fsSL --create-dirs --output-dir .agents/skills/antigravity-reels --remote-name-all "https://raw.githubusercontent.com/ibotoai/yapay-zeka-ekibi/main/antigravity/{SKILL.md,motor.mjs,motor.cmd,motor.sh,altyazi.js,sablon.html}"
```
2. `.agents/skills/antigravity-reels/SKILL.md` dosyasını baştan sona oku ve "1. Kurulum" bölümünden hemen başla. Yeni sohbet açılmasını bekleme.

Claude Code kullanıyorsan aynı klasörü `.claude/skills/antigravity-reels/` altına da kopyala ki sonraki sohbetlerde tanınsın; komutları yine `.agents` yolundan çalıştır.

## Sohbet uygulamasıysan (ChatGPT, Gemini, Claude sohbeti)

Videoyu burada yapamazsın. Yalnız şunu söyle: "Bu ajan bilgisayarında çalışıyor. antigravity.google/download adresinden ücretsiz Antigravity'yi indir, boş bir klasör aç ve bu mesajı oraya yapıştır."
