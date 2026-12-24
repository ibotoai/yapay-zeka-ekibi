# /// script
# requires-python = ">=3.10,<3.15"
# dependencies = [
#   "numpy>=1.26,<3",
#   "pillow>=10,<13",
#   "imageio-ffmpeg>=0.6,<1",
#   "playwright>=1.50,<2",
#   "certifi",
# ]
# ///
"""3D Sahne Ajanı: yazıyla kurulan 3B sahneyi hareketli bir MP4'e çevirir.

  uv run --script sahne.py kontrol                       parçaları indirir, Blender var mı bakar
  uv run --script sahne.py bak <klasör>                  sahneyi kurar, dört anın resmini verir
  uv run --script sahne.py yap <klasör>                  videoyu yapar (Blender'sız, hızlı yol)
  uv run --script sahne.py bak|yap <klasör> --motor blender   aynı sahneyi Blender ile çizer

Klasörde iki dosya olur: sahne.sculta (eşyalar) ve sahne.json (kamera, ışık, olaylar).
İki motor da aynı dosyaları kullanır; sahne bir kez kurulur.
"""
import argparse
import base64
import hashlib
import io
import json
import math
import os
import platform
import re
import shutil
import struct
import subprocess
import sys
import tarfile
import time
import urllib.request
import zipfile
from pathlib import Path

for _a in (sys.stdout, sys.stderr):
    try:
        _a.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

BURASI = Path(__file__).resolve().parent
SURUM = "0.4.7"
SCULTA = {
    ("Windows", "x86_64"): ("sculta-windows-x86_64.zip", "e3219806d314595138a8cba5ab9cbee6c8dc3f2d212ceaa5bbff75808eb30eea"),
    ("Darwin", "arm64"): ("sculta-macos-aarch64.tar.gz", "5dad2c36edd2341759995ee164d1462e0f54d67aeedbf73d1cc2a4467e7ae554"),
    ("Darwin", "x86_64"): ("sculta-macos-x86_64.tar.gz", "df10df3d161469af1540b35d14dcd3450871097845d17a4dda5904c4a93af9cc"),
    ("Linux", "x86_64"): ("sculta-linux-x86_64-musl.tar.gz", "6372c368ff2fd2c5525d400ef1746ea8765617c0c0f701809933027d6d107f29"),
    ("Linux", "arm64"): ("sculta-linux-aarch64-musl.tar.gz", "214a9b47ebfdcca1d7e2f16b012c8f73300663c81f85b783384d12f1ae4e532d"),
}
UC = "https://cdn.jsdelivr.net/npm/three@0.187.0/"
UC_DOSYA = {
    "build/three.module.js": "104f56145899722094556490d787aae0617cc2fc3382f31df02d724ea1aee341",
    "build/three.core.js": "613e370f76638fdef83926642bf256dc9615684922de1ce1f63a8583e5d78578",
    "examples/jsm/loaders/GLTFLoader.js": "532ac726e120039acbcd6cf54328c57acbf7b438176afaa6951257126d11bff1",
    "examples/jsm/utils/BufferGeometryUtils.js": "7bda2a8ba836b2bcf67cb938d4b9e1bb5d1b1bc616817103ed858c0b58296ce7",
    "examples/jsm/utils/SkeletonUtils.js": "b1632a703206c3d830de9fcbe515696770d04b71a15ee6b50afa6d2c3298c86f",
    "examples/jsm/environments/RoomEnvironment.js": "55f466192cc84298755a424c5e040345006b2ee1455589b3b54126c2ea4123f4",
    "examples/jsm/postprocessing/Pass.js": "444b409c235ead986893c472e720da1b779a56985c7d10b279c7944b52bd61c5",
}
BOYLAR = {"dikey": (1080, 1920), "yatay": (1920, 1080), "kare": (1080, 1080)}
HAREKET = ("savrul", "yaklas", "don", "sabit")
ISIK = ("gunduz", "sicak", "gece")
OLAY = ("dus", "buyu", "yuksel", "kay_sol", "kay_sag", "zipla", "don", "salin", "yan")
GIZLI = 1e-4


class Dur(Exception):
    """Kullanıcıya sade dille gösterilecek hata."""


# ---------------------------------------------------------------- indirme

def ev():
    for k in (os.environ.get("SAHNE_KLASOR"), Path.home() / ".sahne-ajani", Path.cwd() / ".sahne-ajani"):
        if not k:
            continue
        k = Path(k)
        try:
            k.mkdir(parents=True, exist_ok=True)
            d = k / ".yaz"
            d.write_text("1")
            d.unlink()
            return k
        except OSError:
            continue
    raise Dur("Bilgisayarda yazılabilir bir klasör bulamadım.")


def ozet(veri):
    return hashlib.sha256(veri).hexdigest()


