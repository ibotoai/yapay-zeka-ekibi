# Gezi Haritası Ajanı'nın motoru: gezilerden dikey (1080x1920) harita videosu yapar.
#   python harita.py dosya <Timeline.json ya da location-history.json> [--yil 2026]
#   python harita.py liste gezi.json
#   python harita.py video hazir.json      (DEVAM yazarsa aynı komut tekrar çalıştırılır)
# Gereken: Python 3.8+, numpy, Pillow, ffmpeg (yoksa: pip install imageio-ffmpeg)
import argparse, colorsys, datetime as dt, difflib, gzip, hashlib, heapq, json, math, os, re
import shutil, subprocess, sys, time, unicodedata
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

VERI = Path(__file__).resolve().parent / 'veri'
EN, BOY, FPS = 1080, 1920, 30
AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
ARACLAR = {'araba': 'araba araç otomobil car taksi motosiklet motor karavan bisiklet yürüyüş',
           'otobüs': 'otobüs otobus bus dolmuş minibüs servis', 'uçak': 'uçak ucak plane flight uçuş',
           'tren': 'tren train yht hızlı tren metro', 'gemi': 'gemi feribot vapur tekne ferry yat kruvaziyer'}

for akis in (sys.stdout, sys.stderr):
    try: akis.reconfigure(encoding='utf-8')
    except Exception: pass


def dur(kod, mesaj):
    print(mesaj); sys.exit(kod)


def sade(t):
    t = t.replace('ı', 'i').replace('İ', 'i').replace('I', 'i').lower()
    t = ''.join(c for c in unicodedata.normalize('NFKD', t) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def sayi(n):
    return f'{int(round(n)):,}'.replace(',', '.')


def uzaklik(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2-la1)/2)**2 + math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 12742 * math.asin(min(1, math.sqrt(h)))


def uzunluk(yol):
    return sum(uzaklik(a, b) for a, b in zip(yol, yol[1:]))


def arac_adi(t):
    s = sade(t or 'araba')
    for ad, es in ARACLAR.items():
        if any(w.startswith(sade(x)) for w in s.split() for x in es.split()): return ad
    return None


# ---------- Yer adları ----------
OZEL = {'kapadokya': ('Kapadokya', 38.643, 34.829), 'cappadocia': ('Kapadokya', 38.643, 34.829),
        'pamukkale': ('Pamukkale', 37.916, 29.118), 'oludeniz': ('Ölüdeniz', 36.573, 29.137), 'olimpos': ('Olimpos', 36.397, 30.473),
        'olympos': ('Olimpos', 36.397, 30.473), 'cunda': ('Cunda', 39.331, 26.657), 'akyaka': ('Akyaka', 37.057, 28.326),
        'antep': ('Gaziantep', 37.066, 37.383), 'maras': ('Kahramanmaraş', 37.585, 36.937), 'urfa': ('Şanlıurfa', 37.167, 38.794),
        'izmit': ('İzmit', 40.767, 29.917), 'kocaeli': ('Kocaeli', 40.767, 29.917), 'sakarya': ('Sakarya', 40.781, 30.403),
        'hatay': ('Hatay', 36.207, 36.16), 'uludag': ('Uludağ', 40.11, 29.13), 'abant': ('Abant', 40.61, 31.28),
        'ayder': ('Ayder', 40.953, 41.101), 'uzungol': ('Uzungöl', 40.619, 40.296), 'salda': ('Salda Gölü', 37.55, 29.68),
        'nemrut': ('Nemrut', 37.981, 38.741), 'agva': ('Ağva', 41.139, 29.856), 'kas': ('Kaş', 36.202, 29.638),
        'bozcaada': ('Bozcaada', 39.835, 26.07), 'gokceada': ('Gökçeada', 40.199, 25.907), 'alacati': ('Alaçatı', 38.282, 26.375),
        'girne': ('Girne', 35.338, 33.319), 'kibris': ('Lefkoşa', 35.176, 33.364), 'lefkosa': ('Lefkoşa', 35.176, 33.364),
        'gazimagusa': ('Gazimağusa', 35.125, 33.942), 'magusa': ('Gazimağusa', 35.125, 33.942), 'bali': ('Bali', -8.65, 115.216),
        'side': ('Side', 36.767, 31.389), 'kalkan': ('Kalkan', 36.265, 29.415), 'gocek': ('Göcek', 36.755, 28.94),
        'afyon': ('Afyon', 38.757, 30.538), 'sapanca': ('Sapanca', 40.691, 30.267), 'santorini': ('Santorini', 36.416, 25.432),
        'mikonos': ('Mikonos', 37.446, 25.329), 'mykonos': ('Mikonos', 37.446, 25.329), 'rodos': ('Rodos', 36.434, 28.218),
        'sakiz adasi': ('Sakız Adası', 38.368, 26.136), 'sakiz': ('Sakız Adası', 38.368, 26.136), 'midilli': ('Midilli', 39.107, 26.555)}
OZEL_ULKE = {'Girne': 'KKTC', 'Lefkoşa': 'KKTC', 'Gazimağusa': 'KKTC', 'Bali': 'ID', 'Santorini': 'GR', 'Mikonos': 'GR', 'Rodos': 'GR',
             'Sakız Adası': 'GR', 'Midilli': 'GR'}
# Google dosyasında bu noktaların yakınındaki durak, ilçe yerine bilinen adıyla yazılır (km)
GEZI_YERI = {'kapadokya': 10, 'uludag': 8, 'uzungol': 5, 'ayder': 5, 'abant': 5, 'salda': 8, 'olimpos': 6, 'oludeniz': 4, 'bozcaada': 6, 'gokceada': 14,
             'alacati': 3, 'agva': 4, 'side': 4, 'kalkan': 3, 'gocek': 4, 'santorini': 12, 'mikonos': 9}
TR_ADLI = {'athens': 'Atina', 'rome': 'Roma', 'london': 'Londra', 'vienna': 'Viyana', 'thessaloniki': 'Selanik', 'cologne': 'Köln',
           'munich': 'Münih', 'venice': 'Venedik', 'florence': 'Floransa', 'milan': 'Milano', 'prague': 'Prag', 'budapest': 'Budapeşte',
           'sarajevo': 'Saraybosna', 'belgrade': 'Belgrad', 'sofia': 'Sofya', 'bucharest': 'Bükreş', 'skopje': 'Üsküp', 'tbilisi': 'Tiflis',
           'batumi': 'Batum', 'baku': 'Bakü', 'moscow': 'Moskova', 'cairo': 'Kahire', 'warsaw': 'Varşova', 'copenhagen': 'Kopenhag',
           'brussels': 'Brüksel', 'geneva': 'Cenevre', 'zurich': 'Zürih', 'lisbon': 'Lizbon', 'barcelona': 'Barselona', 'beijing': 'Pekin',
           'tirana': 'Tiran', 'mecca': 'Mekke', 'medina': 'Medine', 'dublin': 'Dublin', 'new york city': 'New York', 'krakow': 'Krakov',
           'pristina': 'Priştine', 'singapore': 'Singapur', 'naples': 'Napoli'}
