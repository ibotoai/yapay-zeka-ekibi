# /// script
# requires-python = ">=3.10,<3.15"
# dependencies = [
#   "numpy>=1.26,<3",
#   "pillow>=10,<13",
#   "imageio-ffmpeg>=0.6,<1",
#   "playwright>=1.50,<2",
#   "edge-tts>=7.2,<8",
#   "certifi",
# ]
# ///
"""Kasaba Ajanı: "Bu kasabada..." hikayesini seslendirir, 3B blok kasabada canlandırır, MP4 yapar.

  uv run --script kasaba.py kontrol               parçaları indirir, her şey hazır mı bakar
  uv run --script kasaba.py ses <klasör>          sözleri seslendirir, süreleri ve kelime anlarını yazar
  uv run --script kasaba.py bak <klasör>          her plandan üç kareyi tek resme koyar, uyarıları yazar
  uv run --script kasaba.py bak <klasör> --plan 3 yalnız 3. plan, altı kare, daha büyük
  uv run --script kasaba.py yap <klasör>          videoyu yapar

Klasörde iki dosya olur: hikaye.json (sözler, ses, müzik) ve sahneler.js (her sözün sahnesi).
"""
import argparse
import asyncio
import base64
import hashlib
import io
import json
import math
import os
import platform
import re
import subprocess
import sys
import time
import urllib.request
import wave
from pathlib import Path

for _a in (sys.stdout, sys.stderr):
    try:
        _a.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

BURASI = Path(__file__).resolve().parent
FPS, SR, W, H = 30, 44100, 1080, 1920
UC = "https://cdn.jsdelivr.net/npm/three@0.187.0/"
UC_DOSYA = {
    "build/three.module.js": "104f56145899722094556490d787aae0617cc2fc3382f31df02d724ea1aee341",
    "build/three.core.js": "613e370f76638fdef83926642bf256dc9615684922de1ce1f63a8583e5d78578",
    "examples/jsm/environments/RoomEnvironment.js": "55f466192cc84298755a424c5e040345006b2ee1455589b3b54126c2ea4123f4",
}
YAZI = "https://cdn.jsdelivr.net/npm/@fontsource/montserrat@5.3.1/files/"
YAZI_DOSYA = {
    "montserrat-latin-800-normal.woff2": "ba826fb84c2e961578adf3a08b5778b87905d4443445d1d56d84f9f157d5ea4b",
    "montserrat-latin-ext-800-normal.woff2": "59f6ebeb71a14c64edc538eba78a010c1c9ef680a66a559ec3cf4b0d12db1a8b",
}
SESLER = {"ahmet": "tr-TR-AhmetNeural", "emel": "tr-TR-EmelNeural", "brian": "en-US-BrianMultilingualNeural",
          "andrew": "en-US-AndrewMultilingualNeural", "ava": "en-US-AvaMultilingualNeural", "emma": "en-US-EmmaMultilingualNeural"}
MUZIK = ("neseli", "gizemli", "yok")
EFEKT = ("vuh", "pat", "pop", "boing", "ding", "dramatik", "adim", "supriz", "alkis", "uzgun")
PIPER = "https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/"


class Dur(Exception):
    """Kullanıcıya sade dille gösterilecek hata."""


# ---------------------------------------------------------------- indirme

def ev():
    for k in (os.environ.get("KASABA_KLASOR"), Path.home() / ".kasaba-ajani", Path.cwd() / ".kasaba-ajani"):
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


def indir(adres, yer, beklenen=None):
    """Dosya yoksa ya da bozuksa indirir; beklenen verilirse içeriğin özeti tutmalı."""
    if yer.exists() and (not beklenen or hashlib.sha256(yer.read_bytes()).hexdigest() == beklenen):
        return yer
    import ssl
    import certifi
    ad = adres.rsplit("/", 1)[1]
    try:
        with urllib.request.urlopen(adres, timeout=120, context=ssl.create_default_context(cafile=certifi.where())) as r:
            veri = r.read()
    except Exception as e:
        raise Dur(f"{ad} indirilemedi ({e}). İnternet iznini ve bağlantıyı kontrol et.")
    if beklenen and hashlib.sha256(veri).hexdigest() != beklenen:
        raise Dur(f"{ad} beklenen dosya değil (eksik ya da değişmiş). Yeniden dene.")
    yer.parent.mkdir(parents=True, exist_ok=True)
    g = yer.with_name(yer.name + ".indi")
    g.write_bytes(veri)
    g.replace(yer)
    return yer