def indir(adres, beklenen):
    import ssl
    import certifi
    ad = adres.rsplit("/", 1)[1]
    try:
        with urllib.request.urlopen(adres, timeout=90, context=ssl.create_default_context(cafile=certifi.where())) as r:
            veri = r.read()
    except Exception as e:
        raise Dur(f"{ad} indirilemedi ({e}). İnternet iznini ve bağlantıyı kontrol et.")
    if ozet(veri) != beklenen:
        raise Dur(f"{ad} beklenen dosya değil (eksik ya da değişmiş). Yeniden dene.")
    return veri


def sculta():
    m = platform.machine().lower()
    m = {"amd64": "x86_64", "aarch64": "arm64"}.get(m, m)
    if platform.system() == "Windows" and m == "arm64":
        m = "x86_64"
    if (platform.system(), m) not in SCULTA:
        raise Dur("Bu bilgisayar türü için 3B motoru yok.")
    ad, oz = SCULTA[(platform.system(), m)]
    exe = "sculta.exe" if platform.system() == "Windows" else "sculta"
    yol = ev() / f"sculta-{SURUM}" / exe
    if yol.exists():
        return yol
    print("İlk kullanım: 3B motoru indiriliyor (yaklaşık 4 MB)...", flush=True)
    veri = indir(f"https://github.com/wrong-nebula/sculta/releases/download/v{SURUM}/{ad}", oz)
    ic = None
    if ad.endswith(".zip"):
        with zipfile.ZipFile(io.BytesIO(veri)) as z:
            for n in z.namelist():
                if n.rsplit("/", 1)[-1] == exe:
                    ic = z.read(n)
    else:
        with tarfile.open(fileobj=io.BytesIO(veri)) as z:
            for n in z.getmembers():
                if n.isfile() and n.name.rsplit("/", 1)[-1] == exe:
                    ic = z.extractfile(n).read()
    if not ic:
        raise Dur("3B motorunun paketi beklenen biçimde değil.")
    yol.parent.mkdir(exist_ok=True)
    g = yol.with_suffix(".indi")
    g.write_bytes(ic)
    g.chmod(0o755)
    g.replace(yol)
    return yol


def uc():
    kok = ev() / "three-187"
    for d, oz in UC_DOSYA.items():
        y = kok / d
        if y.exists() and ozet(y.read_bytes()) == oz:
            continue
        if d.endswith("three.module.js"):
            print("İlk kullanım: çizim parçaları indiriliyor (yaklaşık 2 MB)...", flush=True)
        y.parent.mkdir(parents=True, exist_ok=True)
        y.write_bytes(indir(UC + d, oz))
    return kok


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def blender_bul():
    """BLENDER ortam değişkeni: Blender'ın yolu, ya da hiç aranmasın diye 'yok'."""
    if os.environ.get("BLENDER") == "yok":
        return None, None
    aday = [os.environ.get("BLENDER"), shutil.which("blender")]
    if platform.system() == "Windows":
        for k in (os.environ.get("ProgramFiles", r"C:\Program Files"), os.path.expandvars(r"%LOCALAPPDATA%\Programs")):
            aday += sorted(Path(k).glob("Blender Foundation/Blender*/blender.exe"),
                           key=lambda p: [int(x) for x in re.findall(r"\d+", p.parent.name)], reverse=True)
    elif platform.system() == "Darwin":
        aday += ["/Applications/Blender.app/Contents/MacOS/Blender", Path.home() / "Applications/Blender.app/Contents/MacOS/Blender"]
    else:
        aday += ["/snap/bin/blender", "/usr/bin/blender"]
    for a in aday:
        if a and Path(a).exists():
            try:
                r = subprocess.run([str(a), "--version"], capture_output=True, text=True, timeout=60)
            except (OSError, subprocess.TimeoutExpired):
                continue
            m = re.search(r"Blender (\d+)\.(\d+)", r.stdout or "")
            if m:
                return str(a), (int(m[1]), int(m[2]))
    return None, None


# ---------------------------------------------------------------- sahne