ULKELER = {'TR': 'Türkiye', 'KKTC': 'Kuzey Kıbrıs', 'CY': 'Kıbrıs', 'GR': 'Yunanistan', 'BG': 'Bulgaristan', 'GE': 'Gürcistan', 'AZ': 'Azerbaycan',
           'DE': 'Almanya', 'FR': 'Fransa', 'IT': 'İtalya', 'ES': 'İspanya', 'PT': 'Portekiz', 'GB': 'İngiltere', 'IE': 'İrlanda',
           'NL': 'Hollanda', 'BE': 'Belçika', 'AT': 'Avusturya', 'CH': 'İsviçre', 'HU': 'Macaristan', 'CZ': 'Çekya', 'PL': 'Polonya',
           'RO': 'Romanya', 'RS': 'Sırbistan', 'BA': 'Bosna Hersek', 'ME': 'Karadağ', 'MK': 'Kuzey Makedonya', 'AL': 'Arnavutluk',
           'XK': 'Kosova', 'HR': 'Hırvatistan', 'SI': 'Slovenya', 'SK': 'Slovakya', 'US': 'ABD', 'CA': 'Kanada', 'AE': 'BAE', 'SA': 'Suudi Arabistan',
           'QA': 'Katar', 'EG': 'Mısır', 'MA': 'Fas', 'TN': 'Tunus', 'JP': 'Japonya', 'KR': 'Güney Kore', 'CN': 'Çin', 'TH': 'Tayland',
           'ID': 'Endonezya', 'SG': 'Singapur', 'MY': 'Malezya', 'IN': 'Hindistan', 'RU': 'Rusya', 'UA': 'Ukrayna', 'DK': 'Danimarka',
           'SE': 'İsveç', 'NO': 'Norveç', 'FI': 'Finlandiya', 'IR': 'İran', 'IQ': 'Irak', 'AU': 'Avustralya', 'BR': 'Brezilya', 'KZ': 'Kazakistan',
           'UZ': 'Özbekistan', 'JO': 'Ürdün', 'LB': 'Lübnan', 'MV': 'Maldivler', 'VN': 'Vietnam', 'MX': 'Meksika'}


class Yerler:
    def __init__(self):
        with gzip.open(VERI/'yerler.json.gz', 'rt', encoding='utf-8') as f: self.y = json.load(f)
        self.ad, self.il = {}, {}
        for i, y in enumerate(self.y):
            for a in y[7]: self.ad.setdefault(a, []).append(i)
            if y[3] == 'TR' and y[5] >= 3: self.il[y[4]] = y[0]

    def _sira(self, i):
        y = self.y[i]
        if y[3] == 'TR': return ({4: 5, 3: 5, 2: 3, 1: 2, 0: 2}[y[5]], y[6])
        return (4 if y[6] > 500000 or y[5] == 4 else 1, y[6])

    def _kayit(self, i, ad=None):
        y = self.y[i]
        yerel = y[0] if y[3] == 'TR' else TR_ADLI.get(y[0].lower(), TR_ADLI.get(sade(y[0]), y[0]))
        ulke = ULKELER.get(y[3], y[3])
        bolge = self.il.get(y[4], ulke) if y[3] == 'TR' else ulke
        return {'ad': ad or yerel, 'konum': [y[1], y[2]], 'ulke': ulke, 'bolge': bolge}

    def bul(self, metin):
        """Yazılan adı bulur; 'Kaş, Antalya' ve 'Roma, İtalya' da olur. Dönen: (kayıt ya da None, öneriler)"""
        parca = [p.strip() for p in re.split(r'[,(/)]', metin) if p.strip()]
        if not parca: return None, []
        a, ek = sade(parca[0]), sade(parca[1]) if len(parca) > 1 else ''
        if a in OZEL and not ek or a in OZEL and ek in map(sade, ULKELER.values()):
            ad, la, lo = OZEL[a]; u = ULKELER.get(OZEL_ULKE.get(ad, 'TR'), 'Türkiye')
            return {'ad': ad, 'konum': [la, lo], 'ulke': u, 'bolge': u}, []
        aday = self.ad.get(a, [])
        if ek:
            uygun = [i for i in aday if ek in (sade(ULKELER.get(self.y[i][3], '')), self.y[i][3].lower(), sade(self.il.get(self.y[i][4], '')))]
            if not uygun and a in OZEL: return self.bul(parca[0])
            aday = uygun
        if aday:
            i = max(aday, key=self._sira)
            return self._kayit(i, parca[0][0].upper().replace('I', 'I')+parca[0][1:] if self.y[i][3] != 'TR' else None), []
        havuz = [k for k, v in self.ad.items() if any(self.y[i][3] == 'TR' and self.y[i][5] >= 2 or self.y[i][6] > 300000 for i in v)]
        yakin = difflib.get_close_matches(a, havuz + list(OZEL), n=3, cutoff=.72)
        return None, [OZEL[k][0] if k in OZEL else self._kayit(max(self.ad[k], key=self._sira))['ad'] for k in yakin]

    def adlandir(self, nokta):
        """Koordinata en yakın bilinen şehir ya da ilçe. Ev adresi hiçbir zaman dönmez."""
        for a, r in GEZI_YERI.items():
            ad, la, lo = OZEL[a]
            if uzaklik(nokta, (la, lo)) < r:
                u = ULKELER[OZEL_ULKE.get(ad, 'TR')]; return {'ad': ad, 'konum': [la, lo], 'ulke': u, 'bolge': u}
        en, puan = None, 1e9
        for i, y in enumerate(self.y):
            if abs(y[1]-nokta[0]) > 1.2 or abs((y[2]-nokta[1]+180) % 360-180) > 2: continue
            d = uzaklik(nokta, y[1:3])
            if y[3] == 'TR' and y[5] < 2 and d > 6: continue
            genis = 32 if y[6] > 4e6 else 20 if y[6] > 1e6 else 13 if y[5] >= 3 or y[3] != 'TR' and y[6] > 2e5 else 0
            p = max(0, d-genis)
            if p == 0: p = -genis + d/100      # şehrin içi: büyük şehir kazanır
            if p < puan: en, puan = i, p
        if en is None:
            en = min(range(len(self.y)), key=lambda i: uzaklik(nokta, self.y[i][1:3]))
        return self._kayit(en)


