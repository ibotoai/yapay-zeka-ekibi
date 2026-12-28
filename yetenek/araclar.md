# 5 yetenek: indirme ve yapım

Ortak kuralları ve yalnız seçtiğin yeteneğin bölümünü oku. Yetenekler `~/yetenek-araclar/` altına iner, varsa yeniden indirme. Hepsi için `git` gerekir. Windows'ta `python3` yerine `py -3` ya da `python` kullan. Eksik programı söyle, onay alıp kur.

Ortak kurallar:
- Yeteneğin kendi kurulum betiğini (`install.mjs`, `install.sh`, `npx skills add`) çalıştırma; klasörden okuman yeter.
- npm paketlerini `--ignore-scripts` ile kur.
- `npx playwright install` çalıştırma, bilgisayardaki başka tarayıcı kurulumlarını silebilir. Sayfaları denemek için geçici bir klasöre `npm install --ignore-scripts playwright-core` kur (birkaç MB) ve yüklü Chrome ya da Edge'i onunla aç; telefon işi 390x844 boyunda da denenir. Node yoksa kullanıcıdan açıp bakmasını iste ve denemediğini söyle.
- Kullanıcı telefonda açmak isterse: tek HTML dosyasını telefona göndermesini ve tarayıcıyla açmasını söyle. Bazı telefonlar, özellikle iPhone, dosyayı yalnız önizlemede açar ve düğmeler çalışmayabilir; bunu baştan söyle.
- İşin dosyaları kullanıcının çalışma klasöründe, kısa ve Türkçe harfsiz adlı bir klasörde dursun. Deneme görüntüsü, tarayıcı profili gibi geçici dosyaları oraya değil sistemin geçici klasörüne yaz.

## 1. Antialgorithm
İndirme birkaç MB. `git clone --depth 1 https://github.com/mankidev/antialgorithm.git`
1. `SKILL.md`'yi, görsel işte `visuals.md`'yi de oku.
2. Önce akla gelen ilk fikri kendine tek cümleyle söyle, sonra kullanıcının kendi hikayesinden (semt, aile, iş, ad) başka bir fikir kur. Uydurma bilgi ekleme.
3. Logo SVG olsun. Ayrıca küçük boyda (yaklaşık 64 piksel) ve tek renkle dene: ne olduğu anlaşılmıyorsa sadeleştir. İlk sürüm çoğu zaman afişe kaçıyor. İşin ne olduğu işaretten anlaşılsın; tanınan bir işarete (metro tabelası, kamera objektifi, bilinen marka) benziyorsa değiştir.
4. `scripts/` içindeki Python betikleri yardımcıdır (`check.py` numpy ve Pillow ister). Çalışmazsa ya da izin verilmezse atla, gözünle kontrol et ve bunu söyle.
5. Teslimde ilk akla gelen fikri ve neden bıraktığını bir cümleyle anlat.

## 2. Scrolltide
İndirme yaklaşık 40 MB, site paketleri ayrıca yaklaşık 150 MB. Node 20+ gerekir. İlk site 20 dakikayı bulabilir, bunu baştan söyle.
`git clone --depth 1 https://github.com/scrolltide/ai-studio-skill.git`, beceri `skills/scrolltide-ai-studio/` içinde.
1. Kaydırma anını tek cümleyle belirle: kamera nereden girip nereye varıyor.
2. `library/INDEX.md`'den başlangıç seç. Sahnenin içinde ilerleyen kamera için Étale uygundur. Basit istekte ya da Node yoksa becerinin tek dosya yolunu kullan: `patterns/` kalıplarıyla tek `index.html`.
3. Kütüphanedeki hazır siteler kullanıcının kendi sitesi için kullanılabilir, şablon olarak yeniden dağıtılamaz.
4. Kontrol: site klasörüne `playwright-core` kur, `scripts/scrollshot.mjs` ile %0, 25, 50, 75, 100 görüntülerini al, masaüstü ve telefon boyunda aç ve bak.
5. Vite kullandıysan `base: './'` ver. Derlenen site çift tıklayınca açılmayabilir: açılmıyorsa kullanıcının yerine yerel önizlemeyi başlat ve adresi ver.
6. "Started from..." satırını ve ücretli plan cümlesini yazma. Kullanıcı kaynağı sorarsa hangi hazır siteden başladığını söyle.

## 3. Visualize
Depo ve paketler diskte yaklaşık 450 MB. Node 24+ ve Chrome ya da Edge gerekir. Yeni bir konu 30 dakikayı bulabilir, bunu baştan söyle.
`git clone --depth 1 https://github.com/Aaryan1524/Visualize.git`, sonra klasörün içinde `node scripts/setup.mjs`. Seslendirmeyi (`--voice`) kurma.
1. `SKILL.md`'yi oku, fiziksel nesnede 3B yolu (Engine A) seç. Aynı konu `gallery/` ya da `examples/` içinde hazırsa bunu söyle ve onu göstermeyi öner; jet motoru `gallery/lessons/turbofan-studio.html` olarak hazırdır (İngilizce).
2. Sayıların kaynağını gerçekten bul, uydurma. Denetleyici ondalık virgülü iki sayı sanır: "0,25 litre" yerine "çeyrek litre" yaz. `bar` ve `°C` birimini etikete koy.
3. Sayfa dilini `tr` yap, ders metinlerini ve etiketleri Türkçe yaz. Yeteneğin kendi düğmeleri (Play, Tune, Evidence, Compare) İngilizce kalır: motor dosyalarını değiştirme, teslimde bunu ve ne işe yaradıklarını tek cümleyle söyle.
4. Kullanıcı "adım adım anlat" dediyse sayfayı Studio görünümünde ver; Interactive görünümünde anlatım gizlidir.
5. `scripts/check-studio.mjs` geçmeden teslim etme. Sayfadaki "Review pending" yazısı bağımsız inceleme yapılmadığını söyler, silme.
6. Teslim tek HTML dosyası, çift tıklayınca internetsiz açılır. Bilgisayarda daha rahat gezilir, telefonda model küçük kalır.