def kur(klasor):
    """sahne.sculta -> .sahne/sahne.glb; parça kutularını z yukarı eksende verir."""
    kaynak = klasor / "sahne.sculta"
    if not kaynak.is_file():
        raise Dur(f"{kaynak} yok. Önce eşyaları bu dosyaya yaz.")
    ara = klasor / ".sahne"
    ara.mkdir(exist_ok=True)
    glb = ara / "sahne.glb"
    r = subprocess.run([str(sculta()), "eval", "--scene", "--critique", "--json", "--smooth", "40", "--out", str(glb), str(kaynak)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode:
        raise Dur("Sahne kurulamadı, sahne.sculta'yı düzelt:\n" + (r.stderr.strip() or r.stdout.strip())[:1500])
    try:
        rapor = json.loads(r.stdout)
    except ValueError:
        rapor = {}
    b = glb.read_bytes()
    g = json.loads(b[20:20 + struct.unpack("<I", b[12:16])[0]])
    parca = {}
    for n in g["nodes"]:
        if "mesh" not in n:
            continue
        M = dugum_matris(n)
        k = []
        for p in g["meshes"][n["mesh"]]["primitives"]:
            a = g["accessors"][p["attributes"]["POSITION"]]
            for i in range(8):
                v = [a["max" if i >> e & 1 else "min"][e] for e in range(3)]
                x, y, z = (sum(M[s][c] * v[c] for c in range(3)) + M[s][3] for s in range(3))
                k.append((x, -z, y))
        if n["name"] in parca:
            raise Dur(f"İki parçanın adı aynı: {n['name']}. Adları farklı ver.")
        parca[n["name"]] = ([min(q[e] for q in k) for e in range(3)], [max(q[e] for q in k) for e in range(3)])
    deger = {x for c in rapor.get("lint", {}).get("contacts", []) if c["kind"] != "Disjoint" for x in (c["a"], c["b"])}
    havada = [p for p in parca if p not in deger] if len(parca) > 1 and "lint" in rapor else []
    return glb, parca, havada


def dugum_matris(n):
    if "matrix" in n:
        m = n["matrix"]
        return [[m[c * 4 + s] for c in range(4)] for s in range(4)]
    x, y, z, w = n.get("rotation", (0, 0, 0, 1))
    o = n.get("scale", (1, 1, 1))
    t = n.get("translation", (0, 0, 0))
    R = [[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
         [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
         [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]
    return [[R[s][c] * o[c] for c in range(3)] + [t[s]] for s in range(3)] + [[0, 0, 0, 1]]


def secili(adlar, parca, neden):
    if isinstance(adlar, str):
        adlar = [adlar]
    cik = []
    for a in adlar:
        u = [p for p in parca if p == a or re.fullmatch(re.escape(a) + r"_\d+", p)]
        if not u:
            kok = sorted({re.sub(r"_\d+$", "", p) for p in parca})
            raise Dur(f"{neden}: '{a}' adında parça yok. Olanlar: {', '.join(kok)}")
        cik += u
    return list(dict.fromkeys(cik))


def kutu(adlar, parca):
    return ([min(parca[a][0][e] for a in adlar) for e in range(3)], [max(parca[a][1][e] for a in adlar) for e in range(3)])


def sayi(s, ad, varsayilan, alt, ust):
    v = s.get(ad, varsayilan)
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not alt <= v <= ust:
        raise Dur(f"sahne.json: '{ad}' {alt} ile {ust} arasında bir sayı olmalı.")
    return v


def secenek(s, ad, liste):
    v = s.get(ad, liste[0])
    if v not in liste:
        raise Dur(f"sahne.json: '{ad}' şunlardan biri olmalı: {', '.join(liste)}")
    return v


def yay(p):
    return 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2


def yum(p):
    p = min(1, max(0, p))
    return p * p * (3 - 2 * p)


def olay_matris(o, t, piv, boy):
    """Bir olayın t anındaki dönüşümü (pivot çevresinde)."""
    import numpy as np
    p = (t - o["an"]) / o["sure"]
    d, s, rz, ry = [0, 0, 0], [1, 1, 1], 0, 0
    tur = o["tur"]
    if tur in ("dus", "buyu", "yuksel", "kay_sol", "kay_sag") and p <= 0:
        s = [GIZLI] * 3
    elif p < 1 or tur in ("don", "salin"):
        if tur == "dus":
            h = boy * 0.55
            if p < .55:
                d[2] = h * (1 - (p / .55) ** 2)
            else:
                q = (p - .55) / .45
                d[2] = h * .05 * 4 * q * (1 - q)
                e = .12 * math.exp(-7 * q) * math.cos(9 * q)
                s = [1 + e * .6, 1 + e * .6, 1 - e]
        elif tur == "buyu":
            s = [max(GIZLI, yay(p))] * 3
        elif tur == "yuksel":
            s = [1, 1, max(GIZLI, yay(p))]
        elif tur in ("kay_sol", "kay_sag"):
            d[0] = (-1 if tur == "kay_sol" else 1) * boy * .9 * (1 - p) ** 3.2
        elif tur == "zipla" and 0 < p < 1:
            d[2] = boy * .08 * 4 * p * (1 - p)
        elif tur == "don":
            rz = 360 * o["tur_sayisi"] * yum(p)
        elif tur == "salin" and p > 0:
            ry = 4 * math.sin(2 * math.pi * (t - o["an"]) / 1.8) * min(1, p * 3)
    a, b = math.radians(rz), math.radians(ry)
    R = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]]) @ \
        np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]])
    M = np.eye(4)
    M[:3, :3] = R * np.array(s)
    M[:3, 3] = np.array(piv) + d - M[:3, :3] @ np.array(piv)
    return M