# ---------- Karayolu ----------
class Yollar:

    # Haritada olmayan İstanbul-İzmir otoyolu ve 1915 Çanakkale köprüsü (yaklaşık)
    EK = [[(29.47, 40.8), (29.515, 40.755), (29.52, 40.69), (29.33, 40.5), (29.05, 40.27), (28.85, 40.22), (28.45, 40.1), (28.15, 39.95),
           (27.95, 39.65), (27.85, 39.3), (27.83, 38.92), (27.5, 38.65), (27.22, 38.47)], [(26.78, 40.45), (26.64, 40.34), (26.72, 40.32)]]

    def __init__(self):
        with gzip.open(VERI/'yollar.json.gz', 'rt') as f: hat = json.load(f)
        for c in self.EK:                                  # 1 km aralıkla doldurulur ki öbür yollara bağlansın
            d = []
            for (x0, y0), (x1, y1) in zip(c, c[1:]):
                n = max(1, int(uzaklik((y0, x0), (y1, x1))/2)); d += [(x0+(x1-x0)*i/n, y0+(y1-y0)*i/n) for i in range(n)]
            hat.append(d+[c[-1]])
        self.g, self.kutu = {}, {}
        def n(x, y): return (round(y, 2), round(x, 2))
        def bag(a, b, d):
            self.g.setdefault(a, {})[b] = min(d, self.g.get(a, {}).get(b, 1e9)); self.g.setdefault(b, {})[a] = self.g[a][b]
        for c in hat:
            k = [n(*p) for p in c]
            for a, b in zip(k, k[1:]):
                if a != b: bag(a, b, uzaklik(a, b))
        for p in self.g: self.kutu.setdefault((int(p[0]*4), int(p[1]*4)), []).append(p)
        uc = [p for p, v in self.g.items() if len(v) == 1]     # kopuk uçları 4 km içindeki yola bağla
        for c in self.EK: uc += [n(*p) for p in c]
        for p in uc:
            yakin = sorted((uzaklik(p, q), q) for q in self._cevre(p) if q != p and q not in self.g.get(p, {}))[:3]
            for d, q in yakin:
                if d < 4: bag(p, q, d)

    def _cevre(self, p, r=1):
        a, b = int(p[0]*4), int(p[1]*4)
        return [q for i in range(a-r, a+r+1) for j in range(b-r, b+r+1) for q in self.kutu.get((i, j), [])]

    def bul(self, a, b):
        duz = uzaklik(a, b)
        def giris(p):
            return sorted((uzaklik(p, q), q) for q in self._cevre(p, 2))[:12]
        ga, gb = giris(a), giris(b)
        if not ga or not gb or ga[0][0] > 45 or gb[0][0] > 45: return None
        hedef = {q: d for d, q in gb}
        mes, once, kuyruk = {}, {}, []
        for d, q in ga: mes[q] = d*1.4; heapq.heappush(kuyruk, (mes[q]+uzaklik(q, b), q))
        en, son = 1e9, None; bitti = set()
        while kuyruk:
            f, p = heapq.heappop(kuyruk)
            if f >= en or f > duz*2.2+60: break
            if p in bitti: continue
            bitti.add(p)
            if p in hedef and mes[p]+hedef[p]*1.4 < en: en, son = mes[p]+hedef[p]*1.4, p
            for q, d in self.g[p].items():
                m = mes[p]+d
                if m < mes.get(q, 1e9): mes[q] = m; once[q] = p; heapq.heappush(kuyruk, (m+uzaklik(q, b), q))
        if son is None: return None
        yol = [son]
        while yol[-1] in once: yol.append(once[yol[-1]])
        return [tuple(a)] + yol[::-1] + [tuple(b)]


def kavis(a, b, oran, n=48):
    """İki nokta arasında hafif yay (uçak, gemi, tren ve yolu bulunamayan kara gezisi)."""
    dlo = (b[1]-a[1]+180) % 360-180; k = math.cos(math.radians((a[0]+b[0])/2)); out = []
    for i in range(n+1):
        t = i/n; h = oran*4*t*(1-t)
        out.append((max(-80, min(80, a[0]+(b[0]-a[0])*t+abs(dlo)*k*h)), a[1]+dlo*t-(b[0]-a[0])*h*(1 if dlo >= 0 else -1)*.6))
    return out


def rota(a, b, arac, yollar):
    duz = uzaklik(a, b)
    if arac == 'uçak': return kavis(a, b, .16), duz
    if arac == 'gemi': return kavis(a, b, .1), duz*1.15
    if arac == 'tren': return kavis(a, b, .05), duz*1.25
    y = yollar.bul(a, b)
    if y and uzunluk(y) < max(duz*2, duz+60): return y, uzunluk(y)*1.06
    return kavis(a, b, .06), duz*1.3


# ---------- Google dosyası ----------
def zaman(s):
    if s is None: return None
    if str(s).isdigit(): return dt.datetime.fromtimestamp(int(s)/(1000 if len(str(s)) > 11 else 1), dt.timezone.utc)
    s = re.sub(r'(\.\d{1,6})\d*', lambda m: m.group(1).ljust(7, '0'), str(s)).replace('Z', '+00:00')
    t = dt.datetime.fromisoformat(s)
    return t if t.tzinfo else t.replace(tzinfo=dt.timezone.utc)


def konum(v):
    if isinstance(v, dict):
        if 'latitudeE7' in v: return v['latitudeE7']/1e7, v['longitudeE7']/1e7
        v = v.get('latLng') or v.get('LatLng') or v.get('point')
    if not v: return None
    s = re.findall(r'-?\d+(?:\.\d+)?', str(v))
    if len(s) < 2: return None
    p = float(s[0]), float(s[1])
    return p if abs(p[0]) <= 90 and abs(p[1]) <= 180 and p != (0, 0) else None


TIP = [('fly', 'uçak'), ('bus', 'otobüs'), ('train', 'tren'), ('tram', 'tren'), ('subway', 'tren'), ('ferry', 'gemi'), ('boat', 'gemi'), ('sail', 'gemi')]


def dosya_oku(yol):
    with open(yol, encoding='utf-8-sig') as f:
        try: v = json.load(f)
        except ValueError: dur(4, 'DOSYA_BOZUK: dosya yarım inmiş ya da Google dosyası değil. Yeniden dışa aktarılmalı.')
    ziyaret, hareket, nokta = [], [], []
    bolum = v if isinstance(v, list) else v.get('semanticSegments')
    if bolum is None and 'timelineObjects' in v:
        for o in v['timelineObjects']:
            z, h = o.get('placeVisit'), o.get('activitySegment')
            d = (z or h or {}).get('duration', {})
            t0, t1 = (zaman(d.get(k+'Timestamp') or d.get(k+'TimestampMs')) for k in ('start', 'end'))
            if not t0 or not t1: continue
            if z and konum(z.get('location', {})): ziyaret.append((t0, t1, konum(z['location'])))
            if h and konum(h.get('startLocation', {})) and konum(h.get('endLocation', {})):
                hareket.append((t0, t1, konum(h['startLocation']), konum(h['endLocation']), h.get('activityType', ''), float(h.get('distance') or 0)/1000))
        bolum = []
    if bolum is None: dur(4, 'DOSYA_TANINMADI: bu dosya Google Zaman Çizelgesi dosyası değil (Timeline.json ya da location-history.json beklenir).')
    for s in bolum:
        try:
            t0, t1 = zaman(s.get('startTime')), zaman(s.get('endTime'))
            if not t0 or not t1: continue
            if 'visit' in s:
                p = konum((s['visit'].get('topCandidate') or {}).get('placeLocation'))
                if p: ziyaret.append((t0, t1, p))
            if 'activity' in s:
                h = s['activity']; a, b = konum(h.get('start')), konum(h.get('end'))
                if a and b: hareket.append((t0, t1, a, b, str((h.get('topCandidate') or {}).get('type', '')), float(h.get('distanceMeters') or 0)/1000))
            for p in s.get('timelinePath') or []:
                k = konum(p.get('point'))
                if not k: continue
                t = zaman(p['time']) if p.get('time') else t0+dt.timedelta(minutes=float(p.get('durationMinutesOffsetFromStartTime') or 0))
                nokta.append((t, k))
        except (ValueError, TypeError, KeyError, AttributeError): continue
    return sorted(ziyaret, key=lambda x: x[0]), sorted(hareket, key=lambda x: x[0]), sorted(nokta, key=lambda x: x[0])


