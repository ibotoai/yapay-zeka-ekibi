# 12 terim: ne yapılır, nerede takılır

Sıra bozulmaz: her terim bir öncekinin üstünde görünür (sokak ya da saha dolmadan gölgenin düşeceği yer yoktur). `P` hazır parçalardır. Oyunda 1 metre kaç birimse başta `P.olcek`'e yaz.

**1. Procedural Modeling** · Kutu, gerçek şekline kavuşur.
- Oyuncunun baktığı ana nesneleri kodla yeniden kur: gerçek oranlar, yuvarlatılmış kenar (`RoundedBoxGeometry` `three/addons/geometries/RoundedBoxGeometry.js`, `LatheGeometry`, `ExtrudeGeometry`, `TubeGeometry`), onu tanıtan 5-10 ayrıntı (aracın camı, stopu, aynası; kalenin direği ve ağı; topun panelleri; ağacın dalı).
- Eski kutuyu silme: gizle, yeni şekli onun yerine çocuk olarak tak. Çarpışma ve hareket eski nesneyle çalışmayı sürdürsün. Gizlerken eski nesnenin malzemesini görünmez yap (`material.visible = false`); nesnenin kendisini gizlersen çocuğu da kaybolur.
- İnsan ve hayvan bu adımda da kutu kalsın, 11'de değişir.
- Zayıfsa: ana nesne ekranda küçüktür ya da ayrıntılar aynı renktedir. Ayrıntıyı büyüt, karşıt renk ver.

**2. Instancing** · Boş dünya dolar.
- `P.kopya(geometri, malzeme, [{x,y,z,don,boy,renk}])` ile aynı şekilden yüzlerce koy, her birinin yeri, boyu, rengi biraz farklı olsun (`P.rnd()` kullan, `Math.random` oyunun zarını bozar). Ufku kapat: bina, ağaç, tribün, seyirci, dağ. Sonra orta mesafe, sonra yerdeki küçük şeyler (çimen, taş, yaprak).
- Oyunda hareket eden bir yol varsa süsler de onunla aksın ve başa sarsın.
- Zayıfsa: gökyüzünün boş yarısına yükselen bir şey koy.

**3. PBR** · Düz renkler gerçek malzemeye döner.
- Her yüzey için `P.malzeme(tür, renk, {tekrar})`. Türler: cim, toprak, kum, asfalt, beton, siva, tas, tugla, parke, ahsap, kumas, deri, metal, boya, agac. `tekrar`: zemin 40 metreyse 15-25; küçük nesnede 1-2. Desen kocaman ya da karınca gibi görünüyorsa bunu değiştir.
- `P.gokyuzu(renderer, scene, {tur:'gun'})` hem gökyüzünü hem ortam ışığını getirir. Işıkları yeniden kur: tek güneş (`DirectionalLight`, güç 4-5, sıcak renk, yandan) ve çok kısık dolgu (0,1-0,2). Gökyüzünün `guc`'u gündüz 0,5-0,7 olsun; 1'e çıkarsa gölgeler silinir, 0,3'ün altında ışık almayan yüzler simsiyah kalır. Eski güçlü `AmbientLight`/`HemisphereLight` kalırsa her şey düz görünür, asıl hata budur.
- Terimi `P.acik(3)` ile ayır: kapalıyken eski ışık ve renkler.

**4. Normal Map** · Yüzey kabarır.
- `P.malzeme` kendisi ekler. Senin işin en çok görünen yüzeyde etkisini açmak: `kabartma: 1.5-2.5` ve ışığın yandan gelmesi.
- Zayıfsa: güneş tepeden vuruyordur, 25-35 dereceye indir. Yakındaki zeminin `tekrar`'ını azalt. Zemin düz renkse derzli bir tür (parke, tugla, tas) kabarmayı daha iyi gösterir, oyuna uyuyorsa kullan.

**5. Shadow Map** · Her şey yere basar.
- `P.golge(renderer, scene, gunes, {alan})`; `alan` kameranın gördüğü yer kadar (10-40). Sonradan eklenen nesneye `P.golgeAc(nesne)`. Güneş karakteri izlesin istiyorsan `gunes.target`'ı da taşı ve sahneye ekle.
- Oyun zaten gölge kullanıyorsa onu yalnız `P.acik(5)` iken aç; yoksa bu adımda değişen bir şey olmaz.
- Zayıfsa: kamera yere yakınsa gölge ince bir çizgi gibi kalır. Güneşi 25-35 derece yüksekliğe ve tam yana al ki gölge uzasın (sahnenin arkasına alma: kameraya bakan her yüz kararır, arkadaki bina ya da tribün bütün sahayı gölgede bırakır); bir de kameraya yakın büyük bir şeyin (ağaç, direk, çatı; kendisi kadrajda olmasa da olur) gölgesini öndeki zemine düşür. Gökyüzünün `guc`'unu düşür. `alan` dışında kalan yere gölge düşmez.

**6. Ambient Occlusion** · Köşeler ve nesnelerin altı koyulaşır, hiçbir şey havada durmaz.
- `P.ciz` kendisi ekler. `P.ayar.aoYaricap` (metre, 0,3-1,2) ve `P.ayar.ao` (0-1). Bu terim her oyunda incedir; ekranda leke ya da kirli hale görürsen kıs.
- Zayıfsa: yarıçapı 1'e çıkar. Yine zayıfsa bırak ve sonda söyle.