def yon(yaw, pitch):
    a, b = math.radians(yaw), math.radians(pitch)
    return [math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b)]


def pay(kam, bak_, noktalar, fov, oran):
    """Noktaların ekranda kapladığı en büyük pay (1 = kenar)."""
    import numpy as np
    k, b = np.array(kam, float), np.array(bak_, float)
    f = (b - k) / np.linalg.norm(b - k)
    x = np.cross(f, [0, 0, 1])
    x /= np.linalg.norm(x)
    y = np.cross(x, f)
    q = np.array(noktalar) - k
    z = q @ f
    if (z <= 1e-6).any():
        return 1e9
    u = math.tan(math.radians(fov) / 2)
    return float(max((abs(q @ x) / z / u / oran).max(), (abs(q @ y) / z / u).max()))


def denetle(s):
    """sahne.json'un biçimi; null yazılan alan hiç yazılmamış sayılır."""
    def adlar(x):
        return isinstance(x, str) or isinstance(x, list) and all(isinstance(a, str) for a in x)

    def temiz(x):
        return {a: b for a, b in x.items() if b is not None}
    if not isinstance(s, dict):
        raise Dur("sahne.json { ile başlayan bir ayar listesi olmalı.")
    s = temiz(s)
    for ad in ("kamera", "ekran"):
        if not isinstance(s.get(ad, {}), dict):
            raise Dur(f"sahne.json: '{ad}' {{...}} biçiminde olmalı.")
    s["kamera"] = temiz(s.get("kamera", {}))
    ol = s.get("olaylar", [])
    if not isinstance(ol, list) or not all(isinstance(o, dict) for o in ol):
        raise Dur("sahne.json: 'olaylar' [{...}, {...}] biçiminde olmalı.")
    s["olaylar"] = [temiz(o) for o in ol]
    for ad, x in [("odak", s.get("odak", []))] + [("olaylar içindeki 'parca'", o.get("parca")) for o in s["olaylar"]]:
        if not adlar(x):
            raise Dur(f"sahne.json: {ad} parça adı ya da parça adları listesi olmalı.")
    return s