def nokta_duraklari(nokta):
    """Ziyaret kaydı olmayan dosyada 3 saatten uzun, 15 km içinde kalınan yerler."""
    out, i = [], 0
    while i < len(nokta):
        j = i
        while j+1 < len(nokta) and uzaklik(nokta[i][1], nokta[j+1][1]) < 15: j += 1
        son = nokta[j][0]
        if (son-nokta[i][0]).total_seconds() >= 3*3600:       # en uzun hareketsiz kalınan nokta
            m = max(range(i, j), key=lambda q: nokta[q+1][0]-nokta[q][0]); out.append((nokta[i][0], son, nokta[m][1]))
        i = j+1
    return out


def gezileri_cikar(yol, yil, esik):
    ziyaret, hareket, nokta = dosya_oku(yol)
    hepsi = [t for z in ziyaret for t in z[:1]] + [n[0] for n in nokta]+[h[0] for h in hareket]
    yilda = lambda t: t.year == yil
    ziyaret = [z for z in ziyaret if yilda(z[0]) or yilda(z[1])]
    hareket = [h for h in hareket if yilda(h[0])]; nokta = [n for n in nokta if yilda(n[0])]
    aylar = sorted({t.month for t in hepsi if yilda(t)})
    if not aylar:
        yillar = sorted({t.year for t in hepsi})
        dur(3, f'VERI_YOK: dosyada {yil} kaydı yok. ' + (f'Kayıt olan yıllar: {", ".join(map(str, yillar))}. ' if yillar else 'Dosya boş. ')
            + 'Gezi uydurma; kullanıcıdan gittiği şehirleri sırayla iste ve "liste" yoluna geç.')
    durak = [z for z in ziyaret if (z[1]-z[0]).total_seconds() >= 90*60]
    if len(durak) < 2: durak = sorted(durak+nokta_duraklari(nokta), key=lambda x: x[0])
    if len(durak) < 2 and hareket:
        durak = [(hareket[0][0], hareket[0][0], hareket[0][2])]+[(h[1], h[1], h[3]) for h in hareket]
    Y = Yerler(); yollar = None; gezi = []; once = None; bellek = {}

    def ad(p):
        k = (round(p[0], 2), round(p[1], 2))
        if k not in bellek: bellek[k] = Y.adlandir(p)
        return bellek[k]
    secili = []
    for z in durak:
        y = ad(z[2])
        if secili and (secili[-1][3]['ad'] == y['ad'] or uzaklik(secili[-1][2], z[2]) < esik):
            secili[-1][1] = max(secili[-1][1], z[1]); continue
        secili.append([z[0], z[1], z[2], y])
    # Aktarma: iki uçuş arasında 6 saatten kısa duraklama gezi sayılmaz.
    def ucus(t0, t1): return any('fly' in h[4].lower() and h[1] > t0 and h[0] < t1 for h in hareket)
    i = 1
    while i < len(secili)-1:
        a, b, c = secili[i-1:i+2]
        if (b[1]-b[0]).total_seconds() < 6*3600 and ucus(a[1], b[0]) and ucus(b[1], c[0]): secili.pop(i)
        else: i += 1
    for a, b in zip(secili, secili[1:]):
        if a[3]['ad'] == b[3]['ad']: continue
        pa, pb = a[3]['konum'], b[3]['konum']; duz = uzaklik(pa, pb)
        if duz < 5: continue
        t0, t1 = a[1], b[0]
        ara = [h for h in hareket if h[1] > t0 and h[0] < t1]
        saat = max(.1, (t1-t0).total_seconds()/3600)
        ucak = any('fly' in h[4].lower() and uzaklik(h[2], h[3]) > 120 for h in ara) or (not ara and duz > 500 and duz/saat > 160)
        iz = []
        if ucak: arac = 'uçak'
        else:
            en = max(ara, key=lambda h: h[5] or uzaklik(h[2], h[3]), default=None); arac = 'araba'
            for k, v in TIP:
                if en and k in en[4].lower(): arac = v; break
            for t, p in nokta:                       # kayıtlı yol; evin ve şehir içinin izi atılır
                if t0 <= t <= t1 and uzaklik(p, a[2]) > 8 and uzaklik(p, b[2]) > 8 and uzaklik(p, pa) > 8 and uzaklik(p, pb) > 8:
                    if iz and uzaklik(p, iz[-1][1])/max(.02, (t-iz[-1][0]).total_seconds()/3600) > 320: continue
                    iz.append((t, p))
        tam = [pa]+[p for _, p in iz]+[pb]
        kayitli = len(iz) >= 5 and max(uzaklik(p, q) for p, q in zip(tam, tam[1:])) < max(60, duz*.35) and uzunluk(tam) < duz*2.5+40
        if kayitli: cizgi, km = tam, uzunluk(tam)
        else:
            yollar = yollar or (Yollar() if arac in ('araba', 'otobüs') else None)
            cizgi, km = rota(pa, pb, arac, yollar)
        olcum = sum(h[5] for h in ara if h[5] > 1)
        if arac != 'uçak' and duz*.95 <= olcum <= km*1.6: km = olcum
        gezi.append({'tarih': b[0].strftime('%Y-%m-%d'), 'nereden': a[3], 'nereye': b[3], 'arac': arac, 'km': round(km, 1),
                     'yol': [[round(p[0], 2), round(p[1], 2)] for p in cizgi]})
    if not gezi:
        dur(3, f'GEZI_YOK: {yil} kaydı var ama {esik:.0f} km\'den uzak gezi bulunmadı (kayıtlı aylar: {", ".join(AYLAR[m-1] for m in aylar)}). '
               'Gezi uydurma; kullanıcıya söyle, isterse şehirleri kendi yazsın.')
    eksik = [AYLAR[m-1] for m in range(1, 13) if m not in aylar]
    return gezi, eksik


# ---------- Tablo ----------
def tablo(gezi, kaynak, eksik=()):
    print(f'{"#":>3}  {"Tarih":<11}{"Nereden":<24}{"Nereye":<24}{"Araç":<8}{"km":>7}')
    def g(y): return y['ad'] if y['bolge'] in ('Türkiye', y['ad']) else f"{y['ad']} ({y['bolge']})"
    for i, z in enumerate(gezi, 1):
        t = z.get('tarih') or ''
        ay = AYLAR[int(t[5:7])-1] if re.match(r'\d{4}-\d{2}', t) else t
        if len(t) >= 10: ay = f'{int(t[8:10])} {ay}'
        print(f'{i:>3}  {ay:<11}{g(z["nereden"]):<24}{g(z["nereye"]):<24}{z["arac"]:<8}{sayi(z["km"]):>7}')
    s = ozet(gezi)
    print(f'\nTOPLAM: {len(gezi)} yolculuk, {s["sehir"]} şehir, {s["ulke"]} ülke, yaklaşık {sayi(s["km"])} km')
    print('Kilometreler: ' + ('Google kaydından, kaydı eksik yolculukta karayolu tahmini.' if kaynak == 'dosya' else 'şehirler arası karayolu tahmini, uçakta kuş uçuşu.'))
    if eksik: print('Dosyada hiç kayıt olmayan aylar: ' + ', '.join(eksik) + '. Kullanıcıya söyle, o aylarda gezisi varsa eklesin.')


