# /// script
# requires-python = ">=3.12,<3.14"
# dependencies = [
#   "numpy>=1.26,<3",
#   "opencv-python-headless>=4.10,<5",
#   "skia-python>=138,<150",
#   "imageio-ffmpeg>=0.6,<1",
#   "faster-whisper>=1.1,<2",
#   "certifi",
# ]
# ///
"""Montaj Ajanı: ham konuşma videosunu keser, altyazı ve animasyon ekler.

Her şey `uv` ile çalışır; Python, FFmpeg ya da kütüphane ayrıca kurulmaz.

  uv run --script montaj.py kontrol                         motoru hazırlar
  uv run --script montaj.py tarz ornek1.mp4 https://...     beğenilen videoları ölçer, resimlerini çıkarır
  uv run --script montaj.py prova ornek1.mp4                tarzim.md'yi örnek videonun yanında gösterir
  uv run --script montaj.py dok ham.mp4 [ham2.mp4 ...]      konuşmayı kelime kelime çıkarır
  uv run --script montaj.py bak montaj-is/ham/plan.json     planı denetler, kareleri gösterir (render yok)
  uv run --script montaj.py yap montaj-is/ham/plan.json     bitmiş videoyu verir

Asıl videolar hiç değişmez. Biten işler saklanır: yarıda kalan komut yeniden çalıştırılınca kaldığı yerden sürer.
"""
import argparse
import contextlib
import difflib
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import time
import traceback
import unicodedata
import urllib.request
import wave
from pathlib import Path

for _akis in (sys.stdout, sys.stderr):
    try:
        _akis.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
os.environ.setdefault("OPENCV_LOG_LEVEL", "ERROR")
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
os.environ.setdefault("HF_HUB_VERBOSITY", "error")

SES_HZ = 48000
VIDEO_UZANTI = {".mp4", ".mov", ".mkv", ".m4v", ".webm", ".avi"}
RESIM_UZANTI = {".png", ".jpg", ".jpeg", ".webp"}
SES_MODELI = "large-v3-turbo"
GF = "https://raw.githubusercontent.com/google/fonts/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/"
FONTLAR = {  # ad: (dosya, adres, sha256, kalınlık ekseni)
    "Montserrat": ("Montserrat.ttf", "montserrat/Montserrat%5Bwght%5D.ttf",
                   "0f7b311b2f3279e4eef9b2f968bcdbab6e28f4daeb1f049f4f278a902bcd82f7", 800),
    "Poppins": ("Poppins.ttf", "poppins/Poppins-Bold.ttf",
                "983676516167748b74de6f4771fb384c664fd913acb8b471122ecacf5da5ea6c", None),
    "Anton": ("Anton.ttf", "anton/Anton-Regular.ttf",
              "a4ba3a92350ebb031da0cb47630ac49eb265082ca1bc0450442f4a83ab947cab", None),
    "Inter": ("Inter.ttf", "inter/Inter%5Bopsz%2Cwght%5D.ttf",
              "29160a80ff49ddcab2c97711247e08b1fab27a484a329ce8b813d820dc559031", 700),
    "Playfair Display": ("Playfair.ttf", "playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf",
                         "c40f2293766a503bc70cce9e512ef844a4ccb7cbcde792fe2ea31d191917d8d6", 700),
    "Caveat": ("Caveat.ttf", "caveat/Caveat%5Bwght%5D.ttf",
               "0bdb6b660482d31531b3945849fba5916b3ef8695da7024a9e6b9ee3c4157988", 700),
    "Bebas Neue": ("BebasNeue.ttf", "bebasneue/BebasNeue-Regular.ttf",
                   "08e4623805102d819f58601e46e345648846075e363b2ceb23313c2d1c83ec73", None),
    "Bangers": ("Bangers.ttf", "bangers/Bangers-Regular.ttf",
                "4160a7311de9342674cce9160cde9fcbb30f48190397d86ff1b70b455af65824", None),
}
YUZ = ("face_detection_yunet_2023mar.onnx",
       "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx",
       "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4")

# Tarz dosyası yoksa ya da bir alan yazılmadıysa bunlar geçer. İzin verilen değerler DENET'te.
TARZ = {
    "altyazi": {"acik": True, "font": "Montserrat", "kalinlik": 800, "boyut": 76, "renk": "#FFFFFF", "vurgu_renk": "#FFD60A",
                "vurgu": "soylenen", "vurgu_bicim": "renk", "kelime": 4, "satir": 2, "harf": "normal",
                "kenar": 7, "kenar_renk": "#000000", "golge": True, "zemin": "yok", "zemin_renk": "#000000",
                "zemin_saydam": 0.7, "yer": "alt", "giris": "pop", "noktalama": False},
    "kesme": {"tempo": "normal", "yakinlasma": "kesmede", "miktar": 0.12, "gecis": "sert"},
    "animasyon": {"font": "Montserrat", "kalinlik": 800, "zemin": "dolu", "zemin_renk": "#101114", "yazi_renk": "#FFFFFF",
                  "vurgu_renk": "#FFD60A", "kose": 28, "harf": "normal", "giris": "pop", "ilerleme": False},
    "goruntu": {"parlaklik": 0.0, "kontrast": 1.0, "doygunluk": 1.0},
}
DENET = {
    ("altyazi", "vurgu"): ("soylenen", "onemli", "yok"), ("altyazi", "vurgu_bicim"): ("renk", "kutu", "buyut", "alticizgi"),
    ("altyazi", "harf"): ("normal", "buyuk", "kucuk"), ("altyazi", "zemin"): ("yok", "kutu"),
    ("altyazi", "yer"): ("alt", "orta", "ust"), ("altyazi", "giris"): ("yok", "pop", "kay", "kelime"),
    ("kesme", "tempo"): ("hizli", "normal", "sakin"), ("kesme", "yakinlasma"): ("yok", "kesmede", "yavas"),
    ("kesme", "gecis"): ("sert", "flas", "zum"),
    ("animasyon", "zemin"): ("dolu", "yok"), ("animasyon", "harf"): ("normal", "buyuk", "kucuk"),
    ("animasyon", "giris"): ("pop", "kay", "sade"),
}
SINIR = {("altyazi", "kalinlik"): (300, 900), ("altyazi", "boyut"): (36, 170), ("altyazi", "kelime"): (1, 9),
         ("altyazi", "satir"): (1, 3), ("altyazi", "kenar"): (0, 24), ("altyazi", "zemin_saydam"): (0.1, 1),
         ("kesme", "miktar"): (0.02, 0.35), ("animasyon", "kalinlik"): (300, 900), ("animasyon", "kose"): (0, 80),
         ("goruntu", "parlaklik"): (-0.2, 0.2), ("goruntu", "kontrast"): (0.7, 1.5), ("goruntu", "doygunluk"): (0, 2)}
TEMPO = {"hizli": (0.04, 0.09), "normal": (0.08, 0.15), "sakin": (0.16, 0.34)}  # sözden önce, sözden sonra bırakılan pay
BICIM = {"dikey": (1080, 1920), "kare": (1080, 1080), "yatay": (1920, 1080), "4:5": (1080, 1350)}


class Dur(Exception):
    """Kullanıcıya sade dille gösterilecek hata."""


# ---------------------------------------------------------------- yardımcılar

def ev():
    for k in (os.environ.get("MONTAJ_KLASOR"), Path.home() / ".montaj-ajani", Path.cwd() / ".montaj-ajani"):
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


def indir(ad, adres, ozet):
    yol = ev() / ad
    if yol.exists() and hashlib.sha256(yol.read_bytes()).hexdigest() == ozet:
        return yol
    import ssl
    import certifi
    print(f"İlk kullanım: {ad} indiriliyor...", flush=True)
    try:
        with urllib.request.urlopen(adres, timeout=90, context=ssl.create_default_context(cafile=certifi.where())) as r:
            veri = r.read()
    except Exception as e:
        raise Dur(f"{ad} indirilemedi ({e}). İnternet bağlantısını kontrol edip yeniden dene.")
    if hashlib.sha256(veri).hexdigest() != ozet:
        raise Dur(f"{ad} eksik ya da bozuk indi, yeniden dene.")
    gecici = yol.with_suffix(".indi")
    gecici.write_bytes(veri)
    gecici.replace(yol)
    return yol


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def json_yaz(yol, veri):
    g = yol.with_suffix(".yarim")
    g.write_text(json.dumps(veri, ensure_ascii=False), encoding="utf-8")
    g.replace(yol)


def duz(s):
    s = s.replace("I", "ı").replace("İ", "i").lower().replace("ı", "i")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9%]", "", s)


def harf(s, bicim):
    """Türkçe büyük ve küçük harf: i-İ, ı-I."""
    if bicim == "buyuk":
        return s.replace("i", "İ").replace("ı", "I").upper()
    if bicim == "kucuk":
        return s.replace("İ", "i").replace("I", "ı").lower()
    return s


def yum(x):
    x = min(1.0, max(0.0, x))
    return 1 - (1 - x) ** 3


def yay(x):
    """Hafif taşan giriş."""
    x = min(1.0, max(0.0, x))
    return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2


def renk(kod, a=1.0):
    k = str(kod).lstrip("#")
    if not re.fullmatch(r"[0-9a-fA-F]{6}", k):
        raise Dur(f"Renk '#RRGGBB' biçiminde olmalı, gelen: {kod}")
    return (int(max(0.0, min(1.0, a)) * 255) << 24) | int(k, 16)


def parlaklik(kod):
    k = str(kod).lstrip("#")
    r, g, b = (int(k[i:i + 2], 16) for i in (0, 2, 4))
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255


def sure_yaz(s):
    return f"{int(s // 60)}:{s % 60:04.1f}"


def resim_yaz(yol, rgba, kalite=88):
    import cv2
    ok, b = cv2.imencode(".jpg", cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGR), [cv2.IMWRITE_JPEG_QUALITY, kalite])
    yol.write_bytes(b.tobytes())


# ---------------------------------------------------------------- video okuma

class Video:
    def __init__(self, yol):
        self.yol = Path(yol)
        if not self.yol.is_file():
            raise Dur(f"Video bulunamadı: {yol}")
        r = subprocess.run([ffmpeg(), "-hide_banner", "-i", str(self.yol)], capture_output=True)
        b = r.stderr.decode("utf-8", "replace")
        v = next((s for s in re.findall(r"Stream #.*Video: .*", b) if "attached pic" not in s), None)
        s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", b)
        if not v or not s:
            raise Dur(f"{self.yol.name} video olarak açılamadı. MP4 ya da MOV dosyası ver.")
        en, boy = map(int, re.search(r"\b(\d{2,5})x(\d{2,5})\b", v).groups())
        sar = re.search(r"SAR (\d+):(\d+)", v)
        if sar and int(sar.group(1)) and int(sar.group(2)):
            en = round(en * int(sar.group(1)) / int(sar.group(2)))
        don = re.search(r"rotation of (-?[\d.]+)", b)
        if don and round(abs(float(don.group(1)))) % 180 == 90:
            en, boy = boy, en
        self.en, self.boy = en, boy
        f = re.search(r"([\d.]+) fps", v) or re.search(r"([\d.]+) tbr", v)
        self.fps = float(f.group(1)) if f else 30.0
        self.sure = int(s.group(1)) * 3600 + int(s.group(2)) * 60 + float(s.group(3))
        self.ses = bool(re.search(r"Stream #.*Audio: ", b))
        self.hdr = bool(re.search(r"arib-std-b67|smpte2084", v))
        self.matris = "bt709" if min(en, boy) >= 700 or "bt709" in v else "bt601"
        if "bt470bg" in v or "smpte170m" in v:
            self.matris = "bt601"

    def anahtar(self, *ek):
        st = self.yol.stat()
        return hashlib.sha1("|".join(map(str, (self.yol.resolve(), st.st_size, st.st_mtime_ns, *ek))).encode()).hexdigest()[:16]

    def kareler(self, bas, son, en, boy, fps, kirp=None, sigdir=False, ek=""):
        """rgba kareler. kirp: görünen karenin (x, y, en, boy) oranları; sigdir: boşluk bulanık zeminle dolar."""
        import numpy as np
        f = []
        if self.hdr:
            f.append("zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,"
                     "zscale=t=bt709:m=bt709:r=tv,format=yuv420p")
        f.append(f"fps={fps:.6f}")
        if ek:
            f.append(ek)
        mat = f"flags=bicubic+accurate_rnd+full_chroma_int:in_color_matrix={'bt709' if self.hdr else self.matris}"
        if sigdir:
            on = f"scale={en}:{boy}:force_original_aspect_ratio=decrease:force_divisible_by=2:{mat},setsar=1,format=rgba"
            arka = (f"scale={en // 8 * 2}:{boy // 8 * 2}:force_original_aspect_ratio=increase:{mat},crop={en // 8 * 2}:{boy // 8 * 2},"
                    f"boxblur=14:3,eq=brightness=-0.16,scale={en}:{boy}:flags=bicubic,setsar=1,format=rgba")
            f.append(f"split[a][b];[a]{arka}[z];[b]{on}[o];[z][o]overlay=(W-w)/2:(H-h)/2:format=rgb,format=rgba")
        else:
            if kirp:
                x, y, g, u = kirp
                f.append(f"crop=iw*{g:.6f}:ih*{u:.6f}:iw*{x:.6f}:ih*{y:.6f}:exact=0")
            f.append(f"scale={en}:{boy}:{mat},setsar=1,format=rgba")
        k = [ffmpeg(), "-v", "error", "-nostdin"] + (["-ss", f"{bas:.4f}"] if bas > 0 else [])
        k += ["-i", str(self.yol)] + (["-t", f"{son - bas + 0.2:.4f}"] if son is not None else [])
        k += ["-map", "0:V:0", "-filter_complex" if sigdir else "-vf", ",".join(f), "-f", "rawvideo", "-"]
        if sigdir:
            i = k.index("-map")
            del k[i:i + 2]
        n = en * boy * 4
        p = subprocess.Popen(k, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=n)
        try:
            while True:
                b = p.stdout.read(n)
                if len(b) < n:
                    break
                yield np.frombuffer(b, np.uint8).reshape(boy, en, 4)
        finally:
            p.stdout.close()
            p.kill()
            p.wait()

    def kare(self, t, en, boy, **k):
        for geri in (0.15, 0.6, 2.0):
            b = max(0.0, min(t, self.sure - geri))
            for r in self.kareler(b, b + 0.4, en, boy, min(30.0, self.fps), **k):
                return r
        raise Dur(f"{self.yol.name}: {t:.1f}. saniyede kare okunamadı.")

    def kucuk(self, uzun):
        k = uzun / max(self.en, self.boy)
        return int(self.en * k / 2) * 2, int(self.boy * k / 2) * 2

    def pcm(self, hz=SES_HZ, kanal=2):
        import numpy as np
        return pcm(self.yol, hz, kanal) if self.ses else np.zeros((int(self.sure * hz), kanal), np.int16)


