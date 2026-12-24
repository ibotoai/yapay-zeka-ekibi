# Ek araçlar

Yalnız seçtiğin aracın bölümünü oku. Araçları `~/sahne-araclar/` altına indir, varsa yeniden indirme. Explainer Video ve Claude Animation Skills için `git`, `node` 18+, Python 3.9+ ve `ffmpeg` gerekir; eksiği söyle, onay alıp kur. Explainer Video için Python'da `pillow`, `numpy`, `scipy` da gerekir: `<python> -m pip install pillow numpy scipy`. Windows'ta `python3` yerine `py -3` ya da `python` kullan.

## Explainer Video
İndirme yaklaşık 415 MB.
1. `git clone --depth 1 https://github.com/doorlessai/explainer-video.git`, klasörün içinde `npm install`.
2. `styles/INDEX.md` dosyasından konuya uyan tarzı seç; kullanıcı kanal adı verdiyse onu ara. Listede yoksa en yakınını söyle. Seçtiğin tarzın `STYLE.md` ve `demo/index.html` dosyasını oku.
3. Kullanıcının konusunu ayrı bir klasörde kur, demo metnini bırakma. Sahne klasörü deponun dışında durabilir. Süreyi sahnedeki `duration` ve bölüm saatleriyle ayarla. Reels için dikey boy: `9:16`. Önce tek kareye bak: `node core/render/render-video.mjs <sahne> --aspect 9:16 --duration 0.1 --out <deneme.mp4> --poster <kare.webp> --poster-time 3`. Bilgi anlatıyorsan tarih ve sayıları kaynaktan doğrula.
4. `node core/render/readcheck.mjs <sahne> --aspect 9:16`, geçince `node core/build-film.mjs <sahne> --aspect 9:16 --fps 30 --no-voice --out <video.mp4>`. Seslendirmeyi yalnız kullanıcı isterse aç (`--no-voice` yazma).
5. Kareleri aç, Türkçe harflere ve taşan yazıya bak. Bazı tarzlar yazıyı `toUpperCase()` ile büyütür ve "i" harfi "I" olur; kendi sahnende `toLocaleUpperCase('tr')` yaz.

Kanalın logosunu, karakterini ya da görüntüsünü kullanma; yalnız çizim tarzı.

## Claude Animation Skills
İndirme toplam yaklaşık 450 MB: depo 25 MB, kalanı ilk karede inen çizim parçaları.
1. `git clone --depth 1 https://github.com/artemnovitckii/claude-animation-skills.git`.
2. Mac ve Linux: klasörde `./install.sh` (deponun bütün becerilerini `~/.claude/skills` altına bağlar, önce söyle). Windows'ta bunu çalıştırma: `kit` içinde `npm install`, sonra https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js dosyasını `kit/vendor/` altına indir (klasör yoksa önce oluştur).
3. Dünyayı seç: `ps2`, `sims`, `roblox`, `minecraft`, `low-poly`. `skills/<dünya>/SKILL.md` dosyasını oku.
4. Ayar dosyasını yaz, `skills/<dünya>/build.py <ayar.json> --snap 1,2.5` ile iki kareye bak, sonra `--snap` olmadan videoyu yap.
5. Hazır sahne konuya uymuyorsa yalnız yazıyı değiştirip bırakma: `SKILL.md` içindeki "Make another" bölümüyle konunun sahnesini kur.

`build.py` ilk çalışmada HyperFrames'i internetten indirir. Hazır videolar 4 saniye kadardır; daha uzunu ve kendi sahnesi için şablon kopyalanıp yazılır, 10 dakikayı bulabilir, bunu baştan söyle. `minecraft` piksel yazısında ş, ğ ve İ yoktur: bu harfler geçiyorsa kareye bakmadan teslim etme, eksikse kopyaladığın şablonda harfi çiz ya da başka yazı tipi kullan.

Oyunların logosunu, karakterini ya da dokusunu kullanma. Çıkan video sessizdir.

## Blender Skills ve Blender MCP
Blender 5.1 ya da üstü gerekir. Hazır sahneyi yalnız daha gerçekçi çizmek için bunlara gerek yok: `SAHNE yap "<klasör>" --motor blender` yeter.
1. Blender MCP: Blender'ın resmi aracı, iki parça.
   - Eklentiyi kullanıcı Blender'da kurar, adım adım yazdır: Düzen (Edit) > Tercihler (Preferences) > Uzantılar (Get Extensions), sağ üstte Depolar (Repositories) > + > uzak depo ekle, adres `https://lab.blender.org/`. Sonra listede MCP'yi aratıp kurar, açar ve sunucusunu başlatır. Menü adı tutmazsa ekran görüntüsü iste.
   - Bağlantı: `uv tool install "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp"`, sonra `claude mcp add --scope user blender -- "<uv tool dir --bin çıktısı>/blender-mcp"` (Windows'ta sonuna `.exe`; Codex'te `codex mcp add blender -- "<aynı yol>"`). `claude mcp list` "Connected" yazmalı; araçlar yeni oturumda görünür.
   - Yalnız bu adresi kullan. PyPI'deki `blender-mcp` (`uvx blender-mcp`) adı aynı ama başka bir proje, onu kurma.
2. Claude, Blender'da kod çalıştırır: başlamadan önce açık dosyayı kaydettir, bunu tek cümleyle söyle. Dosya silme, internetten indirme, eklenti kurma yok.
3. Blender Skills: `git clone --depth 1 https://github.com/arjun988/blender-skills.git`. İçindeki `.mcp.json` dosyasını kullanma, başka bir Blender bağlantısı kurar. Önce `.claude/skills/blender-director/SKILL.md`, sonra yalnız işe uyan bir iki beceriyi (`lighting`, `materials`, `camera-cinematography` gibi) oku.
4. Bu beceriler ekran görüntüsü için `get_viewport_screenshot` adını kullanır; resmi araçta karşılığı `get_screenshot_of_window_as_image`, tek kare çizmek için `render_viewport_to_path`.
5. Her adımdan sonra görüntüye bak: konu dikey karenin en az yarısını doldursun, altta boş zemin kalmasın.
6. Video: 1080x1920, 24 ya da 30 kare/sn, EEVEE. Önce baş, orta ve son kareye bak; sonra kareleri PNG olarak çalışma klasörüne yazdır, `ffmpeg` ile MP4 yap. `.blend` dosyasını da kaydet.
