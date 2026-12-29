# /// script
# requires-python = ">=3.10,<3.15"
# dependencies = ["numpy>=1.26,<3", "pillow>=10,<13", "playwright>=1.50,<2"]
# ///
"""Gerçekçi Oyun Ajanı'nın gözü: oyunu gizli bir tarayıcıda açar, hep aynı anda aynı yerden resmini çeker.

  uv run --script bak.py hazirla <oyun.html>            oyunu kopyalar (<ad>-gercekci.html), nasıl yazıldığını söyler, ilk resmi çeker
  uv run --script bak.py bak <ad>-gercekci.html --terim 3   ilk 3 terim açıkken resim, bir öncekiyle farkı, hatalar
  uv run --script bak.py hepsi <ad>-gercekci.html       0'dan 12'ye bütün resimler, tablo, önce-sonra resmi
  uv run --script bak.py hiz <ad>-gercekci.html         saniyede kaç kare
  python bak.py gom <ad>-gercekci.html                  yalnız hazır parçaları oyuna koyar; paket ve internet istemez

Oyunu başlatmak ya da oynamak için --oyna (bir kez verilir, terim-kareler/ayar.json'a yazılır, sonra hep aynısı kullanılır):
  --oyna "bekle 0.5; tikla 0.5 0.5; tus Space; bas ArrowUp 1.2; surukle 0.5 0.8 0.6 0.3; bekle 1"
  bekle <sn> · tikla <x> <y> (ekranın oranı, 0-1) · tus <ad> · bas <ad> <sn> (basılı tut) · surukle <x1> <y1> <x2> <y2>
--boy yatay|dikey  ekran biçimi (o da ayar.json'a yazılır)
"""
import argparse
import functools
import http.server
import json
import os
import platform
import re
import subprocess
import sys
import threading
import time
from pathlib import Path

for _a in (sys.stdout, sys.stderr):
    try:
        _a.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

BURASI = Path(__file__).resolve().parent
ISARET = "/*TERIM-PARCALAR*/"
BAS, SON = "/*PARCALAR-BASI*/", "/*PARCALAR-SONU*/"
AD = ["Kutu hali", "Procedural Modeling", "Instancing", "PBR", "Normal Map", "Shadow Map", "Ambient Occlusion", "Planar Reflections",
      "Emissive Bloom", "Volumetric Light", "Particle System", "Skeletal Animation", "Color Grading"]

# Zaman elle ilerler ve zar hep aynı gelir: aynı terim her çekimde aynı resmi verir.
SAAT = """(()=>{ let t=0, no=1, kare=new Map(), is=new Map(), s=12345;
Math.random=()=>{ s|=0; s=s+0x6D2B79F5|0; let x=Math.imul(s^s>>>15,1|s); x=x+Math.imul(x^x>>>7,61|x)^x; return ((x^x>>>14)>>>0)/4294967296; };
const d0=1.7e12; performance.now=()=>t; Date.now=()=>d0+t;
window.requestAnimationFrame=f=>{ kare.set(no,f); return no++; }; window.cancelAnimationFrame=i=>kare.delete(i);
const kur=(f,ms,a,tek)=>{ is.set(no,{f,a,ms:Math.max(1,+ms||0),z:t+Math.max(1,+ms||0),tek}); return no++; };
window.setTimeout=(f,ms,...a)=>kur(f,ms,a,true); window.setInterval=(f,ms,...a)=>kur(f,ms,a,false); window.clearTimeout=window.clearInterval=i=>is.delete(i);
window.__ilerle=(ms)=>{ const son=t+ms; while(t<son-.01){ t=Math.min(son,t+(window.__adim||1000/60));
  for(const [i,o] of [...is]) if(is.has(i)&&o.z<=t){ if(o.tek) is.delete(i); else o.z=t+o.ms; typeof o.f==='function'&&o.f(...o.a); }
  const l=[...kare.values()]; kare.clear(); for(const f of l) f(t); } return t; }; window.__tohum=()=>{ s=777; }; })()"""


class Dur(Exception):
    pass


def tarayici(p):
    ar = ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"]
    if platform.system() == "Windows":
        ar.append("--force_high_performance_gpu")
    if os.environ.get("OYUN_KARTSIZ"):
        ar.append("--use-angle=swiftshader")
    for k in ("chrome", "msedge", None):
        try:
            return p.chromium.launch(channel=k, args=ar) if k else p.chromium.launch(args=ar)
        except Exception:
            continue
    print("Chrome ya da Edge bulunamadı, bir tarayıcı indiriliyor (yaklaşık 450 MB)...", flush=True)
    subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=False, env={**os.environ, "PLAYWRIGHT_SKIP_BROWSER_GC": "1"})
    try:
        return p.chromium.launch(args=ar)
    except Exception as e:
        raise Dur(f"Tarayıcı açılamadı: {str(e)[:200]}")