def pcm(yol, hz=SES_HZ, kanal=2):
    import numpy as np
    r = subprocess.run([ffmpeg(), "-v", "error", "-nostdin", "-i", str(yol), "-map", "0:a:0", "-ac", str(kanal),
                        "-ar", str(hz), "-af", "aresample=async=1:first_pts=0", "-f", "s16le", "-"], capture_output=True)
    return np.frombuffer(r.stdout[:len(r.stdout) // (2 * kanal) * 2 * kanal], np.int16).reshape(-1, kanal)


# ---------------------------------------------------------------- konuşma: bölgeler, kelimeler

def enerji(a16, hz=16000):
    """10 ms'lik dilimlerin desibeli."""
    import numpy as np
    n = hz // 100
    x = a16[:len(a16) // n * n].astype(np.float32).reshape(-1, n) / 32768
    return 10 * np.log10((x ** 2).mean(1) + 1e-10)


def konusma_bolgeleri(a16):
    """Konuşmanın (başlangıç, bitiş) saniyeleri. Yapay zeka sınırı bulur, ses düzeyi kenarı kelimeyi kesmeyecek yere iter."""
    import numpy as np
    from faster_whisper.vad import VadOptions, get_speech_timestamps
    x = a16.astype(np.float32) / 32768
    if len(x) < 1600:
        return []
    ham = get_speech_timestamps(x, VadOptions(threshold=0.45, min_speech_duration_ms=80, min_silence_duration_ms=160, speech_pad_ms=0))
    if not ham:
        return []
    e = enerji(a16)
    sozlu = np.concatenate([e[int(v["start"] / 160):max(int(v["start"] / 160) + 1, int(v["end"] / 160))] for v in ham])
    maske = np.ones(len(e), bool)
    for v in ham:
        maske[max(0, int(v["start"] / 160) - 15):int(v["end"] / 160) + 25] = False
    taban = float(np.median(e[maske])) if maske.sum() > 20 else float(np.percentile(e, 5))
    esik = taban + 0.32 * max(6.0, float(np.percentile(sozlu, 75)) - taban)
    bolge = []
    for i, v in enumerate(ham):
        b, s = int(v["start"] / 160), min(len(e) - 1, int(v["end"] / 160))
        alt = int(ham[i - 1]["end"] / 160) if i else 0
        ust = int(ham[i + 1]["start"] / 160) if i + 1 < len(ham) else len(e) - 1
        n = 0
        while b > alt and n < 22 and e[b - 1] > esik:
            b, n = b - 1, n + 1
        n = 0
        while s < ust and n < 40 and e[s] > esik:
            s, n = s + 1, n + 1
        if bolge and b / 100 - bolge[-1][1] < 0.1:
            bolge[-1][1] = s / 100
        else:
            bolge.append([b / 100, s / 100])
    return bolge


UYDURMA = ("altyazimk", "izlediginizicintesekkurederim", "aboneolmayiunutmayin", "altyazi", "sesliceviri")


class Dinleyici:
    """Bölgeleri 28 saniyelik pencerelere paketleyip yazıya döker; her pencere saklanır."""

    def __init__(self, model, dil, ipucu):
        self.ad, self.dil, self.ipucu, self._m = model, None if dil == "oto" else dil, ipucu or None, None

    @property
    def m(self):
        if self._m is None:
            self._m = ses_modeli(self.ad)
        return self._m

    def yaz(self, x):
        import numpy as np
        p, _ = self.m.transcribe(np.concatenate([x, np.zeros(4800, np.float32)]), language=self.dil, word_timestamps=True, beam_size=5,
                                 condition_on_previous_text=False, initial_prompt=self.ipucu, temperature=[0.0, 0.4],
                                 no_speech_threshold=0.8)
        cik = []
        for w in (w for s in p for w in (s.words or []) if w.word.strip()):
            k = w.word.strip()
            if cik and (re.match(r"['’]", k) or not re.search(r"\w", k)):  # "Claude" + "'a" tek kelimedir
                cik[-1] = (cik[-1][0] + k, cik[-1][1], float(w.end))
            else:
                cik.append((k, float(w.start), float(w.end)))
        return cik

    def dok(self, video, a16, bolgeler, kayit):
        import numpy as np
        x = a16.astype(np.float32) / 32768
        # yakın bölgeler tek cümle sayılır; tekrar edilen cümleler aralarındaki sessizlikle ayrı durur
        paket, bu = [], []
        for b in bolgeler:
            if bu and (b[1] - bu[0][0]) - sum(max(0, q[0] - p[1] - 0.7) for p, q in zip(bu, bu[1:] + [b])) > 27:
                paket.append(bu)
                bu = []
            bu.append(b)
        if bu:
            paket.append(bu)
        hepsi = []
        for i, p in enumerate(paket):
            yol = kayit / f"{video.anahtar('soz3', self.ad, self.dil, self.ipucu, p[0][0], p[-1][1])}.json"
            if yol.exists():
                hepsi += json.loads(yol.read_text(encoding="utf-8"))
                continue
            print(f"Konuşma yazıya dökülüyor: {i + 1}/{len(paket)}", flush=True)
            parca, harita, z = [], [], 0.0
            for j, (b, s) in enumerate(p):
                bb = max(0, b - 0.08)
                son = min(s + 0.12, p[j + 1][0] - 0.08) if j + 1 < len(p) else s + 0.12
                d = x[int(bb * 16000):int(son * 16000)]
                harita.append((z, z + len(d) / 16000, bb))
                parca.append(d)
                z += len(d) / 16000
                if j + 1 < len(p):
                    bos = min(0.7, max(0.0, p[j + 1][0] - 0.08 - son))
                    parca.append(np.zeros(int(bos * 16000), np.float32))
                    z += int(bos * 16000) / 16000
            soz = self._dagit(self.yaz(np.concatenate(parca)), harita, p)
            soz = self._eksik(soz, p, x)
            json_yaz(yol, soz)
            hepsi += soz
        return hepsi

    @staticmethod
    def _dagit(kelimeler, harita, bolge):
        cik = []
        for k, b, s in kelimeler:
            o = (b + s) / 2
            j = min(range(len(harita)), key=lambda q: max(harita[q][0] - o, o - harita[q][1], 0))
            z0, z1, bb = harita[j]
            b2, s2 = (min(z1, max(z0, q)) - z0 + bb for q in (b, s))
            cik.append([k, b2, max(b2 + 0.04, s2), j])
        return [{"k": k, "b": round(min(max(b, bolge[j][0]), bolge[j][1] - 0.04), 3), "s": round(min(s, bolge[j][1]), 3)}
                for k, b, s, j in cik]

    def _eksik(self, soz, bolge, x):
        """Konuşma olup kelime çıkmayan yer (model tekrarı yuttu) tek başına yeniden dinlenir."""
        ek, grup = [], []
        for b, s in bolge:
            if not kelimesiz(b, s, soz):
                grup.append(None)
            elif grup and grup[-1] and b - grup[-1][1] < 0.6:
                grup[-1][1] = s
            else:
                grup.append([b, s])
        for b, s in (g for g in grup if g and g[1] - g[0] >= 0.6):
            z = max(0, b - 0.1)
            ek += [{"k": k, "b": round(max(b, q + z), 3), "s": round(max(b + 0.04, min(s, r + z)), 3)}
                   for k, q, r in self.yaz(x[int(z * 16000):int((s + 0.15) * 16000)])]
        cik, hepsi = [], sorted(soz + ek, key=lambda w: w["b"])
        for b, s in bolge:  # sessizlikte uydurulan sözler atılır
            ic = [w for w in hepsi if b - 0.01 <= (w["b"] + w["s"]) / 2 <= s + 0.01]
            metin = "".join(duz(w["k"]) for w in ic)
            if metin not in UYDURMA and (s - b >= 0.5 or len(metin) <= 26 * (s - b) + 4):
                cik += ic
        return cik


def kelimesiz(b, s, kelimeler):
    """Bu konuşma bölgesinin çoğunda hiç kelime yok (nefes, ııı, öksürük ya da yutulmuş söz)."""
    dolu = sum(max(0.0, min(s, w["s"], w["b"] + 0.35 + 0.09 * len(w["k"])) - max(b, w["b"])) for w in kelimeler if w["b"] < s and w["s"] > b)
    return dolu < 0.2 * (s - b)


KART_PAKET = "nvidia-cublas-cu12==12.9.2.10"


def kartla_calistir():
    """NVIDIA kartı varsa bu komutu kartın kütüphanesiyle yeniden başlatır (döküm kat kat hızlanır). Olmazsa işlemciyle sürer."""
    if os.environ.get("MONTAJ_KART") or sys.platform == "darwin" or not shutil.which("nvidia-smi"):
        return
    try:
        r = subprocess.run(["nvidia-smi", "--query-gpu=memory.total", "--format=csv,noheader,nounits"], capture_output=True, text=True, timeout=15)
        if max(int(q) for q in r.stdout.split()) < 3500:
            return
    except (ValueError, OSError, subprocess.TimeoutExpired):
        return
    iz = ev() / "ekran-karti.txt"
    if iz.exists() and iz.read_text() == "olmadı":
        return
    if not iz.exists():
        print("Ekran kartın dökümü hızlandırabilir, parçası iniyor (0,6 GB, bir kez)...", flush=True)
    uv = os.environ.get("UV") or shutil.which("uv") or "uv"
    try:
        kod = subprocess.run([uv, "run", "-q", "--with", KART_PAKET, "--script", str(Path(__file__).resolve()), *sys.argv[1:]],
                             env={**os.environ, "MONTAJ_KART": "1"}).returncode
    except OSError:
        return
    if kod in (0, 3):
        raise SystemExit(kod)
    if not iz.exists():
        iz.write_text("olmadı")
    print("Ekran kartı kullanılamadı, işlemciyle sürüyor.", flush=True)


def kartta_ac(yerel):
    import numpy as np
    for d in [q for s in sys.path for q in Path(s).glob("nvidia/*/bin")]:
        if hasattr(os, "add_dll_directory"):
            os.add_dll_directory(str(d))
        os.environ["PATH"] = str(d) + os.pathsep + os.environ["PATH"]
    if sys.platform != "win32":
        import ctypes
        for q in (q for s in sys.path for q in Path(s).glob("nvidia/cublas/lib/libcublas*.so.12")):
            ctypes.CDLL(str(q), mode=ctypes.RTLD_GLOBAL)
    from faster_whisper import WhisperModel
    m = WhisperModel(yerel, device="cuda", compute_type="int8_float16")
    list(m.transcribe(np.zeros(16000, np.float32), language="tr")[0])  # kütüphane eksikse burada anlaşılır
    (ev() / "ekran-karti.txt").write_text("oldu")
    return m


def ses_modeli(ad):
    from faster_whisper import WhisperModel
    from faster_whisper.utils import download_model
    k = ev() / "ses-modeli"
    yerel = None
    try:
        yerel = download_model(ad, local_files_only=True, cache_dir=str(k))
    except Exception:
        boyut = "1,6 GB"
        print(f"İlk kullanım: konuşmayı anlayan model iniyor ({boyut}, bir kez)...", flush=True)
    try:
        # yarıda kalan indirme bir sonraki çalıştırmada kaldığı yerden sürer
        yerel = yerel or download_model(ad, cache_dir=str(k))
        if os.environ.get("MONTAJ_KART") == "1":
            try:
                return kartta_ac(yerel)
            except Exception:
                (ev() / "ekran-karti.txt").write_text("olmadı")
                print("Ekran kartı kullanılamadı, işlemciyle sürüyor.", flush=True)
        return WhisperModel(yerel, device="cpu", compute_type="int8", cpu_threads=min(8, max(2, (os.cpu_count() or 4) - 2)))
    except Exception as e:
        raise Dur(f"Ses modeli hazırlanamadı ({str(e)[:160]}). İnterneti ve diskte 3 GB boş yer olduğunu kontrol edip yeniden dene.")


def yuz_izi(video, klasor):
    """Saniyede iki kez yüzün yeri: [t, x, y, en, boy] oranları. Sonuç saklanır."""
    yol = klasor / f"{video.anahtar('yuz1')}.json"
    if yol.exists():
        return json.loads(yol.read_text())
    import cv2
    import numpy as np
    w, h = video.kucuk(640)
    d = cv2.FaceDetectorYN.create("onnx", np.frombuffer(indir(*YUZ).read_bytes(), np.uint8), np.empty(0, np.uint8), (w, h), 0.7)  # yol değil içerik: OpenCV Türkçe harfli klasörü açamıyor
    iz = []
    for i, kr in enumerate(video.kareler(0, None, w, h, 2)):
        _, y = d.detect(cv2.cvtColor(kr, cv2.COLOR_RGBA2BGR))
        if y is not None and len(y):
            q = max(y, key=lambda r: r[2] * r[3])
            if q[3] > 0.04 * h:
                iz.append([i / 2, *(round(float(v) / o, 4) for v, o in zip(q[:4], (w, h, w, h)))])
    json_yaz(yol, iz)
    return iz


# ---------------------------------------------------------------- tarz dosyası

def tarz_oku(klasorler):
    """tarzim.md içindeki ```json bölümünü varsayılanların üstüne koyar."""
    t = json.loads(json.dumps(TARZ))
    yol = next((k / "tarzim.md" for k in klasorler if (k / "tarzim.md").is_file()), None)
    if not yol:
        return t, None
    m = re.search(r"```json\s*(.*?)```", yol.read_text(encoding="utf-8-sig"), re.S)
    if not m:
        raise Dur("tarzim.md içinde ```json bölümü yok.")
    try:
        v = json.loads(m.group(1))
    except json.JSONDecodeError as e:
        raise Dur(f"tarzim.md içindeki json bozuk: {e}")
    return tarz_birles(t, v, "tarzim.md"), yol


def tarz_birles(t, v, nerede):
    if not isinstance(v, dict):
        raise Dur(f"{nerede}: tarz bir json nesnesi olmalı.")
    for b, ic in v.items():
        if b not in TARZ or not isinstance(ic, dict):
            raise Dur(f"{nerede}: '{b}' diye bir bölüm yok. Bölümler: {', '.join(TARZ)}")
        for a, d in ic.items():
            if a not in TARZ[b]:
                raise Dur(f"{nerede}: {b} içinde '{a}' diye bir ayar yok. Ayarlar: {', '.join(TARZ[b])}")
            if (b, a) == ("altyazi", "yer") and isinstance(d, (int, float)) and not isinstance(d, bool):
                if not 0.1 <= d <= 0.9:
                    raise Dur(f"{nerede}: altyazi.yer 0.1 ile 0.9 arasında olmalı (0 üst, 1 alt).")
            elif (b, a) in DENET and d not in DENET[b, a]:
                raise Dur(f"{nerede}: {b}.{a} şunlardan biri olmalı: {', '.join(DENET[b, a])}")
            elif (b, a) in SINIR:
                alt, ust = SINIR[b, a]
                if isinstance(d, bool) or not isinstance(d, (int, float)) or not alt <= d <= ust:
                    raise Dur(f"{nerede}: {b}.{a} {alt} ile {ust} arasında bir sayı olmalı.")
            elif isinstance(TARZ[b][a], bool) and not isinstance(d, bool):
                raise Dur(f"{nerede}: {b}.{a} true ya da false olmalı.")
            elif a.endswith("renk"):
                renk(d)
            t[b][a] = d
    return t


# ---------------------------------------------------------------- çizim

class Cizer:
    """Skia ile çizim; ölçüler 1080 genişliğe göre verilir, S ile ölçeklenir."""

    def __init__(self, en, boy, klasorler):
        import skia
        self.sk, self.en, self.boy, self.klasorler = skia, en, boy, klasorler
        self.S = min(en, boy) / 1080
        self._y, self._f = {}, {}

    def yuz(self, ad, kalin):
        """Yazı tipi: hazır adlar, klasördeki .ttf/.otf dosyası ya da bilgisayarda kurulu bir ad."""
        if (ad, kalin) in self._y:
            return self._y[ad, kalin]
        sk, t = self.sk, None
        hazir = next((h for h in FONTLAR if duz(h) == duz(ad)), None)
        if hazir:
            dosya, adres, ozet, eksen = FONTLAR[hazir]
            t = sk.Typeface.MakeFromFile(str(indir(dosya, GF + adres, ozet)))
            if eksen:
                t = self._kalinlastir(t, kalin or eksen)
        elif str(ad).lower().endswith((".ttf", ".otf")):
            yol = next((k / ad for k in [Path("/")] + self.klasorler if (k / ad).is_file()), None)
            t = yol and sk.Typeface.MakeFromFile(str(yol))
        else:
            fm = sk.FontMgr()
            if any(duz(fm.getFamilyName(i)) == duz(ad) for i in range(fm.countFamilies())):
                t = fm.matchFamilyStyle(ad, sk.FontStyle(int(kalin), 5, sk.FontStyle.kUpright_Slant))
        if t is None:
            raise Dur(f"'{ad}' yazı tipi bulunamadı. Hazır olanlar: {', '.join(FONTLAR)}. "
                      "Başka bir yazı tipi için .ttf dosyasını klasöre koyup dosya adını yaz.")
        self._y[ad, kalin] = t
        return t

    def _kalinlastir(self, t, kalin):
        sk = self.sk
        a, V = sk.FontArguments(), sk.FontArguments.VariationPosition
        # opsz yalnız Inter'de var: büyük yazıya göre çizilmiş, harfleri daha sıkı hali
        yer = V.Coordinates([V.Coordinate(int.from_bytes(e, "big"), float(d)) for e, d in ((b"wght", kalin), (b"opsz", 32))])
        a.setVariationDesignPosition(V(yer))
        return t.makeClone(a) or t

    def font(self, ad, kalin, boy, metin=""):
        t = self.yuz(ad, kalin)
        if metin and any(t.unicharToGlyph(ord(c)) == 0 for c in metin if not c.isspace()):
            t = self.yuz("Inter", kalin)  # harfi eksik yazı tipinde o kelime Inter ile yazılır
        a = (t.uniqueID(), round(boy, 1))
        if a not in self._f:
            f = self.sk.Font(t, boy)
            f.setSubpixel(True)
            f.setEdging(self.sk.Font.Edging.kAntiAlias)
            f.setHinting(self.sk.FontHinting.kNone)
            self._f[a] = f
        return self._f[a]

    def boya(self, kod, a=1.0, **k):
        return self.sk.Paint(AntiAlias=True, Color=renk(kod, a), **k)

    def yazi(self, c, metin, x, y, f, kod, a=1.0, kenar=0, kenar_renk="#000000", golge=False):
        sk = self.sk
        if golge:
            c.drawString(metin, x, y + 0.05 * f.getSize(), f, self.boya(
                "#000000", 0.55 * a, MaskFilter=sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, 0.09 * f.getSize())))
        if kenar > 0:
            c.drawString(metin, x, y, f, self.boya(kenar_renk, a, Style=sk.Paint.kStrokeAndFill_Style, StrokeWidth=2 * kenar,
                                                    StrokeJoin=sk.Paint.kRound_Join))
        c.drawString(metin, x, y, f, self.boya(kod, a))

    def kutu(self, c, x, y, g, u, r, kod, a=1.0, golge=False):
        sk, S = self.sk, self.S
        rr = sk.RRect.MakeRectXY(sk.Rect.MakeXYWH(x, y, g, u), r, r)
        if golge:
            c.save()
            c.translate(0, 12 * S)
            c.drawRRect(rr, self.boya("#000000", 0.38 * a, MaskFilter=sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, 22 * S)))
            c.restore()
        c.drawRRect(rr, self.boya(kod, a))
        return rr


def resim(sk, dizi):
    import numpy as np
    return sk.Image.fromarray(np.ascontiguousarray(dizi), colorType=sk.kRGBA_8888_ColorType, alphaType=sk.kUnpremul_AlphaType)


# ---------------------------------------------------------------- altyazı

class Altyazi:
    def __init__(self, c, ayar, kelimeler, onemli, yer_y):
        """kelimeler: [{k, b, s, id, uc}] çıktı saniyeleriyle; uc: cümle sonu."""
        self.c, self.a, self.S, self.yer_y = c, ayar, c.S, yer_y
        self.onemli = onemli
        self.gruplar = self._grupla(kelimeler)
        i = 0
        while i < len(self.gruplar):  # sığmayan grup küçülmek yerine bölünür: yazı boyu video boyunca aynı kalsın
            g = self.gruplar[i]
            self._diz(g)
            n = len(g["k"])
            if g["boy"] < ayar["boyut"] * c.S * 0.93 and n > 1:
                k = min(range(1, n), key=lambda q: abs(sum(g["en"][:q]) - sum(g["en"][q:])))
                self.gruplar[i:i + 1] = [{"k": g["k"][:k], "b": g["b"]}, {"k": g["k"][k:], "b": g["k"][k]["b"]}]
            else:
                i += 1
        for i, g in enumerate(self.gruplar):
            sonraki = self.gruplar[i + 1]["b"] if i + 1 < len(self.gruplar) else 1e9
            g["s"] = min(sonraki, g["k"][-1]["s"] + (0.45 if sonraki - g["k"][-1]["s"] > 0.6 else 9))

    def _grupla(self, kl):
        cumle, bu = [], []
        for i, w in enumerate(kl):
            bu.append(w)
            if i + 1 == len(kl) or w["uc"] or kl[i + 1]["b"] - w["s"] > 0.7:
                cumle.append(bu)
                bu = []
        cik, n = [], int(self.a["kelime"])
        for c in cumle:  # cümle eşit parçalara bölünür, tek kelimelik kuyruk kalmaz
            say = math.ceil(len(c) / n)
            sinir = [round(i * len(c) / say) for i in range(say + 1)]
            for a, b in zip(sinir, sinir[1:]):
                if a < b:
                    cik.append({"k": c[a:b], "b": c[a]["b"]})
        return cik

    def metin(self, w):
        k = w["k"]
        if not self.a["noktalama"]:
            k = re.sub(r"[.,;:…]+$", "", k)
        return harf(k, self.a["harf"])

    def _diz(self, g):
        a, S = self.a, self.S
        enb = min(self.c.en * 0.82, 1500 * S)
        boy = a["boyut"] * S
        m = [self.metin(w) for w in g["k"]]
        for _ in range(14):
            f = [self.c.font(a["font"], a["kalinlik"], boy, q) for q in m]
            en = [q.measureText(z) for q, z in zip(f, m)]
            bosluk = max(boy * 0.24, f[0].measureText(" ")) + (boy * 0.12 if a["vurgu_bicim"] == "kutu" and a["vurgu"] != "yok" else 0)
            satir, son = [[]], 0.0
            for i, e in enumerate(en):
                if satir[-1] and son + bosluk + e > enb:
                    satir.append([])
                    son = 0.0
                son += e + (bosluk if satir[-1] else 0)
                satir[-1].append(i)
            if len(satir) <= a["satir"] and max(en) <= enb:
                break
            boy *= 0.94
        if len(satir) == 2 and len(m) > 2:  # iki satırı dengele
            def fark(k):
                return abs(sum(en[:k]) - sum(en[k:]))
            k = min((q for q in range(1, len(m)) if max(sum(en[:q]) + bosluk * (q - 1), sum(en[q:]) + bosluk * (len(m) - q - 1)) <= enb),
                    key=fark, default=len(satir[0]))
            satir = [list(range(k)), list(range(k, len(m)))]
        ara = boy * 1.2
        g.update(m=m, f=f, en=en, boy=boy, satir=satir, ara=ara, u=ara * len(satir),
                 g=max(sum(en[i] for i in s) + bosluk * (len(s) - 1) for s in satir))
        yer = {}
        for j, s in enumerate(satir):
            x = -(sum(en[i] for i in s) + bosluk * (len(s) - 1)) / 2
            for i in s:
                yer[i] = (x, -g["u"] / 2 + ara * j + ara / 2 + boy * 0.35)
                x += en[i] + bosluk
        g["yer"] = yer

    def sinir(self):
        """Altyazının kaplayacağı en geniş dikdörtgen (x, y, g, u)."""
        if not self.gruplar:
            return None
        g, u = max(q["g"] for q in self.gruplar), max(q["u"] for q in self.gruplar)
        return self.c.en / 2 - g / 2, self.yer_y - u / 2, g, u

    def ciz(self, cv, t, degis=None):
        g = next((q for q in self.gruplar if q["b"] <= t < q["s"]), None)
        if not g:
            return
        a, S, sk = {**self.a, **(degis or {})}, self.S, self.c.sk
        gec = t - g["b"]
        cv.save()
        cv.translate(self.c.en / 2, self.yer_y)
        saydam = 1.0
        if a["giris"] == "pop":
            o = 0.86 + 0.14 * yay(gec / 0.18) if gec < 0.18 else 1.0
            cv.scale(o, o)
            saydam = yum((gec + 0.034) / 0.1)
        elif a["giris"] == "kay":
            saydam = yum((gec + 0.034) / 0.2)
            cv.translate(0, 34 * S * (1 - saydam))
        if a["zemin"] == "kutu":
            p = g["boy"] * 0.34
            self.c.kutu(cv, -g["g"] / 2 - p, -g["u"] / 2 - p * 0.45, g["g"] + 2 * p, g["u"] + p * 0.9, g["boy"] * 0.28,
                        a["zemin_renk"], a["zemin_saydam"] * saydam)
        soylenen = max((i for i, w in enumerate(g["k"]) if w["b"] <= t + 0.02), default=0)
        for i, w in enumerate(g["k"]):
            if a["giris"] == "kelime" and i > soylenen:
                continue
            x, y = g["yer"][i]
            secili = (a["vurgu"] == "soylenen" and i == soylenen) or (a["vurgu"] == "onemli" and w["id"] in self.onemli)
            if not g["m"][i]:
                continue
            kod, sy = a["renk"], saydam
            cv.save()
            if a["giris"] == "kelime":
                q = yum((t - w["b"] + 0.034) / 0.12)
                sy *= q
                cv.translate(0, 16 * S * (1 - q))
            if secili:
                taze = yum((t - w["b"]) / 0.1) if a["vurgu"] == "soylenen" else 1.0
                if a["vurgu_bicim"] == "kutu":
                    p, b = g["boy"] * 0.13, g["boy"]
                    self.c.kutu(cv, x - p, y - b * 0.88, g["en"][i] + 2 * p, b * 1.16, b * 0.2, a["vurgu_renk"], sy)
                    if abs(parlaklik(a["vurgu_renk"]) - parlaklik(kod)) < 0.4:
                        kod = "#111111" if parlaklik(a["vurgu_renk"]) > 0.5 else "#FFFFFF"
                    self.c.yazi(cv, g["m"][i], x, y, g["f"][i], kod, sy)
                    cv.restore()
                    continue
                if a["vurgu_bicim"] == "alticizgi":
                    b, e = g["boy"], g["en"][i] * taze
                    if a["kenar"]:
                        q = a["kenar"] * S * 0.7
                        self.c.kutu(cv, x - q, y + b * 0.13 - q, e + 2 * q, b * 0.075 + 2 * q, b * 0.05, a["kenar_renk"], sy)
                    self.c.kutu(cv, x, y + b * 0.13, e, b * 0.075, b * 0.03, a["vurgu_renk"], sy)
                else:
                    kod = a["vurgu_renk"]
                if a["vurgu_bicim"] == "buyut":
                    mx, my, o = x + g["en"][i] / 2, y - g["boy"] * 0.35, 1 + 0.13 * taze
                    cv.translate(mx, my)
                    cv.scale(o, o)
                    cv.translate(-mx, -my)
            self.c.yazi(cv, g["m"][i], x, y, g["f"][i], kod, sy, a["kenar"] * S * g["boy"] / (a["boyut"] * S), a["kenar_renk"],
                        a["golge"] and a["zemin"] == "yok")
            cv.restore()
        cv.restore()


# ---------------------------------------------------------------- animasyonlar
# Her kart kendi doğal ölçüsünü (g, u) bilir, 0,0'dan çizer. Sahne onu yüze ve altyazıya değmeyen boşluğa yerleştirir.

class Kart:
    sure = 2.2
    tam = ustu = False  # ustu: bütün ekrana çizer ama kamera görünür kalır
    satir, duzenler = None, (None,)  # başlık dar yerde başka satır sayısıyla dizilebilir

    def __init__(self, sahne, a, bas, son):
        self.s, self.c, self.a, self.bas, self.son = sahne, sahne.c, a, bas, son
        self.t_ = sahne.tarz["animasyon"]
        self.S = self.c.S
        self.enb = min(sahne.W * 0.84, 1000 * self.S)
        self.hazirla()

    def f(self, boy, metin="", kalin=None):
        return self.c.font(self.t_["font"], kalin or self.t_["kalinlik"], boy * self.S, metin)

    def h(self, m):
        return harf(str(m), self.t_["harf"])

    def sar(self, metin, boy, enb, satir=3, kalin=None):
        """Metni satırlara böler, sığmazsa küçültür: (satırlar, yazı tipi)."""
        kl = metin.split()
        while True:
            f = self.f(boy, metin, kalin)
            s = [""]
            for k in kl:
                d = (s[-1] + " " + k).strip()
                if s[-1] and f.measureText(d) > enb:
                    s.append(k)
                else:
                    s[-1] = d
            if (len(s) <= satir and max(f.measureText(q) for q in s) <= enb) or boy < 22:
                break
            boy *= 0.94
        if len(s) > 1:  # satırları dengele
            dar = enb
            while dar > enb * 0.4:
                dar *= 0.96
                d = [""]
                for k in kl:
                    e = (d[-1] + " " + k).strip()
                    if d[-1] and f.measureText(e) > dar:
                        d.append(k)
                    else:
                        d[-1] = e
                if len(d) > len(s) or max(f.measureText(q) for q in d) > dar:
                    break
                s = d
        return s, f

    def zemin(self, cv, a=1.0, golge=True):
        if self.t_["zemin"] == "dolu":
            self.c.kutu(cv, 0, 0, self.g, self.u, self.t_["kose"] * self.S, self.t_["zemin_renk"], a, golge)

    def yz(self, cv, metin, x, y, f, kod=None, a=1.0):
        serbest = self.t_["zemin"] == "yok" and not self.tam
        self.c.yazi(cv, metin, x, y, f, kod or self.t_["yazi_renk"], a, golge=serbest,
                    kenar=0.035 * f.getSize() if serbest else 0)

    def acik(self, t):
        cik = 1.0 if self.son >= self.s.sure - 0.01 else yum((self.son - t) / 0.18)  # son kart sönmeden biter
        return cik if self.bas == 0 else yum((t - self.bas + 0.034) / 0.16) * cik  # videoyu açan kart ilk karede hazır


class Baslik(Kart):
    """Kelime kelime gelen büyük yazı; istenirse üstünde küçük satır. mod tam: bütün ekranı kaplar."""
    sure = 2.0
    satir = 3
    duzenler = (1, 2, 3)

    def hazirla(self):
        self.tam = self.a.get("mod") == "tam"
        S, m = self.S, self.h(self.a["metin"])
        boy = 128 if self.tam else 92
        self.sat, self.fb = self.sar(m, boy, self.enb - (0 if self.tam else 96 * S), self.satir)
        self.kucuk = self.h(self.a.get("ust") or "")
        self.fk = self.f(38, self.kucuk, 700)
        b = self.fb.getSize()
        self.ustpay = 62 * S if self.kucuk else 0
        self.g = max([self.fb.measureText(q) for q in self.sat] + [self.fk.measureText(self.kucuk)]) + 96 * S
        self.u = self.ustpay + b * 1.14 * len(self.sat) + 62 * S
        if self.tam:
            self.g, self.u = self.s.W, self.s.H

    def ciz(self, cv, t):
        S, b, ac = self.S, self.fb.getSize(), self.acik(t)
        if self.tam:
            cv.drawPaint(self.c.boya(self.t_["zemin_renk"], ac))
            y0 = (self.u - self.ustpay - b * 1.14 * len(self.sat)) / 2 * 0.9
        else:
            self.zemin(cv, ac)
            y0 = 31 * S
        if self.kucuk:
            self.yz(cv, self.kucuk, (self.g - self.fk.measureText(self.kucuk)) / 2, y0 + 40 * S, self.fk, self.t_["vurgu_renk"], ac)
        n, vur = 0, {duz(q) for q in str(self.a.get("vurgu") or "").split()}
        for j, s in enumerate(self.sat):
            x, y = (self.g - self.fb.measureText(s)) / 2, y0 + self.ustpay + b * (0.93 + 1.14 * j)
            for k in s.split():
                q = (t - self.bas - 0.07 * n) / 0.26
                o = yay(q) if self.t_["giris"] == "pop" else 1.0
                a = ac * yum(q * 1.6 + 0.1)
                e = self.fb.measureText(k)
                cv.save()
                if self.t_["giris"] == "kay":
                    cv.translate(0, 40 * S * (1 - yum(q)))
                cv.translate(x + e / 2, y - b * 0.35)
                cv.scale(max(0.3, o), max(0.3, o))
                self.yz(cv, k, -e / 2, b * 0.35, self.fb, self.t_["vurgu_renk"] if duz(k) in vur else None, a)
                cv.restore()
                x += e + self.fb.measureText(" ")
                n += 1


class Liste(Kart):
    """Maddeler söylendikçe tek tek gelir, geleninin yanında işaret yanar."""

    def hazirla(self):
        S = self.S
        self.madde = [(self.h(m["metin"]), t) for m, t in zip(self.a["maddeler"], self.a["_zaman"])]
        self.bas_y = self.h(self.a.get("baslik") or "")
        boy = 52
        while True:
            self.fm = self.f(boy, "".join(m for m, _ in self.madde), 700)
            e = max(self.fm.measureText(m) for m, _ in self.madde)
            if e <= self.enb - 190 * S or boy < 26:
                break
            boy *= 0.94
        self.fb = self.f(40, self.bas_y)
        self.sy = 86 * S
        self.g = max(e + 190 * S, self.fb.measureText(self.bas_y) + 96 * S, 420 * S)
        self.ust = (84 if self.bas_y else 28) * S
        self.u = self.ust + self.sy * len(self.madde) + 28 * S

    def ciz(self, cv, t):
        S, sk, ac = self.S, self.c.sk, self.acik(t)
        self.zemin(cv, ac)
        if self.bas_y:
            self.yz(cv, self.bas_y, 48 * S, 66 * S, self.fb, self.t_["vurgu_renk"], ac)
        for i, (m, z) in enumerate(self.madde):
            q = yum((t - z + 0.05) / 0.28)
            if q <= 0:
                continue
            y = self.ust + self.sy * (i + 0.5)
            cv.save()
            cv.translate(-26 * S * (1 - q), 0)
            r = 25 * S * max(0.2, yay((t - z + 0.05) / 0.3))
            cv.drawCircle(73 * S, y, r, self.c.boya(self.t_["vurgu_renk"], ac * q))
            yol = sk.Path()
            yol.moveTo(62 * S, y + 1 * S)
            yol.lineTo(70 * S, y + 9 * S)
            yol.lineTo(85 * S, y - 8 * S)
            cv.drawPath(yol, self.c.boya("#111111" if parlaklik(self.t_["vurgu_renk"]) > 0.5 else "#FFFFFF", ac * q,
                                         Style=sk.Paint.kStroke_Style, StrokeWidth=6 * S, StrokeCap=sk.Paint.kRound_Cap,
                                         StrokeJoin=sk.Paint.kRound_Join))
            self.yz(cv, m, 122 * S, y + self.fm.getSize() * 0.35, self.fm, None, ac * q)
            cv.restore()


class Sayi(Kart):
    """Sıfırdan sayan büyük sayı ve altında ne olduğu."""
    sure = 2.6

    def bicim(self, v):
        o = int(self.a.get("ondalik") or 0)
        s = f"{v:,.{o}f}".replace(",", "#").replace(".", ",").replace("#", ".")
        return f"{self.a.get('on') or ''}{s}{self.a.get('son') or ''}"

    def hazirla(self):
        S, m = self.S, self.bicim(float(self.a["deger"]))
        boy = 150
        while self.f(boy, m).measureText(m) > self.enb - 110 * S and boy > 40:
            boy *= 0.94
        self.fb = self.f(boy, m)
        self.et = self.h(self.a.get("etiket") or "")
        self.es, self.fe = self.sar(self.et, 42, self.enb - 110 * S, 2, 700) if self.et else ([], None)
        self.g = max([self.fb.measureText(m)] + [self.fe.measureText(q) for q in self.es]) + 110 * S
        self.u = self.fb.getSize() * 1.0 + 70 * S + len(self.es) * 52 * S

    def ciz(self, cv, t):
        S, ac, b = self.S, self.acik(t), self.fb.getSize()
        self.zemin(cv, ac)
        m = self.bicim(float(self.a["deger"]) * yum((t - self.bas) / 0.9))
        self.yz(cv, m, (self.g - self.fb.measureText(m)) / 2, 30 * S + b * 0.85, self.fb, self.t_["vurgu_renk"], ac)
        for j, q in enumerate(self.es):
            self.yz(cv, q, (self.g - self.fe.measureText(q)) / 2, 30 * S + b + (46 + 52 * j) * S, self.fe, None, ac)


class Gorsel(Kart):
    """Kullanıcının resmi ya da videosu. mod kart: köşede çerçeveli; mod tam: ekranı doldurur, ses devam eder."""
    sure = 2.6

    def hazirla(self):
        import cv2
        import numpy as np
        yol = self.s.dosya(self.a["dosya"])
        self.tam = self.a.get("mod", "kart") == "tam"
        self.v, self.im, self.akis = None, None, None
        if yol.suffix.lower() in RESIM_UZANTI:
            r = cv2.imdecode(np.fromfile(str(yol), np.uint8), cv2.IMREAD_UNCHANGED)
            if r is None:
                raise Dur(f"{yol.name} resim olarak açılamadı.")
            r = cv2.cvtColor(r, {2: cv2.COLOR_GRAY2RGBA}.get(r.ndim, cv2.COLOR_BGR2RGBA if r.shape[-1] == 3 else cv2.COLOR_BGRA2RGBA))
            k = min(1.0, 2000 / max(r.shape[:2]))
            if k < 1:
                r = cv2.resize(r, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
            self.im = resim(self.c.sk, r)
            w, h = r.shape[1], r.shape[0]
        else:
            self.v = Video(yol)
            w, h = self.v.en, self.v.boy
        if self.tam:
            self.g, self.u = self.s.W, self.s.H
            self.w, self.h_ = w, h
        else:
            k = min(self.enb * 0.86 / w, 640 * self.S / h)
            self.g, self.u = w * k, h * k
        if self.v:
            k = max(self.g / w, self.u / h) if self.tam else self.g / w
            k = min(k, 1.0) if self.tam else k
            self.ve, self.vb = (max(2, int(q * k / 2) * 2) for q in (w, h))
            self.sira = -1
            self.vbas = float(self.a.get("dosya_bas") or 0)

    def kare(self, t):
        """Videoda sırayla okur; atlamada (bak komutu) tek kare alır."""
        if self.im is not None:
            return self.im
        n = int(round((t - self.bas) * self.s.F))
        if n == 0 or (self.akis is not None and n == self.sira + 1):
            if n == 0:
                self.akis = self.v.kareler(self.vbas, None, self.ve, self.vb, self.s.F)
            k = next(self.akis, None)
            if k is not None:
                self.son_kare = resim(self.c.sk, k)
            self.sira = n
        elif n != self.sira:
            self.akis, self.sira = None, -1
            self.son_kare = resim(self.c.sk, self.v.kare(self.vbas + t - self.bas, self.ve, self.vb))
        return self.son_kare

    def ciz(self, cv, t):
        sk, ac = self.c.sk, self.acik(t)
        im = self.kare(t)
        ornek = sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear)
        if self.tam:
            k = max(self.g / im.width(), self.u / im.height()) * (1.02 + 0.05 * (t - self.bas) / max(0.5, self.son - self.bas))
            w, h = im.width() * k, im.height() * k
            cv.drawImageRect(im, sk.Rect.MakeXYWH((self.g - w) / 2, (self.u - h) / 2, w, h), ornek, sk.Paint(Alphaf=ac))
            return
        r = self.t_["kose"] * self.S
        rr = self.c.kutu(cv, 0, 0, self.g, self.u, r, self.t_["zemin_renk"], ac, True)
        cv.save()
        cv.clipRRect(rr, sk.ClipOp.kIntersect, True)
        cv.drawImageRect(im, sk.Rect.MakeWH(self.g, self.u), ornek, sk.Paint(Alphaf=ac))
        cv.restore()


class Isim(Kart):
    """Konuşanın adı ve ne yaptığı."""
    sure = 3.0

    def hazirla(self):
        S = self.S
        self.ad, self.un = self.h(self.a["isim"]), self.h(self.a.get("unvan") or "")
        self.fa, self.fu = self.f(56, self.ad), self.f(36, self.un, 600)
        self.g = max(self.fa.measureText(self.ad), self.fu.measureText(self.un)) + 96 * S
        self.u = (150 if self.un else 104) * S

    def ciz(self, cv, t):
        S, ac = self.S, self.acik(t)
        q = yum((t - self.bas) / 0.35)
        cv.save()
        cv.clipRect(self.c.sk.Rect.MakeXYWH(-60 * S, -60 * S, (self.g + 120 * S) * q, self.u + 140 * S))
        self.zemin(cv, ac)
        self.c.kutu(cv, 24 * S, 28 * S, 8 * S, self.u - 56 * S, 4 * S, self.t_["vurgu_renk"], ac)
        self.yz(cv, self.ad, 56 * S, 72 * S, self.fa, None, ac)
        if self.un:
            self.yz(cv, self.un, 56 * S, 120 * S, self.fu, None, ac * 0.85)
        cv.restore()


class Kalem:
    """Çizim dosyasının kullandığı araçlar. Ölçü birimi: dikey videoda ekran 1080x1920, biçim ne olursa olsun kısa kenar 1080."""

    def __init__(self, cizim):
        s, a = cizim.s, cizim.t_
        self._c, self._s = cizim, s
        self.sk, S = s.c.sk, s.c.S
        self._z = Cizer(s.W / S, s.H / S, s.c.klasorler)
        self.en, self.boy, self.sure = s.W / S, s.H / S, cizim.son - cizim.bas
        self.zemin, self.yazi_renk, self.vurgu, self.font, self.kalinlik = (a[q] for q in ("zemin_renk", "yazi_renk", "vurgu_renk", "font", "kalinlik"))
        r = s.alt.sinir()
        self.altyazi = (r[1] / S, (r[1] + r[3]) / S) if r else None
        self.guvenli = tuple(q / S for q in s.guv)
        self.yuz, self.cv, self._im, self._resim, self._not, self._yer = None, None, None, {}, None, []

    # hareket
    def gir(self, t, bas=0.0, sure=0.35):
        """0'dan 1'e yumuşak geçiş: bas anında başlar, sure saniye sürer."""
        return yum((t - bas) / max(1e-3, sure))

    def zipla(self, t, bas=0.0, sure=0.35):
        """gir gibi, ama sonunda hafif taşar."""
        return yay((t - bas) / max(1e-3, sure)) if t > bas else 0.0

    def soz(self, kelime):
        """Kelimenin (ya da döküm numarasının) söylendiği an, sahnenin başından saniye."""
        for w in self._s.sira:
            if w["b"] >= self._c.bas - 0.1 and (w["id"] == kelime if isinstance(kelime, int) else duz(str(kelime)) == duz(w["k"])):
                return w["b"] - self._c.bas
        raise ValueError(f"'{kelime}' bu animasyon başladıktan sonra söylenmiyor")

    @contextlib.contextmanager
    def grup(self, x=0, y=0, olcek=1.0, aci=0.0, saydam=1.0):
        """İçinde çizilenleri birlikte taşır, büyütür, döndürür, soldurur; (x, y) yeni sıfır noktasıdır."""
        self.cv.save()
        self.cv.translate(x, y)
        self.cv.rotate(aci)
        self.cv.scale(max(1e-3, olcek), max(1e-3, olcek))
        if saydam < 1:
            self.cv.saveLayerAlpha(None, int(255 * max(0.0, saydam)))
        try:
            yield
        finally:
            if saydam < 1:
                self.cv.restore()
            self.cv.restore()

    def _sekil(self, ad, x, y, g, u, saydam):
        """Deneme çiziminde şeklin ekrandaki yerini kaydeder."""
        if self._not is not None and saydam > 0.5 and min(g, u) > 0:
            r = self.cv.getTotalMatrix().mapRect(self.sk.Rect.MakeXYWH(x, y, g, u))
            if not r.intersect(self.sk.Rect.Make(self.cv.getDeviceClipBounds())):  # kırpılan kısım görünmez
                return
            self._yer.append((ad, r.left(), r.top(), r.right(), r.bottom()))

    # çizim
    def doldur(self, renk_=None, saydam=1.0):
        self.cv.drawPaint(self._z.boya(renk_ or self.zemin, saydam))

    def kutu(self, x, y, g, u, renk_=None, kose=28, saydam=1.0, golge=False, cizgi=0):
        """cizgi > 0 ise içi boş çerçeve, o kalınlıkta."""
        if cizgi:
            r = self.sk.RRect.MakeRectXY(self.sk.Rect.MakeXYWH(x, y, max(0, g), max(0, u)), kose, kose)
            self.cv.drawRRect(r, self._cizgi(renk_ or self.vurgu, cizgi, saydam))
        else:
            self._z.kutu(self.cv, x, y, max(0, g), max(0, u), kose, renk_ or self.zemin, saydam, golge)
            self._sekil("bir kutu", x, y, g, u, saydam)

    def daire(self, x, y, r, renk_=None, saydam=1.0, cizgi=0, oran=1.0):
        """oran 0-1: çerçevenin ne kadarı çizili (tepeden başlar, saat yönünde)."""
        if cizgi:
            self.cv.drawArc(self.sk.Rect.MakeLTRB(x - r, y - r, x + r, y + r), -90, 360 * min(1.0, max(0.0, oran)), False,
                            self._cizgi(renk_ or self.vurgu, cizgi, saydam))
        else:
            self.cv.drawCircle(x, y, max(0, r), self._z.boya(renk_ or self.vurgu, saydam))
            self._sekil("bir daire", x - r, y - r, 2 * r, 2 * r, saydam)

    def _cizgi(self, kod, kalin, saydam):
        P = self.sk.Paint
        return self._z.boya(kod, saydam, Style=P.kStroke_Style, StrokeWidth=kalin, StrokeCap=P.kRound_Cap, StrokeJoin=P.kRound_Join)

    def cizgi(self, noktalar, renk_=None, kalin=10, oran=1.0, saydam=1.0, egri=False, ok=False):
        """Noktalardan geçen çizgi; oran büyüdükçe elle çiziliyormuş gibi ilerler. egri: yumuşak, ok: ucunda ok başı."""
        n = [tuple(map(float, q)) for q in noktalar]
        if egri and len(n) > 2:
            u = [n[0], *n, n[-1]]
            n = [tuple(0.5 * (2 * b[i] + (c[i] - a[i]) * h + (2 * a[i] - 5 * b[i] + 4 * c[i] - e[i]) * h * h + (3 * b[i] - a[i] - 3 * c[i] + e[i]) * h ** 3)
                       for i in (0, 1)) for a, b, c, e in zip(u, u[1:], u[2:], u[3:]) for h in (j / 16 for j in range(16))] + [n[-1]]
        boy = [math.dist(a, b) for a, b in zip(n, n[1:])]
        kalan, yol = sum(boy) * min(1.0, max(0.0, oran)), [n[0]]
        if kalan <= 0:
            return
        for a, b, m in zip(n, n[1:], boy):
            h = min(1.0, kalan / m) if m else 1.0
            yol.append((a[0] + (b[0] - a[0]) * h, a[1] + (b[1] - a[1]) * h))
            kalan -= m
            if kalan <= 0:
                break
        boya = self._cizgi(renk_ or self.vurgu, kalin, saydam)
        p = self.sk.Path()
        p.moveTo(*yol[0])
        for q in yol[1:]:
            p.lineTo(*q)
        if ok:
            (x, y), geri = yol[-1], next((q for q in reversed(yol) if math.dist(q, yol[-1]) > kalin), yol[0])
            yon = math.atan2(y - geri[1], x - geri[0])
            for e in (2.6, -2.6):
                p.moveTo(x, y)
                p.lineTo(x + 3.4 * kalin * math.cos(yon + e), y + 3.4 * kalin * math.sin(yon + e))
        self.cv.drawPath(p, boya)

    def yazi(self, metin, x, y, boy=72, renk_=None, hiza="orta", saydam=1.0, kalinlik=None, font=None, enb=None, golge=False):
        """Tek satır yazı; y harflerin oturduğu çizgi. hiza: sol, orta, sag. enb: en çok bu genişlik, sığmazsa küçülür. Genişliğini döndürür."""
        metin = harf(str(metin), self._c.t_["harf"])
        f = self._z.font(font or self.font, kalinlik or self.kalinlik, boy, metin)
        g = f.measureText(metin)
        if enb and g > enb:
            boy *= enb / g
            f = self._z.font(font or self.font, kalinlik or self.kalinlik, boy, metin)
            g = f.measureText(metin)
        x -= {"sol": 0, "orta": g / 2, "sag": g}[hiza]
        self._z.yazi(self.cv, metin, x, y, f, renk_ or self.yazi_renk, saydam, golge=golge)
        if self._not is not None and saydam > 0.5:
            r = self.cv.getTotalMatrix().mapRect(self.sk.Rect.MakeLTRB(x, y - boy * 0.74, x + g, y + boy * 0.06))
            self._not.append((metin, r.left(), r.top(), r.right(), r.bottom(), r.height() / 0.8))
        return g

    def resim(self, dosya, x, y, g, u, kose=28, saydam=1.0):
        """Klasördeki resmi bu dikdörtgeni dolduracak şekilde koyar."""
        if dosya not in self._resim:
            yol = self._s.dosya(dosya)
            im = self.sk.Image.MakeFromEncoded(self.sk.Data.MakeWithCopy(yol.read_bytes()))
            if im is None:
                raise ValueError(f"{yol.name} resim olarak açılamadı")
            self._resim[dosya] = im
        self._sekil(str(dosya), x, y, g, u, saydam)
        self._koy(self._resim[dosya], None, x, y, g, u, kose, saydam)

    def kamera(self, x, y, g, u, kose=28, yakin=1.0, saydam=1.0):
        """Konuşanın canlı görüntüsünü bu dikdörtgene koyar, yüz ortada kalır."""
        self._sekil("kamera penceresi", x, y, g, u, saydam)
        if self._im is None:
            return
        f = self.yuz
        self._koy(self._im, (f[0] + f[2] / 2, f[1] + f[3] * 0.62) if f else (self.en / 2, self.boy * 0.42), x, y, g, u, kose, saydam, yakin)

    def _koy(self, im, orta, x, y, g, u, kose, saydam, yakin=1.0):
        sk, w, h = self.sk, im.width(), im.height()
        if min(g, u) <= 1:
            return
        k = max(g / w, u / h) * max(1.0, yakin)
        kg, ku = g / k, u / k
        o = w / self.en if orta else 1
        mx, my = (orta[0] * o, orta[1] * o) if orta else (w / 2, h / 2)
        sx, sy = min(max(mx - kg / 2, 0), w - kg), min(max(my - ku / 2, 0), h - ku)
        self.cv.save()
        self.cv.clipRRect(sk.RRect.MakeRectXY(sk.Rect.MakeXYWH(x, y, g, u), kose, kose), sk.ClipOp.kIntersect, True)
        self.cv.drawImageRect(im, sk.Rect.MakeXYWH(sx, sy, kg, ku), sk.Rect.MakeXYWH(x, y, g, u),
                              sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear), sk.Paint(Alphaf=saydam))
        self.cv.restore()