def ozet(gezi):
    yer = {(z[k]['ad'], z[k]['ulke']) for z in gezi for k in ('nereden', 'nereye')}
    return {'km': sum(z['km'] for z in gezi), 'sehir': len(yer), 'ulke': len({u for _, u in yer})}


def liste_hazirla(v):
    Y = Yerler(); sorun = []; gezi = []; yollar = None
    ham = v.get('geziler') or []
    if not ham: dur(2, 'LISTE_BOS: gezi.json içinde "geziler" yok. Kullanıcıdan şehirleri iste.')
    for i, z in enumerate(ham, 1):
        uc = []
        for k in ('nereden', 'nereye'):
            deger = z.get(k) or (ham[i-2].get('nereye') if k == 'nereden' and i > 1 else None)
            if isinstance(deger, dict) and deger.get('konum'):
                uc.append({'ad': deger['ad'], 'konum': deger['konum'], 'ulke': deger.get('ulke', 'Türkiye'), 'bolge': deger.get('bolge', deger.get('ulke', 'Türkiye'))}); continue
            if not deger: sorun.append(f'{i}. gezide "{k}" boş'); uc.append(None); continue
            z[k] = deger; y, oneri = Y.bul(str(deger)); uc.append(y)
            if not y: sorun.append(f'BULUNAMADI: "{deger}"' + (f' (şu mu: {", ".join(dict.fromkeys(oneri))}?)' if oneri else '') )
        arac = arac_adi(z.get('arac'))
        if not arac: sorun.append(f'{i}. gezide araç anlaşılmadı: "{z.get("arac")}" (araba, otobüs, uçak, tren, gemi)')
        if None in uc or not arac: continue
        if uzaklik(uc[0]['konum'], uc[1]['konum']) < 1: sorun.append(f'{i}. gezide başlangıç ve varış aynı: {uc[0]["ad"]}'); continue
        if arac in ('araba', 'otobüs') and yollar is None: yollar = Yollar()
        cizgi, km = rota(uc[0]['konum'], uc[1]['konum'], arac, yollar)
        gezi.append({'tarih': str(z.get('tarih') or ''), 'nereden': uc[0], 'nereye': uc[1], 'arac': arac, 'km': round(float(z.get('km') or km), 1),
                     'yol': [[round(p[0], 3), round(p[1], 3)] for p in cizgi]})
    if sorun: dur(2, 'DUZELT (kullanıcıya sor, tahmin etme):\n- ' + '\n- '.join(dict.fromkeys(sorun)))
    return gezi


# ---------- Çizim ----------
def merc(p): return p[1]/360+.5, .5-math.log(math.tan(math.pi/4+math.radians(max(-84, min(84, p[0])))/2))/(2*math.pi)


class Sahne:
    def __init__(self, v):
        import numpy as np
        self.v, self.g = v, v['geziler']
        self.toplam = ozet(self.g)
        kayma, onceki = 0, None; self.yol = []
        for z in self.g:                                   # 180. boylamı aşan yolculukta harita kopmasın
            c = []
            for p in z['yol']:
                x, y = merc(p); x += kayma
                if onceki is not None:
                    while x-onceki > .5: x -= 1; kayma -= 1
                    while x-onceki < -.5: x += 1; kayma += 1
                onceki = x; c.append((x, y))
            a = np.array(c); d = np.r_[0, np.cumsum(np.hypot(*np.diff(a, axis=0).T))]
            d = d/d[-1] if d[-1] else np.linspace(0, 1, len(a))
            n = max(24, min(160, len(a)*2)); t = np.linspace(0, 1, n)
            self.yol.append(np.c_[np.interp(t, d, a[:, 0]), np.interp(t, d, a[:, 1])])
        n = len(self.g)
        ham = np.array([max(.5, z['km'])**.33 for z in self.g]); top = min(24, max(4.5, 2.1*n if n < 8 else 10+.45*n))
        sure = np.maximum(ham/ham.sum()*top, .45)
        self.giris, self.cikis = 1.3, 4.2
        self.bas = self.giris+np.r_[0, np.cumsum(sure+.12)[:-1]]; self.son = self.bas+sure
        self.sure = float(self.son[-1]+self.cikis); self.kare = int(self.sure*FPS)
        self.renk = [tuple(int(c*255) for c in colorsys.hls_to_rgb(h, .62+.16*max(0, 1-abs(h-.69)/.13), 1)) for h in ((.53+i*.381966) % 1 for i in range(n))]   # mor ve lacivert açılır
        self.km0 = np.r_[0, np.cumsum([z['km'] for z in self.g])]
        hepsi = np.vstack(self.yol); self.genel = self._kadraj(hepsi, .012)
        hedef = []
        for k in range(self.kare):
            t = k/FPS; i = self._sira(t+.25)
            if t < .55 or t > self.son[-1]+.35: hedef.append(self.genel)
            else: hedef.append(self._kadraj(self.yol[i], max(.0125, min(self.genel[2]*.34, .14))))
        h = np.array([(a, b, math.log(c)) for a, b, c in hedef]); s = .3*FPS
        cek = np.exp(-.5*(np.arange(-int(3*s), int(3*s)+1)/s)**2); cek /= cek.sum(); r = len(cek)//2
        self.kam = np.stack([np.convolve(np.pad(h[:, j], r, mode='edge'), cek, 'valid') for j in range(3)], 1)
        self.kam[:, 2] = np.exp(self.kam[:, 2])
        # Yer etiketleri: ilk varış anıyla
        self.yer = {}
        for i, z in enumerate(self.g):
            for uc, k, an in ((0, 'nereden', self.bas[i]), (-1, 'nereye', self.son[i])):
                self.yer.setdefault((z[k]['ad'], z[k]['ulke']), [self.yol[i][uc], an, i])

    def _sira(self, t):
        import numpy as np
        return int(min(len(self.g)-1, max(0, np.searchsorted(self.bas, t, 'right')-1)))

    def _kadraj(self, p, enaz):
        """merkez ve kare genişliği; rota, başlığın altında ve düğmelerin solunda kalır."""
        x0, y0 = p.min(0); x1, y1 = p.max(0)
        g = max(enaz, (x1-x0)*EN/760, (y1-y0)*EN/820)
        g = min(g, .98)
        return (x0+x1)/2+g*20/EN, (y0+y1)/2+g*(960-915)/EN, g


_S = {}


def katmanlar():
    """Uydu görüntüsü (NASA Blue Marble) ve küçültülmüş kopyaları."""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    out = []
    for ad, kutu in (('dunya', (-180, -90, 180, 90)), ('avrupa', (-12, 34, 48, 62)), ('turkiye', (19, 33, 47, 44))):
        im = Image.open(VERI/(ad+'.jpg')).convert('RGB'); basamak = []
        while True:
            basamak.append(im)
            if im.width < 1400: break
            im = im.reduce(2)
        out.append((kutu, basamak))
    return out