def sunucu(klasor):
    class S(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *x):
            pass

        def do_GET(self):
            if self.path == "/favicon.ico":
                self.send_response(204)
                self.end_headers()
            else:
                super().do_GET()

        def end_headers(self):
            self.send_header("Cache-Control", "no-store")
            super().end_headers()
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(klasor)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


def parcala(dosya):
    """İşaret satırının yerine parcalar.js'i koyar; önceden konduysa yenisiyle değiştirir."""
    y = dosya.read_text(encoding="utf-8")
    p = BAS + "\n" + (BURASI / "parcalar.js").read_text(encoding="utf-8").replace("export default P;\n", "") + SON
    if BAS in y and SON in y:
        yeni = y[:y.index(BAS)] + p + y[y.index(SON) + len(SON):]
    elif ISARET in y:
        yeni = y.replace(ISARET, p, 1)
    else:
        return False
    if yeni != y:
        dosya.write_text(yeni, encoding="utf-8", newline="\n")
    return True


def oyna(s, adimlar, gercek=False):
    g = s.viewport_size
    ilerle = (lambda sn: s.wait_for_timeout(sn * 1000)) if gercek else (lambda sn: s.evaluate("ms=>window.__ilerle(ms)", sn * 1000))
    for a in filter(None, (x.strip() for x in adimlar.split(";"))):
        k, *v = a.split()
        if not gercek:
            s.evaluate("()=>window.__tohum()")  # terimler zar tüketse de oyun her çekimde aynı oynanır
        try:
            if k == "bekle":
                ilerle(float(v[0]))
            elif k == "tikla":
                s.mouse.move(float(v[0]) * g["width"], float(v[1]) * g["height"]); s.mouse.down(); ilerle(.05); s.mouse.up(); ilerle(.05)
            elif k == "tus":
                s.keyboard.down(v[0]); ilerle(.05); s.keyboard.up(v[0]); ilerle(.05)
            elif k == "bas":
                s.keyboard.down(v[0]); ilerle(float(v[1])); s.keyboard.up(v[0])
            elif k == "surukle":
                x1, y1, x2, y2 = map(float, v)
                s.mouse.move(x1 * g["width"], y1 * g["height"]); s.mouse.down()
                for i in range(1, 11):
                    s.mouse.move((x1 + (x2 - x1) * i / 10) * g["width"], (y1 + (y2 - y1) * i / 10) * g["height"]); ilerle(.02)
                s.mouse.up()
            else:
                raise Dur(f"--oyna içinde bilinmeyen adım: {k}")
        except (IndexError, ValueError):
            raise Dur(f"--oyna adımı eksik ya da yanlış: {a}")


class Oyun:
    def __init__(self, dosya, ayar, donuk=True):
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            raise Dur("Resim çekilemiyor (tarayıcı paketi yok). SKILL.md'deki 'Resim çekilemiyorsa' yolundan git.")
        self.dosya, self.ayar, self.donuk = dosya, ayar, donuk
        self.srv, self.p = sunucu(dosya.parent), sync_playwright().start()
        try:
            self.t = tarayici(self.p)
        except BaseException:
            self.p.stop()
            raise
        s = self.t.new_page()
        kart = s.evaluate("""()=>{ const g=document.createElement('canvas').getContext('webgl2'), e=g&&g.getExtension('WEBGL_debug_renderer_info'); return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):''; }""")
        s.close()
        self.yavas = not kart or bool(re.search("swiftshader|llvmpipe|basic render|software", kart, re.I))
        if self.yavas:
            print("Ekran kartı kullanılamıyor, resimler küçük ve yavaş çekilecek.", flush=True)

    def ac(self, terim):
        w, h = (1280, 720) if self.ayar["boy"] == "yatay" else (540, 960)
        if self.yavas:
            w, h = w // 2, h // 2
        s = self.t.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
        self.hata = []
        s.on("console", lambda m: m.type == "error" and self.hata.append(m.text[:400]))
        s.on("pageerror", lambda e: self.hata.append(str(e)[:400]))
        s.on("requestfailed", lambda r: self.hata.append("inmedi: " + r.url[:200]))
        if self.donuk:
            s.add_init_script(SAAT + (";window.__adim=100;" if self.yavas else ""))
        soru = "?kare=1" + (f"&terim={terim}" if terim is not None else "")
        s.goto(f"http://127.0.0.1:{self.srv.server_port}/{self.dosya.name}{soru}", wait_until="load", timeout=90000)
        try:
            s.wait_for_load_state("networkidle", timeout=20000)
        except Exception:
            pass
        return s

    def cek(self, terim, cikti):
        s = self.ac(terim)
        try:
            oyna(s, self.ayar["oyna"])
            time.sleep(.25)
            s.screenshot(path=str(cikti), timeout=180000)
            yazi = " ".join(s.evaluate("document.body?document.body.innerText:''").split())[:240]
        finally:
            hata = list(dict.fromkeys(self.hata))
            s.close()
        return hata, yazi

    def kapat(self):
        try:
            self.t.close()
        finally:
            self.p.stop()
            self.srv.shutdown()


