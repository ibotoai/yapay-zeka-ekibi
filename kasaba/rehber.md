# sahneler.js rehberi

Dosya düz JavaScript'tir; aşağıdaki adlar hazır gelir, `import` ve `export` yazma. Her kare yalnız zamandan hesaplanır: `Math.random()`, saat ve kareler arası değişken yok; rastgelelik gerekiyorsa `rng(tohum)`.

**Ölçü:** bir çocuk 5,2 birim boyunda, yerde (`y: 0`) durur, `+z`'ye (kameraya) bakar. `x` sağ, `y` yukarı. Açılar derece. `yaw: 90` sağa, `-90` sola, `180` arkaya bakar.

## İskelet
```js
kisi('anne', { shirt: '#8d4dff', skirt: '#7b3f5c', dungarees: '#fff1d6', hat: ['yazma', '#f2a6bd', '#b8323c'], boy: 1.1 });
kisi('can', { shirt: '#ff5040', pants: '#2c4a7f', hair: ['swoop', '#2a1a14'], boy: .85 });

plan('sokak', { isik: 'gunduz', sesler: (c) => [['vuh', c.an('kaçtı')]] }, (c) => {
  poz('can', { ...POSES.run(c.t * 20), x: 0, z: track(c.t, [[0, -8], [c.s, 4]]), face: 'scared' });
  kamera({ bak: 'can', uzak: 12, yon: 20, yukseklik: 5 });
});
```
`hikaye.json`'daki her söz için sırayla bir `plan(yer, {ayarlar}, (c) => {...})`. O karede çağırmadığın kişi ve eşya görünmez.

`c.t` planın başından beri geçen saniye, `c.s` planın süresi, `c.k` 0'dan 1'e ilerleme, `c.an('kelime')` o kelimenin söylendiği an, `c.son('kelime')` bittiği an (kelimenin başı yeter; ikinci geçişi için `c.an('sen', 2)`), `c.sozSonu` sözün bittiği an. **Olayı kelimeye bağla**: tokat sesi, yüz değişimi ve hareket o kelimede olsun.

## Yerler
| Yer | Ne var, nerede durulur |
|---|---|
| `sokak` | Yol `z` boyunca uzanır; kişiler `x` -4 ile 4, kaldırım `x` ±6 (`y: .18`). İki yanda evler `x` ±8,6'dan başlar, solda `z` -24 çevresinde bakkal. Tabela solda `[-6, -6.4]` |
| `meydan` | Açık alan `x` -20 ile 20, `z` -8 ile 20. Arkada dört dükkan (`z` -18), ortada çeşme (`z` -11). Tabela solda `[-8.4, -9.5]` |
| `ev` | Salon: duvarlar `x` ±10, arka duvar `z` -9, koltuk ortada `z` -6, kapı sağ arkada `x` 5,6. Kişiler `z` -3 ile 4; kamera `z` 14'ü geçmez |
| `okul` | Sınıf: tahtada kural yazar, arka duvar `z` -12, sıralar iki yanda |

Yeni yer: `yer('firin', (g) => { makeRoom(g, { wall: '#ffe9c8' }); ... })`, açık havaysa zemini kendin koy. İçerisiyse plan ayarına `ic: true` yaz.
Ayarlar: `isik` (`gunduz`, `aksam`, `gece`), `sesler`, `ic`. Zaman ya da yer değişikliğini ışıkla da göster.

## Kişiler
`kisi(ad, {...})`: `skin, shirt, stripe, collar, pants, skirt, dungarees (önlük gibi durur), shoes, hoodie: true, glasses, badge: ['star', renk], pack (sırt çantası), biyik: renk, boy` (çocuk .8-.9, büyük 1.05-1.15), `face: { freckles: true, blush: true }`.
- `hair`: `['short' | 'swoop' | 'bob' | 'long' | 'pony' | 'buns' | 'curly' | 'spiky', renk]`
- `hat`: `['yazma', renk, renk2]` (başörtüsü), `['fotr', renk]`, `['cap', renk]` (kasket), `['beanie', renk, ponpon]`

Her ana kişiye tek bakışta ayıran bir renk ve bir aksesuar ver.