def zemin(kam):
    """Kameranın gördüğü uydu görüntüsü; enlem bantlarıyla Mercator'a çevrilir."""
    import numpy as np
    from PIL import Image
    cx, cy, g = kam; sol, ust = cx-g/2, cy-g*BOY/EN/2; olcek = EN/g
    def enlem(py): return math.degrees(2*math.atan(math.exp((.5-min(.995, max(.005, ust+py/olcek)))*2*math.pi))-math.pi/2)
    kare = Image.new('RGB', (EN, BOY), (8, 20, 44)); plan = []
    for (b, s, d, k), basamak in _S['kat']:
        y0, y1 = max(0, math.ceil((merc((k, 0))[1]-ust)*olcek)), min(BOY, math.floor((merc((max(-58, s), 0))[1]-ust)*olcek))
        for w in range(math.floor(sol), math.floor(sol+g)+1):
            x0, x1 = max(0, math.ceil((b/360+.5+w-sol)*olcek)), min(EN, math.floor((d/360+.5+w-sol)*olcek)+(d == 180))
            x1 = min(EN, x1)
            if x1 <= x0 or y1 <= y0: continue
            if (x0, y0, x1, y1) == (0, 0, EN, BOY): plan = []
            plan.append((x0, y0, x1, y1, w, b, s, d, k, basamak))
    for x0, y0, x1, y1, w, b, s, d, k, basamak in plan:
        oran = basamak[0].width/(d-b)*(g*360/EN); m = 0
        while oran > 1.6 and m < len(basamak)-1: oran /= 2; m += 1
        S = basamak[m]; W, H = S.size; ag = []
        def u(px): return min(W-.5, max(.5, ((sol+px/olcek-w-.5)*360-b)/(d-b)*W))
        def v(py): return min(H-.5, max(.5, (k-enlem(py))/(k-s)*H))
        for y in range(y0, y1, 32):
            z = min(y1, y+32); ag.append(((0, y-y0, x1-x0, z-y0), (u(x0), v(y), u(x0), v(z), u(x1), v(z), u(x1), v(y))))
        parca = S.transform((x1-x0, y1-y0), Image.MESH, ag, Image.BILINEAR); maske = None
        if d-b == 360 and (y0 > 0 or y1 < BOY):            # dünya görünümünde kutuplar zemine erir
            ys = np.arange(y0, y1); f = np.ones(len(ys))
            if y0 > 0: f *= np.clip((ys-y0)/170, 0, 1)
            if y1 < BOY: f *= np.clip((y1-ys)/170, 0, 1)
            maske = Image.fromarray(np.broadcast_to((f*f*(3-2*f)*255).astype(np.uint8)[:, None], (y1-y0, x1-x0)).copy())
        kare.paste(parca, (x0, y0), maske)
    return kare


ARAC_SEKLI = {  # üstten görünüş, burun yukarı; (renk mi, köşeler)
    'uçak': [(0, [(0, -50), (6, -38), (7, -14), (48, 14), (48, 23), (7, 9), (5, 34), (18, 44), (18, 50), (0, 45), (-18, 50), (-18, 44), (-5, 34), (-7, 9), (-48, 23), (-48, 14), (-7, -14), (-6, -38)])],
    'araba': [(0, [(-13, -34), (13, -34), (19, -26), (20, 28), (14, 35), (-14, 35), (-20, 28), (-19, -26)]), (1, [(-14, -14), (14, -14), (12, -1), (-12, -1)]), (1, [(-12, 17), (12, 17), (14, 26), (-14, 26)])],
    'otobüs': [(0, [(-17, -48), (17, -48), (20, -43), (20, 46), (16, 50), (-16, 50), (-20, 46), (-20, -43)]), (1, [(-15, -42), (15, -42), (15, -32), (-15, -32)]), (1, [(-11, -18), (11, -18), (11, 2), (-11, 2)]), (1, [(-11, 14), (11, 14), (11, 34), (-11, 34)])],
    'tren': [(0, [(-8, -52), (8, -52), (16, -38), (16, 50), (-16, 50), (-16, -38)]), (1, [(-9, -38), (9, -38), (11, -27), (-11, -27)]), (1, [(-16, 2), (16, 2), (16, 6), (-16, 6)])],
    'gemi': [(0, [(0, -50), (14, -24), (17, 8), (13, 44), (-13, 44), (-17, 8), (-14, -24)]), (1, [(-9, -8), (9, -8), (9, 30), (-9, 30)])]}


def arac_resmi(arac, renk):
    from PIL import Image, ImageDraw, ImageFilter
    im = Image.new('RGBA', (560, 560), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for r, k in ARAC_SEKLI[arac]:
        d.polygon([(280+x*4, 280+y*4) for x, y in k], fill=(tuple(int(c*.45) for c in renk) if r else (255, 255, 255))+(255,))
    golge = Image.new('RGBA', im.size, (0, 0, 0, 0)); golge.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(14)).point(lambda a: int(a*.75)))
    golge.alpha_composite(im); return golge


def yazi(boy, kalin):
    from PIL import ImageFont
    k = ('f', boy, kalin)
    if k not in _S:
        f = ImageFont.truetype(str(VERI/'Montserrat.ttf'), boy); f.set_variation_by_axes([kalin]); _S[k] = f
    return _S[k]


def yaz(d, xy, t, boy, kalin=700, renk=(255, 255, 255, 255), dayanak='mm', kenar=0):
    a = renk[3]
    d.text(xy, t, font=yazi(boy, kalin), fill=renk, anchor=dayanak, stroke_width=kenar, stroke_fill=(6, 12, 22, int(a*.85)))


def sigdir(t, boy, kalin, en):
    while boy > 18 and yazi(boy, kalin).getlength(t) > en: boy -= 2
    return boy


def yumusak(t): t = max(0, min(1, t)); return t*t*(3-2*t)