def oku(yol):
    import numpy as np
    from PIL import Image
    r = Image.open(yol).convert("RGB")
    k = 480 / max(r.size)
    return np.asarray(r.resize((round(r.width * k), round(r.height * k)), Image.LANCZOS)).astype(float)


def fark(a, b):
    import numpy as np
    return float((np.abs(oku(a) - oku(b)).mean(2) > 12).mean() * 100)


def hukum(y):
    return "gözle görülür" if y >= 8 else "zayıf" if y >= 1.5 else "YOK DENECEK KADAR AZ"


def uyar(yol):
    r = oku(yol).mean(2)
    l = []
    if r.mean() < 8:
        l.append("resim neredeyse simsiyah")
    if (r > 250).mean() > .2:
        l.append(f"resmin %{(r > 250).mean() * 100:.0f} kadarı bembeyaz patlamış")
    if r.std() < 4:
        l.append("resimde neredeyse hiçbir şey yok")
    return l


def ayar_oku(kare, a):
    y = kare / "ayar.json"
    d = {"oyna": "bekle 1.5", "boy": "yatay"}
    if y.exists():
        d.update(json.loads(y.read_text(encoding="utf-8")))
    if a.oyna:
        d["oyna"] = a.oyna
    if a.boy:
        d["boy"] = a.boy
    kare.mkdir(exist_ok=True)
    y.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    return d


def yaz(hata, yazi, yol):
    for h in hata:
        print("HATA:", h)
    for u in uyar(yol):
        print("UYARI:", u)
    if yazi:
        print("Ekrandaki yazı:", yazi)


def hazirla(dosya, a):
    y = dosya.read_text(encoding="utf-8", errors="replace")
    hedef = dosya.with_name(dosya.stem + "-gercekci.html")
    if hedef.exists():
        print(f"{hedef.name} zaten var, üstüne yazılmadı; onunla devam et.")
    else:
        hedef.write_text(y, encoding="utf-8", newline="\n")
        print(f"Kopya: {hedef.name}. Asıl oyuna dokunulmadı; bütün değişiklik bu kopyada yapılır.")
    uc = bool(re.search(r"three(\.module)?(\.min)?\.js|three@|/three/|from ['\"]three", y, re.I))
    if not uc:
        print("TÜR: three.js yok (2 boyutlu ya da başka motor). Terimler önce 3 boyuta geçmeyi gerektirir.")
    elif re.search(r"type=['\"]module['\"]", y) and re.search(r"three\.module|from\s+['\"]three['\"]", y):
        s = re.search(r"three@(\d+\.\d+)", y)
        print("TÜR: three.js, modül" + (f", sürüm {s.group(1)}" if s else "") + ". SKILL.md'deki 'Eski yazımı taşı' bölümündeki importmap'i koy, three@0.180.0 olsun.")
    else:
        s = re.search(r"(?:three@|three\.js/)(0\.\d+|r\d{2,3})", y)
        print("TÜR: three.js, ESKİ yazım" + (f" ({s.group(1)})" if s else "") + ". Terimlerden önce SKILL.md'deki 'Eski yazımı taşı' adımını yap, resmin aynı kaldığına bak.")
    dis = [x for x in re.findall(r"(?:src|href)=['\"]([^'\"#]+)['\"]", y) if not x.startswith(("http", "data:"))]
    if dis:
        print("Yanındaki dosyalar:", ", ".join(dis[:10]))
    kare = hedef.parent / "terim-kareler"
    ay = ayar_oku(kare, a)
    o = Oyun(dosya, ay)
    try:
        yol = kare / "asil.png"
        yaz(*o.cek(None, yol), yol)
        print("Resim:", yol)
    finally:
        o.kapat()