`poz(ad, {...})`: `x, y, z, yaw, lean` (öne eğilme), `roll, twist, tilt, armL, armR, legL, legR: [öne, yana, bükme], head: [aşağı, dön, yat], face, air: true` (havada), `kafa` (kafa büyüklüğü, 1), `boy` (o an büyüyüp küçülme, 1).
- Kol `[90, 0, 0]` öne uzanır, `[170, 10, 0]` havada. "L" kişi kameraya bakarken resmin solunda.
- Hazır: `POSES.stand(t) run(t*20) cheer(t) yell(t) panic(t) point(t) balance(t) flail(t) shrug() crouch() land() sit(t) hop(k) leap(k)`. `sit` için `y`: sandalye 1,5, koltuk 1,6; koltuk `z` -6 olduğundan kişi `z: -5.4`.
- `smooth(başla, bit, c.t)` iki an arasında 0'dan 1'e yumuşak çıkar; `mix(a, b, 0..1)` iki pozu, iki kol ya da bacak dizisini (`mix([10, 6, 8], [90, 0, 0], k)`) ya da iki sayıyı karıştırır: `mix(pozA, pozB, smooth(c.an('kaçtı') - .2, c.an('kaçtı') + .1, c.t))`. Vurmadan önce geri çekil, vurduktan sonra yaylan: hareket böyle canlı görünür.
- Yüzler: `smile happy grin focus go yell yell2 shock scared wince worry sideeye awkward blink dizzy`. **Her planda duyguyu değiştir.**

`kalabalik(c.t, { n: 8, alan: [x0, z0, x1, z1], hal: 'stand' | 'cheer' | 'panic' | 'yell' | 'point', bak: [x, z], face })`: kasabalılar; `alan` yazmazsan sokağın iki kaldırımına dizilir. Ana kişilerin arkasına koy, boş kasaba ölü durur.
`parcala(ad, saniye, { x, y, z })`: kişi komikçe altı bloğa ayrılır; `saniye` olaydan beri geçen süre.

## Eşyalar
`koy('terlik', { x, y, z, rx, ry, rz, boy })`, `elde('anne', 'R', 'terlik', { rx, ry, rz, boy })` (o elin içinde; elden dışarı uzaması için boyu `z` olan eşyaya, terlik gibi, `rx: 90`, kol havadayken üstü kameraya baksın diye `rx: 90, ry: 180`, boyu `y` olana, sopa gibi, `rx: 180` ver; çay, tepsi, tabak gibi dik durması gereken eşyada `rx` kolun ilk ve son sayısının toplamıdır: kol `[80, 0, 0]` ise `rx: 80`, `[60, 0, 20]` ise yine `rx: 80`). Aynı eşyadan ikincisi: `'terlik#2'`.
Hazır: `terlik top telefon cay caydanlik simit tepsi borek masa sandalye koltuk kutu bavul anahtar para kalp bakkal agac cali ev`, ayrıca `'tabela:İSTEDİĞİN YAZI'`. Renk için `'terlik:#2f7be0'`; aynı eşyadan ikincisi için sonuna `#2` ekle (`'terlik#2'`, `'terlik:#2f7be0#2'`). `koy('terlik')` yere yatık durur, burnu `+z`'ye (kameraya) bakar: sağa dönsün diye `ry: 90`, havadayken üstü kameraya görünsün diye `rx: 90`. Kuralın tabelası sokakta ve meydanda zaten durur, aynısını ayrıca koyma. Masanın üstü `y: 2.44`.
Kapı, pencere, sıra gibi parçalar `PROPS` içinde: `esya('kapi', (g) => PROPS.door(g, 0, 0))`; olanlar `desk chair bigDesk globe apple books cup backpack clock window door poster bunting shelf`.

Yeni eşya, bir kez, planların dışında:
```js
esya('sopa', (g) => { add(g, tube(.12, 3), '#8a5a35', 0, 1.5, 0); add(g, ball(.3), '#ffd84d', 0, 3, 0); });
```
`add(g, şekil, renk, x, y, z, rx, ry, rz)`; şekiller `block(en, boy, derinlik, { r: .1 })`, `ball(yarıçap)`, `tube(yarıçap, boy, { top })`; ışık saçan renk `glowing('#ffe2a0', 1.3)`. Yazılı levha `levha(g, 'YAZI', { x, y, z, w, h, zemin, yazi })`. Hikayenin ana eşyasını 1,5-2 kat büyük tut, telefonda ancak öyle seçilir.