class Cizim(Kart):
    """O söze özel sahne: yapay zekanın yazdığı küçük Python dosyası, içinde ciz(k, t). mod ustu: kameranın üstüne; mod tam: bütün ekran."""
    sure = 3.0
    tam = True

    def hazirla(self):
        self.ustu = self.a.get("mod", "ustu") != "tam"
        self.g, self.u = self.s.W, self.s.H
        self.yol = self.s.dosya(self.a["dosya"])
        ad = {}
        try:
            exec(compile(self.yol.read_text(encoding="utf-8-sig"), str(self.yol), "exec"), ad)
        except Exception as e:
            raise self._hata(e)
        if not callable(ad.get("ciz")):
            raise Dur(f"{self.yol.name}: içinde ciz(k, t) adında bir fonksiyon olmalı.")
        self.islev, self.k = ad["ciz"], None

    def acik(self, t):
        # bütün ekranı alan sahne sert kesmeyle girip çıkar; solarken penceredeki yüzle arkadaki yüz üst üste biniyordu
        return super().acik(t) if self.ustu else float(self.bas <= t + 1e-6 and (t < self.son - 1e-6 or self.son >= self.s.sure - 0.01))

    def _hata(self, e):
        satir = next((q.lineno for q in reversed(traceback.extract_tb(e.__traceback__)) if q.filename == str(self.yol)), getattr(e, "lineno", "?"))
        return e if isinstance(e, Dur) else Dur(f"{self.yol.name}, {satir}. satır: {type(e).__name__}: {e}")

    def ciz(self, cv, t):
        S, k = self.S, self.k
        f = self.s.yuz_kutusu(self.s.kesimde(t), t)
        k.yuz = (f[0] / S, f[1] / S, (f[2] - f[0]) / S, (f[3] - f[1]) / S) if f else None
        k.cv = cv
        kat, ac = cv.getSaveCount(), self.acik(t)
        if ac < 1:
            cv.saveLayerAlpha(None, int(255 * ac))
        else:
            cv.save()
        cv.scale(S, S)
        try:
            self.islev(k, t - self.bas)
        except Exception as e:
            raise self._hata(e)
        finally:
            cv.restoreToCount(kat)

    def dene(self, ad):
        """Bütün süreyi boşa çizer: hata render'da değil burada çıksın, yazı yüze ya da altyazıya binmesin."""
        self.k, sorun, enb = Kalem(self), {}, {}
        n = max(8, int((self.son - self.bas) * 8))
        for i in range(n):
            t = self.bas + (self.son - self.bas) * (i + 0.5) / n
            self.k._not, self.k._yer = [], []
            self.ciz(self.c.sk.PictureRecorder().beginRecording(self.c.sk.Rect.MakeWH(self.s.W, self.s.H)), t)
            f, s, (gx0, gy0, gx1, gy1) = self.s.yuz_kutusu(self.s.kesimde(t), t), self.s.alt.sinir(), self.s.guv
            for m, x0, y0, x1, y1, boy in self.k._not:
                def biner(q):
                    return x0 < q[2] and q[0] < x1 and y0 < q[3] and q[1] < y1
                if self.ustu and f and biner(f):
                    sorun[f'"{m}" yazısı', "yüzün üstüne geliyor"] = t
                if s and biner((s[0], s[1], s[0] + s[2], s[1] + s[3])):
                    sorun[f'"{m}" yazısı', "altyazıya biniyor"] = t
                if x0 < gx0 * 0.5 or x1 > self.s.W - gx0 * 0.5 or y0 < gy0 * 0.9 or y1 > self.s.H - (self.s.H - gy1) * 0.8:
                    sorun[f'"{m}" yazısı', "ekranın kenarında, uygulamanın düğmeleri kapatabilir"] = t
                if boy > enb.get(m, (0, 0))[0]:
                    enb[m] = boy, t
            for m, x0, y0, x1, y1 in self.k._yer:
                def ortak(q):
                    return max(0, min(x1, q[2]) - max(x0, q[0])) * max(0, min(y1, q[3]) - max(y0, q[1])) / ((q[2] - q[0]) * (q[3] - q[1]))
                if self.ustu and f and ortak(f) > 0.12:
                    sorun[m, "yüzü kapatıyor"] = t
                # altyazının tamamını taşıyan zemin sorun değil, bir kısmına giren şekil sorun
                if s and 0.03 < ortak((s[0], s[1], s[0] + s[2], s[1] + s[3])) < 0.97:
                    sorun[m, "altyazının arkasına taşıyor"] = t
        self.k._not = None
        sorun.update({(f'"{m}" yazısı', "telefonda okunmayacak kadar küçük"): t for m, (boy, t) in enb.items() if boy < 34 * self.S})
        for (m, ne), t in list(sorun.items())[:6]:
            self.s.uyari.append(f"{ad} ({self.yol.name}): {m} {ne} ({t - self.bas:.1f}. saniyesinde).")