**7. Planar Reflections** · Yer ıslanır, dünya yere yansır.
- `P.islak(zeminMesh, {y, miktar})`; zemin düz, yatay, tek mesh ve malzemesi `P.malzeme` olsun. Deniz, göl, havuz için `{su: true}`. Zeminin hemen üstüne serilmiş ince çizgi ve plakalar yansımayı kapatmasın.
- Uymuyorsa: çimde `miktar: 0.35-0.5` ile yağmur birikintisi olur. Engebeli arazide önüne düz bir su birikintisi ya da yol koy. Uzayda ve gökte zemin yoksa bu terimi atla.
- Zayıfsa: kamera çok tepeden bakıyordur ya da yansıyacak parlak bir şey yoktur; 8'den sonra yeniden bak.

**8. Emissive Bloom** · Akşam olur, ışıklar yanar. En büyük fark budur.
- `P.acik(8)` iken gökyüzünü `'aksam'` ya da `'gece'` yap (`guc` 0,5-0,8), güneşi mavi ve kısık ay ışığına çevir (0,3-0,6). Işık kaynaklarına `P.isikli(renk, guc)` malzemesi: lamba, projektör, pencere, tabela, far, skor tahtası. Işıyan malzeme çevreyi aydınlatmaz; gerçek ışığı `P.lamba(scene, {yer:[x,y,z], hedef:[x,y,z], renk, parlak, aci})` koyar: ampulü, ışığı ve 9. terimin huzmesini birlikte getirir, gücü uzaklığa göre ayarlar (en çok 4-6 tane; dönen `.isik` `P.golge`'ye verilebilir, gölgeli en çok 1). Kendin ışık kurarsan güç uzaklığın karesi x 4 civarı olsun, sabit büyük sayı yakındaki yeri bembeyaz yakar.
- Ana nesne ve karakter gündüzki kadar net seçilmeli: karanlıksa projektörü onun üstüne çevir ya da `P.ayar.pozlama`'yı 1,2-1,6 yap. Beyaz patlama varsa `guc`'u ve `P.ayar.parlama`'yı düşür.
- `P.golge`'yi gece ana ışığa da ver.

**9. Volumetric Light** · Işık havada görünür.
- `P.lamba` kullandıysan huzmesi zaten var. Yoksa her lamba ya da projektöre `scene.add(P.huzme({yer, hedef, ust, alt, boy, renk, guc}))`; ışığın gittiği yöne baksın, `boy` hedefe varsın. `P.pus(scene, renk, yogunluk)` uzağı puslandırır; rengi gökyüzünün ufkuyla aynı olsun. Oyunun kendi sisi varsa 9 açıkken onu değiştirir.
- Zayıfsa: huzme kameranın dışında kalıyordur ya da arkası aydınlıktır; koyu gökyüzünün önünden geçir, `guc`'u 0,4'e çıkar. Ekranı kaplayan beyaz perde olursa kıs.

**10. Particle System** · Hava canlanır.
- Sürekli olan: `P.hava(scene, 'yagmur' | 'kar' | 'toz' | 'kivilcim', {adet, guc})`. Yer ıslaksa yağmur. Bir andaki: `const patlat = P.patlama(scene, {renkler, hiz})`, olay anında `patlat(x, y, z)` (çarpma, gol, kayma, toplama). İkisini de koy.
- Zayıfsa: yağmurda `adet` 8000, `guc` 2.5; patlamada `adet` 120, `boy` 0.1.

**11. Skeletal Animation** · Karakter bükülür ve hareket eder.
- `const k = P.insan({ust, alt, ten, sac, eldiven, kisaKol, sort})`, `k.nesne`'yi eski kutu karakterin içine tak, kutunun malzemesini gizle. Ayakları y=0'da, yüzü +z'ye bakar, boyu 1,78 m; eski kutunun merkezi ortadaysa aşağı kaydır, gerekiyorsa çevir. Her karede `k.oynat(zaman, hareket, faz)`: bekle, yuru, kos, salla, sevin, hazir, uzan, vur. Hareketi oyunun durumuna bağla (koşarken kos, kazanınca sevin). Zıplama ve dalmada gövdeyi oyun döndürür.
- `k.kemik` ile kendi hareketini de yazabilirsin (kalca, govde, bas, kolL/R, onL/R, bacL/R, dizL/R).
- Uymuyorsa: oyunda insan yoksa kenara el sallayan ya da alkışlayan birkaç kişi koy. Hayvan ya da yaratıkta aynı mantıkla kemikli gövde kur. Uzay gemisi gibi insansız oyunda atla.
- Zayıfsa: karakter ekranda küçüktür. Kamerayı değiştirme; önce hareketini büyüt, kameraya yakın bir yere, oyunu kapatmayacak biçimde ikinci bir kişi koy.

**12. Color Grading** · Renkler film gibi oturur.
- `P.ciz` kendisi ekler; `P.ayar.sicak` (0-2). Karanlık çöktüyse pozlamayı biraz aç. Yazılar HTML ise etkilenmez.