def kare_ciz(s, k):
    import numpy as np
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
    t = k/FPS; cx, cy, g = s.kam[k]; olcek = EN/g
    def ekran(a): return np.c_[(a[:, 0]-cx)*olcek+EN/2, (a[:, 1]-cy)*olcek+BOY/2]
    im = ImageChops.multiply(zemin((cx, cy, g)), _S['isik'])
    U = 2; kat = Image.new('RGBA', (EN*U, BOY*U), (0, 0, 0, 0)); d = ImageDraw.Draw(kat)
    sol, ust, sag, alt = cx-g/2, cy-g*BOY/EN/2, cx+g/2, cy+g*BOY/EN/2
    ilk = math.floor(sol); son = math.floor(sag)                      # sınırlar
    for tur, kal, sf in (('ulke', 3, 120), ('il', 2, 62)):
        if tur == 'il' and g > .075: continue
        for c, kutu in _S['sinir'][tur]:
            for w in range(ilk, son+1):
                if kutu[2]+w < sol or kutu[0]+w > sag or kutu[3] < ust or kutu[1] > alt: continue
                e = ekran(c+np.array([w, 0]))*U
                d.line(e.ravel().tolist(), fill=(255, 255, 255, sf), width=kal)
    im = im.convert('RGBA'); im.alpha_composite(kat.reduce(U))
    kat = Image.new('RGBA', (EN*U, BOY*U), (0, 0, 0, 0)); d = ImageDraw.Draw(kat)
    bitis = t > s.son[-1]; i = s._sira(t); oran = yumusak((t-s.bas[i])/(s.son[i]-s.bas[i])) if t >= s.bas[i] else 0
    uc = None
    for j in range(i+1):
        r = s.renk[j]; p = s.yol[j]; aktif = j == i and not bitis
        if aktif:
            if oran <= 0: continue
            n = oran*(len(p)-1); m = int(n); q = p[m]+(p[min(m+1, len(p)-1)]-p[m])*(n-m); p = np.vstack([p[:m+1], q])
        e = ekran(p)*U; sf = 255 if aktif or bitis else 190; kal = 13 if aktif else 9
        if aktif: uc = e
        ps = e.ravel().tolist()
        d.line(ps, fill=(8, 14, 26, int(sf*.55)), width=kal+6, joint='curve'); d.line(ps, fill=r+(sf,), width=kal, joint='curve')
    kucuk = kat.reduce(U); hale = kucuk.reduce(4).filter(ImageFilter.GaussianBlur(5)).resize((EN, BOY), Image.BILINEAR)
    im.alpha_composite(hale); im.alpha_composite(kucuk); d = ImageDraw.Draw(im)
    if uc is not None and len(uc) > 1:
        x, y = uc[-1]/U; geri = uc[-min(len(uc), 7)]/U; aci = math.degrees(math.atan2(x-geri[0], geri[1]-y))
        arac = s.g[i]['arac']; a = (arac, i)
        if a not in _S: _S[a] = arac_resmi(arac, s.renk[i])
        b = int(150*(1-.15*(len(uc) < 4))); ic = _S[a].rotate(-aci, Image.BICUBIC).resize((b, b), Image.LANCZOS)
        im.alpha_composite(ic, (int(max(0, min(EN-b, x-b/2))), int(max(0, min(BOY-b, y-b/2)))))
    d = ImageDraw.Draw(im)
    # Yer adları: yeni varılan önce, çakışan ad yazılmaz
    dolu = [(0, 0, EN, 430), (0, 1395, EN, BOY)]; etiket = sorted(((an, ad, p) for (ad, _), (p, an, _) in s.yer.items() if an <= t+.01), reverse=True)
    varis = s.g[i]['nereye']['ad'] if not bitis else None
    etiket.sort(key=lambda x: x[1] not in (varis, s.g[i]['nereden']['ad']))
    yerler = [(*ekran(np.array([p]))[0], an, ad) for an, ad, p in etiket]; dolu += [(x-13, y-13, x+13, y+13) for x, y, _, _ in yerler]
    for x, y, an, ad in yerler:
        if not (20 < x < EN-20 and 300 < y < 1500): continue
        b = yumusak((t-an)/.3); r = 7+5*max(0, 1-(t-an)/.5)
        d.ellipse((x-r-3, y-r-3, x+r+3, y+r+3), fill=(8, 14, 26, int(200*b))); d.ellipse((x-r, y-r, x+r, y+r), fill=(255, 255, 255, int(255*b)))
        f = yazi(32, 700); w = f.getlength(ad)
        for bx, by in ((x+18, y-20), (x-18-w, y-20), (x-w/2, y-58), (x-w/2, y+18), (x+14, y+10), (x-14-w, y+10)):
            kutu = (bx-4, by, bx+w+4, by+40)
            if kutu[0] < 24 or kutu[2] > EN-24 or any(kutu[0] < q[2] and kutu[2] > q[0] and kutu[1] < q[3] and kutu[3] > q[1] for q in dolu): continue
            dolu.append(kutu); yaz(d, (bx, by+20), ad, 32, 700, (255, 255, 255, int(255*b)), 'lm', 4); break
    # Üst yazı
    km = s.km0[i]+s.g[i]['km']*oran if not bitis else s.km0[-1]
    buyuk = yumusak((t-s.son[-1]-.3)/.6) if bitis else 0
    d = ImageDraw.Draw(im); baslik = s.v.get('baslik') or f"{s.v.get('yil', '')} Gezilerim".strip()
    yaz(d, (EN/2, 232-22*buyuk), baslik, sigdir(baslik, 46, 600, 860), 600, (255, 255, 255, 235), kenar=3)
    metin = sayi(km); b1 = sigdir(metin+' km', int(112+18*buyuk), 800, 900)
    w1, w2 = yazi(b1, 800).getlength(metin), yazi(int(b1*.5), 700).getlength(' km'); x0 = EN/2-(w1+w2)/2
    yaz(d, (x0, 350), metin, b1, 800, dayanak='ls', kenar=5); yaz(d, (x0+w1, 350), ' km', int(b1*.5), 700, (255, 214, 102, 255), 'ls', 4)
    # Alt kart
    if t >= s.giris-.2 and not bitis:
        z = s.g[i]; b = yumusak((t-s.bas[i]+.2)/.25); ad = f"{z['nereden']['ad']}  →  {z['nereye']['ad']}"
        tr = z.get('tarih') or ''; ay = AYLAR[int(tr[5:7])-1] if re.match(r'\d{4}-\d{2}', tr) else tr
        boy = sigdir(ad.replace('→', '>'), 46, 700, 760); w = yazi(boy, 700).getlength(ad.replace('→', '>'))
        kart(im, (EN/2-w/2-46, 1408, EN/2+w/2+46, 1548), b, s.renk[i]); d = ImageDraw.Draw(im)
        alt_y = ' · '.join(x for x in (f'{i+1}/{len(s.g)}', ay, f'+{sayi(z["km"])} km') if x)
        ok_yaz(d, EN/2-w/2, 1457, z['nereden']['ad'], z['nereye']['ad'], boy, b, s.renk[i]); yaz(d, (EN/2, 1512), alt_y, 30, 600, (214, 224, 238, int(255*b)))
    if bitis:
        b = yumusak((t-s.son[-1]-.5)/.5); kart(im, (110, 1390, EN-110, 1550), b, (255, 214, 102)); d = ImageDraw.Draw(im)
        h = [(len(s.g), 'yolculuk'), (s.toplam['sehir'], 'şehir')]
        h.append((s.toplam['ulke'], 'ülke') if s.toplam['ulke'] > 1 else (sayi(max(z['km'] for z in s.g)), 'km en uzunu'))
        for n, (a, c) in enumerate(h):
            x = 110+(EN-220)*(n*2+1)/6
            yaz(d, (x, 1452), str(a), 62, 800, (255, 255, 255, int(255*b))); yaz(d, (x, 1510), c, 29, 600, (214, 224, 238, int(255*b)))
    yaz(d, (EN/2, 1590), 'Harita: NASA Blue Marble, Natural Earth, GeoNames', 17, 500, (255, 255, 255, 120), kenar=1)
    return im.convert('RGB')


