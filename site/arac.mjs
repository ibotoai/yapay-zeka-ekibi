#!/usr/bin/env node
// Site Ajanı'nın tek aracı. Komutlar:
//   node arac.mjs hazirla                              eksik parçayı kurar, tarayıcıyı bulur
//   node arac.mjs referans <adres> [klasör]            beğenilen sitenin bilgisayar ve telefon görüntüsünü alır
//   node arac.mjs tema <theme.mjs komutu ...>          Hallmark tema aracı (deal, scaffold, draw, photos, log)
//   node arac.mjs hareket <site klasörü>               kaydırma hareketi dosyalarını siteye koyar
//   node arac.mjs animasyon <ad> <site klasörü>        hazır animasyonu siteye koyar
//   node arac.mjs fotobul <site klasörü> "<İngilizce arama>" ...  serbest lisanslı fotoğraf arar, numaralı tek resimde gösterir
//   node arac.mjs fotoal <site klasörü> <no ...>       seçilen numaraları resim/ klasörüne indirir
//   node arac.mjs foto <site klasörü> <resim ...>      foto-akisi animasyonuna kullanıcının resimlerini koyar
//   node arac.mjs kontrol <index.html>                 sayfayı bilgisayar ve telefon boyunda baştan sona gezer, sorunları yazar
import { existsSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join, dirname, resolve, basename, extname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const BURASI = dirname(fileURLToPath(import.meta.url));
const HM = join(BURASI, "hallmark", "scripts");
const [komut, ...arg] = process.argv.slice(2);
const dur = (m) => { console.error("HATA: " + m); process.exit(1); };
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

const tarayici = () => {
  const e = process.env, y = [e.CHROME_PATH];
  for (const k of [e.PROGRAMFILES, e["PROGRAMFILES(X86)"], e.LOCALAPPDATA].filter(Boolean))
    y.push(join(k, "Google/Chrome/Application/chrome.exe"), join(k, "Microsoft/Edge/Application/msedge.exe"), join(k, "BraveSoftware/Brave-Browser/Application/brave.exe"));
  y.push("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium");
  return y.find((p) => p && existsSync(p));
};
const pupVar = () => existsSync(join(BURASI, "node_modules", "puppeteer-core"));
const cevre = () => ({ ...process.env, CHROME_PATH: tarayici() || "", HALLMARK_PUPPETEER: BURASI, TOGETHER_API_KEY: "" });
const hallmark = (betik, a) => spawnSync(process.execPath, [join(HM, betik), ...a], { stdio: "inherit", env: cevre() }).status ?? 1;
const ac = async () => {
  if (!pupVar()) dur("Önce 'hazirla' komutunu çalıştır.");
  const c = tarayici();
  if (!c) dur("Chrome, Edge ya da Brave bulunamadı. Kullanıcıdan Chrome kurmasını iste.");
  const yol = createRequire(join(BURASI, "x.js")).resolve("puppeteer-core");
  const p = (await import(pathToFileURL(yol))).default;
  return p.launch({ executablePath: c, headless: true, args: ["--hide-scrollbars", "--mute-audio", "--allow-file-access-from-files"] });
};
const siteKlasoru = (k) => { if (!k) dur("Site klasörünü yaz."); const s = resolve(k); mkdirSync(s, { recursive: true }); return s; };

const komutlar = {
  async hazirla() {
    if (Number(process.versions.node.split(".")[0]) < 18) dur("Node 18 ya da üstü gerekli.");
    if (!pupVar()) {
      const r = spawnSync("npm install --no-audit --no-fund --omit=dev --ignore-scripts", { cwd: BURASI, stdio: "pipe", shell: true });
      if (r.status || !pupVar()) dur("Kontrol aracı inemedi: " + String(r.stderr).slice(0, 400));
    }
    const c = tarayici();
    console.log(c ? "HAZIR. Tarayıcı: " + c : "HAZIR, ama Chrome, Edge ya da Brave yok: sayfa kontrolü için biri kurulmalı.");
  },

  async referans() {
    const u = arg[0];
    if (!/^https?:\/\//.test(u || "")) dur("https:// ile başlayan bir adres yaz.");
    const k = resolve(arg[1] || "referans"); mkdirSync(k, { recursive: true });
    const ad = new URL(u).hostname.replace(/^www\./, "").replace(/\W+/g, "-");
    const b = await ac();
    try {
      for (const [tur, w, h] of [["bilgisayar", 1440, 900], ["telefon", 390, 844]]) {
        const p = await b.newPage();
        await p.setViewport({ width: w, height: h, isMobile: tur === "telefon", hasTouch: tur === "telefon" });
        const r = await p.goto(u, { waitUntil: "domcontentloaded", timeout: 40000 }).catch((e) => ({ hata: e.message }));
        if (!r || r.hata || r.status() >= 400) { console.log(`AÇILMADI (${r?.hata || r?.status()}). Kullanıcıdan ekran görüntüsü iste.`); await p.close(); break; }
        await bekle(6000);
        await cerezGizle(p);
        const kare = [];
        for (let i = 0; i < (tur === "telefon" ? 3 : 5); i++) {
          kare.push(await p.screenshot({ encoding: "base64", type: "jpeg", quality: 80 }));
          await kaydir(p, h * 0.9); await bekle(1100);
        }
        if (tur === "bilgisayar") {
          const f = await p.evaluate(() => {
            const say = (l) => Object.entries(l.reduce((a, x) => (x && (a[x] = (a[x] || 0) + 1), a), {})).sort((a, c) => c[1] - a[1]).slice(0, 6).map((x) => x[0]);
            const e = [...document.querySelectorAll("body *")].slice(0, 3000).map((x) => getComputedStyle(x));
            return { zemin: say(e.map((s) => s.backgroundColor).filter((x) => x !== "rgba(0, 0, 0, 0)")), yazi: say(e.map((s) => s.color)), font: say(e.map((s) => s.fontFamily.split(",")[0].replace(/"/g, ""))) };
          });
          console.log("Zemin renkleri:", f.zemin.join(" | ")); console.log("Yazı renkleri:", f.yazi.join(" | ")); console.log("Yazı tipleri:", f.font.join(" | "));
        }
        await p.close();
        const d = join(k, `${ad}-${tur}.jpg`);
        await pafta(b, kare, d, tur === "telefon" ? 3 : 2, tur === "telefon" ? 390 : 800); console.log("RESİM:", d);
      }
    } finally { await b.close(); }
  },

  async tema() { process.exitCode = hallmark("theme.mjs", arg); },

  async hareket() {
    const s = join(siteKlasoru(arg[0]), "hareket"); mkdirSync(s, { recursive: true });
    copyFileSync(join(BURASI, "hareket.js"), join(s, "hareket.js"));
    const cdn = "https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/"; let yol = "hareket/";
    try {
      for (const d of ["gsap", "ScrollTrigger", "SplitText"]) {
        const r = await fetch(`${cdn}${d}.min.js`, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(r.status);
        writeFileSync(join(s, d + ".min.js"), await r.text());
      }
    } catch { yol = cdn; console.log("GSAP buradan inemedi; sayfa onu açılırken internetten alacak."); }
    console.log("Sayfanın sonuna, </body> öncesine bu sırayla koy:");
    for (const d of ["gsap", "ScrollTrigger", "SplitText"]) console.log(`<script src="${yol}${d}.min.js"></script>`);
    console.log('<script src="hareket/hareket.js"></script>');
  },

  async animasyon() {
    const var_ = readdirSync(join(BURASI, "animasyon")).filter((f) => f.endsWith(".js")).map((f) => f.slice(0, -3));
    const ad = arg[0];
    if (!var_.includes(ad)) dur(`'${ad}' yok. Olanlar: ${var_.join(", ")}`);
    const s = join(siteKlasoru(arg[1]), "animasyon"); mkdirSync(s, { recursive: true });
    for (const u of [".js", ".jpg"]) copyFileSync(join(BURASI, "animasyon", ad + u), join(s, ad + u));
    console.log(`Kutu:  <div class="animasyon" data-animasyon="${ad}" data-renk="#MARKARENGI"></div>`);
    if (ad === "foto-akisi") console.log(`Önce 'foto' komutuyla kullanıcının resimlerini koy.\nBetik: <script src="animasyon/fotolar.js"></script>\n       <script src="animasyon/foto-akisi.js"></script>`);
    else console.log(`Betik: <script src="animasyon/${ad}.js"></script>\nHareketsiz hali: animasyon/${ad}.jpg`);
  },

  // Openverse ve Wikimedia Commons'ta ticari kullanıma açık, büyük boy fotoğraf arar; anahtar gerekmez.
  async fotobul() {
    const site = siteKlasoru(arg[0]), aramalar = arg.slice(1, 6), bul = []; if (!aramalar.length) dur("En az bir İngilizce arama yaz.");
    const ajan = { "User-Agent": "site-ajani/1.0 (static site photo picker)" }, temiz = (x) => String(x || "").replace(/<[^>]+>/g, "").replace(/[<>"]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
    const al = async (u, tur = 1) => { try { const r = await fetch(u, { headers: ajan, signal: AbortSignal.timeout(20000) }); if (!r.ok) return null; const j = await r.json(); if (!j.error) return j; } catch { return null; } if (tur < 3) { await bekle(4000); return al(u, tur + 1); } return null; };
    for (const q of aramalar) {
      const cm = (ek, n) => al(`https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=${n}&gsrsearch=${encodeURIComponent(q + " filetype:bitmap filew:>1800 " + ek)}&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1920`);
      const [o, w] = await Promise.all([   // stocksnap: CC0, profesyonel çekim, günde 10 arama; commons: gerçek yerler, yemekler
        al("https://api.openverse.org/v1/images/?license=cc0,pdm&mature=false&source=stocksnap&page_size=12&q=" + encodeURIComponent(q)),
        cm("-map -logo -nude -naked", 16),
      ]);
      if (!o && !w) console.log(`"${q}": arama cevap vermedi`);
      for (const r of o?.results || []) if (r.width >= 1000 && r.url?.startsWith("https://")) bul.push({ q, url: r.url, kucuk: r.thumbnail, sayfa: r.foreign_landing_url, kim: temiz(r.creator) || "bilinmiyor", lisans: r.license === "cc0" ? "CC0" : r.license === "pdm" ? "Kamu malı" : `CC ${r.license.toUpperCase()} ${r.license_version || ""}`.trim(), ad: temiz(r.title), en: r.width, boy: r.height });
      for (const s of Object.values(w?.query?.pages || {}).sort((x, y) => x.index - y.index)) {
        const i = s.imageinfo?.[0], l = i?.extmetadata?.LicenseShortName?.value || ""; if (!i || i.mime !== "image/jpeg" || !/^(CC0|CC BY|Public domain)/i.test(l) || /NC|ND/.test(l)) continue;
        if (/nud(e|ity)|naked|erotic|topless|sexual|porn|breasts|genital/i.test(s.title + " " + (i.extmetadata.Categories?.value || "") + " " + (i.extmetadata.ImageDescription?.value || ""))) continue;
        bul.push({ q, url: i.thumburl, kucuk: i.thumburl.replace(/\/1920px-/, "/330px-"), sayfa: i.descriptionurl, kim: temiz(i.extmetadata.Artist?.value) || "bilinmiyor", lisans: l, ad: temiz(s.title.replace(/^File:|\.\w+$/g, "")), en: i.width, boy: i.height });
      }
      await bekle(1000);
    }
    bul.sort((x, y) => aramalar.indexOf(x.q) - aramalar.indexOf(y.q));
    const tek = bul.filter((x, i) => bul.findIndex((y) => y.sayfa === x.sayfa) === i); if (!tek.length) dur("Fotoğraf çıkmadı ya da arama sınırı doldu. Birkaç dakika sonra bir kez daha dene, olmazsa 'tema photos' kullan.");
    const b = await ac();
    try {
      const veri = []; for (let i = 0; i < tek.length; i += 4) veri.push(...await Promise.all(tek.slice(i, i + 4).map(async (x) => { try { const r = await fetch(x.kucuk, { headers: ajan, signal: AbortSignal.timeout(25000) }); return r.ok ? "data:image/jpeg;base64," + Buffer.from(await r.arrayBuffer()).toString("base64") : null; } catch { return null; } })));
      const var_ = tek.map((x, i) => ({ ...x, v: veri[i] })).filter((x) => x.v), p = await b.newPage();
      await p.setViewport({ width: 1560, height: 600 });
      await p.setContent(`<style>body{margin:0;background:#222;display:grid;grid-template-columns:repeat(6,250px);gap:8px;padding:8px;font:700 22px sans-serif}div{position:relative;height:180px}img{width:100%;height:100%;object-fit:cover}b{position:absolute;left:0;top:0;background:#000;color:#fff;padding:3px 9px}</style>` + var_.map((x, i) => `<div><img src="${x.v}"><b>${i + 1}</b></div>`).join(""), { waitUntil: "load" });
      const pf = site + "-fotograflar.jpg"; await p.screenshot({ path: pf, type: "jpeg", quality: 82, fullPage: true });
      writeFileSync(site + "-fotograflar.json", JSON.stringify(var_.map(({ v, ...x }) => x), null, 1));
      var_.forEach((x, i) => console.log(`${i + 1}. [${x.q}] ${x.ad} · ${x.en}x${x.boy} · ${x.lisans}`)); console.log("RESİM:", pf);
    } finally { await b.close(); }
  },

  async fotoal() {
    const site = siteKlasoru(arg[0]), liste = site + "-fotograflar.json"; if (!existsSync(liste)) dur("Önce 'fotobul' çalıştır.");
    const tum = JSON.parse(readFileSync(liste, "utf8")), out = join(site, "resim"); mkdirSync(out, { recursive: true });
    const b = await ac();
    try {
      const p = await b.newPage();
      for (const n of arg.slice(1)) {
        const x = tum[n - 1]; if (!x) { console.log(`${n}: listede yok`); continue; }
        let veri = null; for (const u of [x.url, x.kucuk]) { try { const r = await fetch(u, { headers: { "User-Agent": "site-ajani/1.0 (static site photo picker)" }, signal: AbortSignal.timeout(45000) }); if (r.ok) { veri = Buffer.from(await r.arrayBuffer()); break; } } catch {} }
        if (!veri) { console.log(`${n}: inmedi, başkasını seç`); continue; }
        const [url, g, h] = await p.evaluate(async (d) => { const i = new Image(); i.src = d; await i.decode(); const o = Math.min(1, 2000 / Math.max(i.naturalWidth, i.naturalHeight)), k = document.createElement("canvas"); k.width = Math.round(i.naturalWidth * o); k.height = Math.round(i.naturalHeight * o); k.getContext("2d").drawImage(i, 0, 0, k.width, k.height); return [k.toDataURL("image/webp", 0.82), k.width, k.height]; }, "data:image/jpeg;base64," + veri.toString("base64"));
        const f = `foto-${n}.webp`; writeFileSync(join(out, f), Buffer.from(url.split(",")[1], "base64"));
        console.log(`resim/${f} · ${g}x${h}${g < 1200 && h < 1200 ? " · KÜÇÜK, tam ekranda kullanma" : ""}\n  kaynak satırı: <a href="${x.sayfa}">${x.kim}</a> (${x.lisans})`);
      }
    } finally { await b.close(); }
  },

  async foto() {
    const s = join(siteKlasoru(arg[0]), "animasyon"), r = arg.slice(1); mkdirSync(s, { recursive: true });
    if (r.length < 3) dur("En az 3 resim ver (5-8 iyi).");
    const tur = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp", ".avif": "avif" }, b = await ac(), c = [];
    try {
      const p = await b.newPage();
      for (const y of r.slice(0, 10)) {
        const t = tur[extname(y).toLowerCase()]; if (!t || !existsSync(y)) dur("Resim açılmadı: " + y);
        c.push(await p.evaluate(async (d) => {
          const i = new Image(); i.src = d; await i.decode();
          const o = Math.min(1, 1000 / Math.max(i.naturalWidth, i.naturalHeight)), k = document.createElement("canvas");
          k.width = i.naturalWidth * o; k.height = i.naturalHeight * o; k.getContext("2d").drawImage(i, 0, 0, k.width, k.height);
          return k.toDataURL("image/webp", 0.82);
        }, `data:image/${t};base64,` + readFileSync(y).toString("base64")));
      }
    } finally { await b.close(); }
    writeFileSync(join(s, "fotolar.js"), "window.__galeriResimleri=" + JSON.stringify(c) + ";\n");
    console.log(`${c.length} resim hazır: animasyon/fotolar.js`);
  },

  async kontrol() {
    const d = resolve(arg[0] || "index.html"); if (!existsSync(d)) dur("Sayfa yok: " + d);
    const out = join(dirname(d), "..", basename(dirname(d)) + "-kontrol"); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
    const sorun = [], ekle = (x) => { if (!sorun.includes(x)) sorun.push(x); };
    const b = await ac();
    try {
      for (const [tur, w, h] of [["bilgisayar", 1440, 900], ["telefon", 390, 844]]) {
        const p = await b.newPage();
        p.on("pageerror", (e) => ekle(`${tur}: sayfada kod hatası: ${String(e.message || e).slice(0, 160)}`));
        p.on("requestfailed", (r) => { if (!r.url().startsWith("blob:") && r.failure()?.errorText !== "net::ERR_ABORTED") ekle("Dosya yüklenmedi: " + r.url().slice(0, 140)); });
        await p.setViewport({ width: w, height: h, isMobile: tur === "telefon", hasTouch: tur === "telefon" });
        await p.goto(pathToFileURL(d).href, { waitUntil: "load", timeout: 40000 });
        await p.evaluate(() => document.fonts.ready); await bekle(2600);
        const kare = []; let once = -1, adim = 0;
        for (;;) {
          const y = await p.evaluate(() => Math.round(scrollY));
          if (y === once || adim > 30) break;
          once = y; adim++;
          kare.push(await p.screenshot({ encoding: "base64", type: "jpeg", quality: 82 }));
          await kaydir(p, h * 0.85); await bekle(1100);
        }
        (await p.evaluate((tur) => {
          const s = [], g = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
          const oz = (e) => (e.innerText || e.alt || e.tagName).trim().replace(/\s+/g, " ").slice(0, 50);
          if (document.documentElement.scrollWidth > innerWidth + 1) s.push(`${tur}: sayfa yana taşıyor (${document.documentElement.scrollWidth} > ${innerWidth})`);
          document.querySelectorAll("img").forEach((i) => { if (i.complete && !i.naturalWidth) s.push("Açılmayan resim: " + (i.getAttribute("src") || "").slice(0, 100)); });
          document.querySelectorAll("h1,h2,h3,p,li,a,button,figcaption").forEach((e) => {
            if (!g(e) || !e.innerText?.trim() || e.closest("dialog:not([open]),[hidden],[aria-hidden=true],details:not([open])")) return;
            let o = 1; for (let x = e; x; x = x.parentElement) o *= +getComputedStyle(x).opacity;
            if (o < 0.15) s.push(`${tur}: görünmeyen yazı: "${oz(e)}"`);
            const r = e.getBoundingClientRect();
            if (r.left < -2 && !e.closest("[data-yatay],[data-serit]") || r.right > innerWidth + 2 && !e.closest("[data-yatay],[data-serit]") && getComputedStyle(e).position !== "absolute") { if (!kayar(e)) s.push(`${tur}: kenardan taşan yazı: "${oz(e)}"`); }
            if (tur === "telefon" && parseFloat(getComputedStyle(e).fontSize) < 12) s.push(`telefon: çok küçük yazı: "${oz(e)}"`);
          });
          function kayar(e) { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowX)) return true; return false; }
          document.querySelectorAll("a").forEach((a) => {
            const h = a.getAttribute("href");
            if (!h || h === "#") s.push(`Hiçbir yere gitmeyen bağlantı: "${oz(a)}"`);
            else if (/^#./.test(h) && !document.getElementById(decodeURIComponent(h.slice(1)))) s.push(`Sayfada karşılığı olmayan bağlantı: ${h}`);
          });
          if (!/^tr/i.test(document.documentElement.lang)) s.push('Dil belirtilmemiş: Türkçe sitede <html lang="tr"> olmalı');
          if (!document.title.trim()) s.push("Sekme başlığı boş");
          if (!document.querySelector('meta[name=description]')?.content) s.push("Arama açıklaması (meta description) yok");
          if (!document.querySelector('link[rel~=icon]')) s.push("Sekme simgesi (favicon) yok");
          const m = document.body.innerText;
          for (const k of [/lorem ipsum/i, /\bTODO\b/, /\[[^\]\n]{3,40}\]/, /555[ -]?\d{2}[ -]?\d{2}\b/, /example\.com|ornek\.com/i]) { const e = m.match(k); if (e) s.push(`Yer tutucu yazı kalmış olabilir: "${e[0]}"`); }
          return s;
        }, tur)).forEach(ekle);
        await p.close();
        const boy = tur === "telefon" ? 10 : 6;
        for (let i = 0, n = 1; i < kare.length; i += boy, n++) {
          const f = join(out, `${tur}-${n}.jpg`); await pafta(b, kare.slice(i, i + boy), f, tur === "telefon" ? 5 : 2, tur === "telefon" ? 340 : 860); console.log("RESİM:", f);
        }
      }
      const p = await b.newPage(); await p.setJavaScriptEnabled(false); await p.setViewport({ width: 1440, height: 900 });
      await p.goto(pathToFileURL(d).href, { waitUntil: "load" });
      const gizli = await p.evaluate(() => [...document.querySelectorAll("h1,h2,h3,p,li,a")].filter((e) => { if (!e.innerText?.trim() && !e.textContent.trim() || e.closest("dialog,[hidden],[aria-hidden=true],details,noscript")) return false; let o = 1, v = getComputedStyle(e).visibility; for (let x = e; x; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o < 0.15 || v === "hidden"; }).map((e) => e.textContent.trim().slice(0, 40)));
      if (gizli.length) ekle(`Hareket betiği çalışmazsa görünmeyen yazılar var: "${gizli.slice(0, 3).join('", "')}"`);
      await p.close();
    } finally { await b.close(); }
    const html = readFileSync(d, "utf8");
    if (/data-belir|data-derinlik/.test(html) && !/hareket\/hareket\.js/.test(html)) ekle("Hareket işaretleri var ama hareket/hareket.js sayfaya eklenmemiş");
    if (!/data-belir/.test(html)) ekle("Kaydırdıkça beliren yazı yok (data-belir)");
    if (!/data-derinlik|data-yuz/.test(html)) ekle("Farklı hızda akan görsel yok (data-derinlik ya da data-yuz)");
    console.log(sorun.length ? "\nDÜZELT:\n- " + sorun.join("\n- ") : "\nSayfada teknik sorun yok.");
    console.log("\nTASARIM KONTROLÜ (Hallmark):");
    const t = spawnSync(process.execPath, [join(HM, "sloplint.mjs"), d, "--render"], { env: cevre(), encoding: "utf8", maxBuffer: 1e8 });
    console.log((t.stdout || "").replace(/^render tier:.*$/m, "").slice(0, 14000));
    if (!t.stdout?.trim()) console.log("Tasarım kontrolü çalışmadı: " + String(t.error?.message || t.stderr || "").slice(0, 600));
    rmSync(join(dirname(d), ".hallmark", "shots"), { recursive: true, force: true });   // site klasörü yayına temiz gitsin
    process.exitCode = sorun.length || t.status ? 2 : 0;
  },
};

async function kaydir(p, px) {
  const n = 6; for (let i = 0; i < n; i++) { await p.evaluate((y) => scrollBy({ top: y, behavior: "instant" }), px / n); await bekle(40); }
}
async function cerezGizle(p) {
  await p.evaluate(() => document.querySelectorAll("body *").forEach((e) => {
    const s = getComputedStyle(e);
    if (/fixed|sticky/.test(s.position) && /cookie|çerez|consent|privacy|gdpr/i.test(e.innerText || "") && e.innerText.length < 2500) e.style.setProperty("display", "none", "important");
  })).catch(() => {});
}
async function pafta(b, kare, dosya, sutun, gen) {
  const p = await b.newPage();
  await p.setViewport({ width: sutun * (gen + 12) + 12, height: 600 });
  await p.setContent(`<style>body{margin:0;background:#888;display:grid;grid-template-columns:repeat(${sutun},${gen}px);gap:12px;padding:12px}img{width:100%;display:block}</style>` + kare.map((k) => `<img src="data:image/jpeg;base64,${k}">`).join(""), { waitUntil: "load" });
  await p.screenshot({ path: dosya, type: "jpeg", quality: 82, fullPage: true }); await p.close();
}

if (!komutlar[komut]) dur("Komutlar: " + Object.keys(komutlar).join(", "));
await komutlar[komut]();