def parcalar():
    kok = ev()
    for d, oz in UC_DOSYA.items():
        indir(UC + d, kok / "three-187" / d, oz)
    for d, oz in YAZI_DOSYA.items():
        indir(YAZI + d, kok / "yazi" / d, oz)
    return kok


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


# ---------------------------------------------------------------- hikaye

def oku(klasor):
    y = klasor / "hikaye.json"
    if not y.is_file():
        raise Dur(f"{y} yok. Önce hikayeyi bu dosyaya yaz.")
    try:
        h = json.loads(y.read_text(encoding="utf-8-sig"))
    except ValueError as e:
        raise Dur(f"hikaye.json okunamadı: {e}")
    if not isinstance(h, dict) or not isinstance(h.get("planlar"), list) or not h["planlar"]:
        raise Dur('hikaye.json: "planlar": [{"soz": "..."}] gerekli.')
    for i, p in enumerate(h["planlar"], 1):
        if not isinstance(p, dict) or not isinstance(p.get("soz"), str) or not re.search(r"\w", p["soz"]):
            raise Dur(f"hikaye.json plan {i}: 'soz' boş olamaz.")
        b = p.get("bekle", 0)
        if isinstance(b, bool) or not isinstance(b, (int, float)) or not 0 <= b <= 5:
            raise Dur(f"hikaye.json plan {i}: 'bekle' 0 ile 5 saniye arasında olmalı.")
    if h.setdefault("ses", "ahmet") not in SESLER:
        raise Dur("hikaye.json: 'ses' şunlardan biri olmalı: " + ", ".join(SESLER))
    if h.setdefault("muzik", "neseli") not in MUZIK:
        raise Dur("hikaye.json: 'muzik' şunlardan biri olmalı: " + ", ".join(MUZIK))
    if isinstance(h.setdefault("hiz", 15), bool) or not isinstance(h["hiz"], (int, float)) or not -30 <= h["hiz"] <= 60:
        raise Dur("hikaye.json: 'hiz' -30 ile 60 arasında bir sayı olmalı (15 = yüzde 15 hızlı).")
    if not isinstance(h.setdefault("kural", ""), str):
        raise Dur("hikaye.json: 'kural' tabelaya yazılacak kısa cümle olmalı.")
    if h.setdefault("isik", "gunduz") not in ("gunduz", "aksam", "gece"):
        raise Dur("hikaye.json: 'isik' gunduz, aksam ya da gece olmalı.")
    return h


def hikaye_uyari(h, toplam):
    u, soz = [], [p["soz"] for p in h["planlar"]]
    if not soz[0].lower().startswith("bu kasabada"):
        u.append('ilk söz "Bu kasabada" ile başlamıyor; türü tanıtan cümle bu')
    if not h["kural"]:
        u.append("'kural' boş, tabelada yazı çıkmaz")
    elif len(h["kural"]) > 42:
        u.append("'kural' uzun, tabelada küçük kalır; 5-6 kelimeye indir")
    for i, s in enumerate(soz, 1):
        if len(s.split()) > 14:
            u.append(f"plan {i}: söz {len(s.split())} kelime, ikiye böl (en çok 14)")
    if not 15 <= toplam <= 50:
        u.append(f"video {toplam:.0f} saniye; 20-40 arası iyi")
    return u


# ---------------------------------------------------------------- ses