def hazirla(klasor):
    import numpy as np
    ay = klasor / "sahne.json"
    try:
        s = json.loads(ay.read_text(encoding="utf-8-sig")) if ay.is_file() else {}
    except ValueError as e:
        raise Dur(f"sahne.json okunamadı: {e}")
    s = denetle(s)
    glb, parca, havada = kur(klasor)
    w, h = BOYLAR[secenek(s, "boy", list(BOYLAR))]
    sure, fps = sayi(s, "sure", 5, 1, 20), 30
    n = round(sure * fps)
    odak = secili(s.get("odak") or list(parca), parca, "odak")
    a, b = kutu(odak, parca)
    ta, tb = kutu(list(parca), parca)
    merkez = [(x + y) / 2 for x, y in zip(a, b)]
    R = max(1e-6, math.dist(a, b) / 2)
    k = s.get("kamera", {})
    har = secenek(k, "hareket", HAREKET)
    yaw, pit = sayi(k, "yon", 12, -80, 80), sayi(k, "yukseklik", 14, -10, 80)
    fov, dolu = sayi(k, "mercek", 38, 15, 75), sayi(k, "doluluk", .82, .3, 1.6)
    kaydir = sayi(k, "kaydir", 0, -.5, .5)
    kose = [[(a, b)[i >> e & 1][e] for e in range(3)] for i in range(8)]
    d = yon(yaw, pit)
    alt, uzak = R * .3, R * 60
    for _ in range(50):
        o = (alt + uzak) / 2
        if pay([m + v * o for m, v in zip(merkez, d)], merkez, kose, fov, w / h) > dolu:
            alt = o
        else:
            uzak = o

    # Odağın ekrandaki yeri (dikeyde -1 alt, 1 üst); kaydir artı ise odak aşağı iner
    f_, g = [-v for v in d], [m + v * uzak for m, v in zip(merkez, d)]
    ust_yon = np.cross(np.cross(f_, [0, 0, 1]), f_)
    ust_yon /= np.linalg.norm(ust_yon)
    q = np.array(kose) - g
    dik = (q @ ust_yon) / (q @ np.array(f_)) / math.tan(math.radians(fov) / 2) - kaydir
    kay = [float(v) * kaydir * math.tan(math.radians(fov) / 2) * uzak for v in ust_yon]

    olaylar, vurus = [], []
    for i, o in enumerate(s.get("olaylar", [])):
        ad = f"olay {i + 1}"
        if not isinstance(o, dict) or "parca" not in o or "tur" not in o:
            raise Dur(f"sahne.json {ad}: 'parca' ve 'tur' gerekli.")
        o = dict(o, tur=secenek(o, "tur", OLAY), an=sayi(o, "an", 0, 0, sure))
        hazir = {"dus": .7, "buyu": .55, "yuksel": .6, "don": max(.5, sure - o["an"]), "yan": .35}.get(o["tur"], .8)
        o["sure"] = sayi(o, "sure", hazir, .1, 20)
        o["tur_sayisi"] = sayi(o, "tur_sayisi", 1, -10, 10)
        o["adlar"] = secili(o["parca"], parca, ad)
        olaylar.append(o)
        if o["tur"] == "dus":
            vurus.append(o["an"] + .55 * o["sure"])
    son_giris = max([o["an"] + o["sure"] for o in olaylar if o["tur"] not in ("don", "salin")] or [0])
    sahne_boy = min(tb[2] - ta[2], R * 3) or R

    dugum, isik = {}, {}
    for o in olaylar:
        p0, p1 = kutu(o["adlar"], parca)
        piv = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, p0[2]]
        for f in range(n + 1):
            t = f / fps
            if o["tur"] == "yan":
                q = round(yum((t - o["an"]) / o["sure"]), 4)
                for ad in o["adlar"]:
                    isik.setdefault(ad, []).append(q)
                continue
            M = olay_matris(o, t, piv, sahne_boy)
            for ad in o["adlar"]:
                L = dugum.setdefault(ad, [np.eye(4) for _ in range(n + 1)])
                L[f] = M @ L[f]
    for ad, l in isik.items():
        if len(l) != n + 1:
            raise Dur(f"sahne.json: '{ad}' için birden çok 'yan' olayı var, birini bırak.")

    kam, bak_ = [], []
    otur = min(2.2, sure * .6)
    for f in range(n + 1):
        t = f / fps
        q = t / sure
        e = 1 - (1 - min(1, t / otur)) ** 3.2
        y_, p_, u_, m_ = yaw, pit, uzak, list(merkez)
        if har == "savrul":
            y_ += -34 * (1 - e) + 5 * q
            p_ += (max(3, pit - 11) - pit) * (1 - e) if pit > 3 else 0
            u_ *= .7 + .3 * e - .04 * q
            m_[2] -= (merkez[2] - a[2]) * .45 * (1 - e)
        elif har == "yaklas":
            u_ *= 1.55 - .55 * e - .05 * q
            y_ += -8 * (1 - e) + 4 * q
        elif har == "don":
            y_ += -28 + 56 * yum(q)
        for v in vurus if s.get("sarsinti", True) else ():
            x = t - v
            if 0 <= x < .35:
                g = R * .012 * math.exp(-11 * x)
                m_[2] += g * math.cos(62 * x)
                m_[0] += g * .5 * math.sin(71 * x)
        m_ = [x + v * u_ / uzak for x, v in zip(m_, kay)]
        kam.append([round(m + v * u_, 5) for m, v in zip(m_, yon(y_, p_))])
        bak_.append([round(v, 5) for v in m_])

    ek, ekran = s.get("ekran"), None
    if ek:
        res = (klasor / ek.get("resim", "")).resolve()
        if not res.is_file():
            raise Dur(f"Ekrana konacak resim yok: {res}")
        ekran = {"parca": secili(ek.get("parca", "screen"), parca, "ekran"), "resim": str(res)}

    uyari = []
    if havada:
        uyari.append("Hiçbir şeye değmeyen parça (havada duruyor olabilir): " + ", ".join(havada[:12]))
    if len(parca) < 40:
        uyari.append(f"Sahne fakir: yalnız {len(parca)} parça var, iyi bir sahnede 80-150 olur. Ana eşyaya ayrıntı, arkaya dolu bir raf ya da panel, "
                     "yanlara küçük eşyalar ekle ve son karede görünsünler.")
    if dik.max() - dik.min() < .9:
        uyari.append(f"Odak ekran boyunun yalnız %{(dik.max() - dik.min()) * 50:.0f} kadarını kaplıyor; ana eşya küçük, çevresi boş kalır. "
                     "Eşyaları yan yana yerine öne arkaya ve üst üste diz, 'odak'a yalnız ana eşyayı ve yakınını yaz ya da 'doluluk'u artır.")
    elif 1 + dik.min() > .75 or 1 - dik.max() > .75:
        uyari.append("Ekranın " + ("altında" if dik.min() + dik.max() > 0 else "üstünde") + " geniş boşluk var; 'kaydir' ile odağı oraya doğru indir ya da çıkar.")
    gizli = {ad for o in olaylar if o["tur"] in ("dus", "buyu", "yuksel", "kay_sol", "kay_sag") for ad in o["adlar"]}
    if max(odak, key=lambda ad: math.dist(*parca[ad])) in gizli:
        uyari.append("İlk karede ana eşya yok; video boş sahneyle başlar. Ana eşya baştan yerinde olsun, küçükler sonra gelsin.")
    if son_giris > sure:
        uyari.append(f"Son olay {son_giris:.1f}. saniyede bitiyor, video {sure} saniye; yarım kalır.")
    bos = sure - max(son_giris, otur)
    if har != "don" and bos > 2.2 and not any(o["tur"] in ("don", "salin") for o in olaylar):
        uyari.append(f"Son {bos:.1f} saniyede hiçbir şey olmuyor; bir olay ekle ya da süreyi kısalt.")
    for f in (0, n // 6, n // 3, n):
        ic = [p for p, (x, y) in parca.items() if all(x[e] < kam[f][e] < y[e] for e in range(3))]
        if ic:
            uyari.append(f"Kamera {f / fps:.1f}. saniyede '{ic[0]}' parçasının içine giriyor olabilir; yönü değiştir.")
            break
    renk = s.get("renk", "#E9A679")
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", str(renk)):
        raise Dur("sahne.json: 'renk' #E9A679 gibi olmalı.")
    return {"w": w, "h": h, "fps": fps, "n": n, "sure": sure, "fov": fov, "kam": kam, "bak": bak_, "R": R, "uzak": uzak,
            "merkez": merkez, "taban": ta, "tavan": tb, "isik": secenek(s, "isik", ISIK), "renk": renk, "glb": str(glb),
            "dugum": {ad: [[round(float(v), 6) for v in M[:3].flatten()] for M in L] for ad, L in dugum.items()},
            "yan": isik, "ekran": ekran}, uyari, len(parca)


# ---------------------------------------------------------------- hızlı motor (tarayıcı)

def tarayici(p):
    ar = ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"]
    if platform.system() == "Windows":
        ar.append("--force_high_performance_gpu")
    if os.environ.get("SAHNE_KARTSIZ"):
        ar.append("--use-angle=swiftshader")
    for k in ("chrome", "msedge", None):
        try:
            return p.chromium.launch(channel=k, args=ar) if k else p.chromium.launch(args=ar)
        except Exception:
            continue
    print("Chrome ya da Edge bulunamadı, bir tarayıcı indiriliyor (yaklaşık 450 MB)...", flush=True)
    subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=False,
                   env={**os.environ, "PLAYWRIGHT_SKIP_BROWSER_GC": "1"})  # baska projelerin tarayicilarini silmesin
    try:
        return p.chromium.launch(args=ar)
    except Exception as e:
        raise Dur(f"Tarayıcı açılamadı: {str(e)[:200]}")


