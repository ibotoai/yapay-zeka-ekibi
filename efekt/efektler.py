# /// script
# requires-python = ">=3.12,<3.14"
# dependencies = [
#   "numpy>=1.26,<3",
#   "opencv-python-headless>=4.10,<6",
#   "onnxruntime>=1.18,<2",
#   "skia-python>=138,<145",
#   "imageio-ffmpeg>=0.6,<1",
#   "faster-whisper>=1.1,<2",
#   "playwright>=1.50,<2",
#   "certifi",
# ]
# ///
"""Efekt Ajanı: videonun içine 6 hazır efekt işler, oynayan bir MP4 verir.

Her şey `uv` ile çalışır; Python, FFmpeg ya da kütüphane ayrıca kurulmaz.

  uv run efektler.py kontrol
  uv run efektler.py bak video.mp4
  uv run efektler.py cam video.mp4 --panel "6|ücretsiz efekt" --panel "%34|hazır" --bas 1 --son 6
  uv run efektler.py yorunge video.mp4 --gorseller kapaklar/ --bas 1 --son 7
  uv run efektler.py spot video.mp4 --baslik "CLAUDE" --bas 1 --son 5
  uv run efektler.py liste video.mp4 --madde "Kanca yaz@2.1" --madde "Efekt ekle@3.4"
  uv run efektler.py kesme video.mp4 --kelime Claude --sayfa https://... --sayfa https://... --sayfa https://...
  uv run efektler.py dugme video.mp4 --madde "İyi ışık=gunes@1.2" --madde "Sıkıcı kurgu=makas@2.5-4.0"

Render'dan önce aynı komuta --onizle ekle: birkaç saniyede tek resim verir.
"""
import argparse
import colorsys
import difflib
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import time
import unicodedata
import urllib.request
from pathlib import Path

for _akis in (sys.stdout, sys.stderr):
    try:
        _akis.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

os.environ.setdefault("OPENCV_LOG_LEVEL", "ERROR")

EFEKTLER = ("cam", "yorunge", "spot", "liste", "kesme", "dugme")
MODELLER = {
    "rvm": ("rvm_mobilenetv3_fp32.onnx",
            "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx",
            "88d4531297118f595bf2fd60f6f566aec2e559393802d1f436c380f0cbbd2828"),
    "yuz": ("face_detection_yunet_2023mar.onnx",
            "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx",
            "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4"),
}
EN_UZUN = 1920


class Dur(Exception):
    """Kullanıcıya sade dille gösterilecek hata."""


# ---------------------------------------------------------------- yardımcılar

def ev():
    """Modellerin ve dökümlerin durduğu klasör (yazılabilen ilk yer)."""
    for k in (os.environ.get("EFEKT_KLASOR"), Path.home() / ".efekt-ajani", Path.cwd() / ".efekt-ajani"):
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


def model(ad):
    dosya, adres, ozet = MODELLER[ad]
    yol = ev() / dosya
    if yol.exists() and hashlib.sha256(yol.read_bytes()).hexdigest() == ozet:
        return yol
    import ssl
    import certifi
    print(f"İlk kullanım: {dosya} indiriliyor...", flush=True)
    try:
        with urllib.request.urlopen(adres, timeout=90, context=ssl.create_default_context(cafile=certifi.where())) as r:
            veri = r.read()
    except Exception as e:
        raise Dur(f"{dosya} indirilemedi ({e}). İnternet bağlantısını kontrol edip yeniden dene.")
    if hashlib.sha256(veri).hexdigest() != ozet:
        raise Dur(f"{dosya} eksik ya da bozuk indi, yeniden dene.")
    gecici = yol.with_suffix(".indi")
    gecici.write_bytes(veri)
    gecici.replace(yol)
    return yol


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def duz(s):
    """Karşılaştırma için: küçük harf, Türkçe harfsiz, yalnız harf ve rakam."""
    s = s.replace("I", "ı").replace("İ", "i").lower().replace("ı", "i")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9%]", "", s)


def yum(x):
    x = min(1.0, max(0.0, x))
    return 1 - (1 - x) ** 3


def yay(x):
    """Hafif taşan giriş."""
    x = min(1.0, max(0.0, x))
    return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2


def renk(kod, a=1.0):
    kod = kod.lstrip("#")
    if len(kod) != 6 or re.search(r"[^0-9a-fA-F]", kod):
        raise Dur(f"Renk '#RRGGBB' biçiminde olmalı, gelen: {kod}")
    return (int(a * 255) << 24) | int(kod, 16)


# ---------------------------------------------------------------- video okuma ve yazma

class Video:
    def __init__(self, yol):
        self.yol = Path(yol)
        if not self.yol.is_file():
            raise Dur(f"Video bulunamadı: {yol}")
        r = subprocess.run([ffmpeg(), "-hide_banner", "-i", str(self.yol)], capture_output=True)
        b = r.stderr.decode("utf-8", "replace")
        v = re.search(r"Stream #.*Video: .*", b)
        s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", b)
        if not v or not s:
            raise Dur("Bu dosya video olarak açılamadı. MP4 ya da MOV dosyası ver.")
        satir = v.group(0)
        en, boy = map(int, re.search(r"\b(\d{2,5})x(\d{2,5})\b", satir).groups())
        sar = re.search(r"SAR (\d+):(\d+)", satir)
        if sar and int(sar.group(1)) and int(sar.group(2)):
            en = round(en * int(sar.group(1)) / int(sar.group(2)))
        don = re.search(r"rotation of (-?[\d.]+)", b)
        if don and round(abs(float(don.group(1)))) % 180 == 90:
            en, boy = boy, en
        self.kaynak_boyut = (en, boy)
        k = min(1.0, EN_UZUN / max(en, boy))
        self.en, self.boy = (int(round(x * k / 2)) * 2 for x in (en, boy))
        f = re.search(r"([\d.]+) fps", satir) or re.search(r"([\d.]+) tbr", satir)
        self.fps = float(f.group(1)) if f else 30.0
        for kesin in (24000 / 1001, 30000 / 1001, 60000 / 1001):
            if abs(self.fps - kesin) < 0.006:
                self.fps = kesin
        self.fps = min(self.fps, 60.0)
        self.sure = int(s.group(1)) * 3600 + int(s.group(2)) * 60 + float(s.group(3))
        ses = re.search(r"Stream #.*Audio: (\w+)", b)
        self.ses = ses.group(1) if ses else None
        self.hdr = bool(re.search(r"arib-std-b67|smpte2084", satir))
        self.matris = "bt709" if min(en, boy) >= 700 or "bt709" in satir else "bt601"
        for ad in ("bt470bg", "smpte170m"):
            if ad in satir:
                self.matris = "bt601"

    def filtre(self, en, boy, fps=None):
        f = []
        if self.hdr:
            f.append("zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,"
                     "zscale=t=bt709:m=bt709:r=tv,format=yuv420p")
        f.append(f"fps={fps or self.fps}")
        f.append(f"scale={en}:{boy}:flags=bicubic+accurate_rnd+full_chroma_int:"
                 f"in_color_matrix={'bt709' if self.hdr else self.matris}")
        f.append("setsar=1,format=rgba")
        return ",".join(f)

    def kareler(self, bas=0.0, son=None, en=None, boy=None, fps=None):
        import numpy as np
        en, boy = en or self.en, boy or self.boy
        k = [ffmpeg(), "-v", "error", "-nostdin"]
        if bas > 0:
            k += ["-ss", f"{bas:.4f}"]
        k += ["-i", str(self.yol)]
        if son is not None:
            k += ["-t", f"{son - bas:.4f}"]
        k += ["-map", "0:v:0", "-vf", self.filtre(en, boy, fps), "-f", "rawvideo", "-"]
        p = subprocess.Popen(k, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=en * boy * 4)
        n = en * boy * 4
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

    def kare(self, t):
        for k in self.kareler(max(0.0, min(t, self.sure - 0.15)), min(self.sure, t + 0.5)):
            return k
        raise Dur(f"{t:.1f}. saniyede kare okunamadı.")