def coz(yol):
    import numpy as np
    r = subprocess.run([ffmpeg(), "-v", "error", "-i", str(yol), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True)
    if r.returncode or not r.stdout:
        raise Dur(f"Ses dosyası açılamadı: {yol.name}")
    return np.frombuffer(r.stdout, np.float32).copy()


async def _edge(soz, ses, hiz, yol):
    import edge_tts
    k, b = [], b""
    async for p in edge_tts.Communicate(soz, ses, rate=f"{hiz:+.0f}%", boundary="WordBoundary").stream():
        if p["type"] == "audio":
            b += p["data"]
        elif p["type"] == "WordBoundary":
            k.append([p["offset"] / 1e7, (p["offset"] + p["duration"]) / 1e7, p["text"]])
    if not b:
        raise RuntimeError("ses gelmedi")
    yol.write_bytes(b)
    return k


def piper(sozler, hiz, yollar):
    """Yedek ses: bilgisayarda çalışır, internet servisi istemez."""
    kok = ev() / "piper"
    print("Ses servisi cevap vermedi, bilgisayarda çalışan yedek sese geçiyorum (ilk seferde ~65 MB iner)...", flush=True)
    m = indir(PIPER + "tr_TR-dfki-medium.onnx", kok / "tr_TR-dfki-medium.onnx", "2a1eeca0c95bbd0b941544c78f2e70403c12498f6f19a6b61c3f95aa2fed8e25")
    indir(PIPER + "tr_TR-dfki-medium.onnx.json", kok / "tr_TR-dfki-medium.onnx.json")
    for soz, yol in zip(sozler, yollar):
        r = subprocess.run([os.environ.get("UV") or "uv", "tool", "run", "--python", "3.12", "--from", "piper-tts>=1.5,<2", "piper", "-m", str(m), "-f", str(yol),
                            "--length-scale", f"{1 / (1 + hiz / 100):.2f}"], input=soz, capture_output=True, text=True, encoding="utf-8",
                           env={**os.environ, "UV_TOOL_DIR": str(kok / "uv")})
        if r.returncode or not yol.exists():
            raise Dur("Seslendirme yapılamadı; internet bağlantısını kontrol edip yeniden dene. " + r.stderr[-300:])


def payla(parca, a, b):
    """Kelime zamanı bilinmiyorsa süreyi harf sayısına göre paylaştırır."""
    ag = [len(re.sub(r"\W", "", k)) + 1.5 + (2 if re.search(r"[,.;:!?]$", k) else 0) for k in parca]
    t, cik = a, []
    for k, g in zip(parca, ag):
        s = (b - a) * g / sum(ag)
        cik.append({"k": k, "a": round(t, 3), "b": round(t + s * .92, 3)})
        t += s
    return cik


def seslendir(klasor, h):
    """Her söz ayrı seslendirilir ve saklanır; değişmeyen söz yeniden üretilmez."""
    import numpy as np
    yer = klasor / ".kasaba" / "ses"
    yer.mkdir(parents=True, exist_ok=True)
    isler = []
    for p in h["planlar"]:
        ad = hashlib.sha256(json.dumps([p["soz"], h["ses"], h["hiz"]]).encode()).hexdigest()[:16]
        isler.append((p["soz"], yer / f"{ad}.mp3", yer / f"{ad}.json", yer / f"{ad}.wav"))
    eksik = [i for i in isler if not (i[2].exists() and i[1].exists()) and not i[3].exists()]
    yedek = os.environ.get("KASABA_YEDEK_SES") == "1"
    if yedek:
        eksik = [i for i in isler if not i[3].exists()]
    for soz, mp3, js, _ in [] if yedek else eksik:
        for deneme in range(4):
            try:
                js.write_text(json.dumps(asyncio.run(_edge(soz, SESLER[h["ses"]], h["hiz"], mp3))), encoding="utf-8")
                break
            except PermissionError:
                raise Dur(f"{yer} klasörüne yazma izni yok. Komutu çalışma klasöründen çalıştır ya da yazma izni iste.")
            except Exception as e:
                hata = e
                time.sleep(1.5 * (deneme + 1))
        else:
            print("Not:", str(hata)[:160])
            yedek = True
            break
    if yedek:   # bir söz bile gelmediyse hepsi aynı yedek sesle okunur
        piper([i[0] for i in isler if not i[3].exists()], h["hiz"], [i[3] for i in isler if not i[3].exists()])
    yedek = yedek or any(i[3].exists() for i in isler)
    if yedek and any(not i[3].exists() for i in isler):
        k = [i for i in isler if not i[3].exists()]
        piper([i[0] for i in k], h["hiz"], [i[3] for i in k])
    sesler, bas = [], 0.0
    for p, (soz, mp3, js, wav) in zip(h["planlar"], isler):
        x = coz(wav if yedek else mp3)
        z = np.abs(x)
        n = SR // 100
        zarf = z[:len(z) // n * n].reshape(-1, n).max(1)
        dolu = np.flatnonzero(zarf > max(.012, zarf.max() * .03))
        a, b = max(0, dolu[0] / 100 - .04), min(len(x) / SR, dolu[-1] / 100 + .1)
        parca = [k for k in soz.split() if re.search(r"\w", k)]
        zaman = [] if yedek else json.loads(js.read_text(encoding="utf-8"))
        if len(zaman) == len(parca):
            kel = [{"k": k, "a": round(max(0, q[0] - a), 3), "b": round(max(.05, q[1] - a), 3)} for k, q in zip(parca, zaman)]
        else:
            kel = payla(parca, .04, b - a - .1)
        x = x[int(a * SR):int(b * SR)]
        x *= .11 / max(1e-4, float(np.sqrt((x[np.abs(x) > .01] ** 2).mean())))
        f = min(200, len(x) // 4)
        x[:f] *= np.linspace(0, 1, f)
        x[-f:] *= np.linspace(1, 0, f)
        sure = round((len(x) / SR + .1 + p.get("bekle", 0)) * FPS) / FPS
        if p is h["planlar"][-1]:
            sure += max(0, round((.9 - p.get("bekle", 0)) * FPS) / FPS)
        sesler.append((bas, x))
        p.update(kelimeler=kel, sure=round(sure, 4), bas=round(bas, 4))
        bas += sure
    return sesler, bas, yedek


# efekt ve müzik burada üretilir: indirilen, telifli ses yoktur

def _zarf(n, a, d):
    import numpy as np
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def _suz(x, f0, f1):
    import numpy as np
    F = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(F * np.exp(-((np.log2(np.maximum(f, 1) / math.sqrt(f0 * f1)) / (math.log2(f1 / f0) / 2 + .2)) ** 2)), len(x))


def tel(f, sure, parlak=.5, tohum=1):
    """Gitar teli gibi tınlayan nota (Karplus-Strong)."""
    import numpy as np
    p, n = max(2, round(SR / f)), int(sure * SR)
    b = np.random.default_rng(tohum).uniform(-1, 1, p)
    for _ in range(int(5 - 4 * parlak)):
        b = (b + np.roll(b, 1)) / 2
    tur, cik = math.ceil(n / p), []
    for _ in range(tur):
        cik.append(b)
        b = .5 * (b + np.roll(b, 1)) * .996
    return np.concatenate(cik)[:n] * np.minimum(1, np.arange(n)[::-1] / (SR * .05))


def efekt(ad, sure=None):
    import numpy as np
    r = np.random.default_rng(7)

    def t(s):
        return np.arange(int(s * SR)) / SR

    def nota(f, s, d):
        q = t(s)
        return (np.sin(2 * np.pi * f * q) + .35 * np.sin(4 * np.pi * f * q) + .12 * np.sin(6 * np.pi * f * q)) * _zarf(len(q), .004, d)
    if ad == "vuh":
        n = int((sure or .38) * SR)
        x, q = r.normal(size=n), np.linspace(0, 1, n)
        return (_suz(x, 300, 900) * (1 - q) + _suz(x, 900, 3200) * q) * np.sin(np.pi * q) ** 1.5 * 1.1
    if ad == "pat":
        n = int(.22 * SR)
        x = _suz(r.normal(size=n), 700, 4200) * _zarf(n, .0008, .022) * 2.4
        q = t(.22)
        return x + np.sin(2 * np.pi * (75 * q + 6 * (1 - np.exp(-q * 30)))) * _zarf(n, .001, .05) * .8
    if ad == "pop":
        q = t(.12)
        return np.sin(2 * np.pi * (320 * q + 2600 * q * q)) * _zarf(len(q), .003, .03) * .8
    if ad == "boing":
        q = t(.7)
        return np.sin(2 * np.pi * 170 * q + 5 * np.sin(2 * np.pi * 13 * q) * np.exp(-q * 4) + 60 * q * q) * _zarf(len(q), .004, .2) * .7
    if ad == "ding":
        return nota(1318, 1, .3) * .4 + nota(2637, 1, .2) * .15
    if ad == "supriz":
        x = np.zeros(int(.9 * SR))
        for i, f in enumerate((523, 659, 784, 1047)):
            y = nota(f, .5, .16) * .4
            x[int(i * .07 * SR):int(i * .07 * SR) + len(y)] += y
        return x
    if ad == "dramatik":
        x = np.zeros(int(1.7 * SR))
        for a, f, d in ((0, 98, .16), (.32, 77.8, .5)):
            q = t(1.2)
            y = sum(np.sin(2 * np.pi * f * k * q) / k for k in range(1, 9)) * _zarf(len(q), .008, d) * .55
            x[int(a * SR):int(a * SR) + len(y)] += y
        return x
    if ad == "uzgun":
        x = np.zeros(int(1.9 * SR))
        for i, f in enumerate((233, 220, 207.6, 196)):
            s = .32 if i < 3 else .85
            q = t(s)
            y = sum(np.sin(2 * np.pi * f * k * q + .5 * np.sin(2 * np.pi * 6 * q)) / k for k in range(1, 7)) * np.minimum(1, q / .03) * np.minimum(1, (s - q) / .06) * .3
            x[int(i * .32 * SR):int(i * .32 * SR) + len(y)] += y
        return x
    if ad == "adim":
        s = sure or 1
        x = np.zeros(int((s + .1) * SR))
        for i in range(max(1, int(s / .135))):
            n = int(.05 * SR)
            y = _suz(r.normal(size=n), 160, 700) * _zarf(n, .002, .014) * (1.3 if i % 2 else 1)
            x[int(i * .135 * SR):int(i * .135 * SR) + n] += y
        return x
    if ad == "alkis":
        s = sure or 1.4
        x = np.zeros(int((s + .1) * SR))
        for a in r.uniform(0, s, int(s * 110)):
            n = int(.03 * SR)
            x[int(a * SR):int(a * SR) + n] += _suz(r.normal(size=n), 900, 2600) * _zarf(n, .001, .007) * r.uniform(.2, .7)
        return x * np.minimum(1, np.arange(len(x))[::-1] / (SR * .4))
    raise Dur(f"'{ad}' adında efekt yok. Olanlar: {', '.join(EFEKT)}")


def muzik(ad, sure):
    import numpy as np
    x = np.zeros(int((sure + 3) * SR))
    if ad == "yok":
        return x[:int(sure * SR)]
    vur = 60 / (112 if ad == "neseli" else 92)
    akor = {"neseli": ((60, 64, 67), (55, 59, 62), (57, 60, 64), (53, 57, 60)), "gizemli": ((57, 60, 64), (53, 57, 60), (50, 53, 57), (52, 56, 59))}[ad]
    kalip = {"neseli": (0, 2, 1, 2, 0, 2, 1, 2), "gizemli": (0, None, 1, None, 2, None, 1, 0)}[ad]
    ezgi = {"neseli": (76, None, 79, 76, None, 74, 72, None), "gizemli": (None, 69, None, 72, 71, None, 68, None)}[ad]
    hz, bellek = lambda m: 440 * 2 ** ((m - 69) / 12), {}

    def koy(m, t, g, s, p):
        y = bellek.setdefault((m, s, p), tel(hz(m), s, p, m))
        i = int(t * SR)
        z = x[i:i + len(y)]
        z += y[:len(z)] * g
    olcu = 0
    while olcu * 4 * vur < sure:
        a, b = akor[olcu % 4], olcu * 4 * vur
        koy(a[0] - 24, b, .55, 1.2, .2)
        koy(a[2] - 24, b + 2 * vur, .45, 1.2, .2)
        for i in range(8):
            if kalip[i] is not None:
                koy(a[kalip[i]] + 12, b + i * vur / 2, .30, .6, .6)
            if ezgi[i] is not None and olcu % 4 in (1, 3):
                koy(ezgi[i] if olcu % 4 == 1 else ezgi[i] - 2 if ad == "neseli" else ezgi[i], b + i * vur / 2, .26, .8, .8)
        olcu += 1
    x = x[:int(sure * SR)]
    f = min(len(x) // 3, int(.8 * SR))
    x[-f:] *= np.linspace(1, 0, f)
    return x


def karistir(sozler, efektler, h, sure, yol):
    import numpy as np
    n = int(sure * SR)
    ses, fx = np.zeros(n + 3 * SR), np.zeros(n + 3 * SR)
    for bas, x in sozler:
        i = int(bas * SR)
        ses[i:i + len(x)] += x
    for ad, t, ek, plan in efektler:
        try:
            y = efekt(ad, ek if isinstance(ek, (int, float)) and 0 < ek <= 8 else None)
        except Dur as e:
            raise Dur(f"plan {plan}: {e}")
        i = max(0, int(t * SR))
        z = fx[i:i + len(y)]
        z += y[:len(z)]
    m = muzik(h["muzik"], sure)
    w = SR // 20     # konuşurken müzik kısılır
    zarf = np.abs(ses[:n])[:n // w * w].reshape(-1, w).max(1)
    zarf = np.convolve(np.concatenate([zarf, zarf[-1:]]) > .02, np.ones(7) / 7, "same")
    kis = np.interp(np.arange(n), np.arange(len(zarf)) * w, 1 - .5 * np.clip(zarf, 0, 1))
    x = ses[:n] + .3 * fx[:n] + .16 * m[:n] * kis
    x = np.tanh(x * 1.2) / 1.2
    x /= max(1, float(np.abs(x).max()) / .97)
    with wave.open(str(yol), "wb") as d:
        d.setnchannels(1)
        d.setsampwidth(2)
        d.setframerate(SR)
        d.writeframes((x * 32767).astype("<i2").tobytes())


# ---------------------------------------------------------------- çizim

def tarayici(p):
    ar = ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"]
    if platform.system() == "Windows":
        ar.append("--force_high_performance_gpu")
    if os.environ.get("KASABA_KARTSIZ"):
        ar.append("--use-angle=swiftshader")
    for k in ("chrome", "msedge", None):
        try:
            return p.chromium.launch(channel=k, args=ar) if k else p.chromium.launch(args=ar)
        except Exception:
            continue
    print("Chrome ya da Edge bulunamadı, bir tarayıcı indiriliyor (yaklaşık 450 MB)...", flush=True)
    subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=False,
                   env={**os.environ, "PLAYWRIGHT_SKIP_BROWSER_GC": "1"})  # başka projelerin tarayıcılarını silmesin
    try:
        return p.chromium.launch(args=ar)
    except Exception as e:
        raise Dur(f"Tarayıcı açılamadı: {str(e)[:200]}")


class Motor:
    def __init__(self, klasor, h):
        from playwright.sync_api import sync_playwright
        self.sahne = klasor / "sahneler.js"
        if not self.sahne.is_file():
            raise Dur(f"{self.sahne} yok. Her söz için bir plan yaz.")
        self.h, self.kok, self.hata = h, parcalar(), []
        self.p = sync_playwright().start()
        try:
            self.t = tarayici(self.p)
            self.s = self.t.new_page(viewport={"width": 400, "height": 400})
            self.s.on("pageerror", lambda e: self.hata.append(str(e)))
            self.s.on("console", lambda m: self.hata.append(m.text) if m.type == "error" else None)
            self.s.route("**/*", self._ver)
            self.s.goto("https://kasaba.test/")
            try:
                self.s.wait_for_function("window.hazir||window.bozuk", timeout=120000)
            except Exception:
                raise Dur("Çizim başlamadı: " + "; ".join(self.hata)[:600])
            b = self.s.evaluate("window.bozuk")
            if b:
                raise Dur("sahneler.js düzeltilmeli:\n" + str(b)[:900])
            self.kart = self.s.evaluate("window.kart")
            self.efektler = self.s.evaluate("window.sesler")
        except BaseException:
            self.kapat()
            raise
        self.yavas = bool(re.search("swiftshader|llvmpipe|basic render|software", self.kart, re.I))

    def _ver(self, r):
        u = r.request.url.split("kasaba.test", 1)[-1].split("?")[0]
        js = "text/javascript; charset=utf-8"
        if u == "/":
            return r.fulfill(body=(BURASI / "motor.html").read_bytes(), content_type="text/html; charset=utf-8")
        if u == "/is.json":
            return r.fulfill(body=json.dumps(self.h), content_type="application/json")
        if u == "/kit.js":
            return r.fulfill(body=(BURASI / "kit.js").read_bytes(), content_type=js)
        if u == "/sahneler.js":
            return r.fulfill(body=self.sahne.read_text(encoding="utf-8-sig").encode(), content_type=js)
        if u in ("/yazi-latin.woff2", "/yazi-ext.woff2"):
            return r.fulfill(body=(self.kok / "yazi" / list(YAZI_DOSYA)["ext" in u]).read_bytes(), content_type="font/woff2")
        d = u.removeprefix("/three/")
        if d in UC_DOSYA:
            return r.fulfill(body=(self.kok / "three-187" / d).read_bytes(), content_type=js)
        if u == "/favicon.ico":
            return r.fulfill(status=204, body="")
        r.fulfill(status=404, body="")

    def kare(self, t, en=W, denet=False):
        d = self.s.evaluate("([t,e,d])=>window.kare(t,e,d)", [t, en, denet])
        if d.get("hata"):
            raise Dur("sahneler.js düzeltilmeli:\n" + d["hata"][:900])
        return base64.b64decode(d["resim"].split(",", 1)[1]), d["uyari"]

    def tara(self):
        u = []
        for p in self.h["planlar"]:
            d = self.s.evaluate("([a,b])=>window.tara(a,b)", [p["bas"], p["bas"] + p["sure"]])
            if d.get("hata"):
                raise Dur("sahneler.js düzeltilmeli:\n" + d["hata"][:900])
            u += d["uyari"]
        return u

    def kapat(self):
        for ad, is_ in (("t", "close"), ("p", "stop")):
            try:
                getattr(getattr(self, ad), is_)()
            except Exception:
                pass


class Kayit:
    def __init__(self, yol, ses, en):
        self.yol, self.g = yol, yol.with_name(yol.stem + ".yarim.mp4")
        self.p = subprocess.Popen([ffmpeg(), "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", "-i", str(ses),
                                   "-vf", f"scale={en}:{en * H // W}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p",
                                   "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-colorspace", "bt709", "-color_primaries", "bt709",
                                   "-color_trc", "bt709", "-color_range", "tv", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
                                   "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(self.g)], stdin=subprocess.PIPE)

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


def tablo(satirlar, yol, en):
    """satirlar: [(başlık, [jpeg, ...])]; her plan bir sütun."""
    from PIL import Image, ImageDraw, ImageFont
    boy = en * H // W
    n = max(len(k) for _, k in satirlar)
    c = Image.new("RGB", (len(satirlar) * (en + 6), n * (boy + 6) + 30), "white")
    d = ImageDraw.Draw(c)
    for i, (ad, k) in enumerate(satirlar):
        d.text((i * (en + 6) + 6, 4), ad, fill="black", font=ImageFont.load_default(20))
        for j, b in enumerate(k):
            c.paste(Image.open(io.BytesIO(b)).convert("RGB").resize((en, boy), Image.LANCZOS), (i * (en + 6), 30 + j * (boy + 6)))
    c.save(yol, quality=88)


def ses(a, klasor):
    h = oku(klasor)
    _, toplam, yedek = seslendir(klasor, h)
    print(f"Toplam {toplam:.1f} saniye, {len(h['planlar'])} plan. Kelimenin yanındaki sayı, planın kaçıncı saniyesinde söylendiğidir.")
    for i, p in enumerate(h["planlar"], 1):
        print(f"plan {i} ({p['sure']:.2f} sn): " + " ".join(f"{k['k']}[{k['a']:.2f}]" for k in p["kelimeler"]))
    for u in hikaye_uyari(h, toplam):
        print("UYARI:", u)
    if yedek:
        print("NOT: yedek ses kullanıldı (daha robotik; lisansı ticari kullanıma kapalı).")


def bak(a, klasor):
    h = oku(klasor)
    _, toplam, _ = seslendir(klasor, h)
    m, uyari, dosya = Motor(klasor, h), hikaye_uyari(h, toplam), []
    try:
        pl = list(enumerate(h["planlar"], 1))
        uyari += m.tara()
        if a.plan:
            if not 1 <= a.plan <= len(pl):
                raise Dur(f"plan 1 ile {len(pl)} arasında olmalı.")
            i, p = pl[a.plan - 1]
            r = []
            for k in (.04, .22, .4, .58, .76, .95):
                b, _ = m.kare(p["bas"] + p["sure"] * k, 540)
                r.append(b)
            y = klasor / f"kontrol-plan{i}.jpg"
            tablo([(f"{i}: {p['sure'] * k:.1f} sn" + (f" / {p['sure'] * q:.1f} sn"), [r[j], r[j + 3]]) for j, (k, q) in enumerate(((.04, .58), (.22, .76), (.4, .95)))], y, 400)
            dosya.append(y)
        else:
            for eski in klasor.glob("kontrol-*.jpg"):
                eski.unlink()
            for g in range(0, len(pl), 5):
                st = []
                for i, p in pl[g:g + 5]:
                    r = []
                    for k in (.12, .5, .9):
                        b, _ = m.kare(p["bas"] + p["sure"] * k, 540)
                        r.append(b)
                    st.append((f"plan {i}", r))
                y = klasor / f"kontrol-{g // 5 + 1}.jpg"
                tablo(st, y, 300)
                dosya.append(y)
        for ad, *_ in m.efektler:
            efekt(ad, .5)
        if m.yavas:
            print("Not: ekran kartı kullanılamıyor, video yavaş çıkacak.")
    finally:
        m.kapat()
    print(f"{len(h['planlar'])} plan, {toplam:.1f} saniye.")
    for u in dict.fromkeys(uyari):
        print("UYARI:", u)
    print("Aç ve bak:", *dosya, sep="\n  ")


def yap(a, klasor):
    h, bas = oku(klasor), time.time()
    sozler, toplam, yedek = seslendir(klasor, h)
    m, k, i = Motor(klasor, h), None, 1
    cik = klasor / "kasaba.mp4"
    while cik.exists():
        i += 1
        cik = klasor / f"kasaba-{i}.mp4"
    try:
        wav = klasor / ".kasaba" / "ses.wav"
        karistir(sozler, m.efektler, h, toplam, wav)
        en = 720 if a.kalite == "hizli" else W
        n = round(toplam * FPS)
        t0 = time.time()
        for f in range(5):
            m.kare(f / FPS, en)
        print(f"{toplam:.1f} saniyelik video, {n} kare; tahmini {max(.3, (time.time() - t0) / 5 * n * 1.4 / 60):.1f} dakika.", flush=True)
        k = Kayit(cik, wav, en)
        orta = {round((p["bas"] + p["sure"] * q) * FPS): j for j, p in enumerate(h["planlar"]) for q in (.15, .5, .85)}
        secilen = {}
        for f in range(n):
            b, _ = m.kare(f / FPS, en)
            k.yaz(b)
            if f in orta:
                secilen.setdefault(orta[f], []).append(b)
            if f and f % 150 == 0:
                print(f"  {f}/{n} kare", flush=True)
        k.bitir()
    except BaseException:
        if k:
            k.birak()
        raise
    finally:
        m.kapat()
    for g in range(0, len(h["planlar"]), 5):
        tablo([(f"plan {j + 1}", secilen.get(j, [b])) for j in range(g, min(g + 5, len(h["planlar"])))], klasor / f"kontrol-video-{g // 5 + 1}.jpg", 300)
    print(f"Video hazır ({time.time() - bas:.0f} sn sürdü): {cik}")
    if yedek:
        print("NOT: yedek ses kullanıldı (daha robotik; lisansı ticari kullanıma kapalı).")
    print("Aç ve bak:", ", ".join(str(x) for x in sorted(klasor.glob("kontrol-video-*.jpg"))))


def kontrol():
    print("Hazırlanıyor (ilk seferde diskte yaklaşık 300 MB yer tutar, sonra bir daha inmez)...", flush=True)
    parcalar()
    if subprocess.run([ffmpeg(), "-version"], capture_output=True).returncode:
        raise Dur("Video motoru açılmadı.")
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        tarayici(p).close()
    print("Kasaba motoru hazır.")


def main():
    ap = argparse.ArgumentParser(description="Kasaba Ajanı", formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("komut", choices=("kontrol", "ses", "bak", "yap"))
    ap.add_argument("klasor", nargs="?")
    ap.add_argument("--plan", type=int)
    ap.add_argument("--kalite", choices=("hizli", "tam"), default="tam")
    a = ap.parse_args()
    try:
        if a.komut == "kontrol":
            return kontrol()
        if not a.klasor or not Path(a.klasor).is_dir():
            raise Dur("Hikaye klasörünün yolunu ver.")
        {"ses": ses, "bak": bak, "yap": yap}[a.komut](a, Path(a.klasor).resolve())
    except Dur as e:
        print(f"HATA: {e}", file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