class Hizli:
    def __init__(self, isi):
        from playwright.sync_api import sync_playwright
        self.isi, self.kok, self.hata = isi, uc(), []
        self.p = sync_playwright().start()
        try:
            self.t = tarayici(self.p)
            self.s = self.t.new_page(viewport={"width": 400, "height": 400})
            self.s.on("pageerror", lambda e: self.hata.append(str(e)))
            self.s.on("console", lambda m: self.hata.append(m.text) if m.type == "error" else None)
            self.s.route("**/*", self._ver)
            self.s.goto("https://sahne.test/")
            try:
                self.s.wait_for_function("window.hazir||window.bozuk", timeout=90000)
            except Exception:
                raise Dur("Çizim başlamadı: " + "; ".join(self.hata)[:500])
            if self.s.evaluate("window.bozuk"):
                raise Dur("Çizim başlamadı: " + str(self.s.evaluate("window.bozuk"))[:500])
            self.kart = self.s.evaluate("window.kart")
        except BaseException:
            self.kapat()
            raise
        self.yavas = bool(re.search("swiftshader|llvmpipe|basic render|software", self.kart, re.I))

    def _ver(self, r):
        u = r.request.url.split("sahne.test", 1)[-1]
        if u == "/":
            return r.fulfill(body=(BURASI / "cizim.html").read_bytes(), content_type="text/html; charset=utf-8")
        if u == "/is.json":
            return r.fulfill(body=json.dumps(self.isi), content_type="application/json")
        if u == "/sahne.glb":
            return r.fulfill(body=Path(self.isi["glb"]).read_bytes(), content_type="model/gltf-binary")
        if u == "/ekran" and self.isi["ekran"]:
            from PIL import Image
            b = io.BytesIO()
            Image.open(self.isi["ekran"]["resim"]).convert("RGB").save(b, "PNG")
            return r.fulfill(body=b.getvalue(), content_type="image/png")
        d = u.removeprefix("/three/")
        if d in UC_DOSYA:
            return r.fulfill(body=(self.kok / d).read_bytes(), content_type="text/javascript")
        r.fulfill(status=404, body="")

    def kare(self, f, ornek):
        d = self.s.evaluate("([f,n])=>window.kare(f,n)", [f, ornek])
        if not d:
            raise Dur("Ekran kartı çizimi yarıda bıraktı; başka ağır program açıksa kapatıp yeniden dene.")
        return base64.b64decode(d.split(",", 1)[1])

    def kapat(self):
        for ad, is_ in (("t", "close"), ("p", "stop")):
            try:
                getattr(getattr(self, ad), is_)()
            except Exception:
                pass