class Yazici:
    def __init__(self, video, cikti):
        self.gecici = cikti.with_name(cikti.stem + ".yarim.mp4")
        self.cikti = cikti
        ses = (["-map", "1:a:0"] + (["-c:a", "copy"] if video.ses in ("aac", "mp3") else ["-c:a", "aac", "-b:a", "192k"])) if video.ses else []
        self.p = subprocess.Popen(
            [ffmpeg(), "-v", "error", "-y", "-nostdin", "-f", "rawvideo", "-pix_fmt", "rgba",
             "-s", f"{video.en}x{video.boy}", "-r", f"{video.fps:.6f}", "-i", "-", "-i", str(video.yol),
             "-map", "0:v:0", *ses, "-map_metadata", "-1",
             "-vf", "scale=flags=bicubic+accurate_rnd+full_chroma_int:out_color_matrix=bt709:out_range=tv,format=yuv420p",
             "-c:v", "libx264", "-preset", "medium", "-crf", "17",
             "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
             "-movflags", "+faststart", str(self.gecici)],
            stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    def yaz(self, kare):
        try:
            self.p.stdin.write(kare.tobytes())
        except (BrokenPipeError, OSError):
            raise Dur("Video yazılamadı: " + self.p.stderr.read().decode("utf-8", "replace")[-400:])

    def bitir(self):
        self.p.stdin.close()
        hata = self.p.stderr.read().decode("utf-8", "replace")
        if self.p.wait() != 0:
            self.gecici.unlink(missing_ok=True)
            raise Dur("Video yazılamadı: " + hata[-400:])
        self.gecici.replace(self.cikti)


def kontrol_yolu(video, ek):
    """Kontrol resimleri videoların arasına karışmasın diye ayrı klasörde."""
    k = video.yol.with_name("efekt-kontrol")
    k.mkdir(exist_ok=True)
    return k / f"{video.yol.stem}-{ek}.jpg"


def yeni_ad(video, ek, uzanti=".mp4"):
    i = 1
    while True:
        y = video.yol.with_name(f"{video.yol.stem}-{ek}{'' if i == 1 else '-' + str(i)}{uzanti}")
        if not y.exists():
            return y
        i += 1


# ---------------------------------------------------------------- konuşma dökümü

def dok(video, model_adi="medium", dil="tr"):
    """Konuşmayı kelime kelime saniyesiyle verir; sonucu saklar."""
    if not video.ses:
        return []
    st = video.yol.stat()
    anahtar = hashlib.sha1(f"{video.yol.resolve()}|{st.st_size}|{st.st_mtime_ns}|{model_adi}|{dil}".encode()).hexdigest()[:16]
    kayit = ev() / f"sozler-{anahtar}.json"
    if kayit.exists():
        return json.loads(kayit.read_text(encoding="utf-8"))
    import numpy as np
    from faster_whisper import WhisperModel
    r = subprocess.run([ffmpeg(), "-v", "error", "-nostdin", "-i", str(video.yol), "-map", "0:a:0", "-ac", "1", "-ar", "16000",
                        "-f", "s16le", "-"], capture_output=True)
    ses = np.frombuffer(r.stdout, np.int16).astype(np.float32) / 32768
    if len(ses) < 1600:
        return []
    print("Konuşma dinleniyor (ilk seferde ses modeli iner: medium 1,5 GB, base 145 MB)...", flush=True)
    try:
        m = WhisperModel(model_adi, device="cpu", compute_type="int8")
    except Exception as e:
        raise Dur(f"Ses modeli açılamadı ({e}). İnterneti kontrol et ya da saniyeleri elle ver (Madde@2.5).")
    parcalar, _ = m.transcribe(ses, language=None if dil == "oto" else dil, word_timestamps=True, vad_filter=True, beam_size=5)
    soz = [{"k": w.word.strip(), "b": round(float(w.start), 2), "s": round(float(w.end), 2)}
           for p in parcalar for w in (p.words or [])]
    kayit.write_text(json.dumps(soz, ensure_ascii=False), encoding="utf-8")
    return soz


def sozde_bul(metin, sozler, sonra=0.0):
    """Metnin konuşmada geçtiği yer: (başlangıç, bitiş) ya da None."""
    aranan = [duz(x) for x in metin.split() if duz(x)]
    if not aranan:
        return None
    hedef = "".join(aranan)
    en_iyi, puan = None, 0.0
    for i, s in enumerate(sozler):
        if s["b"] < sonra - 0.05:
            continue
        for n in range(max(1, len(aranan) - 1), len(aranan) + 2):
            pencere = sozler[i:i + n]
            if len(pencere) < n:
                break
            p = difflib.SequenceMatcher(None, hedef, "".join(duz(x["k"]) for x in pencere)).ratio()
            if p > puan + 0.03:
                en_iyi, puan = (pencere[0]["b"], pencere[-1]["s"]), p
    return en_iyi if puan >= 0.74 else None


# ---------------------------------------------------------------- kişi ve yüz

class Kisi:
    """Kişiyi arka plandan ayırır (Robust Video Matting)."""

    def __init__(self):
        import numpy as np
        import onnxruntime as ort
        o = ort.SessionOptions()
        o.log_severity_level = 3
        o.intra_op_num_threads = max(1, (os.cpu_count() or 4) // 2)
        self.s = ort.InferenceSession(str(model("rvm")), o, providers=["CPUExecutionProvider"])
        self.np = np
        self.sifirla()

    def sifirla(self):
        self.r = [self.np.zeros((1, 1, 1, 1), self.np.float32)] * 4
        self.ilk = True

    def __call__(self, kare):
        """rgba kare -> (kenar renk düzeltmesi, alfa 0..255), ikisi de tam boy."""
        import cv2
        np = self.np
        h, w = kare.shape[:2]
        k = min(1.0, 1152 / max(h, w))
        kw, kh = int(round(w * k / 8)) * 8, int(round(h * k / 8)) * 8
        kucuk = cv2.resize(kare[:, :, :3], (kw, kh), interpolation=cv2.INTER_AREA)
        x = (kucuk.astype(np.float32) / 255).transpose(2, 0, 1)[None]
        oran = np.array([min(1.0, 448 / max(kh, kw))], np.float32)
        for _ in range(4 if self.ilk else 1):
            c = self.s.run(None, {"src": x, "r1i": self.r[0], "r2i": self.r[1], "r3i": self.r[2], "r4i": self.r[3],
                                  "downsample_ratio": oran})
            self.r = c[2:6]
        self.ilk = False
        fark = c[0][0].transpose(1, 2, 0) - x[0].transpose(1, 2, 0)
        alfa = np.clip((c[1][0, 0] - 0.04) / 0.92, 0, 1)
        alfa = cv2.resize(alfa, (w, h), interpolation=cv2.INTER_LINEAR)
        fark = cv2.resize(fark, (w, h), interpolation=cv2.INTER_LINEAR)
        return fark, (alfa * 255).astype(np.uint8)


class Yer:
    """Efektin süresi boyunca kişinin ve yüzün nerede durduğu (0..1 değil, piksel)."""

    def __init__(self, video, bas, son):
        import cv2
        import numpy as np
        w, h = video.en, video.boy
        k = 640 / max(w, h)
        kw, kh = int(w * k / 8) * 8, int(h * k / 8) * 8
        fps = max(2.0, min(5.0, 24 / max(0.5, son - bas)))
        kareler = list(video.kareler(bas, son, kw, kh, fps)) or [cv2.resize(video.kare(bas), (kw, kh))]
        d = cv2.FaceDetectorYN.create(str(model("yuz")), "", (kw, kh), 0.7)
        yuzler, maskeler = [], []
        kisi = Kisi()
        for i, kr in enumerate(kareler):
            _, y = d.detect(cv2.cvtColor(kr, cv2.COLOR_RGBA2BGR))
            if y is not None and len(y):
                b = max(y, key=lambda q: q[2] * q[3])
                yuzler.append((i / fps, *[float(v) for v in b[:4]]))
            maskeler.append(kisi(kr)[1].astype(np.float32) / 255)
        self.maske = np.mean(maskeler, axis=0)
        self.oran = (w / kw, h / kh)
        self.kisi_var = float((self.maske > 0.5).mean()) > 0.02
        self.yuz_var = len(yuzler) >= max(1, 0.3 * len(kareler))
        if self.yuz_var:
            z, x, y, g, u = np.array(yuzler).T
            self.iz = (z, (x + g / 2) * self.oran[0], (y + u / 2) * self.oran[1])
            g, u = np.median(g) * self.oran[0], np.median(u) * self.oran[1]
            cx, cy = float(np.median(self.iz[1])), float(np.median(self.iz[2]))
        elif self.kisi_var:
            satir = np.where((self.maske > 0.5).mean(1) > 0.03)[0]
            ust, alt = satir[0], satir[-1]
            kafa = self.maske[ust:ust + max(4, (alt - ust) // 5)] > 0.5
            sutun = np.where(kafa.any(0))[0]
            g = max(0.16 * w, min(0.4 * w, (sutun[-1] - sutun[0]) * self.oran[0] * 0.8))
            u = g * 1.3
            cx, cy = float(sutun.mean() * self.oran[0]), ust * self.oran[1] + u * 0.62
            self.iz = None
        else:
            g, u, cx, cy, self.iz = 0.26 * w, 0.2 * h, w / 2, h * 0.36, None
        self.cx, self.cy, self.g, self.u = cx, cy, float(g), float(u)
        # saçın tepesi: yüzün sütunlarında maskenin başladığı satır
        a, b = (int(max(0, (cx + s * g * 0.3) / self.oran[0])) for s in (-1, 1))
        dolu = np.where(self.maske[:, a:b + 1].mean(1) > 0.5)[0] if self.kisi_var else []
        self.tepe = float(dolu[0] * self.oran[1]) if len(dolu) else self.cy - self.u * 0.8
        self.cene = self.cy + self.u * 0.55

    def merkez(self, t):
        """Başı yumuşakça izleyen merkez."""
        import numpy as np
        if self.iz is None or len(self.iz[0]) < 3:
            return self.cx, self.cy
        z, x, y = self.iz
        a = np.exp(-((z - t) / 0.7) ** 2)
        return float((a * x).sum() / a.sum()), float((a * y).sum() / a.sum())

    def ortu(self, x, y, g, u):
        """Bu dikdörtgenin kaçta kaçını kişi kapatıyor."""
        a, b = self.oran
        p = self.maske[max(0, int(y / b)):max(1, int((y + u) / b)), max(0, int(x / a)):max(1, int((x + g) / a))]
        return float(p.mean()) if p.size else 1.0

    def yuze_deger(self, x, y, g, u, pay=0.0):
        yx, yy = self.cx - self.g * (0.56 + pay), self.tepe
        return x < self.cx + self.g * (0.56 + pay) and x + g > yx and y < self.cene + self.u * pay and y + u > yy


# ---------------------------------------------------------------- çizim

def resim(sk, dizi):
    """Saydamlığı olmayan görüntü; opak denince Skia kat kat hızlı çizer."""
    import numpy as np
    return sk.Image.fromarray(np.ascontiguousarray(dizi), colorType=sk.kRGBA_8888_ColorType, alphaType=sk.kOpaque_AlphaType)


class Cizer:
    """Skia ile çizim; ölçüler 1080 genişliğe göre verilir, S ile ölçeklenir."""

    def __init__(self, en, boy, vurgu, font=None):
        import skia
        self.sk, self.en, self.boy, self.vurgu = skia, en, boy, vurgu
        self.S = min(en, boy) / 1080
        self.fm = skia.FontMgr()
        eldeki = {self.fm.getFamilyName(i) for i in range(self.fm.countFamilies())}
        self.aile = next((a for a in (font, "Segoe UI Variable Display", "SF Pro Display", "Segoe UI", "Helvetica Neue",
                                      "Noto Sans", "DejaVu Sans", "Arial") if a and a in eldeki), None)
        self.serif = next((a for a in (font, "Georgia", "Times New Roman", "Noto Serif", "DejaVu Serif") if a and a in eldeki), self.aile)
        if font and font not in eldeki:
            print(f"Not: '{font}' yazı tipi bu bilgisayarda yok, sistem yazı tipi kullanıldı.")
        self._f = {}

    def font(self, boy, agir=600, serif=False, italik=False):
        sk, a = self.sk, (round(boy, 2), agir, serif, italik)
        if a not in self._f:
            st = sk.FontStyle(agir, 5, sk.FontStyle.kItalic_Slant if italik else sk.FontStyle.kUpright_Slant)
            f = sk.Font(self.fm.matchFamilyStyle(self.serif if serif else self.aile, st), boy)
            f.setSubpixel(True)
            f.setEdging(sk.Font.Edging.kAntiAlias)
            f.setHinting(sk.FontHinting.kNone)
            self._f[a] = f
        return self._f[a]

    def sigdir(self, metin, en, boy, enaz=0.55, **k):
        """Metni alana sığana kadar küçültür; yine sığmazsa sonunu kısaltır."""
        f = self.font(boy, **k)
        g = f.measureText(metin)
        if g > en:
            f = self.font(max(boy * enaz, 0.985 * boy * en / g), **k)
            while f.measureText(metin) > en and len(metin) > 2:
                metin = metin[:-2].rstrip() + "…"
        return metin, f

    def yazi(self, c, metin, x, y, f, kod, a=1.0, hiza="sol"):
        g = f.measureText(metin)
        x -= {"sol": 0, "orta": g / 2, "sag": g}[hiza]
        c.drawString(metin, x, y, f, self.sk.Paint(AntiAlias=True, Color=renk(kod, a)))
        return g

    def yuvarlak(self, x, y, g, u, r):
        return self.sk.RRect.MakeRectXY(self.sk.Rect.MakeXYWH(x, y, g, u), r, r)

    def golge(self, c, rr, a=0.35, yay_=28, dy=16):
        sk, S = self.sk, self.S
        c.save()
        c.clipRRect(rr, sk.ClipOp.kDifference, True)
        c.translate(0, dy * S)
        c.drawRRect(rr, sk.Paint(AntiAlias=True, Color=renk("000000", a),
                                 MaskFilter=sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, yay_ * S)))
        c.restore()

    def cam(self, c, yuzey, x, y, g, u, r, zemin, a, bulanik=26, matris=None):
        """Arkasındaki görüntüyü gerçekten bulanıklaştıran cam yüzey."""
        sk, S = self.sk, self.S
        if a <= 0.01:
            return
        rr = self.yuvarlak(x, y, g, u, r)
        self.golge(c, rr, 0.30 * a)
        m = c.getTotalMatrix()
        d = m.mapRect(sk.Rect.MakeXYWH(x, y, g, u))
        p = int(bulanik * S * 2.5)
        k = sk.IRect.MakeLTRB(max(0, int(d.left()) - p), max(0, int(d.top()) - p),
                              min(self.en, int(d.right()) + p), min(self.boy, int(d.bottom()) + p))
        if k.isEmpty():
            return
        import cv2
        import numpy as np
        # çeyrek boyda bulanıklaştırıp geri büyüt: göz farkı görmez, kat kat hızlı
        parca = yuzey[k.top():k.bottom(), k.left():k.right()]
        parca = cv2.resize(parca, (max(1, k.width() // 4), max(1, k.height() // 4)), interpolation=cv2.INTER_AREA)
        parca = cv2.GaussianBlur(parca, (0, 0), bulanik * S / 4, borderType=cv2.BORDER_REPLICATE)
        parca = cv2.resize(parca, (k.width(), k.height()), interpolation=cv2.INTER_LINEAR)
        res = resim(sk, parca)
        c.save()
        c.clipRRect(rr, sk.ClipOp.kIntersect, True)
        c.save()
        c.resetMatrix()
        c.drawImage(res, k.left(), k.top(), sk.SamplingOptions(), sk.Paint(Alphaf=a) if a < 0.996 else None)
        c.restore()
        kod, saydam = zemin
        c.drawRRect(rr, sk.Paint(AntiAlias=True, Color=renk(kod, saydam * a)))
        c.restore()
        ince = 1.6 * S
        ic = self.yuvarlak(x + ince / 2, y + ince / 2, g - ince, u - ince, r - ince / 2)
        c.drawRRect(ic, sk.Paint(AntiAlias=True, Style=sk.Paint.kStroke_Style, StrokeWidth=ince,
                                 Shader=sk.GradientShader.MakeLinear(
                                     [sk.Point(x, y), sk.Point(x + g * 0.4, y + u)],
                                     [renk("FFFFFF", 0.62 * a), renk("FFFFFF", 0.14 * a)])))


# ---------------------------------------------------------------- efektler
# Her efekt: hazirla() bir kez, arka(c, t) kişinin arkasına, on(c, t) önüne çizer. t videonun saniyesidir.

class Efekt:
    kisi_gerek = False
    sure = 5.0

    def __init__(self, a, video, bas, son):
        self.a, self.v, self.bas, self.son = a, video, bas, son
        self.c_ = Cizer(video.en, video.boy, a.renk, a.font)
        self.S, self.W, self.H = self.c_.S, video.en, video.boy
        self.dikey = self.H > self.W * 1.1

    def acik(self, t, gir=0.5, cik=0.35):
        return min(yum((t - self.bas) / gir), yum((self.son - t) / cik))

    def zemin(self, kare, kisi, t):
        return kare

    def arka(self, c, y, t):
        pass

    def on(self, c, y, t):
        pass


class Cam(Efekt):
    """Başın iki yanında, kişinin arkasında duran cam bilgi panelleri."""
    kisi_gerek = True

    def hazirla(self, yer):
        S, W, H = self.S, self.W, self.H
        if not self.a.panel:
            raise Dur('Panellerde ne yazacağını ver: --panel "6|ücretsiz efekt" (en çok 4 tane).')
        self.p = []
        kenar = 0.045 * W
        yarim = yer.g * 0.62
        bos = (yer.cx - yarim - kenar, W - kenar - (yer.cx + yarim))
        for i, ham in enumerate(self.a.panel[:4]):
            deger, _, alt = (q.strip() for q in ham.partition("|"))
            sag = i % 2 == 1
            g = min(max(bos[sag], 0.24 * W if self.dikey else 0.2 * W), 0.34 * W if self.dikey else 0.24 * W)
            yuzde = re.search(r"%\s?(\d{1,3})|(\d{1,3})\s?%", deger)
            yuzde = min(100, int(yuzde.group(1) or yuzde.group(2))) / 100 if yuzde else None
            u = g * (0.80 if yuzde is None else 0.86)
            x = W - kenar - g if sag else kenar
            ideal = yer.cy - yer.u * (0.72 if not sag else 0.52) + (i // 2) * (u + 34 * S)
            # kişinin en az kapattığı yükseklik; ideal yere yakın kalsın
            ust, alt_sinir = 0.10 * H, 0.80 * H - u
            en_iyi = None
            for y in [ust + (alt_sinir - ust) * q / 40 for q in range(41)]:
                if any(abs(q["x"] - x) < 2 and y < q["y"] + q["u"] + 26 * S and y + u > q["y"] - 26 * S for q in self.p):
                    continue
                puan = yer.ortu(x, y, g, u) * 3 + abs(y - ideal) / H
                if en_iyi is None or puan < en_iyi[0]:
                    en_iyi = (puan, y)
            if en_iyi is None:
                continue
            y = en_iyi[1]
            self.p.append(dict(x=x, y=y, g=g, u=u, deger=deger, alt=alt, yuzde=yuzde, sag=sag, i=i,
                               onde=yer.ortu(x, y, g, u) > 0.16))

    def _ciz(self, c, y, t, onde):
        S, z = self.S, self.c_
        for p in self.p:
            if p["onde"] != onde:
                continue
            gec = t - self.bas - 0.16 * p["i"]
            a = min(yum(gec / 0.45), yum((self.son - t) / 0.35))
            if a <= 0:
                continue
            c.save()
            cx, cy = p["x"] + p["g"] / 2, p["y"] + p["u"] / 2
            c.translate(cx, cy + math.sin(t * 1.5 + p["i"] * 1.7) * 7 * S + (1 - a) * 40 * S)
            c.rotate(math.sin(t * 1.1 + p["i"]) * 0.7 + (1.6 if p["sag"] else -1.6))
            b = 0.86 + 0.14 * yay(gec / 0.55)
            c.scale(b, b)
            c.translate(-cx, -cy)
            z.cam(c, y, p["x"], p["y"], p["g"], p["u"], 30 * S, ("F6F1EA", 0.42), a)
            ic = 0.11 * p["g"]
            alan, sol = p["g"] - 2 * ic, p["x"] + ic
            m, f = z.sigdir(p["deger"], alan, p["g"] * 0.40, enaz=0.4, agir=800)
            taban = p["y"] + p["u"] * (0.56 if p["yuzde"] is None else 0.50)
            z.yazi(c, m, sol, taban, f, "17140F", a)
            m, f = z.sigdir(p["alt"], alan, max(p["g"] * 0.115, 30 * S), enaz=0.75, agir=600)
            z.yazi(c, m, sol, taban + p["g"] * 0.19, f, "2E2A24", a)
            if p["yuzde"] is not None:
                ky, kh = p["y"] + p["u"] - ic * 1.25, 11 * S
                sk = z.sk
                c.drawRRect(z.yuvarlak(sol, ky, alan, kh, kh / 2), sk.Paint(AntiAlias=True, Color=renk("17140F", 0.16 * a)))
                dol = alan * p["yuzde"] * yum((gec - 0.3) / 1.4)
                if dol > kh:
                    c.drawRRect(z.yuvarlak(sol, ky, dol, kh, kh / 2), sk.Paint(AntiAlias=True, Color=renk(z.vurgu, a)))
            c.restore()

    def arka(self, c, y, t):
        self._ciz(c, y, t, False)

    def on(self, c, y, t):
        self._ciz(c, y, t, True)


class Yorunge(Efekt):
    """Kapaklar başın etrafında döner: yarısı arkadan, yarısı önden geçer."""
    kisi_gerek = True
    sure = 6.0

    def hazirla(self, yer):
        import cv2
        import numpy as np
        self.yer = yer
        dosyalar = []
        for g in self.a.gorseller or []:
            g = Path(g)
            if g.is_dir():
                dosyalar += sorted(q for q in g.iterdir() if q.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"))
            elif g.is_file():
                dosyalar.append(g)
            else:
                raise Dur(f"Görsel bulunamadı: {g}")
        res = []
        for d in dosyalar[:10]:
            r = cv2.imdecode(np.fromfile(str(d), np.uint8), cv2.IMREAD_COLOR)
            if r is None:
                print(f"Not: {d.name} açılamadı, atlandı.")
                continue
            res.append(cv2.cvtColor(r, cv2.COLOR_BGR2RGBA))
        if not res:
            print("Not: kapak verilmedi, videonun kendi karelerinden kapak yapıldı.")
            res = [self.v.kare(self.v.sure * (i + 0.5) / 7) for i in range(7)]
        self.gercek = len(res)
        while len(res) < 6:
            res += res[:6 - len(res)]
        oran = 9 / 16 if np.median([r.shape[1] / r.shape[0] for r in res]) < 1 else 16 / 9
        alan = 0.030 * self.W * self.H if self.dikey else 0.022 * self.W * self.H
        self.ku = math.sqrt(alan / oran)
        self.kg = self.ku * oran
        self.kart = []
        for r in res:
            h, w = r.shape[:2]
            if w / h > oran:
                x = int((w - h * oran) / 2)
                r = r[:, x:x + int(h * oran)]
            else:
                y = int((h - w / oran) / 2)
                r = r[y:y + int(w / oran)]
            hedef = (int(self.kg * 1.3), int(self.ku * 1.3))
            r = cv2.resize(r, hedef, interpolation=cv2.INTER_AREA if r.shape[1] > hedef[0] else cv2.INTER_CUBIC)
            self.kart.append(resim(self.c_.sk, r))
        self.rx = min(0.5 * self.W - self.kg * 0.42, max(yer.g * 1.45, 0.36 * min(self.W, self.H)))
        self.ry = max(yer.u * 0.55, self.ku * 0.62)

    def _ciz(self, c, t, onde):
        sk, S, z = self.c_.sk, self.S, self.c_
        n = len(self.kart)
        gec = t - self.bas
        a0 = min(yum(gec / 0.6), yum((self.son - t) / 0.4))
        if a0 <= 0:
            return
        cx, cy = self.yer.merkez(gec)
        cx = min(max(cx, self.rx + self.kg * 0.4), self.W - self.rx - self.kg * 0.4) if 2 * (self.rx + self.kg * 0.4) < self.W else self.W / 2
        cy = min(cy + self.yer.u * 0.28, self.H * 0.97 - self.ry - self.ku * 0.55)
        aci0 = gec * 2 * math.pi / 5.2 - (1 - yum(gec / 1.1)) * 1.6
        sira = []
        for i in range(n):
            q = aci0 + i * 2 * math.pi / n
            sira.append((math.sin(q), math.cos(q), i))
        for d, yan, i in sorted(sira):
            if (d > 0) != onde:
                continue
            x, y = cx + yan * self.rx * (0.3 + 0.7 * a0), cy + d * self.ry * (0.3 + 0.7 * a0)
            b = (0.80 + 0.26 * d) * (0.5 + 0.5 * yay(gec / 0.7)) * (0.7 + 0.3 * a0)
            g, u = self.kg * b, self.ku * b
            c.save()
            c.translate(x, y)
            c.rotate(yan * 5)
            r = 18 * S * b
            rr = z.yuvarlak(-g / 2, -u / 2, g, u, r)
            z.golge(c, rr, 0.42 * a0, 20, 12)
            c.save()
            c.clipRRect(rr, sk.ClipOp.kIntersect, True)
            c.drawImageRect(self.kart[i], sk.Rect.MakeXYWH(-g / 2, -u / 2, g, u),
                            sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear), sk.Paint(AntiAlias=True, Alphaf=a0))
            if d < 0:
                c.drawColor(renk("000000", 0.26 * -d * a0))
            c.restore()
            c.drawRRect(rr, sk.Paint(AntiAlias=True, Style=sk.Paint.kStroke_Style, StrokeWidth=3 * S, Color=renk("FFFFFF", 0.85 * a0)))
            c.restore()

    def arka(self, c, y, t):
        self._ciz(c, t, False)

    def on(self, c, y, t):
        self._ciz(c, t, True)


class Spot(Efekt):
    """Arka plan kararır, kişi aydınlık kalır; başlık başın arkasında yanar."""
    kisi_gerek = True

    def hazirla(self, yer):
        if not yer.kisi_var:
            raise Dur("Bu aralıkta videoda kişi bulamadım; spot efekti kişinin göründüğü bir yer ister. Başka saniye ver.")
        self.metin = (self.a.baslik or "").strip()
        if self.metin:
            f = self.c_.font(100, 700, serif=True, italik=True)
            g = f.measureText(self.metin)
            self.boyut = min(100 * 0.86 * self.W / g, 0.15 * self.H, 0.30 * self.W if self.dikey else 0.2 * self.W)
            self.y = max(0.075 * self.H + self.boyut * 0.74, yer.tepe + self.boyut * 0.20)

    def isik(self, t):
        """Lamba gibi iki kısa kırpma, sonra sabit."""
        g = t - self.bas
        yan = 0.0 if g < 0.06 else 0.75 if g < 0.12 else 0.2 if g < 0.2 else yum((g - 0.12) / 0.3)
        return min(yan, yum((self.son - t) / 0.35))

    def zemin(self, kare, kisi, t):
        import numpy as np
        k = min(yum((t - self.bas) / 0.35), yum((self.son - t) / 0.35))
        z = kare.copy()
        z[:, :, :3] = (kare[:, :, :3].astype(np.float32) * (1 - 0.90 * k)).astype(np.uint8)
        return z

    def arka(self, c, y, t):
        if not self.metin:
            return
        sk, z, a = self.c_.sk, self.c_, self.isik(t)
        if a <= 0:
            return
        f = z.font(self.boyut, 700, serif=True, italik=True)
        x = (self.W - f.measureText(self.metin)) / 2
        for yay_, g in ((0.30, 0.55), (0.10, 0.75)):
            c.drawString(self.metin, x, self.y, f, sk.Paint(
                AntiAlias=True, Color=renk(z.vurgu, g * a), MaskFilter=sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, self.boyut * yay_)))
        r, gg, b = (int(z.vurgu.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4))
        h, l, s = colorsys.rgb_to_hls(r, gg, b)
        acik = "".join(f"{int(q * 255):02X}" for q in colorsys.hls_to_rgb(h, 0.90, min(1, s)))
        c.drawString(self.metin, x, self.y, f, sk.Paint(AntiAlias=True, Color=renk(acik, a)))


class Kart(Efekt):
    """liste ve dugme için ortak: kartın yeri."""

    def genislik(self, yer):
        """Dikeyde enin %80'i; yatayda yüzün yanında kalan boşluk kadar."""
        if self.dikey:
            return 0.80 * self.W
        return min(0.36 * self.W, max(0.24 * self.W, max(yer.cx, self.W - yer.cx) - yer.g * 0.75 - 0.06 * self.W))

    def yerlestir(self, yer, g, u):
        W, H, S = self.W, self.H, self.S
        if self.dikey:
            x = min(max(yer.cx - g / 2, 0.06 * W), W - 0.06 * W - g)
            y = max(yer.cene + 0.03 * H, 0.45 * H)
            if y + u > 0.80 * H:
                y = max(0.80 * H - u, yer.cene + 12 * S)
            if y + u > 0.93 * H:      # yüz çok büyük: çeneyi biraz örtmek zorunda kalırsa alta yasla
                y = 0.93 * H - u
        else:
            sol, sag = yer.cx - yer.g * 0.75, W - yer.cx - yer.g * 0.75
            x = max(0.04 * W, sol - g - 0.02 * W) if sol > sag else min(W * 0.96 - g, W - sag + 0.02 * W)
            y = min(max((H - u) / 2, 0.08 * H), 0.92 * H - u)
        return x, y

    def zamanla(self, ham):
        """'Metin=ikon@2.1-4.0' (2.1'de açılır, 4'te kapanır) ya da '@-4.0' (açık başlar, 4'te kapanır) -> sözlük; saniye yoksa konuşmada aranır."""
        cik, eksik, sonra, sozler = [], [], 0.0, None
        for q in ham:
            m = re.fullmatch(r"(?P<m>.+?)(?:=(?P<i>[a-z]+))?(?:@(?P<k>-)?(?P<b>\d+(?:\.\d+)?)(?:-(?P<s>\d+(?:\.\d+)?))?)?", q.strip())
            d = dict(ters=bool(m["k"]), metin=m["m"].strip(), ikon=m["i"], b=float(m["b"]) if m["b"] else None, s=float(m["s"]) if m["s"] else None)
            if d["b"] is None:
                if sozler is None:
                    sozler = dok(self.v, self.a.ses_modeli, self.a.dil)
                yer = sozde_bul(d["metin"], sozler, sonra)
                if yer:
                    d["b"] = yer[1] if isinstance(self, Liste) else yer[0]
                    print(f"  '{d['metin']}' konuşmada {d['b']:.1f}. saniyede bulundu.")
                else:
                    eksik.append(d["metin"])
            if d["b"] is not None:
                if d["b"] > self.v.sure:
                    raise Dur(f"'{d['metin']}' için verilen saniye ({d['b']}) videonun dışında (video {self.v.sure:.1f} sn).")
                sonra = d["b"]
            cik.append(d)
        if eksik:
            raise Dur("Şu maddeler konuşmada geçmiyor: " + ", ".join(eksik) +
                      ". `bak` ile konuşmaya bak ve saniyeyi yaz: \"Madde@2.5\".")
        return cik

    def aralik(self):
        """Verilmediyse: ilk maddeden biraz önce açılır, sonuncudan sonra kapanır."""
        z = [d["b"] for d in self.m] + [d["s"] for d in self.m if d["s"]]
        return max(0.0, min(z) - 0.9), min(self.v.sure, max(z) + 1.5)


class Liste(Kart):
    """Söylendikçe işaretlenen koyu cam liste."""

    def __init__(self, a, video, bas, son):
        super().__init__(a, video, bas, son)
        if not a.madde:
            raise Dur('Listede ne yazacağını ver: --madde "Kanca yaz@2.1" (en çok 5 tane, @ sonrası söylendiği saniye).')
        self.m = self.zamanla(a.madde[:5])

    def hazirla(self, yer):
        S, n = self.S, len(self.m)
        self.g = self.genislik(yer)
        self.b = 1.0 if self.dikey else self.g / (0.80 * 1080 * S)
        self.satir = 84 * S * self.b
        self.ust = 104 * S * self.b
        self.u = self.ust + n * self.satir + 26 * S * self.b
        self.x, self.y = self.yerlestir(yer, self.g, self.u)

    def on(self, c, yuzey, t):
        z, sk = self.c_, self.c_.sk
        S = self.S * self.b
        gec = t - self.bas
        a = self.acik(t, 0.4)
        if a <= 0:
            return
        c.save()
        c.translate(0, (1 - a) * 50 * S)
        x, y, g = self.x, self.y, self.g
        z.cam(c, yuzey, x, y, g, self.u, 34 * S, ("14120F", 0.62), a, 30)
        ic = 40 * S
        biten = sum(t >= m["b"] for m in self.m)
        z.yazi(c, f"{biten}/{len(self.m)}", x + g - ic, y + 66 * S, z.font(32 * S, 600), "FFFFFF", 0.7 * a, "sag")
        m, f = z.sigdir(self.a.baslik or "Yapılacaklar", g - 2 * ic - 110 * S, 38 * S, agir=700)
        z.yazi(c, m, x + ic, y + 66 * S, f, "FFFFFF", a)
        for i, m in enumerate(self.m):
            gir = yum((gec - 0.12 - 0.07 * i) / 0.35) * a
            sy = y + self.ust + i * self.satir + self.satir / 2
            k = (t - m["b"]) / 0.38
            tik = min(1.0, max(0.0, k))
            r = 23 * S
            mx = x + ic + r
            c.drawCircle(mx, sy, r - 1.5 * S, sk.Paint(AntiAlias=True, Style=sk.Paint.kStroke_Style, StrokeWidth=3 * S,
                                                       Color=renk("FFFFFF", 0.45 * gir)))
            if tik > 0:
                c.drawCircle(mx, sy, r * yay(tik * 1.4), sk.Paint(AntiAlias=True, Color=renk("30C559", gir)))
                yol = sk.Path()
                yol.moveTo(mx - 10 * S, sy + 0.5 * S)
                yol.lineTo(mx - 3 * S, sy + 8 * S)
                yol.lineTo(mx + 11 * S, sy - 8 * S)
                uz = 11 * S + 22 * S
                p = sk.Paint(AntiAlias=True, Style=sk.Paint.kStroke_Style, StrokeWidth=5 * S, Color=renk("FFFFFF", gir),
                             StrokeCap=sk.Paint.kRound_Cap, StrokeJoin=sk.Paint.kRound_Join)
                p.setPathEffect(sk.DashPathEffect.Make([uz * yum(k) + 0.01, uz * 2], 0))
                c.drawPath(yol, p)
            tx = mx + r + 22 * S
            yz, f = z.sigdir(m["metin"], x + g - ic - tx, 42 * S, agir=600)
            en = z.yazi(c, yz, tx, sy + 15 * S, f, "FFFFFF", (1 - 0.38 * tik) * gir)
            if tik > 0:
                c.drawLine(tx, sy + 1 * S, tx + en * yum(k), sy + 1 * S,
                           sk.Paint(AntiAlias=True, StrokeWidth=3 * S, Color=renk("FFFFFF", 0.75 * gir)))
        c.restore()


IKONLAR = {  # 24x24 çizgi ikonları (kendi çizimimiz) ve zemin rengi
    "gunes": ("FFB300", "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2 M5.3 5.3l1.4 1.4 M17.3 17.3l1.4 1.4 M5.3 18.7l1.4-1.4 M17.3 6.7l1.4-1.4"),
    "yildiz": ("5E5CE6", "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"),
    "kamera": ("8E8E93", "M4 8h3.5l1.6-2.5h5.8L16.500 8H20v11H4z M12 10a3.300 3.300 0 1 0 0 6.600a3.300 3.300 0 1 0 0-6.600"),
    "mikrofon": ("FF3B30", "M12 3a2.800 2.800 0 0 0-2.800 2.800v5.400a2.800 2.800 0 0 0 5.600 0V5.800A2.800 2.800 0 0 0 12 3 M6 11a6 6 0 0 0 12 0 M12 17v4"),
    "makas": ("FF6B2B", "M6.500 4.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 1 0 0-5 M6.500 14.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 1 0 0-5 M8.700 8.300L20 17 M8.700 15.700L20 7"),
    "muzik": ("FF2D55", "M9 18V6l10-2v12 M6.500 15.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 1 0 0-5 M16.500 13.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 1 0 0-5"),
    "yazi": ("007AFF", "M5 6.500V5h14v1.500 M12 5v14 M9 19h6"),
    "saat": ("FF9500", "M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17 M12 7.500V12l3 2"),
    "kalp": ("FF2D55", "M12 19.500S4 14.800 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 14.800 12 19.500 12 19.500z"),
    "para": ("34C759", "M12 3v18 M16.500 7.500C15.500 6 14 5.500 12 5.500c-2.500 0-4.300 1.200-4.300 3.200c0 4.500 8.800 2.200 8.800 6.700c0 2-2 3.200-4.500 3.200c-2.200 0-3.900-.7-4.800-2.300"),
    "telefon": ("34C759", "M7.500 2.500h9v19h-9z M11 18.500h2"),
    "kisi": ("007AFF", "M12 4a3.800 3.800 0 1 0 0 7.600a3.800 3.800 0 1 0 0-7.600 M4.500 20c.6-3.800 3.600-5.800 7.500-5.800s6.900 2 7.500 5.800"),
    "ayar": ("8E8E93", "M4 7h9 M17 7h3 M15 4.800v4.400 M4 12h3 M11 12h9 M9 9.800v4.400 M4 17h9 M17 17h3 M15 14.800v4.400"),
    "simsek": ("FFB300", "M13 2.500L5 13.500h6l-1 8 8-11h-6z"),
}


class Dugme(Kart):
    """Söylenince açılan (istenirse kapanan) iPhone tarzı anahtarlar."""

    def __init__(self, a, video, bas, son):
        super().__init__(a, video, bas, son)
        if not a.madde:
            raise Dur('Düğmelerde ne yazacağını ver: --madde "İyi ışık=gunes@1.2" (en çok 4 tane, @ sonrası söylendiği saniye).')
        self.m = self.zamanla(a.madde[:4])
        sira = [k for k in IKONLAR]
        for i, m in enumerate(self.m):
            if m["ikon"] and m["ikon"] not in IKONLAR:
                raise Dur(f"'{m['ikon']}' diye bir simge yok. Olanlar: {', '.join(IKONLAR)}")
            m["ikon"] = m["ikon"] or sira[i]

    def hazirla(self, yer):
        sk = self.c_.sk
        self.simge = []
        for m in self.m:
            svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="#fff" '
                   f'stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="{IKONLAR[m["ikon"]][1]}"/></svg>')
            self.simge.append(sk.SVGDOM.MakeFromStream(sk.MemoryStream(svg.encode())))
        self.g = self.genislik(yer)
        self.b = 1.0 if self.dikey else self.g / (0.80 * 1080 * self.S)
        self.satir = 104 * self.S * self.b
        self.u = len(self.m) * self.satir + 20 * self.S * self.b
        self.x, self.y = self.yerlestir(yer, self.g, self.u)

    def on(self, c, yuzey, t):
        z, sk = self.c_, self.c_.sk
        S = self.S * self.b
        gec = t - self.bas
        a = self.acik(t, 0.4)
        if a <= 0:
            return
        x, y, g = self.x, self.y, self.g
        c.save()
        c.translate(x + g / 2, y + self.u / 2 + (1 - a) * 50 * S)
        b = 0.9 + 0.1 * yay(gec / 0.5)
        c.scale(b, b)
        c.translate(-x - g / 2, -y - self.u / 2)
        z.cam(c, yuzey, x, y, g, self.u, 40 * S, ("F7F6F4", 0.74), a, 30)
        for i, m in enumerate(self.m):
            sy = y + 10 * S + i * self.satir + self.satir / 2
            ac = yum((t - m["b"]) / 0.26)
            if m["ters"]:             # @-4.0: açık başlar, 4. saniyede kapanır
                ac = 1 - ac
            elif m["s"]:
                ac = min(ac, 1 - yum((t - m["s"]) / 0.26))
            zemin = IKONLAR[m["ikon"]][0]
            k = 60 * S
            kx = x + 32 * S
            vur = math.exp(-((t - m["b"] - 0.12) / 0.10) ** 2)
            c.save()
            c.translate(kx + k / 2, sy)
            c.scale(1 + 0.14 * vur, 1 + 0.14 * vur)
            c.drawRRect(z.yuvarlak(-k / 2, -k / 2, k, k, 15 * S), sk.Paint(AntiAlias=True, Color=renk(zemin, a)))
            c.scale(k * 0.66 / 24, k * 0.66 / 24)
            c.translate(-12, -12)
            c.saveLayerAlpha(sk.Rect.MakeWH(24, 24), int(255 * a))
            self.simge[i].render(c)
            c.restore()
            c.restore()
            ag, au = 104 * S, 62 * S
            ax = x + g - 32 * S - ag
            tx = kx + k + 26 * S
            yz, f = z.sigdir(m["metin"], ax - 20 * S - tx, 42 * S, agir=600)
            z.yazi(c, yz, tx, sy + 15 * S, f, "17171A", a)
            kapali, acik = (0xC9, 0xC9, 0xCE), (0x34, 0xC7, 0x59)
            kod = "".join(f"{int(p + (q - p) * ac):02X}" for p, q in zip(kapali, acik))
            c.drawRRect(z.yuvarlak(ax, sy - au / 2, ag, au, au / 2), sk.Paint(AntiAlias=True, Color=renk(kod, a)))
            r = au / 2 - 4 * S
            tx = ax + au / 2 + (ag - au) * ac
            c.drawCircle(tx, sy + 3 * S, r, sk.Paint(AntiAlias=True, Color=renk("000000", 0.22 * a),
                                                     MaskFilter=sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, 4 * S)))
            c.drawCircle(tx, sy, r, sk.Paint(AntiAlias=True, Color=renk("FFFFFF", a)))
            if i:
                c.drawLine(kx + k + 26 * S, sy - self.satir / 2, x + g - 32 * S, sy - self.satir / 2,
                           sk.Paint(AntiAlias=True, StrokeWidth=1.5 * S, Color=renk("000000", 0.10 * a)))
        c.restore()


SAYFA_JS = r"""
([kelime, kisa]) => {
  const duz = s => s.replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase();
  document.querySelectorAll('body *').forEach(e => {
    const s = getComputedStyle(e);
    if ((s.position === 'fixed' || s.position === 'sticky') && !e.querySelector('h1')) e.style.setProperty('display','none','important');
    if (/cookie|consent|cerez|çerez|gdpr|onetrust|cmp-/i.test(e.id + ' ' + (e.getAttribute('class') || '')) && !e.querySelector('h1') && !['HTML','BODY'].includes(e.tagName)) e.style.setProperty('display','none','important');
    if (e.tagName === 'DIALOG' || e.getAttribute('aria-modal') === 'true') e.style.setProperty('display','none','important');
  });
  for (const e of [document.documentElement, document.body]) { e.style.setProperty('overflow','visible','important'); e.style.setProperty('position','static','important'); }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const harf = /[\p{L}\p{N}]/u; let en = null;
  while (w.nextNode()) {
    const n = w.currentNode, i = duz(n.data).indexOf(duz(kelime));
    if (i < 0 || harf.test(n.data[i-1] || ' ')) continue;
    if (harf.test(n.data[i + kelime.length] || ' ')) continue;
    const p = n.parentElement, s = getComputedStyle(p);
    if (['SCRIPT','STYLE','NOSCRIPT','TITLE'].includes(p.tagName) || s.visibility === 'hidden' || +s.opacity < .5) continue;
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + kelime.length);
    const b = r.getBoundingClientRect();
    if (b.width < 12 || b.height < 8 || b.left < 0 || b.right > innerWidth) continue;
    const q = parseFloat(s.fontSize) * (p.closest('h1') ? 1.6 : p.closest('h2,h3') ? 1.15 : 1) - (b.top + scrollY) / 900;
    if (!kisa && n.data.trim().length < kelime.length + 6) continue;
    if (!en || q > en.q) en = {q, n, i};
  }
  if (!en) return null;
  const r = document.createRange(); r.setStart(en.n, en.i); r.setEnd(en.n, en.i + kelime.length);
  const m = document.createElement('span');
  m.style.cssText = 'font:inherit !important;letter-spacing:inherit;display:inline !important;margin:0;padding:0;background:#FFF000 !important;color:#111 !important;-webkit-text-fill-color:#111;box-shadow:0 0 0 .1em #FFF000;border-radius:.02em;';
  r.surroundContents(m);
  const b = m.getBoundingClientRect();
  let e = m, zemin = 'rgb(255,255,255)';
  while (e) { const z = getComputedStyle(e).backgroundColor; if (e !== m && z && !/, 0\)$|transparent/.test(z)) { zemin = z; break; } e = e.parentElement; }
  return {x: b.left + scrollX, y: b.top + scrollY, g: b.width, u: b.height, zemin, en: document.documentElement.scrollWidth,
          boy: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight), baslik: document.title};
}
"""


class Kesme(Efekt):
    """Aynı kelime ekranın aynı yerinde kalır, arkasındaki gerçek sayfalar ritimle değişir."""
    sure = 3.2
    X, Y, PAY = 0.5, 0.44, 0.34

    def __init__(self, a, video, bas, son):
        super().__init__(a, video, bas, son)
        if not a.kelime:
            raise Dur("Sabit kalacak kelimeyi ver: --kelime Claude")
        if len(a.sayfa or []) + len(a.metin or []) < 3:
            raise Dur("En az 3 sayfa gerekir: içinde bu kelime geçen gerçek haber ya da makale adresleri (--sayfa https://...). "
                      "Adres yoksa kendi cümlelerini ver: --metin \"...\" (yine en az 3).")

    def aralik(self):
        y = sozde_bul(self.a.kelime, dok(self.v, self.a.ses_modeli, self.a.dil))
        b = y[0] if y else 0.5
        if y:
            print(f"  '{self.a.kelime}' konuşmada {b:.1f}. saniyede geçiyor, kesme orada başlıyor.")
        return b, min(self.v.sure, b + self.sure)

    def _tarayici(self, p):
        for k in ("chrome", "msedge", None):
            try:
                return p.chromium.launch(channel=k) if k else p.chromium.launch()
            except Exception:
                continue
        print("Chrome ya da Edge bulunamadı, küçük bir tarayıcı indiriliyor (yaklaşık 150 MB)...", flush=True)
        subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=False)
        try:
            return p.chromium.launch()
        except Exception as e:
            raise Dur(f"Tarayıcı açılamadı: {str(e)[:200]}")

    def hazirla(self, yer):
        import cv2
        import html as H_
        import numpy as np
        from playwright.sync_api import sync_playwright
        W, H, k = self.W, self.H, self.a.kelime
        ge = 430 if self.dikey else 1100
        yazilar = [("Georgia,serif", "#FFFFFF", "#111111"), ("Arial,Helvetica,sans-serif", "#F3EEE4", "#1B1B1B"),
                   ("'Times New Roman',serif", "#12372A", "#F6F3EA"), ("Verdana,sans-serif", "#FFFFFF", "#202020"),
                   ("Georgia,serif", "#1C1C20", "#F5F2EC")]
        isler = [("adres", s) for s in self.a.sayfa or []] + [("metin", s) for s in self.a.metin or []]
        self.res, sorun = [], []
        with sync_playwright() as p:
            b = self._tarayici(p)
            for i, (tur, s) in enumerate(isler[:10]):
                cx = b.new_context(viewport={"width": ge, "height": int(ge * H / W)}, locale="tr-TR", is_mobile=self.dikey,
                                   has_touch=self.dikey)
                sf = cx.new_page()
                try:
                    if tur == "adres":
                        if not re.match(r"(https?|file)://", s):
                            s = Path(s).resolve().as_uri() if Path(s).exists() else "https://" + s
                        cevap = sf.goto(s, wait_until="domcontentloaded", timeout=25000)
                        if cevap and cevap.status >= 400:
                            raise RuntimeError(f"site açılmadı ({cevap.status})")
                        sf.wait_for_timeout(1500)
                    else:
                        f, zemin, yz = yazilar[i % len(yazilar)]
                        sf.set_content(f"<meta name=viewport content='width=device-width'><body style='margin:0;background:{zemin};color:{yz};font-family:{f}'>"
                                       f"<div style='padding:{int(ge * H / W * .42)}px 28px 900px'><h1 style='font-size:34px;line-height:1.22;margin:0'>{H_.escape(s)}</h1></div>")
                    o = sf.evaluate(SAYFA_JS, [k, tur == "metin"])
                    if not o:
                        raise RuntimeError(f"sayfada '{k}' kelimesi görünür bir yerde geçmiyor")
                    olcek = self.PAY * min(W, H * 0.8) / o["g"]
                    olcek = min(olcek, 0.075 * H / o["u"])
                    gx, gy = o["x"] + o["g"] / 2 - self.X * W / olcek, o["y"] + o["u"] / 2 - self.Y * H / olcek
                    x0, y0 = max(0, gx), max(0, gy)
                    x1, y1 = min(o["en"], gx + W / olcek), min(o["boy"], gy + H / olcek)
                    ses = cx.new_cdp_session(sf)
                    import base64
                    r = ses.send("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": True,
                                 "clip": {"x": x0, "y": y0, "width": x1 - x0, "height": y1 - y0, "scale": olcek}})
                    im = cv2.imdecode(np.frombuffer(base64.b64decode(r["data"]), np.uint8), cv2.IMREAD_COLOR)
                    im = cv2.cvtColor(im, cv2.COLOR_BGR2RGB)
                    im = cv2.resize(im, (max(1, round((x1 - x0) * olcek)), max(1, round((y1 - y0) * olcek))), interpolation=cv2.INTER_AREA)
                    zr = [int(float(q)) for q in re.findall(r"[\d.]+", o["zemin"])[:3]]
                    tuval = np.full((H, W, 4), 255, np.uint8)
                    tuval[:, :, :3] = zr
                    px, py = round((x0 - gx) * olcek), round((y0 - gy) * olcek)
                    g_, u_ = min(im.shape[1], W - px), min(im.shape[0], H - py)
                    tuval[py:py + u_, px:px + g_, :3] = im[:u_, :g_]
                    self.res.append(resim(self.c_.sk, tuval))
                    print(f"  alındı: {o['baslik'][:70] or s[:70]}")
                except Exception as e:
                    sorun.append(f"{s[:80]}: {str(e).splitlines()[0][:120]}")
                finally:
                    cx.close()
            b.close()
        for q in sorun:
            print("  atlandı:", q)
        if len(self.res) < 3:
            raise Dur(f"Yalnız {len(self.res)} sayfa alınabildi, en az 3 gerekir. Başka adres ver.")
        if len(self.res) < 5:
            print(f"Not: {len(self.res)} sayfa var; 5-8 farklı sayfa daha iyi durur.")

    def on(self, c, y, t):
        sk, z = self.c_.sk, self.c_
        g = t - self.bas
        if g < 0 or t >= self.son:
            return
        i = int(g / self.a.ritim + 1e-6)
        ic = g - i * self.a.ritim
        b = 1 + 0.05 * (1 - yum(ic / 0.16))
        c.save()
        c.translate(self.X * self.W, self.Y * self.H)
        c.scale(b, b)
        c.translate(-self.X * self.W, -self.Y * self.H)
        c.drawImage(self.res[i % len(self.res)], 0, 0, sk.SamplingOptions(sk.FilterMode.kLinear))
        c.restore()


SINIF = dict(cam=Cam, yorunge=Yorunge, spot=Spot, liste=Liste, kesme=Kesme, dugme=Dugme)


# ---------------------------------------------------------------- çalıştırma

def kare_isle(e, kare, t, kisi):
    """Tek kareye efekti işler."""
    import cv2
    import numpy as np
    import skia
    kes = None
    if e.kisi_gerek and kisi is not None:
        kes = kisi(kare)
    tuval = np.ascontiguousarray(e.zemin(kare, kes, t)).copy()
    tuval[:, :, 3] = 255
    y = skia.Surface(tuval, colorType=skia.kRGBA_8888_ColorType)
    c = y.getCanvas()
    e.arka(c, tuval, t)
    if kes is not None:
        fark, m = kes
        y.flushAndSubmit()
        cv2.copyTo(kare, (m > 250).astype(np.uint8), tuval)      # kişinin içi: özgün piksel
        k = np.nonzero((m > 2) & (m <= 250))                      # kenar ve saç: karıştır
        a = m[k][:, None].astype(np.float32) / 255
        on_ = np.clip(kare[k][:, :3] + fark[k] * 255, 0, 255)
        tuval[k[0], k[1], :3] = (on_ * a + tuval[k][:, :3] * (1 - a) + 0.5).astype(np.uint8)
        tuval[:, :, 3] = 255
        y.notifyContentWillChange(skia.Surface.kRetain_ContentChangeMode)
    e.on(c, tuval, t)
    y.flushAndSubmit()
    return tuval


def kontrol_resmi(video, anlar, kareler, yol):
    import cv2
    import numpy as np
    u = 900 if video.boy > video.en else 420
    sira = []
    for t, k in zip(anlar, kareler):
        r = cv2.resize(k[:, :, :3], (int(u * video.en / video.boy), u), interpolation=cv2.INTER_AREA)
        r = np.ascontiguousarray(r[:, :, ::-1])
        cv2.rectangle(r, (0, 0), (120, 34), (0, 0, 0), -1)
        cv2.putText(r, f"{t:.1f} sn", (8, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.75, (255, 255, 255), 2)
        sira.append(r)
    if video.en > video.boy and len(sira) == 4:
        r = np.vstack([np.hstack(sira[:2]), np.hstack(sira[2:])])
    else:
        r = np.hstack(sira)
    cv2.imencode(".jpg", r, [cv2.IMWRITE_JPEG_QUALITY, 90])[1].tofile(str(yol))


def calistir(a):
    v = Video(a.video)
    bas = a.bas
    e = SINIF[a.efekt](a, v, 0, 0)
    if hasattr(e, "aralik") and (bas is None or a.son is None):
        b, s = e.aralik()
        bas = b if bas is None else bas
        son = a.son if a.son is not None else (max(s, bas + 1) if a.bas is None else bas + (s - b))
    else:
        bas = min(0.5, v.sure / 4) if bas is None else bas
        son = a.son if a.son is not None else bas + e.sure
    son = min(son, v.sure)
    if bas < 0 or son - bas < 0.8:
        raise Dur(f"Efekt aralığı çok kısa ya da videonun dışında (video {v.sure:.1f} sn, istenen {bas:.1f}-{son:.1f}).")
    e.bas, e.son = bas, son
    if a.efekt in ("liste", "dugme"):
        for m in e.m:
            if not bas <= m["b"] <= son - 0.3:
                raise Dur(f"'{m['metin']}' ({m['b']:.1f} sn) efektin aralığı ({bas:.1f}-{son:.1f}) dışında kalıyor.")
    yer = None
    if a.efekt != "kesme":
        yer = Yer(v, bas, son)
        if not yer.kisi_var:
            print("Not: bu aralıkta kişi bulunamadı; efekt görüntünün üstüne konuyor.")
    e.hazirla(yer)
    kisi = Kisi() if e.kisi_gerek and yer.kisi_var else None

    if a.efekt in ("liste", "dugme"):
        z = sorted(m["b"] for m in e.m)
        anlar = sorted({round(q, 2) for q in (bas + 0.6, z[len(z) // 2] + 0.4, min(z[-1] + 0.45, son - 0.36), son - 0.36)})
    else:
        anlar = [bas + (son - bas) * q for q in (0.12, 0.38, 0.64, 0.88)]
    if a.onizle:
        kareler = []
        for t in anlar:
            if kisi:
                kisi.sifirla()
            kareler.append(kare_isle(e, v.kare(t), t, kisi))
        yol = Path(a.cikti) if a.cikti else kontrol_yolu(v, f"{a.efekt}-onizleme")
        kontrol_resmi(v, anlar, kareler, yol)
        print(f"ÖNİZLEME: {yol}")
        return

    cikti = Path(a.cikti) if a.cikti else yeni_ad(v, a.efekt)
    if cikti.resolve() == v.yol.resolve():
        raise Dur("Çıktı adı asıl videoyla aynı olamaz; asıl videon hiç değişmesin.")
    cikti.parent.mkdir(parents=True, exist_ok=True)
    yaz = Yazici(v, cikti)
    basla = son_haber = time.time()
    sakla = {round(t * v.fps): None for t in anlar}
    n = 0
    try:
        for n, kare in enumerate(v.kareler()):
            t = n / v.fps
            if bas <= t < son:
                kare = kare_isle(e, kare, t, kisi)
            if n in sakla:
                sakla[n] = kare.copy()
            yaz.yaz(kare)
            if time.time() - son_haber > 10:
                son_haber = time.time()
                print(f"  %{min(99, int(100 * t / v.sure))}", flush=True)
        yaz.bitir()
    except BaseException:
        yaz.p.kill()
        yaz.p.wait()
        yaz.gecici.unlink(missing_ok=True)
        raise
    c = Video(cikti)
    sorun = []
    if abs(c.sure - v.sure) > 0.25:
        sorun.append(f"süre farklı ({v.sure:.2f} -> {c.sure:.2f})")
    if bool(c.ses) != bool(v.ses):
        sorun.append("ses eksik")
    if (c.en, c.boy) != (v.en, v.boy):
        sorun.append("boyut farklı")
    dolu = [(k / v.fps, x) for k, x in sorted(sakla.items()) if x is not None]
    resim = kontrol_yolu(c, "kontrol")
    if dolu:
        kontrol_resmi(v, [d[0] for d in dolu], [d[1] for d in dolu], resim)
    print(f"HAZIR: {cikti}")
    print(f"  {c.sure:.1f} sn, {c.en}x{c.boy}, {cikti.stat().st_size / 1e6:.1f} MB, ses {'var' if c.ses else 'yok'}, "
          f"efekt {bas:.1f}-{son:.1f} sn arası, {time.time() - basla:.0f} sn sürdü")
    if v.kaynak_boyut != (v.en, v.boy):
        print(f"  Not: video {v.kaynak_boyut[0]}x{v.kaynak_boyut[1]} idi, {v.en}x{v.boy} boyutuna indirildi (Reels için yeter).")
    print(f"KONTROL RESMİ: {resim}")
    if sorun:
        raise Dur("Çıktıda sorun var: " + ", ".join(sorun))


def bak(a):
    """Claude'un videoyu tanıması için: ölçüler, konuşma ve dört kare."""
    v = Video(a.video)
    print(f"Süre {v.sure:.1f} sn, {v.en}x{v.boy} ({'dikey' if v.boy > v.en else 'yatay'}), {v.fps:.2f} kare/sn, ses {'var' if v.ses else 'yok'}")
    anlar = [v.sure * q for q in (0.06, 0.35, 0.65, 0.93)]
    yol = kontrol_yolu(v, "kareler")
    kontrol_resmi(v, anlar, [v.kare(t) for t in anlar], yol)
    print(f"KARELER: {yol}")
    soz = dok(v, a.ses_modeli, a.dil)
    if not soz:
        print("Konuşma bulunamadı.")
        return
    print("KONUŞMA (saniye kelime):")
    satir = []
    for i, s in enumerate(soz):
        satir.append(f"{s['b']:.1f} {s['k']}")
        if s["k"][-1:] in ".?!" or len(satir) == 12 or i == len(soz) - 1:
            print("  " + " | ".join(satir))
            satir = []


def kontrol():
    import cv2, numpy, onnxruntime, skia  # noqa: F401,E401
    r = subprocess.run([ffmpeg(), "-version"], capture_output=True, text=True)
    if r.returncode:
        raise Dur("Video motoru açılmadı.")
    model("rvm")
    model("yuz")
    print("Efekt motoru hazır. Efektler: " + ", ".join(EFEKTLER))


def main():
    ap = argparse.ArgumentParser(description="Efekt Ajanı", formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("efekt", choices=("kontrol", "bak") + EFEKTLER)
    ap.add_argument("video", nargs="?")
    ap.add_argument("--bas", type=float, help="efektin başladığı saniye")
    ap.add_argument("--son", type=float, help="efektin bittiği saniye")
    ap.add_argument("--panel", action="append", help='cam: "Büyük yazı|küçük yazı"')
    ap.add_argument("--gorseller", nargs="+", help="yorunge: kapak klasörü ya da resimler")
    ap.add_argument("--baslik", help="spot: arkadaki yazı, liste: kartın başlığı")
    ap.add_argument("--madde", action="append", help='liste ve dugme: "Metin@saniye"; dugme ayrıca "Metin=simge@aç-kapat", açık başlayıp kapanan "Metin=simge@-kapat"')
    ap.add_argument("--kelime", help="kesme: sabit kalan kelime")
    ap.add_argument("--sayfa", action="append", help="kesme: haber ya da makale adresi")
    ap.add_argument("--metin", action="append", help="kesme: adres yoksa kendi cümlen")
    ap.add_argument("--ritim", type=float, default=0.32, help="kesme: her sayfanın süresi (sn)")
    ap.add_argument("--renk", default="#F26B3A", help="vurgu rengi")
    ap.add_argument("--font", help="bilgisayarda kurulu bir yazı tipi")
    ap.add_argument("--onizle", action="store_true", help="video yapmadan dört anın resmini verir")
    ap.add_argument("--cikti", help="çıktı dosyası")
    ap.add_argument("--ses-modeli", default="medium", help="konuşma modeli: medium (1,5 GB, doğru duyar) ya da base (145 MB, Türkçede sık yanılır)")
    ap.add_argument("--dil", default="tr", help="konuşmanın dili: tr, en, de... ya da oto")
    a = ap.parse_args()
    try:
        if a.efekt == "kontrol":
            return kontrol()
        if not a.video:
            raise Dur("Video dosyasının yolunu ver.")
        if a.ritim < 0.12:
            raise Dur("Ritim 0.12 saniyeden kısa olmasın; göz yorar.")
        return bak(a) if a.efekt == "bak" else calistir(a)
    except Dur as e:
        print(f"HATA: {e}", file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