## 4. Shorts Studio
İndirme yaklaşık 50 MB, film klasörünün paketleri ayrıca yaklaşık 780 MB. Node 20+ ve Chrome gerekir. 7 saniyelik ilk film güçlü bir bilgisayarda yaklaşık 20 dakika sürdü; zayıf bilgisayarda daha uzun sürer. İndirmeden önce bunları söyle, onay al.
`git clone --depth 1 https://github.com/fahniazz/shorts-studio-skills.git`, beceri `skills/cartoon-3d-short/` içinde.
1. Kapsamı küçült: becerinin varsayılanı 55-70 saniyelik İngilizce, seslendirmeli film. Kullanıcı başka bir şey demediyse 6-10 saniye, tek mekan, tek olay, sessiz ve dikey (1080x1920) yap. Hikayeyi tek cümleyle yaz: kim, ne oluyor, nasıl bitiyor.
2. `templates/diorama/` şablonunu temel al; README'sini, `Court.tsx` ve `chars.ts`'i oku. Karakterler becerinin çizim diliyle gelir; mekanı, eşyayı ve hareketi bu hikaye için sen yaz.
3. Depoda eksik dosya var: paket listesi, gökyüzü ve ışık dosyaları, `director -- plan` komutu. Yerlerine bu klasördeki `shorts/` kullanılır:
   - `package.json` ve `tsconfig.json` film klasörünün köküne; sonra `npm install --ignore-scripts`.
   - `procsky.ts` `src/` altına; şablonun `world.ts` dosyasında HDRI ve `sky8k.jpg` yüklemesi yerine `procEnv()` ve `procSky()` çağrılır.
   - `render.mjs`, `stills.mjs` ve `lib/` `scripts/` altına. Boş bir `public/` klasörü aç.
4. Önce kare al: `node scripts/stills.mjs src/index.tsx <film adı> kareler 0.5 0,60,120`. Karelere bak: kim olduğu ve ne olduğu sessizken anlaşılıyor mu? Düzelt, yeniden bak.
5. Kareler iyi olunca kullanıcıya "Filmi şimdi çıkarayım mı, bilgisayar birkaç dakika yorulur" diye sor. Onaylarsa bir kez: `node scripts/render.mjs <film adı> film.mp4 2`. Aynı anda başka ağır iş çalıştırma.
6. Ses istenirse kullanıcının kendi kaydını kullan. ElevenLabs ücretli ve anahtar ister, önerme.
7. Filmden birkaç kare çıkarıp bak. Oynatıp izleyemediysen teslimde "akıcılığına sen bak" de.
8. Çizim yapay zeka videosu değil, kodla yapılır. Remotion bireylere ve 3 kişiye kadar şirketlere ücretsizdir; kullanıcı daha büyük bir şirket adına yapıyorsa söyle.

## 5. Sprite Stacking
İndirme yaklaşık 10 MB. Python ile `pillow` ve `numpy` gerekir. Yaklaşık 10 dakika.
`git clone --depth 1 https://github.com/danielwh2/ply2d.git`, beceri `skills/sprite-stacking/` içinde.
1. Resim üretici gerekmez: üst, yan, ön ve arka görünüşü kısa bir Python/PIL betiğiyle kendin çiz (`SKILL.md` 1c). Basit ve köşeli nesnede (araba, bina, kutu) iyi sonuç verir.
2. En ve boyu tek sayı seç (41x73 gibi); çift sayıda kontrol çizicisi yazıyı bozuyor. Yazı yalnız önden ve arkadan okunur; çapraz açıda okunmaması bu tekniğin sınırıdır, düzeltmeye uğraşma, teslimde söyle.
3. `scripts/views_to_slices.py` ile dilimle, `check.png`'yi aç ve bak: ne olduğu bir bakışta anlaşılmıyorsa yeniden çiz.
4. Yeteneğin hazır görüntüleyicisi telefonda taşar. Kendi tek dosyalık HTML'ini yaz: dilimler dosyanın içinde olsun, tuval ekran genişliğine sığsın, internetten hiçbir şey yüklemesin.
5. Araba istendiyse sürülebilir de yap: ok tuşları ve WASD, telefonda ekran düğmeleri, basit bir yol. Yön için `SKILL.md`'deki heading satırına uy: araba gittiği yöne baksın. Tuşa ve ekran düğmesine basıp gerçekten gittiğini kontrol et. Yetenek hareketli araçta gömülü tekerleği istemez; basit oyunda gömülü tekerlek yeterlidir.