def ok_yaz(d, x, y, a, b, boy, sf, renk):
    f = yazi(boy, 700); beyaz = (255, 255, 255, int(255*sf))
    yaz(d, (x, y), a, boy, 700, beyaz, 'lm'); x += f.getlength(a+'  '); w = f.getlength('>')
    d.line((x, y, x+w, y), fill=renk+(int(255*sf),), width=5); d.line((x+w-11, y-10, x+w, y, x+w-11, y+10), fill=renk+(int(255*sf),), width=5, joint='curve')
    yaz(d, (x+w+f.getlength('  '), y), b, boy, 700, beyaz, 'lm')


def kart(im, kutu, b, renk):
    from PIL import Image, ImageDraw
    x0, y0, x1, y1 = (int(v) for v in kutu); w, h = x1-x0, y1-y0
    k = Image.new('RGBA', (w*2, h*2), (0, 0, 0, 0)); d = ImageDraw.Draw(k)
    d.rounded_rectangle((0, 0, w*2-1, h*2-1), 56, fill=(9, 16, 30, int(205*b)), outline=renk+(int(150*b),), width=3)
    im.alpha_composite(k.reduce(2), (x0, y0))


def isci_baslat(v):
    import numpy as np
    _S['s'] = Sahne(v); _S['kat'] = katmanlar()
    with gzip.open(VERI/'sinirlar.json.gz', 'rt') as f: h = json.load(f)
    _S['sinir'] = {}
    for tur, c in h.items():
        c = [np.array([merc((y, x)) for x, y in k]) for k in c]
        _S['sinir'][tur] = [(k, (*k.min(0), *k.max(0))) for k in c]
    y = np.arange(BOY)[:, None, None]/BOY                    # yazı arkası koyulaşır, harita parlak kalır
    isik = (.86*(1-.62*np.clip((.235-y)/.16, 0, 1))*(1-.6*np.clip((y-.7)/.2, 0, 1)))
    from PIL import Image
    _S['isik'] = Image.fromarray(np.broadcast_to((isik*255).astype(np.uint8), (BOY, EN, 3)).copy())


def ffmpeg():
    p = shutil.which('ffmpeg')
    if p: return p
    try:
        import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError: dur(5, 'FFMPEG_YOK: önce şunu çalıştır: pip install imageio-ffmpeg')


def bolum_yap(a):
    yol, k0, k1, ff = a; gecici = str(yol)+'.yarim.mp4'
    p = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{EN}x{BOY}', '-r', str(FPS), '-i', '-', '-an',
                          '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-maxrate', '6500k', '-bufsize', '9M',
                          '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', gecici], stdin=subprocess.PIPE)
    for k in range(k0, k1): p.stdin.write(kare_ciz(_S['s'], k).tobytes())
    p.stdin.close()
    if p.wait(): raise RuntimeError('ffmpeg bölümü yazamadı')
    os.replace(gecici, yol); return yol


def video(yol, cikti, sinir):
    bas = time.time(); ham = Path(yol).read_text(encoding='utf-8'); v = json.loads(ham)
    if not v.get('geziler') or 'yol' not in v['geziler'][0]: dur(2, 'Önce "liste" ya da "dosya" komutu çalışmalı; video onun yazdığı hazir.json ile yapılır.')
    ff = ffmpeg(); s = Sahne(v); iz = hashlib.md5((ham+Path(__file__).read_text(encoding='utf-8')).encode()).hexdigest()[:8]
    K = Path(cikti).resolve().parent/f'.harita-{iz}'; K.mkdir(parents=True, exist_ok=True); B = 30
    bolum = [(K/f'{k:05d}.mp4', k, min(s.kare, k+B), ff) for k in range(0, s.kare, B)]
    kalan = [b for b in bolum if not b[0].exists()]
    n = max(1, min(os.cpu_count() or 1, 4)); print(f'{s.sure:.1f} saniyelik video, {len(bolum)-len(kalan)}/{len(bolum)} parça hazır.', flush=True)
    if kalan:
        with ProcessPoolExecutor(n, initializer=isci_baslat, initargs=(v,)) as h:
            bekle = []
            while kalan or bekle:
                while kalan and len(bekle) < n and time.time()-bas < sinir: bekle.append(h.submit(bolum_yap, kalan.pop(0)))
                if not bekle: break
                bekle.pop(0).result()
    hazir = sum(b[0].exists() for b in bolum)
    if hazir < len(bolum):
        print(f'DEVAM: {hazir}/{len(bolum)} parça hazır, video henüz bitmedi. Aynı komutu tekrar çalıştır.'); sys.exit(0)
    (K/'liste.txt').write_text(''.join(f"file '{b[0].name}'\n" for b in bolum), encoding='utf-8')
    subprocess.run([ff, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(K/'liste.txt'), '-c', 'copy', '-movflags', '+faststart', str(Path(cikti).resolve())], check=True)
    isci_baslat(v); from PIL import Image
    an = [k for k in (int((s.bas[0]+s.son[0])/2*FPS), int((s.bas[len(s.g)//2]+s.son[len(s.g)//2])/2*FPS), s.kare-20)]
    o = Image.new('RGB', (EN//2*3, BOY//2)); [o.paste(kare_ciz(_S['s'], k).reduce(2), (EN//2*j, 0)) for j, k in enumerate(an)]
    oy = Path(cikti).with_name(Path(cikti).stem+'-onizleme.jpg'); o.save(oy, quality=88); shutil.rmtree(K, ignore_errors=True)
    print(f'BITTI: {cikti} ({s.sure:.0f} sn, {Path(cikti).stat().st_size/1e6:.1f} MB, 1080x1920). Önizleme: {oy}')


def main():
    a = argparse.ArgumentParser(); k = a.add_subparsers(dest='is', required=True)
    p = k.add_parser('dosya'); p.add_argument('yol'); p.add_argument('--yil', type=int, default=2026); p.add_argument('--esik', type=float, default=50); p.add_argument('--baslik'); p.add_argument('--cikti', default='hazir.json')
    p = k.add_parser('liste'); p.add_argument('yol'); p.add_argument('--cikti', default='hazir.json')
    p = k.add_parser('video'); p.add_argument('yol'); p.add_argument('--cikti', default='gezi-haritam.mp4'); p.add_argument('--sure', type=float, default=90)
    a = a.parse_args()
    if a.__dict__['is'] == 'video': return video(a.yol, a.cikti, a.sure)
    eksik = ()
    if a.__dict__['is'] == 'dosya':
        gezi, eksik = gezileri_cikar(a.yol, a.yil, a.esik); v = {'yil': a.yil, 'baslik': a.baslik or f'{a.yil} Gezilerim'}
    else:
        h = json.loads(Path(a.yol).read_text(encoding='utf-8-sig')); gezi = liste_hazirla(h); yil = h.get('yil', 2026); v = {'yil': yil, 'baslik': h.get('baslik') or f'{yil} Gezilerim'}
    v['geziler'] = gezi; Path(a.cikti).write_text(json.dumps(v, ensure_ascii=False), encoding='utf-8')
    tablo(gezi, a.__dict__['is'], eksik); print(f'\nHazır: {a.cikti}. Tabloyu kullanıcıya göster, onay alınca: python harita.py video {a.cikti}')


if __name__ == '__main__': main()