**Uçan eşya:**
```js
const yol = [[.4, [-4, 5, 2]], [1.1, [3, 5.5, -4]], [1.6, [5, 4, -9]]];          // [saniye, [x, y, z]]; eğri noktalardan yumuşak geçer
koy('terlik', { ...ucus(c.t, yol, { takla: 1.5 }), boy: 1.6 });                    // burnunu gittiği yöne çevirir
iz((t) => t > .4 && t < 1.6 ? ucus(t, yol) : null, c.t);                             // arkasında beyaz iz
```
`iz` her an için `{x, y, z}` (ya da `null`) döndüren fonksiyon ister. Eşya, elden çıktığı noktadan başlasın ve hedefin kafasında (`y` yaklaşık 4,2 × boy) bitsin. Çarptığı anda: `puf`, `pat` sesi, hedefin yüzü `dizzy`, kamera `sars`.

`puf(saniye, { x, y, z, boy })` toz bulutu (olaydan beri geçen saniye), `yildizlar(ad, c.t)` başının çevresinde dönen yıldızlar, `balon(ad, 'Ne?!')` konuşma balonu (en çok üç kelime), `yazi('3 SOKAK ÖTEDE', { y: 420, boy: 110 })` ekrana büyük yazı (ender kullan; altyazı zaten kendiliğinden çıkar).

## Kamera
- `kamera({ sigdir: ['anne', 'can'], yon, yukseklik })`: adı verilenlerin (kişi ya da eşya) **hepsini kadraja sığdırır**. İki ve daha çok kişide bunu kullan. `pay: 1.3` uzaklaştırır, `boydan: true` ayakları da alır.
- `kamera({ bak: 'can', uzak: 9, yon: 20, yukseklik: 5, kaldir: 0 })`: tek kişi, yakın plan 7-9, bel üstü 10-12, boydan 15-18. `bak` bir nokta da olabilir: `[0, 4, 0]`. Dikey ekranda görünen genişlik yaklaşık `uzak × 0,5` birimdir; iki kişi yan yana en az 6 birim ister.
- `kamera({ yer: [x, y, z], bak: [x, y, z], fov })`: tam elle; sokakta kovalamaca için takip.
- Dikey ekranda iki kişi yan yana durunca ikisi de küçük kalır, altı üstü boş gökyüzü ve yer olur. Birini öne (`z` 2), diğerini yana ve arkaya (`z` -4) koy ya da iki ayrı yakın plan yap. İzleyicinin gözü yüzü ve ana eşyayı arar; ikisi ekranın en az üçte birini kaplasın.
- `yon` artı sağdan, eksi soldan bakar; `yukseklik` derece (3 alçaktan, 35 kuşbakışı). `sars: .6` titretir, `egim` yatırır.
- Kamera sokakta evin içine girmesin: `sokak`'ta `yon` -35 ile 35 arasında kalsın ya da 145-215 (arkadan).
- `track(c.t, [[0, 14], [c.s, 9]])` ile yaklaşma. Her planda açı ya da uzaklık değişsin, son planda ya çok yakın ya çok geniş ol.

## Sesler
`sesler: (c) => [['pat', c.an('kafasına')], ['adim', 0, c.s]]`: ad, an, isteğe bağlı süre. Olanlar: `vuh` (uçan şey), `pat` (çarpma, tokat), `pop`, `boing`, `ding`, `dramatik` (dan dan), `adim` (koşma), `supriz`, `alkis`, `uzgun`. Her planda bir iki tane yeter; ses, görüntüdeki olayla aynı anda olsun.

## Sık yapılan hatalar
- Eşyanın yalnız sözde geçmesi, ekranda görünmemesi.
- Herkesin kıpırdamadan durması: konuşmayan kişi bile `POSES.stand(c.t)` ile yaşasın, tepki versin.
- Kişinin baktığı yönle hedefin tutmaması: `yaw` hedefe dönük olsun, `yaw = Math.atan2(hx - x, hz - z) / D`.
- Planın sonunda olayın yarım kalması: sığmıyorsa `hikaye.json`'da `bekle` ver.