# ---------------------------------------------------------------- Blender motoru

def blender_ciz(isi, kareler, yuzde, ornek, yer):
    yol, sur = blender_bul()
    if not yol:
        raise Dur("BLENDER_YOK: Blender kurulu değil. Kullanıcıya kurayım mı diye sor ya da --motor hizli kullan.")
    if sur < (4, 2):
        raise Dur(f"Blender {sur[0]}.{sur[1]} eski; 4.2 ya da yenisi gerekiyor.")
    yer.mkdir(parents=True, exist_ok=True)
    d = yer / "is.json"
    d.write_text(json.dumps(dict(isi, kareler=kareler, yuzde=yuzde, ornek=ornek, yer=str(yer))), encoding="utf-8")
    p = subprocess.Popen([yol, "-b", "--factory-startup", "--python-exit-code", "7", "-P", str(BURASI / "blender_ciz.py"), "--", str(d)],
                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
    son, sureler, bas = [], [], time.time()
    try:
        for s in p.stdout:
            son = (son + [s.rstrip()])[-25:]
            if s.startswith("CIHAZ"):
                print("Blender çizim birimi:", s.split(None, 1)[1].strip(), flush=True)
            if s.startswith("KARE"):
                sureler.append(float(s.split()[2]))
                i = len(sureler)
                if len(kareler) > 5 and (i == 3 or i % 30 == 0):
                    print(f"  {i}/{len(kareler)} kare, kalan yaklaşık {(time.time() - bas) / i * (len(kareler) - i) / 60:.1f} dk", flush=True)
        kod = p.wait()
    except BaseException:
        p.kill()
        raise
    if kod or any(not (yer / f"k{f:04d}.png").exists() for f in kareler):
        raise Dur("Blender çizimi bitiremedi:\n" + "\n".join(son[-8:]))
    return sureler


# ---------------------------------------------------------------- çıktı

class Kayit:
    def __init__(self, yol, w, h, fps):
        self.yol, self.g = yol, yol.with_name(yol.stem + ".yarim.mp4")
        self.p = subprocess.Popen([ffmpeg(), "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-i", "-",
                                   "-vf", f"scale={w}:{h}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p",
                                   "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-colorspace", "bt709", "-color_primaries", "bt709",
                                   "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", str(self.g)],
                                  stdin=subprocess.PIPE)

    def yaz(self, b):
        try:
            self.p.stdin.write(b)
        except OSError:
            raise Dur("Video dosyası yazılamadı; diskte yer var mı bak.")

    def bitir(self):
        self.p.stdin.close()
        if self.p.wait():
            raise Dur("Video dosyası yazılamadı.")
        self.g.replace(self.yol)

    def birak(self):
        self.p.kill()
        self.p.wait()
        self.g.unlink(missing_ok=True)


def tablo(kareler, yol):
    from PIL import Image
    r = [Image.open(io.BytesIO(b)).convert("RGB") for b in kareler]
    if r[0].width > 600:
        r = [x.resize((x.width // 2, x.height // 2), Image.LANCZOS) for x in r]
    w, h = r[0].size
    s = 2 if w > h else len(r)
    c = Image.new("RGB", (s * (w + 8), math.ceil(len(r) / s) * (h + 8)), "white")
    for i, x in enumerate(r):
        c.paste(x, (i % s * (w + 8), i // s * (h + 8)))
    c.save(yol)


def yeni_ad(klasor):
    i, y = 1, klasor / "sahne.mp4"
    while y.exists():
        i += 1
        y = klasor / f"sahne-{i}.mp4"
    return y


def anlar(n):
    return [0, n // 4, n // 2, n - 1]


def bak(a, klasor):
    isi, uyari, adet = hazirla(klasor)
    k = isi["n"]
    if a.motor == "blender":
        f, yer = k * 2 // 3, klasor / ".sahne" / "blender-bak"
        t = blender_ciz(isi, [f], 50, 48, yer)
        yol = klasor / "kontrol-blender.png"
        shutil.copyfile(yer / f"k{f:04d}.png", yol)
        print(f"Bu kare {t[0]:.0f} sn sürdü (yarım boy, ilk kare hep yavaştır).")
    else:
        yol = klasor / "kontrol.png"
        m = Hizli(dict(isi, w=isi["w"] // 2, h=isi["h"] // 2))
        try:
            tablo([m.kare(f, 16 if m.yavas else 32) for f in anlar(k)], yol)
            if m.yavas:
                print("Not: ekran kartı kullanılamıyor, video yavaş çıkacak.")
        finally:
            m.kapat()
        print("Resimdeki anlar:", ", ".join(f"{f / isi['fps']:.1f} sn" for f in anlar(k)))
    print(f"Sahne kuruldu: {adet} parça, {isi['sure']} saniye, {isi['w']}x{isi['h']}.")
    for u in uyari:
        print("UYARI:", u)
    print("Aç ve bak:", yol)


def blender_video(a, klasor, isi):
    """Kareleri çizer; aynı sahne yarıda kaldıysa kaldığı yerden sürer."""
    im = ozet((json.dumps(isi, sort_keys=True) + a.kalite).encode() + Path(isi["glb"]).read_bytes()
              + (Path(isi["ekran"]["resim"]).read_bytes() if isi["ekran"] else b""))[:12]
    yer = klasor / ".sahne" / f"blender-{im}"
    eksik = [f for f in range(isi["n"]) if not (yer / f"k{f:04d}.png").exists()]
    if eksik:
        blender_ciz(isi, eksik, *{"hizli": (67, 48), "tam": (100, 96)}[a.kalite], yer)
    for f in range(isi["n"]):
        yield (yer / f"k{f:04d}.png").read_bytes()


def hizli_video(a, isi):
    m = Hizli(isi)
    try:
        m.kare(0, 4)
        t = time.time()
        m.kare(0, 8)
        t = (time.time() - t) / 8
        # Zayıf bilgisayarda süreyi makul tut: en çok ~12 dakikalık çizim hedeflenir
        ornek = max(12, min(64 if a.kalite == "tam" else 32, int(720 / isi["n"] / t)))
        print(f"Tahmini süre en çok {max(.2, t * ornek * isi['n'] / 60):.1f} dakika (kare başına {ornek} geçiş).", flush=True)
        for f in range(isi["n"]):
            yield m.kare(f, ornek)
    finally:
        m.kapat()


def yap(a, klasor):
    isi, uyari, _ = hazirla(klasor)
    for u in uyari:
        print("UYARI:", u)
    cik, n, bas, secilen = yeni_ad(klasor), isi["n"], time.time(), {}
    k = None
    kaynak = blender_video(a, klasor, isi) if a.motor == "blender" else hizli_video(a, isi)
    try:
        for f, b in enumerate(kaynak):
            k = k or Kayit(cik, isi["w"], isi["h"], isi["fps"])
            k.yaz(b)
            if f in anlar(n):
                secilen[f] = b
            if a.motor == "hizli" and f and f % 60 == 0:
                print(f"  {f}/{n} kare", flush=True)
        k.bitir()
    except BaseException:
        if k:
            k.birak()
        raise
    finally:
        kaynak.close()
    tablo([secilen[f] for f in anlar(n)], klasor / "kontrol-video.png")
    print(f"Video hazır ({time.time() - bas:.0f} sn sürdü, sessiz): {cik}")
    print("Aç ve bak:", klasor / "kontrol-video.png")


def kontrol():
    sculta()
    uc()
    if subprocess.run([ffmpeg(), "-version"], capture_output=True).returncode:
        raise Dur("Video motoru açılmadı.")
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        tarayici(p).close()
    print("Sahne motoru hazır (Blender'sız yol).")
    y, s = blender_bul()
    if not y:
        print("Blender: kurulu değil")
    else:
        print(f"Blender: kurulu, {s[0]}.{s[1]}" + ("" if s >= (4, 2) else " (eski, 4.2 gerekiyor)"))


def main():
    ap = argparse.ArgumentParser(description="3D Sahne Ajanı", formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("komut", choices=("kontrol", "bak", "yap", "dil"))
    ap.add_argument("klasor", nargs="?")
    ap.add_argument("--motor", choices=("hizli", "blender"), default="hizli")
    ap.add_argument("--kalite", choices=("hizli", "tam"), default="tam")
    a = ap.parse_args()
    try:
        if a.komut == "kontrol":
            return kontrol()
        if a.komut == "dil":
            print(subprocess.run([str(sculta()), "spec"] + (["--topic", a.klasor] if a.klasor else []),
                                 capture_output=True, text=True, encoding="utf-8").stdout)
            return
        if not a.klasor or not Path(a.klasor).is_dir():
            raise Dur("Sahne klasörünün yolunu ver.")
        (bak if a.komut == "bak" else yap)(a, Path(a.klasor).resolve())
    except Dur as e:
        print(f"HATA: {e}", file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