def bak(dosya, a, terimler):
    kare = dosya.parent / "terim-kareler"
    ay = ayar_oku(kare, a)
    if not parcala(dosya) and max(terimler) > 0:
        print(f"UYARI: dosyada {ISARET} satırı yok, hazır parçalar konmadı.")
    o, tablo, kotu = Oyun(dosya, ay), [], 0
    try:
        for n in terimler:
            yol = kare / f"{n:02d}.png"
            hata, yazi = o.cek(n, yol)
            kotu += len(hata)
            print(f"{n:2d} {AD[n]}: {yol}")
            yaz(hata, yazi if n == terimler[-1] or len(terimler) < 3 else "", yol)
            onceki = kare / ("asil.png" if n == 0 else f"{n - 1:02d}.png")
            if n and len(terimler) == 1:
                yaz(o.cek(n - 1, onceki)[0], "", onceki)
            if onceki.exists():
                f = fark(yol, onceki)
                if n:
                    tablo.append((n, f))
                    print(f"   önceki adıma göre değişen alan %{f:.1f}: {hukum(f)}")
                else:
                    print(f"   asıl oyuna göre değişen alan %{f:.1f}" + (" (kutu hali asıl oyuna benzemiyor, önce bunu düzelt)" if f > 10 else ""))
    finally:
        o.kapat()
    if len(terimler) == 13:
        from PIL import Image
        r = [Image.open(kare / f"{n:02d}.png").convert("RGB") for n in range(13)]
        yan = r[0].width >= r[0].height
        w, h = r[0].size
        t = Image.new("RGB", (w, h * 2 + 8) if yan else (w * 2 + 8, h), "white")
        t.paste(r[0], (0, 0))
        t.paste(r[12], (0, h + 8) if yan else (w + 8, 0))
        t.save(kare / "once-sonra.png")
        k = [x.resize((round(w * .35), round(h * .35)), Image.LANCZOS) for x in r]
        s = 4 if yan else 7
        kw, kh = k[0].size
        t = Image.new("RGB", (s * (kw + 6), -(-13 // s) * (kh + 6)), "white")
        for i, x in enumerate(k):
            t.paste(x, (i % s * (kw + 6), i // s * (kh + 6)))
        t.save(kare / "kolaj.png")
        print("\nTABLO")
        for n, f in tablo:
            print(f"{n:2d} {AD[n]:20s} %{f:5.1f}  {hukum(f)}")
        print("Önce ve sonra:", kare / "once-sonra.png")
        print("Hepsi bir arada:", kare / "kolaj.png")
    print("Hata yok." if not kotu else f"{kotu} hata var, düzeltmeden devam etme.")


def hatalar(o):
    return list(dict.fromkeys(o.hata))


def hiz(dosya, a):
    parcala(dosya)
    ay = ayar_oku(dosya.parent / "terim-kareler", a)
    o = Oyun(dosya, ay, donuk=False)
    try:
        s = o.ac(None)
        oyna(s, ay["oyna"], gercek=True)
        k, kart = s.evaluate("""async()=>{ let n=0,b=performance.now(); await new Promise(r=>{ const f=()=>{ n++; performance.now()-b<4000?requestAnimationFrame(f):r(); }; requestAnimationFrame(f); });
          const g=document.createElement('canvas').getContext('webgl2'), e=g&&g.getExtension('WEBGL_debug_renderer_info'); return [n/(performance.now()-b)*1000, e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'?']; }""")
        for h in hatalar(o):
            print("HATA:", h)
        print(f"Saniyede {k:.0f} kare. Ekran kartı: {kart}")
        print("Akıcı." if k >= 40 else "Ağır: SKILL.md'deki 'Ağırsa' bölümünü uygula.")
    finally:
        o.kapat()


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("is_", metavar="iş", choices=["hazirla", "bak", "hepsi", "hiz", "gom"])
    p.add_argument("oyun")
    p.add_argument("--terim", type=int, default=12, choices=range(13))
    p.add_argument("--oyna")
    p.add_argument("--boy", choices=["yatay", "dikey"])
    a = p.parse_args()
    d = Path(a.oyun).resolve()
    if not d.is_file():
        raise Dur(f"Dosya yok: {d}")
    if a.is_ == "hazirla":
        hazirla(d, a)
    elif not d.stem.endswith("-gercekci"):
        raise Dur("Bu asıl oyun dosyası. Önce 'hazirla' çalıştır, sonra <ad>-gercekci.html ile çalış.")
    elif a.is_ == "gom":
        print("Hazır parçalar oyuna kondu." if parcala(d) else f"HATA: dosyada {ISARET} satırı yok.")
    elif a.is_ == "hiz":
        hiz(d, a)
    else:
        bak(d, a, list(range(13)) if a.is_ == "hepsi" else [a.terim])


if __name__ == "__main__":
    try:
        main()
    except Dur as e:
        print("HATA:", e)
        sys.exit(1)
    except Exception as e:
        if "playwright" not in type(e).__module__:
            raise
        print("HATA: tarayıcı işi bitiremedi:", str(e).splitlines()[0][:300])
        sys.exit(1)