KARTLAR = {"cizim": (Cizim, ("dosya",)), "baslik": (Baslik, ("metin",)), "liste": (Liste, ("maddeler",)), "sayi": (Sayi, ("deger",)),
           "gorsel": (Gorsel, ("dosya",)), "isim": (Isim, ("isim",))}
KART_ALAN = {"tur", "kelime", "an", "sure", "yer", "metin", "ust", "vurgu", "mod", "maddeler", "baslik", "deger", "on", "son",
             "ondalik", "etiket", "dosya", "dosya_bas", "isim", "unvan"}
PLAN_ALAN = {"parcalar", "bicim", "yerlesim", "duzelt", "onemli", "animasyonlar", "tarz", "muzik", "muzik_db", "ad"}


# ---------------------------------------------------------------- sahne: plan + tarz + kaynaklar

class Sahne:
    def __init__(self, plan_yolu):
        self.plan_yolu = Path(plan_yolu).resolve()
        if not self.plan_yolu.is_file():
            raise Dur(f"Plan bulunamadı: {plan_yolu}")
        self.is_ = self.plan_yolu.parent
        try:
            p = json.loads(self.plan_yolu.read_text(encoding="utf-8-sig"))
        except json.JSONDecodeError as e:
            raise Dur(f"plan.json bozuk: {e}")
        d = self.is_ / "dokum.json"
        if not d.is_file():
            raise Dur("Bu klasörde dokum.json yok, önce dok komutunu çalıştır.")
        self.dokum = json.loads(d.read_text(encoding="utf-8"))
        fazla = set(p) - PLAN_ALAN
        if fazla:
            raise Dur(f"plan.json içinde bilinmeyen alan: {', '.join(fazla)}. Alanlar: {', '.join(sorted(PLAN_ALAN))}")
        self.p, self.uyari = p, []
        self.kaynak = [Video(v["yol"]) for v in self.dokum["videolar"]]
        self.kok = self.kaynak[0].yol.parent
        self.tarz, self.tarz_yolu = tarz_oku([self.is_, self.kok, Path.cwd()])
        if p.get("tarz"):
            tarz_birles(self.tarz, p["tarz"], "plan.json tarz")
        self.F = min(self.kaynak[0].fps, 60.0)
        while self.F > 31:
            self.F /= 2
        for kesin in (24000 / 1001, 30000 / 1001):
            if abs(self.F - kesin) < 0.006:
                self.F = kesin
        self.dokum["kelimeler_v"] = [[w for w in self.dokum["kelimeler"] if w["v"] == i] for i in range(len(self.dokum["videolar"]))]
        self.kelime = {w["id"]: w for w in self.dokum["kelimeler"]}
        self._bicim()
        self._parcala()
        self._kadraj()
        self._altyazi_kur()
        self._kart_kur()

    def dosya(self, ad):
        for k in (Path(ad), self.is_ / ad, self.kok / ad, Path.cwd() / ad):
            if k.is_file():
                return k
        raise Dur(f"Dosya bulunamadı: {ad}")

    # -- biçim
    def _bicim(self):
        v = self.kaynak[0]
        b = self.p.get("bicim") or ("dikey" if v.boy > v.en * 1.1 else "yatay" if v.en > v.boy * 1.1 else "kare")
        if b not in BICIM:
            raise Dur(f"bicim şunlardan biri olmalı: {', '.join(BICIM)}")
        self.W, self.H = BICIM[b]
        self.dikey = self.H > self.W * 1.1
        if self.p.get("yerlesim") not in (None, "kirp", "sigdir"):
            raise Dur("yerlesim 'kirp' ya da 'sigdir' olmalı.")

    # -- kesme
    def _parcala(self):
        """Plandaki parçaları sessizliği atılmış kesimlere çevirir: {v, a, b, n (kare), t (çıktı saniyesi), p}."""
        on, arka = TEMPO[self.tarz["kesme"]["tempo"]]
        pr = self.p.get("parcalar")
        if not isinstance(pr, list) or not pr:
            raise Dur("plan.json içinde 'parcalar' listesi boş.")
        self.kesim, self.sira = [], []
        kare = 0
        for no, x in enumerate(pr):
            if isinstance(x, dict):
                v = int(x.get("video", 0))
                if not 0 <= v < len(self.kaynak):
                    raise Dur(f"{no + 1}. parça: {v} numaralı video yok.")
                a, b = float(x.get("bas", 0)), float(x.get("son", self.kaynak[v].sure))
                b = min(b, self.kaynak[v].sure)
                if b - a < 0.15:
                    raise Dur(f"{no + 1}. parça çok kısa ya da saniyeleri ters ({a}-{b}).")
                araliklar = [(a, b)]
                ic = [w for w in self.dokum["kelimeler"] if w["v"] == v and a <= (w["b"] + w["s"]) / 2 <= b]
            else:
                if isinstance(x, int):
                    x = [x, x]
                if not (isinstance(x, list) and len(x) == 2 and all(isinstance(q, int) for q in x)):
                    raise Dur(f"{no + 1}. parça [ilk kelime, son kelime] ya da {{\"bas\": 1.2, \"son\": 4.5}} biçiminde olmalı.")
                i, j = x
                if i not in self.kelime or j not in self.kelime or i > j or self.kelime[i]["v"] != self.kelime[j]["v"]:
                    raise Dur(f"{no + 1}. parça [{i}, {j}] dökümdeki kelime numaralarıyla uyuşmuyor.")
                v = self.kelime[i]["v"]
                ic = [self.kelime[q] for q in range(i, j + 1)]
                a, b = self._kenar(v, i, "bas"), self._kenar(v, j, "son")
                araliklar = []
                for p, q in self.dokum["videolar"][v]["bolgeler"]:
                    p, q = max(p, a), min(q, b)
                    if q - p < 0.05 or (0.2 < q - p < 2.5 and kelimesiz(p, q, self.dokum["kelimeler_v"][v])):
                        continue
                    # kesilen kenarda pay, komşu kelimeye girmesin diye yalnız gerçek sessizlikte bırakılır
                    p2 = max(0.0, p - on) if p > a or self._sessiz(v, a, -1) else p - 0.01
                    q2 = min(self.kaynak[v].sure, q + arka) if q < b or self._sessiz(v, b, 1) else q + 0.01
                    if araliklar and p2 - araliklar[-1][1] < 0.12:
                        araliklar[-1] = (araliklar[-1][0], q2)
                    else:
                        araliklar.append((p2, q2))
                if not araliklar:
                    raise Dur(f"{no + 1}. parçada konuşma bulunamadı.")
            ilk = len(self.kesim)
            for a, b in araliklar:
                n = max(2, round((b - a) * self.F))
                self.kesim.append({"v": v, "a": a, "b": a + n / self.F, "n": n, "f": kare, "t": kare / self.F, "p": no})
                kare += n
            for w in ic:
                m = (w["b"] + w["s"]) / 2
                k = min(self.kesim[ilk:], key=lambda q: max(q["a"] - m, m - q["b"], 0))
                son = k["t"] + k["n"] / self.F
                b_ = min(son - 0.05, max(k["t"], k["t"] + w["b"] - k["a"]))
                self.sira.append({"id": w["id"], "k": w["k"], "b": b_, "s": min(son, max(b_ + 0.05, k["t"] + w["s"] - k["a"])),
                                  "uc": bool(re.search(r"[.!?…]$", w["k"])) or w is ic[-1]})
        self.N, self.sure = kare, kare / self.F

    def _bosluk(self, v, i, yon):
        w, k = self.kelime[i], self.kelime.get(i + yon)
        return w, k if k and k["v"] == v else None

    def _kenar(self, v, i, yan):
        """Kelimenin başındaki ya da sonundaki en sessiz yer (saniye)."""
        w, k = self._bosluk(v, i, -1 if yan == "bas" else 1)
        if not k:
            return max(0.0, w["b"] - 0.5) if yan == "bas" else min(self.kaynak[v].sure, w["s"] + 0.6)
        sol, sag = (k, w) if yan == "bas" else (w, k)
        a, b = (sol["b"] + sol["s"]) / 2, (sag["b"] + sag["s"]) / 2
        # araya düşen gerçek sessizlik varsa onun ortası
        bol = self.dokum["videolar"][v]["bolgeler"]
        ara = [(p[1], q[0]) for p, q in zip(bol, bol[1:]) if p[1] >= a - 0.02 and q[0] <= b + 0.02]
        if ara:
            return sum(max(ara, key=lambda q: q[1] - q[0])) / 2
        e = self._enerji(v)
        i0, i1 = int(a * 100), max(int(a * 100) + 1, int(b * 100))
        import numpy as np
        d = np.convolve(e, np.ones(3) / 3, "same")[i0:i1]
        return (i0 + int(d.argmin()) + 0.5) / 100

    def _sessiz(self, v, t, yon):
        """t bir konuşma bölgesinin içinde değilse gerçek sessizliktir."""
        return not any(p + 0.02 < t < q - 0.02 for p, q in self.dokum["videolar"][v]["bolgeler"])

    def _enerji(self, v):
        if not hasattr(self, "_e"):
            self._e = {}
        if v not in self._e:
            self._e[v] = enerji(self.kaynak[v].pcm(16000, 1)[:, 0])
        return self._e[v]

    # -- kadraj ve yakınlaşma
    def _kadraj(self):
        import numpy as np
        ist = self.tarz["kesme"]
        g = self.tarz["goruntu"]
        self.ek = "" if (g["parlaklik"], g["kontrast"], g["doygunluk"]) == (0, 1, 1) else \
            f"eq=brightness={g['parlaklik']}:contrast={g['kontrast']}:saturation={g['doygunluk']}"
        yakin = False
        for i, k in enumerate(self.kesim):
            v = self.kaynak[k["v"]]
            iz = np.array([q[1:] for q in self.dokum["videolar"][k["v"]]["yuz"] if k["a"] - 0.6 <= q[0] <= k["b"] + 0.6])
            yuz = np.median(iz, 0) if len(iz) else None
            r, R = v.en / v.boy, self.W / self.H
            sig = self.p.get("yerlesim") == "sigdir" or (self.p.get("yerlesim") is None and yuz is None and max(r / R, R / r) > 1.25)
            k["sig"] = sig
            if sig:
                k.update(kirp=None, q=1.0)
                gw, gh = (1.0, R / r) if r > R else (r / R, 1.0)
                fy = None if yuz is None else ((1 - gw) / 2 + yuz[0] * gw, (1 - gh) / 2 + yuz[1] * gh, yuz[2] * gw, yuz[3] * gh)
            else:
                gw, gh = (R / r, 1.0) if r > R else (1.0, r / R)
                cx, cy = (yuz[0] + yuz[2] / 2, yuz[1] + yuz[3] / 2) if yuz is not None else (0.5, 0.42)
                x = min(1 - gw, max(0, cx - gw / 2))
                y = min(1 - gh, max(0, cy - gh * 0.38))
                k["kirp"] = (x, y, gw, gh)
                k["q"] = min(1.25, max(1.0, v.en * gw / self.W))
                fy = None if yuz is None else ((yuz[0] - x) / gw, (yuz[1] - y) / gh, yuz[2] / gw, yuz[3] / gh)
            k["yuz"] = fy
            yakin = not yakin if i and ist["yakinlasma"] == "kesmede" and not sig else (yakin and ist["yakinlasma"] == "kesmede")
            k["z"] = 1 + ist["miktar"] * yakin

    def _kartta_uzak(self):
        """Kart varken yakın kadraj kullanılmaz: karta yer kalır, yüz büyüyüp karta girmez."""
        for q in self.kesim:
            if any((not k.tam or k.ustu) and k.bas < q["t"] + q["n"] / self.F and k.son > q["t"] for k in self.kart):
                q["z"] = 1.0

    def buyutme(self, k, t):
        """Bu anda kadrajın büyütmesi ve merkezi."""
        ist, gec = self.tarz["kesme"], t - k["t"]
        z = k["z"]
        if ist["yakinlasma"] == "yavas" and not k["sig"]:
            # aynı parçanın kesimleri tek uzun yaklaşma gibi görünür
            ilk = next(q for q in self.kesim if q["p"] == k["p"])
            z = 1 + ist["miktar"] * min(1.0, (t - ilk["t"]) / 6.0)
        if ist["gecis"] == "zum" and k["f"] and not k["sig"]:
            z *= 1 + 0.10 * (1 - yum(gec / 0.22))
        y = k["yuz"]
        cx, cy = (y[0] + y[2] / 2, y[1] + y[3] / 2) if y else (0.5, 0.42)
        return z, cx, cy

    def yuz_kutusu(self, k, t):
        """Yüzün ekrandaki yeri, saç ve çene payıyla (x0, y0, x1, y1) piksel."""
        if not k["yuz"]:
            return None
        z, cx, cy = self.buyutme(k, t)
        x, y, g, u = k["yuz"]
        ox, oy = min(max(cx * (1 - z), 1 - z), 0), min(max(cy * (1 - z), 1 - z), 0)
        x0, x1 = x - 0.10 * g, x + 1.10 * g
        y0, y1 = y - 0.34 * u, y + 1.06 * u
        return (x0 * z + ox) * self.W, (y0 * z + oy) * self.H, (x1 * z + ox) * self.W, (y1 * z + oy) * self.H

    def kesimde(self, t):
        import bisect
        i = bisect.bisect_right([k["t"] for k in self.kesim], t + 1e-6) - 1
        return self.kesim[max(0, i)]

    # -- altyazı
    def _altyazi_kur(self):
        self.c = Cizer(self.W, self.H, [self.is_, self.kok, Path.cwd()])
        a = self.tarz["altyazi"]
        duzelt = {}
        for k, v in (self.p.get("duzelt") or {}).items():
            if not str(k).isdigit() or int(k) not in self.kelime:
                raise Dur(f"duzelt içinde '{k}' diye bir kelime numarası yok.")
            duzelt[int(k)] = str(v)
        onemli = set(self.p.get("onemli") or [])
        if a["vurgu"] == "onemli" and not onemli:
            self.uyari.append("Tarzda yalnız önemli kelimeler renkli, ama planda 'onemli' listesi boş; hiçbir kelime renklenmez.")
        kl = []
        for w in self.sira:
            m = duzelt.get(w["id"], w["k"]).strip()
            uc = w["uc"] or bool(re.search(r"[.!?…]$", m))
            if m:
                kl.append({**w, "k": m, "uc": uc})
            elif kl and uc:
                kl[-1]["uc"] = True
        self.duz_metin = " ".join(w["k"] for w in kl)
        # güvenli alan: uygulamanın kendi yazı ve düğmelerinin kaplamadığı yer
        self.guv = (0.055 * self.W, 0.115 * self.H, 0.945 * self.W, 0.80 * self.H) if self.dikey else \
            (0.05 * self.W, 0.06 * self.H, 0.95 * self.W, 0.94 * self.H)
        yer = a["yer"]
        y = yer if isinstance(yer, (int, float)) else {"ust": 0.2, "orta": 0.5, "alt": 0.745 if self.dikey else 0.85}[yer]
        self.alt = Altyazi(self.c, a, kl if a["acik"] else [], onemli, y * self.H)
        s = self.alt.sinir()
        if s:
            u = s[3]
            y0 = min(max(self.alt.yer_y, self.guv[1] + u / 2), self.guv[3] - u / 2)
            if not isinstance(yer, (int, float)):  # yer sayıyla verildiyse kullanıcının dediği olur
                yuz = [q for q in (self.yuz_kutusu(k, k["t"]) for k in self.kesim) if q]
                if yuz:
                    import numpy as np
                    ust, cene = np.percentile([q[1] for q in yuz], 10), np.percentile([q[3] for q in yuz], 90)
                    if y0 - u / 2 < cene and y0 + u / 2 > ust:
                        alta, uste = cene + u / 2 + 12 * self.c.S, ust - u / 2 - 12 * self.c.S
                        if alta <= self.guv[3] - u / 2:
                            y0 = alta
                        elif uste >= self.guv[1] + u / 2:
                            y0 = uste
                        else:
                            y0 = self.guv[3] - u / 2
                            self.uyari.append("Yüz kadrajı dolduruyor, altyazı yüze değebilir. Boyutu küçült ya da kelime sayısını azalt.")
            self.alt.yer_y = y0

    # -- animasyonlar
    def _an(self, a, nerede):
        if "kelime" in a:
            w = next((q for q in self.sira if q["id"] == a["kelime"]), None)
            if not w:
                raise Dur(f"{nerede}: {a['kelime']} numaralı kelime videoda kalan parçalarda yok.")
            return max(0.0, w["b"] - 0.06)
        if "an" in a:
            t = float(a["an"])
            if not 0 <= t < self.sure:
                raise Dur(f"{nerede}: {t}. saniye videonun dışında (video {self.sure:.1f} sn).")
            return t
        raise Dur(f"{nerede}: 'kelime' (hangi kelimede çıkacak) ya da 'an' (saniye) yaz.")

    def _kart_kur(self):
        self.kart = []
        for i, a in enumerate(self.p.get("animasyonlar") or []):
            ad = f"{i + 1}. animasyon"
            if not isinstance(a, dict) or a.get("tur") not in KARTLAR:
                raise Dur(f"{ad}: tur şunlardan biri olmalı: {', '.join(KARTLAR)}")
            if set(a) - KART_ALAN:
                raise Dur(f"{ad}: bilinmeyen alan {', '.join(set(a) - KART_ALAN)}")
            sinif, gerek = KARTLAR[a["tur"]]
            for g in gerek:
                if a.get(g) in (None, "", []):
                    raise Dur(f"{ad} ({a['tur']}): '{g}' eksik.")
            a = dict(a)
            if a["tur"] == "liste":
                if len(a["maddeler"]) > 6:
                    raise Dur(f"{ad}: listede en çok 6 madde olur.")
                a["_zaman"] = [self._an(m, f"{ad}, {j + 1}. madde") for j, m in enumerate(a["maddeler"])]
                bas = self._an(a, ad) if ("kelime" in a or "an" in a) else min(a["_zaman"])
                sure = float(a.get("sure") or max(a["_zaman"]) - bas + 1.8)
            else:
                bas = self._an(a, ad)
                sure = float(a.get("sure") or sinif.sure)
            bas = round(bas * self.F) / self.F
            k = sinif(self, a, 0.0 if bas < 0.25 else bas, min(self.sure, bas + sure))
            if k.son - k.bas < 0.5:
                self.uyari.append(f"{ad} yalnız {k.son - k.bas:.1f} saniye görünüyor.")
            self.kart.append(k)
        for k in self.kart:  # süresi yazılmamış kart, sıradaki gelirken çekilir
            sira = min((q.bas for q in self.kart if q.bas > k.bas), default=1e9)
            if "sure" not in k.a and k.a["tur"] != "liste" and sira < k.son and sira - k.bas >= 1.0:
                k.son = sira
        self._kartta_uzak()
        for i, k in enumerate(self.kart):
            self._yerlestir(k, k.a, f"{i + 1}. animasyon")
            if isinstance(k, Cizim):
                k.dene(f"{i + 1}. animasyon")
        for x, y in ((x, y) for i, x in enumerate(self.kart) for y in self.kart[i + 1:]):
            if x.bas < y.son and y.bas < x.son and not (x.tam or y.tam):
                a, b = ((q.x, q.y, q.x + q.g * q.o, q.y + q.u * q.o) for q in (x, y))
                if a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]:
                    self.uyari.append(f"{self.kart.index(x) + 1}. ve {self.kart.index(y) + 1}. animasyon aynı anda aynı yerde.")

    def _yerlestir(self, k, a, ad):
        if k.tam:
            k.x = k.y = 0
            k.o = 1.0
            return
        S, pay = self.c.S, 22 * self.c.S
        gx0, gy0, gx1, gy1 = self.guv
        yuz = [self.yuz_kutusu(q, t) for q in self.kesim for t in (max(q["t"], k.bas), min(q["t"] + q["n"] / self.F, k.son))
               if q["t"] < k.son and q["t"] + q["n"] / self.F > k.bas]
        yuz = [q for q in yuz if q]
        engel = []
        if yuz:
            engel.append((min(q[0] for q in yuz), min(q[1] for q in yuz), max(q[2] for q in yuz), max(q[3] for q in yuz)))
        s = self.alt.sinir()
        if s:
            engel.append((0, s[1] - pay, self.W, s[1] + s[3] + pay))
        if a.get("yer") not in (None, "ust", "alt", "sol", "sag"):
            raise Dur(f"{ad}: yer ust, alt, sol ya da sag olmalı.")
        # boş dikdörtgenler: her engelin üstü, altı, yüzün solu, sağı; hiçbir engelle kesişmeyenler kalır
        bos = []
        ys = sorted({gy0, gy1, *(min(gy1, max(gy0, v)) for e in engel for v in (e[1], e[3]))})
        for y0, y1 in ((p, q) for p in ys for q in ys if p < q):
            for yan, x0, x1 in (("tam", gx0, gx1), *((("sol", gx0, engel[0][0] - pay), ("sag", engel[0][2] + pay, gx1)) if yuz else ())):
                if x1 - x0 < 60 or any(x0 < e[2] and e[0] < x1 and y0 < e[3] and e[1] < y1 for e in engel):
                    continue
                if yan == "tam":
                    orta = (y0 + y1) / 2
                    yan = "ust" if orta < (engel[0][1] if yuz else self.H / 2) else "alt"
                bos.append((yan, x0, y0, x1, y1))
        en_iyi = None
        for duzen in k.duzenler:
            if duzen:
                k.satir = duzen
                k.hazirla()
            for yan, x0, y0, x1, y1 in bos:
                o = min(1.0, (x1 - x0) / k.g, (y1 - y0 - 1.2 * pay) / k.u)
                puan = o * (k.fb.getSize() if duzen else 1) * (0.8 if self.dikey and yan in ("sol", "sag") else 1) * (1.05 if yan == "ust" else 1)
                puan += 1000 * (yan == a.get("yer"))
                if o > 0 and (en_iyi is None or puan > en_iyi[0]):
                    en_iyi = (puan, duzen, o, yan, x0, y0, x1, y1)
        if en_iyi is None:
            k.o = 0.6
            k.x, k.y, sec = (self.W - k.g * k.o) / 2, gy0, "ust"
            self.uyari.append(f"{ad}: boş yer yok, yüzün ya da altyazının üstüne geliyor. Metni kısalt ya da mod \"tam\" kullan.")
        else:
            _, duzen, o, sec, x0, y0, x1, y1 = en_iyi
            if duzen:
                k.satir = duzen
                k.hazirla()
            if o * (k.fb.getSize() / (92 * S) if duzen else 1) < 0.5:
                self.uyari.append(f"{ad}: yer dar olduğu için yazısı küçük kaldı. Metni kısalt ya da mod \"tam\" kullan.")
            k.o = o
            k.x = (x0 + x1) / 2 - k.g * o / 2
            bosluk = (y1 - y0) - k.u * o
            # üstteyse yüze yakın durur ama yapışmaz; alttaysa boşluğun ortası
            k.y = y0 + bosluk * (0.62 if sec == "ust" else 0.5)
        k.nerede = sec

    # -- çizim
    def kaynak_boyutu(self, k):
        return (self.W, self.H) if k["sig"] else tuple(int(round(q * k["q"] / 2)) * 2 for q in (self.W, self.H))

    def kare(self, ham, k, t):
        import cv2
        import numpy as np
        sk = self.c.sk
        z, cx, cy = self.buyutme(k, t)
        h, w = ham.shape[:2]
        if (w, h) == (self.W, self.H) and abs(z - 1) < 1e-4:
            y = np.array(ham)
        else:
            o = z * self.W / w
            ox = min(max(cx * self.W * (1 - z), self.W * (1 - z)), 0)
            oy = min(max(cy * self.H * (1 - z), self.H * (1 - z)), 0)
            y = cv2.warpAffine(ham, np.array([[o, 0, ox], [0, o, oy]], np.float32), (self.W, self.H),
                               flags=cv2.INTER_AREA if o < 0.7 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        ham_kare = y.copy() if any(isinstance(q, Cizim) and q.bas - 1e-6 <= t < q.son for q in self.kart) else None
        yuzey = sk.Surface.MakeRasterDirect(sk.ImageInfo.Make(self.W, self.H, sk.kRGBA_8888_ColorType, sk.kPremul_AlphaType), y)
        cv = yuzey.getCanvas()
        if self.tarz["kesme"]["gecis"] == "flas" and k["f"] and k["p"] != self.kesim[self.kesim.index(k) - 1]["p"]:
            a = 0.75 * (1 - (t - k["t"]) / 0.13)
            if a > 0:
                cv.drawPaint(self.c.boya("#FFFFFF", a))
        for q in sorted(self.kart, key=lambda q: not q.tam):
            if not q.bas - 1e-6 <= t < q.son:
                continue
            if isinstance(q, Cizim):
                q.k._im = resim(sk, ham_kare)
            cv.save()
            cv.translate(q.x, q.y)
            cv.scale(q.o, q.o)
            if not q.tam:
                g = yum((t - q.bas) / 0.24)
                if q.t_["giris"] == "pop":
                    o = max(0.2, 0.8 + 0.2 * yay((t - q.bas) / 0.28))
                    cv.translate(q.g / 2, q.u / 2)
                    cv.scale(o, o)
                    cv.translate(-q.g / 2, -q.u / 2)
                elif q.t_["giris"] == "kay":
                    cv.translate(0, 60 * self.c.S * (1 - g))
            q.ciz(cv, t)
            cv.restore()
        self.alt.ciz(cv, t, self._altyazi_rengi(y, t))
        if self.tarz["animasyon"]["ilerleme"]:
            cv.drawRect(sk.Rect.MakeXYWH(0, 0, self.W * t / self.sure, 9 * self.c.S), self.c.boya(self.tarz["animasyon"]["vurgu_renk"]))
        yuzey.flushAndSubmit()
        return y

    def _altyazi_rengi(self, y, t):
        """Bütün ekranı kaplayan sahnenin zemini altyazıyla aynı açıklıktaysa altyazı renk değiştirir."""
        a, s = self.tarz["altyazi"], self.alt.sinir()
        if not s or a["kenar"] or a["zemin"] != "yok" or not any(q.tam and not q.ustu and q.bas <= t < q.son for q in self.kart):
            return None
        x0, y0 = int(max(0, s[0])), int(max(0, s[1]))
        r, g, b = y[y0:int(s[1] + s[3]) + 1:4, x0:int(s[0] + s[2]) + 1:4, :3].reshape(-1, 3).mean(0) / 255
        zemin = 0.299 * r + 0.587 * g + 0.114 * b
        if abs(zemin - parlaklik(a["renk"])) > 0.4:
            return None
        yeni = "#141414" if zemin > 0.5 else "#FFFFFF"
        return {"renk": yeni, "golge": False, "vurgu_renk": yeni if a["vurgu_renk"] == a["renk"] else self.tarz["animasyon"]["vurgu_renk"]}

    def tek(self, t):
        t = min(max(0.0, round(t * self.F) / self.F), self.sure - 1 / self.F)
        k = self.kesimde(t)
        en, boy = self.kaynak_boyutu(k)
        ham = self.kaynak[k["v"]].kare(k["a"] + t - k["t"], en, boy, kirp=k["kirp"], sigdir=k["sig"], ek=self.ek)
        return self.kare(ham, k, t)

    # -- ses
    def ses(self):
        import numpy as np
        cik = np.zeros((round(self.sure * SES_HZ), 2), np.float32)
        kayit = {v: self.kaynak[v].pcm() for v in {k["v"] for k in self.kesim}}
        yum_ = int(0.012 * SES_HZ)
        for k in self.kesim:
            a = kayit[k["v"]]
            i, o, n = round(k["a"] * SES_HZ), round(k["f"] / self.F * SES_HZ), round((k["f"] + k["n"]) / self.F * SES_HZ)
            d = a[i:i + n - o].astype(np.float32) / 32768
            if len(d) > 2 * yum_:
                r = np.linspace(0, 1, yum_, dtype=np.float32)[:, None]
                d[:yum_] *= r
                d[-yum_:] *= r[::-1]
            cik[o:o + len(d)] += d
        if self.p.get("muzik"):
            m = pcm(self.dosya(self.p["muzik"])).astype(np.float32) / 32768
            if len(m) < SES_HZ:
                raise Dur("Müzik dosyası açılamadı ya da çok kısa.")
            m = np.tile(m, (math.ceil(len(cik) / len(m)), 1))[:len(cik)]
            konus = float(np.sqrt((cik[np.abs(cik).max(1) > 0.01] ** 2).mean() + 1e-9)) if (np.abs(cik) > 0.01).any() else 0.1
            kat = konus / float(np.sqrt((m ** 2).mean() + 1e-9)) * 10 ** (float(self.p.get("muzik_db", -18)) / 20)
            r = np.minimum(1, np.minimum(np.arange(len(m)), np.arange(len(m))[::-1]) / (0.8 * SES_HZ)).astype(np.float32)
            cik += m * kat * r[:, None]
        return cik


# ---------------------------------------------------------------- komutlar

def videolari_bul(girdi):
    cik = []
    for g in girdi:
        y = Path(g)
        if y.is_dir():
            cik += sorted(q for q in y.iterdir() if q.suffix.lower() in VIDEO_UZANTI)
        else:
            cik.append(y)
    return cik


def dok(a):
    yollar = videolari_bul(a.girdi)
    if not yollar:
        raise Dur("Dökülecek video yok.")
    vid = [Video(y) for y in yollar]
    is_ = vid[0].yol.resolve().parent / "montaj-is" / (re.sub(r'[<>:"/\\|?*]', "", vid[0].yol.stem) + (f"-ve-{len(vid) - 1}" if len(vid) > 1 else ""))
    sakla = is_ / "saklanan"
    sakla.mkdir(parents=True, exist_ok=True)
    kelimeler, kayit = [], []
    d = Dinleyici(SES_MODELI, a.dil, a.ipucu)
    for i, v in enumerate(vid):
        a16 = v.pcm(16000, 1)[:, 0]
        bol = konusma_bolgeleri(a16) if v.ses else []
        for w in d.dok(v, a16, bol, sakla) if bol else []:
            kelimeler.append({"id": len(kelimeler), "v": i, **w})
        print(f"{v.yol.name}: yüzün yeri bulunuyor...", flush=True)
        kayit.append({"yol": str(v.yol.resolve()), "sure": v.sure, "bolgeler": bol, "yuz": yuz_izi(v, sakla)})
    json_yaz(is_ / "dokum.json", {"videolar": kayit, "kelimeler": kelimeler})
    sat = []
    for i, v in enumerate(vid):
        k = [w for w in kelimeler if w["v"] == i]
        yon = "dikey" if v.boy > v.en * 1.1 else "yatay" if v.en > v.boy * 1.1 else "kare"
        yuz = len(kayit[i]["yuz"]) / max(1, v.sure * 2)
        sat.append(f"## Video {i}: {v.yol.name} | {sure_yaz(v.sure)} | {v.en}x{v.boy} {yon} | konuşma {sum(q - p for p, q in kayit[i]['bolgeler']):.0f} sn | "
                   f"karelerin %{min(100, yuz * 100):.0f}'inde yüz var")
        if not v.ses:
            sat.append("Bu videoda ses yok. Parçaları saniyeyle ver: {\"video\": %d, \"bas\": 0, \"son\": 4}" % i)
        elif not k:
            sat.append("Bu videoda konuşma bulunamadı. Parçaları saniyeyle ver: {\"video\": %d, \"bas\": 0, \"son\": 4}" % i)
        # satır: cümle sonu ya da 0,45 saniyeden uzun duraklama
        bu = []
        for j, w in enumerate(k):
            bu.append(w)
            ara = k[j + 1]["b"] - w["s"] if j + 1 < len(k) else 9
            if ara > 0.45 or re.search(r"[.!?…]$", w["k"]) or len(bu) >= 14:
                sat.append(f"[{bu[0]['id']}-{bu[-1]['id']}] {bu[0]['b']:.1f}-{bu[-1]['s']:.1f} sn: " +
                           " ".join(f"{q['id']}·{q['k']}" for q in bu) + (f"   (sonra {ara:.1f} sn sessiz)" if 1.0 < ara < 9 else ""))
                bu = []
        benzer = tekrarlar(k)
        if benzer:
            sat.append("Tekrar gibi duran yerler (hangisinin tamamı iyiyse onu tut):")
            sat += ["  " + q for q in benzer]
        resim_yaz(is_ / f"kareler-{i}.jpg", kare_tablosu(v, 8))
    (is_ / "dokum.txt").write_text("\n".join(sat) + "\n", encoding="utf-8")
    print("\n".join(sat))
    print(f"\nİş klasörü: {is_}\nAç ve bak: " + ", ".join(str(is_ / f"kareler-{i}.jpg") for i in range(len(vid))))


def tekrarlar(k):
    """Aynı sözün iki kez başladığı yerler: 3 kelimelik benzer açılışlar, 40 kelime içinde."""
    d, cik, son = [duz(w["k"]) for w in k], [], -9
    for i in range(len(d) - 2):
        if i < son + 3:
            continue
        x = " ".join(d[i:i + 3])
        for j in range(i + 3, min(len(d) - 2, i + 40)):
            if len(x) > 8 and difflib.SequenceMatcher(None, x, " ".join(d[j:j + 3])).ratio() > 0.86:
                cik.append(f"[{k[i]['id']}] \"{' '.join(w['k'] for w in k[i:i + 4])}\"  ~  [{k[j]['id']}] \"{' '.join(w['k'] for w in k[j:j + 4])}\"")
                son = i
                break
    return cik


def etiketle(kare, metin):
    import cv2
    kare = kare.copy()
    o = kare.shape[1] / 360
    (g, u), _ = cv2.getTextSize(metin, cv2.FONT_HERSHEY_SIMPLEX, 0.62 * o, 2)
    cv2.rectangle(kare, (0, 0), (g + 14, u + 16), (0, 0, 0, 255), -1)
    cv2.putText(kare, metin, (7, u + 7), cv2.FONT_HERSHEY_SIMPLEX, 0.62 * o, (255, 255, 255, 255), 2, cv2.LINE_AA)
    return kare


def tablo(kareler, sutun):
    import numpy as np
    h, w = kareler[0].shape[:2]
    sat = math.ceil(len(kareler) / sutun)
    t = np.full((sat * (h + 6) - 6, sutun * (w + 6) - 6, 4), 40, np.uint8)
    for i, k in enumerate(kareler):
        y, x = divmod(i, sutun)
        t[y * (h + 6):y * (h + 6) + h, x * (w + 6):x * (w + 6) + w] = k
    return t


def kare_tablosu(v, n, en=300, anlar=None):
    boy = int(en * v.boy / v.en / 2) * 2
    anlar = anlar or [v.sure * (i + 0.5) / n for i in range(n)]
    return tablo([etiketle(v.kare(t, en, boy), f"{t:.1f} sn") for t in anlar], min(len(anlar), 8 if v.boy > v.en else 4))


def bak(a):
    s = Sahne(a.girdi[0])
    ham = sum(v.sure for v in s.kaynak)
    an = {0.0: "ilk kare"}
    for i, k in enumerate(s.kart):
        if k.a["tur"] == "cizim":  # hareketi görmek için üç an
            for o in (0.22, 0.55, 0.88):
                an[k.bas + (k.son - k.bas) * o] = f"{i + 1}. {k.yol.stem}"
        else:
            an[min(k.bas + (0.75 if k.a["tur"] != "liste" else k.son - k.bas - 0.4), k.son - 0.2)] = f"{i + 1}. {k.a['tur']}"
    n = max(4, 12 - len(an))
    for i in range(n):
        t = s.sure * (i + 0.3) / n
        if all(abs(t - q) > 0.5 for q in an):
            an[t] = ""
    import cv2
    en = 360 if s.dikey else 520
    kr = []
    for t in sorted(an)[:32]:
        q = s.tek(t)
        q = cv2.resize(q, (en, int(en * s.H / s.W)), interpolation=cv2.INTER_AREA)
        kr.append(etiketle(q, f"{t:.1f} sn  {an[t]}".strip()))
    yol = s.is_ / "plan-kareleri.jpg"
    resim_yaz(yol, tablo(kr, 4))
    print(f"Ham {sure_yaz(ham)} -> kurgu {sure_yaz(s.sure)} | {len(s.kesim)} kesim | {s.W}x{s.H} | tarz: {s.tarz_yolu or 'hazır ayar (tarzim.md yok)'}")
    print("Kalan söz: " + s.duz_metin)
    for i, k in enumerate(s.kart):
        print(f"Animasyon {i + 1}: {k.a['tur']} {sure_yaz(k.bas)}-{sure_yaz(k.son)}" + ("" if k.tam else f" ({k.nerede})"))
    for u in s.uyari:
        print("UYARI:", u)
    print("Aç ve bak:", yol)


def yap(a):
    s, bas = Sahne(a.girdi[0]), time.time()
    v0 = s.kaynak[0].yol
    kok = s.p.get("ad") or f"{v0.stem}-montaj"
    i, cik = 1, v0.with_name(f"{kok}.mp4")
    while cik.exists():
        i += 1
        cik = v0.with_name(f"{kok}-{i}.mp4")
    gecici, wav = s.is_ / "video.yarim.mp4", s.is_ / "ses.wav"
    import numpy as np
    x = s.ses()
    sesli = bool(np.abs(x).max() > 1e-4)
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SES_HZ)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
    af = []
    if sesli:  # konuşma, sosyal medyanın beklediği -14 LUFS düzeyine gelir
        r = subprocess.run([ffmpeg(), "-hide_banner", "-nostdin", "-i", str(wav), "-af", "ebur128", "-f", "null", "-"], capture_output=True)
        m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr.decode("utf-8", "replace"))
        kat = max(-12.0, min(24.0, -14 - float(m[-1]))) if m else 0.0
        af = ["-af", f"volume={kat:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=false"]
    p = subprocess.Popen(
        [ffmpeg(), "-v", "error", "-y", "-nostdin", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{s.W}x{s.H}", "-r", f"{s.F:.6f}", "-i", "-",
         "-i", str(wav), "-map", "0:v:0", *(["-map", "1:a:0", *af, "-c:a", "aac", "-b:a", "192k", "-ar", "48000"] if sesli else []),
         "-map_metadata", "-1", "-vf", "scale=flags=bicubic+accurate_rnd+full_chroma_int:out_color_matrix=bt709:out_range=tv,format=yuv420p",
         "-c:v", "libx264", "-preset", "veryfast" if a.hizli else "medium", "-crf", "21" if a.hizli else "18", "-colorspace", "bt709",
         "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", str(gecici)],
        stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    print(f"{sure_yaz(s.sure)} uzunluğunda, {s.N} kare işleniyor...", flush=True)
    son_not, biten = time.time(), 0
    try:
        for k in s.kesim:
            en, boy = s.kaynak_boyutu(k)
            ham, akis = None, s.kaynak[k["v"]].kareler(k["a"], k["b"], en, boy, s.F, kirp=k["kirp"], sigdir=k["sig"], ek=s.ek)
            for f in range(k["n"]):
                ham = next(akis, ham)
                if ham is None:
                    raise Dur(f"{s.kaynak[k['v']].yol.name}: {k['a']:.1f}. saniyeden sonra kare okunamadı.")
                p.stdin.write(s.kare(ham, k, (k["f"] + f) / s.F).tobytes())
                biten += 1
                if time.time() - son_not > 15:
                    son_not = time.time()
                    print(f"  %{biten * 100 // s.N}", flush=True)
            akis.close()
        p.stdin.close()
        hata = p.stderr.read().decode("utf-8", "replace")
        if p.wait():
            raise Dur("Video yazılamadı: " + hata[-300:])
    except OSError:
        raise Dur("Video yazılamadı, diskte yer var mı bak: " + p.stderr.read().decode("utf-8", "replace")[-300:])
    finally:
        if p.poll() is None:
            p.kill()
            p.wait()
    shutil.move(str(gecici), str(cik))
    wav.unlink(missing_ok=True)
    b = Video(cik)
    anlar = sorted({round(q, 2) for q in [0.1, s.sure - 0.3] + [k.bas + 0.6 for k in s.kart if k.bas + 0.6 < s.sure] +
                    [s.sure * (j + 0.5) / 6 for j in range(6)]})[:16]
    k = s.is_ / "son-kareler.jpg"
    resim_yaz(k, kare_tablosu(b, 0, 360 if s.dikey else 520, anlar))
    for u in s.uyari:
        print("UYARI:", u)
    print(f"Video hazır ({time.time() - bas:.0f} sn sürdü, uzunluk {sure_yaz(b.sure)}): {cik}\nAç ve bak: {k}")


# -- tarz öğrenme

def link_indir(adres, klasor):
    print(f"İndiriliyor: {adres}", flush=True)
    klasor.mkdir(exist_ok=True)
    once = set(klasor.iterdir())
    uv = os.environ.get("UV") or shutil.which("uv") or "uv"
    try:
        r = subprocess.run([uv, "tool", "run", "yt-dlp@latest", "--no-playlist", "--ffmpeg-location", ffmpeg(), "--max-filesize", "300M",
                            "-S", "vcodec:h264,res:1080", "-o", "%(title).40B-%(id)s.%(ext)s", "--windows-filenames", "-P", str(klasor),
                            "--socket-timeout", "20", "--retries", "2", "--", adres], capture_output=True, timeout=240)
        yeni = [q for q in set(klasor.iterdir()) - once if q.suffix.lower() in VIDEO_UZANTI]
        if yeni:
            return yeni[0]
        zaten = re.search(r"\[download\] (.+?) has already been downloaded", r.stdout.decode("utf-8", "replace"))
        if zaten and Path(zaten.group(1)).is_file():
            return Path(zaten.group(1))
    except (subprocess.TimeoutExpired, OSError):
        pass
    print(f"İNMEDİ: {adres}\n  Kullanıcıdan videoyu telefonuna ya da bilgisayarına kaydedip dosya olarak '{klasor.name}' klasörüne koymasını iste. "
          "Şifre, giriş ya da çerez isteme.")
    return None


def tarz(a):
    """Beğenilen videolardan ölçü ve resim çıkarır; yorumu yapay zeka yapar."""
    import cv2
    import numpy as np
    kok = Path.cwd() / "begendiklerim"
    yollar = []
    for g in a.girdi or [str(kok)]:
        if re.match(r"https?://", g):
            y = link_indir(g, kok)
            if y:
                yollar.append(y)
        else:
            yollar += videolari_bul([g])
    if not yollar:
        raise Dur("Bakılacak video yok. Beğenilen videoları 'begendiklerim' klasörüne koy.")
    if len(yollar) > 6:
        print(f"{len(yollar)} video var, ilk 6 tanesine bakılıyor.")
        yollar = yollar[:6]
    is_ = Path.cwd() / "montaj-is" / "tarz"
    is_.mkdir(parents=True, exist_ok=True)
    for i, y in enumerate(yollar):
        v = Video(y)
        sinir = min(v.sure, 120.0)
        w, h = v.kucuk(200)
        onceki, fark = None, []
        for kr in v.kareler(0, sinir, w, h, 10):
            g = cv2.cvtColor(kr, cv2.COLOR_RGBA2GRAY).astype(np.float32)
            his = cv2.calcHist([cv2.cvtColor(kr, cv2.COLOR_RGBA2RGB)], [0, 1, 2], None, [6, 6, 6], [0, 256] * 3).ravel() / (w * h)
            if onceki is not None:
                fark.append((float(np.abs(g - onceki[0]).mean()), float(np.abs(his - onceki[1]).sum())))
            onceki = (g, his)
        f = np.array(fark or [[0, 0]])
        p = f[:, 0] / 28 + f[:, 1] / 0.9
        kesme = [j for j in range(len(p)) if p[j] > 1.0 and p[j] == p[max(0, j - 2):j + 3].max()]
        an = [0.0] + [(j + 1) / 10 for j in kesme]
        bol = konusma_bolgeleri(v.pcm(16000, 1)[:, 0]) if v.ses else []
        ara = [q[0] - p_[1] for p_, q in zip(bol, bol[1:])]
        uzun = [q for q in ara if q > 0.3]
        dk = max(0.2, (bol[-1][1] - bol[0][0]) / 60) if bol else 1
        tempo = "belirsiz" if not bol else "hizli" if len(uzun) / dk < 7 else "normal" if len(uzun) / dk < 18 else "sakin"
        # 1: genel görünüm; 2: iki ayrı yerde ardışık büyük kareler (altyazı ve geçiş nasıl hareket ediyor)
        en = 300 if v.boy > v.en else 460
        genel = is_ / f"ornek-{i + 1}-genel.jpg"
        resim_yaz(genel, kare_tablosu(v, 16, en))
        yakin = is_ / f"ornek-{i + 1}-yakin.jpg"
        t0 = [sinir * 0.12, sinir * 0.55]
        anlar = [t + 0.22 * j for t in t0 for j in range(4)]
        e2 = 480 if v.boy > v.en else 640
        resim_yaz(yakin, tablo([etiketle(v.kare(t, e2, int(e2 * v.boy / v.en / 2) * 2), f"{t:.2f} sn") for t in anlar], 4))
        print(f"Örnek {i + 1}: {v.yol.name} | {sure_yaz(v.sure)} | {v.en}x{v.boy}\n"
              f"  sahne değişimi: {len(kesme)} ({len(kesme) / sinir * 60:.0f}/dk, ortalama {sinir / len(an):.1f} sn'de bir)\n"
              f"  konuşma: {'yok' if not bol else f'uzun duraklama dakikada {len(uzun) / dk:.0f}, tempo ' + tempo}\n"
              f"  aç ve bak: {genel} , {yakin}")
    print("Not: sahne değişimi ölçümü yalnız büyük değişimleri sayar; yakınlaşmayı ve yazı hareketini resimlerden gör.")


def prova(a):
    """tarzim.md'yi örneğin karesinin yanında gösterir: solda örnek, sağda bizim altyazı ve kart."""
    import cv2
    v = Video(a.girdi[0])
    b = "dikey" if v.boy > v.en * 1.1 else "yatay" if v.en > v.boy * 1.1 else "kare"
    W, H = BICIM[b]
    t, yol = tarz_oku([Path.cwd(), v.yol.resolve().parent, v.yol.resolve().parent.parent])
    if not yol:
        raise Dur("tarzim.md yok, önce onu yaz.")
    kl, z = [], 0.0
    for j, k in enumerate((a.metin or "Bu altyazı senin videonda böyle görünecek.").split()):
        kl.append({"id": j, "k": k, "b": z, "s": z + 0.3, "uc": False})
        z += 0.3
    c = Cizer(W, H, [Path.cwd(), v.yol.resolve().parent])
    yer = t["altyazi"]["yer"]
    y = yer if isinstance(yer, (int, float)) else {"ust": 0.2, "orta": 0.5, "alt": 0.745 if b == "dikey" else 0.85}[yer]
    alt = Altyazi(c, t["altyazi"], kl, {1, 4}, y * H)
    s = type("S", (), {"c": c, "tarz": t, "W": W, "H": H, "F": 30, "sure": 9.0})()
    kart = Baslik(s, {"tur": "baslik", "metin": "Örnek başlık", "ust": "Adım 1", "vurgu": "başlık"}, 0, 9)
    kr = []
    for oran, an in ((0.3, 0.45), (0.6, alt.gruplar[-1]["b"] + 0.35)):
        ham = v.kare(v.sure * oran, W, H)
        kr.append(ham.copy())
        yuzey_ = (cv2.GaussianBlur(ham, (0, 0), 40) * 0.8).astype("uint8")
        yuzey_[:, :, 3] = 255
        q = c.sk.Surface.MakeRasterDirect(c.sk.ImageInfo.Make(W, H, c.sk.kRGBA_8888_ColorType, c.sk.kPremul_AlphaType), yuzey_)
        cv = q.getCanvas()
        cv.save()
        cv.translate((W - kart.g) / 2, H * (0.17 if y > 0.4 else 0.62))
        kart.ciz(cv, 2.0)
        cv.restore()
        alt.ciz(cv, an)
        q.flushAndSubmit()
        kr.append(yuzey_)
    kr = [cv2.resize(q, (W * 480 // W, H * 480 // W), interpolation=cv2.INTER_AREA) for q in kr]
    is_ = Path.cwd() / "montaj-is" / "tarz"
    is_.mkdir(parents=True, exist_ok=True)
    cik = is_ / "prova.jpg"
    resim_yaz(cik, tablo(kr, 4))
    print(f"Solda örnek, sağında bizim tarz (iki ayrı an).\nAç ve bak: {cik}")


def kontrol(a):
    print("Hazırlanıyor. İlk seferde 2-3 GB iner, internet hızına göre 5-15 dakika sürer; sonra bir daha inmez.", flush=True)
    if subprocess.run([ffmpeg(), "-version"], capture_output=True).returncode:
        raise Dur("Video motoru açılmadı.")
    import cv2  # noqa: F401
    import skia  # noqa: F401
    c = Cizer(1080, 1920, [])
    for ad in FONTLAR:
        c.yuz(ad, 700)
    indir(*YUZ)
    print("Kesme ve animasyon hazır, sıra altyazıda.", flush=True)
    ses_modeli(SES_MODELI)
    print("Montaj motoru hazır.")


def main():
    ap = argparse.ArgumentParser(description="Montaj Ajanı", formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("komut", choices=("kontrol", "tarz", "prova", "dok", "bak", "yap"))
    ap.add_argument("girdi", nargs="*")
    ap.add_argument("--dil", default="tr", help="konuşmanın dili (tr, en, ...) ya da oto")
    ap.add_argument("--ipucu", default="", help="konuşmada geçen özel adlar: \"Claude, Instagram\"")
    ap.add_argument("--metin", default="", help="prova altyazısında görünecek cümle")
    ap.add_argument("--hizli", action="store_true", help="denemelik, daha düşük kalite")
    a = ap.parse_args()
    try:
        if a.komut in ("prova", "dok", "bak", "yap") and not a.girdi:
            raise Dur("Dosya yolunu da ver.")
        if a.komut in ("kontrol", "dok"):
            kartla_calistir()
        {"kontrol": kontrol, "tarz": tarz, "prova": prova, "dok": dok, "bak": bak, "yap": yap}[a.komut](a)
    except Dur as e:
        print(f"HATA: {e}", file=sys.stderr)
        raise SystemExit(3)


if __name__ == "__main__":
    main()
