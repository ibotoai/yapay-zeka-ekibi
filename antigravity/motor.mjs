// Reels motoru: ajanın çalıştırdığı bütün işler tek yerde.
// Kullanım: motor <kur|stil|kural|ses|efekt|kontrol|onizle|kapat|render> [video adı] [...]
// Her şey çalışma klasöründeki .motor içine kurulur; klasör silinince iz kalmaz. Yönetici izni, Python ya da hesap istemez.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { env } from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const PAKET = {
  hyperframes: "0.10.52", "ffmpeg-static": "5.3.0", "@ffprobe-installer/ffprobe": "2.1.2",
  "msedge-tts": "2.1.1", "@huggingface/transformers": "4.4.0", gsap: "3.15.0",
};
const WHISPER = "onnx-community/whisper-large-v3-turbo_timestamped";

const BEN = path.dirname(fileURLToPath(import.meta.url));
const KOK = path.resolve(BEN, "../../..");
const M = path.join(KOK, ".motor");
const NM = path.join(M, "node_modules");
const HAM = path.join(KOK, "Ham Video"), STIL = path.join(KOK, "Stil Örnekleri"), CIKTI = path.join(KOK, "Çıktı");
const WIN = process.platform === "win32";
const FF = path.join(NM, "ffmpeg-static", WIN ? "ffmpeg.exe" : "ffmpeg");
const FP = path.join(NM, "@ffprobe-installer", `${process.platform}-${process.arch}`, WIN ? "ffprobe.exe" : "ffprobe");
const VIDEO = /\.(mp4|mov|m4v|webm|mkv)$/i, SES = /\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;

const ORTAM = {
  ...env, HYPERFRAMES_SKIP_SKILLS: "1", HYPERFRAMES_NO_TELEMETRY: "1", HYPERFRAMES_NO_UPDATE_CHECK: "1",
  HYPERFRAMES_CACHE_DIR: path.join(M, "cache"), npm_config_cache: path.join(M, "npm"), HYPERFRAMES_FFMPEG_PATH: FF, HYPERFRAMES_FFPROBE_PATH: FP,
};
const yolAdi = Object.keys(ORTAM).find((k) => k.toLowerCase() === "path") || "PATH";
ORTAM[yolAdi] = [path.dirname(process.execPath), path.dirname(FF), path.dirname(FP), ORTAM[yolAdi]].join(path.delimiter);

const yaz = (...a) => console.log(...a);
const dur = (m) => { console.error("HATA: " + m); process.exit(1); };
const yol = (p) => path.relative(KOK, p).split(path.sep).join("/");
function calis(prog, arg, secenek = {}) {
  const s = spawnSync(prog, arg, { cwd: M, env: ORTAM, encoding: "utf8", maxBuffer: 1 << 28, windowsHide: true, ...secenek });
  if (s.error) return { ok: false, out: "", err: String(s.error) };
  return { ok: s.status === 0, out: s.stdout ?? "", err: s.stderr ?? "" };
}
const hf = (arg, cwd = M) => calis(process.execPath, [path.join(NM, "hyperframes/bin/hyperframes.mjs"), ...arg], { cwd });
const ff = (arg) => calis(FF, ["-v", "error", "-y", ...arg]);
const son = (t, n = 12) => String(t).replace(/\x1b\[[0-9;]*m/g, "").trim().split(/\r?\n/).slice(-n).join("\n");
function olc(dosya) {
  const s = calis(FP, ["-v", "error", "-show_entries", "format=duration,size:stream=codec_type,width,height", "-of", "json", dosya]);
  if (!s.ok) return null;
  const j = JSON.parse(s.out), v = j.streams.find((x) => x.codec_type === "video");
  return { sure: +j.format.duration, mb: +(j.format.size / 1e6).toFixed(1), boy: v ? `${v.width}x${v.height}` : null, ses: j.streams.some((x) => x.codec_type === "audio") };
}
const zaman = (p) => fs.statSync(p).mtimeMs;
const dosyalar = (d, kalip) => fs.existsSync(d)
  ? fs.readdirSync(d).filter((a) => kalip.test(a) && !a.startsWith(".")).map((a) => path.join(d, a)).sort((a, b) => zaman(b) - zaman(a)) : [];
function projeYolu(ad) {
  if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(ad || "")) dur("video adı küçük harf, rakam ve tireyle yazılır, Türkçe harf olmaz. Örnek: turk-kahvesi");
  return path.join(M, "projeler", ad);
}

// Ad verilmezse en son üzerinde çalışılan video: yeni sohbette "çıkar" diyen kullanıcı için.
function sonAd() {
  const k = path.join(M, "projeler");
  const a = (fs.existsSync(k) ? fs.readdirSync(k) : []).filter((x) => fs.existsSync(path.join(k, x, "index.html")))
    .sort((x, y) => zaman(path.join(k, y, "index.html")) - zaman(path.join(k, x, "index.html")))[0];
  if (!a) dur("henüz başlanmış bir video yok.");
  yaz("Video: " + a);
  return a;
}

async function whisper() {
  const t = await import(pathToFileURL(path.join(NM, "@huggingface/transformers/dist/transformers.node.mjs")).href);
  t.env.cacheDir = path.join(M, "whisper");
  return t.pipeline("automatic-speech-recognition", WHISPER, { dtype: "q4", device: "cpu" });
}

// Kaydı sessiz yerlerinden en çok 26 saniyelik parçalara bölüp döker; uzun kayıtta ve yarım kesilen sonda Whisper tekrara giriyordu.
async function dok(x) {
  const hz = 16000, model = await whisper(), k = [];
  for (let bas = 0; bas < x.length - hz * 0.3;) {
    let son = Math.min(x.length, bas + hz * 26);
    if (son < x.length) {
      let enAz = Infinity, yer = son;
      for (let i = bas + hz * 15; i < son - 3200; i += 800) {
        let e = 0;
        for (let j = i; j < i + 3200; j += 4) e += x[j] * x[j];
        if (e < enAz) { enAz = e; yer = i + 1600; }
      }
      son = yer;
    }
    const r = await model(x.slice(bas, son), { language: "turkish", task: "transcribe", return_timestamps: "word", no_repeat_ngram_size: 5 });
    for (const w of r.chunks) {
      const t = bas / hz + w.timestamp[0], z = bas / hz + (w.timestamp[1] ?? w.timestamp[0] + 0.3);
      if (t >= son / hz - 0.05 || !w.text.trim()) continue;
      // Başında boşluk olmayan parça önceki kelimenin devamı (Gemini + 'yi).
      if (k.length && !/^\s/.test(w.text) && w !== r.chunks[0]) { k.at(-1).kelime += w.text.trim(); k.at(-1).son = z; } else k.push({ kelime: w.text.trim(), bas: t, son: z });
    }
    bas = son;
  }
  // Whisper kelimeyi ortalama 0,15 sn geç işaretliyor (gerçek kayıtla ölçüldü).
  for (const w of k) { w.bas = Math.max(0, w.bas - 0.15); w.son = Math.max(w.bas + 0.08, w.son - 0.1); }
  return k;
}

async function kur() {
  for (const d of [HAM, STIL, CIKTI, path.join(M, "projeler")]) fs.mkdirSync(d, { recursive: true });
  yaz("TAMAM klasörler: Ham Video, Stil Örnekleri, Çıktı");
  fs.writeFileSync(path.join(M, "package.json"), JSON.stringify({ name: "reels-motoru", private: true, dependencies: PAKET }, null, 1));
  const dizin = path.dirname(process.execPath);
  const npm = [path.join(dizin, "node_modules/npm/bin/npm-cli.js"), path.join(dizin, "../lib/node_modules/npm/bin/npm-cli.js")].find((p) => fs.existsSync(p));
  const arg = ["install", "--no-fund", "--no-audit", "--loglevel=error", "--ignore-scripts"];
  const n = npm ? calis(process.execPath, [npm, ...arg]) : calis(WIN ? "npm.cmd" : "npm", arg, { shell: WIN });
  if (!n.ok) dur("paketler indirilemedi.\n" + son(n.err || n.out));
  const adim = (ad, ok, ayrinti) => { if (!ok) dur(`${ad} kurulamadı.\n${ayrinti}`); yaz("TAMAM " + ad); };
  let s = hf(["browser", "ensure"]);
  adim("HyperFrames (animasyon)", s.ok, son(s.err + s.out));
  s = calis(process.execPath, [path.join(NM, "ffmpeg-static/install.js")], { cwd: path.join(NM, "ffmpeg-static") });
  if (!WIN) for (const p of [FF, FP]) if (fs.existsSync(p)) fs.chmodSync(p, 0o755);
  adim("FFmpeg (kesim)", calis(FF, ["-version"]).ok && calis(FP, ["-version"]).ok, son(s.err + s.out));
  let hata = "";
  try { await whisper(); } catch (e) { hata = e.message; }
  adim("Whisper (altyazı)", !hata, hata);
  try { if ((await seslendir("Merhaba.", "erkek")).ses.length < 1000) hata = "ses gelmedi"; } catch (e) { hata = e.message; }
  adim("Edge TTS (seslendirme)", !hata, hata);
  fs.writeFileSync(path.join(M, "kurulum.json"), JSON.stringify({ tarih: new Date().toISOString(), PAKET }));
  yaz("KURULUM TAMAM");
}

async function seslendir(metin, kim) {
  const mod = await import(pathToFileURL(path.join(NM, "msedge-tts/dist/index.js")).href);
  const { MsEdgeTTS, OUTPUT_FORMAT } = mod.MsEdgeTTS ? mod : mod.default;
  const tts = new MsEdgeTTS();
  await tts.setMetadata(kim === "kadin" ? "tr-TR-EmelNeural" : "tr-TR-AhmetNeural", OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
  const guvenli = metin.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const { audioStream, metadataStream } = tts.toStream(guvenli, { rate: "+8%" });
  const ses = [], veri = [];
  metadataStream?.on("data", (d) => veri.push(d));
  await new Promise((ok, hata) => {
    const z = setTimeout(() => hata(new Error("ses servisi 60 saniyede cevap vermedi")), 60000);
    audioStream.on("data", (d) => ses.push(d));
    audioStream.on("end", () => { clearTimeout(z); ok(); });
    audioStream.on("error", (e) => { clearTimeout(z); hata(e); });
  });
  tts.close();
  const kelimeler = veri.flatMap((d) => JSON.parse(d.toString()).Metadata).filter((x) => x.Type === "WordBoundary")
    .map((x) => ({ kelime: x.Data.text.Text, bas: x.Data.Offset / 1e7, son: (x.Data.Offset + x.Data.Duration) / 1e7 }));
  return { ses: Buffer.concat(ses), kelimeler };
}

// Noktalama metinden gelsin: kelime sayısı tutuyorsa birebir eşlenir.
function metindenYaz(kelimeler, metin) {
  const p = metin.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x));
  if (p.length === kelimeler.length) kelimeler.forEach((k, i) => { k.kelime = p[i]; });
}

// Cümle aralarındaki uzun sessizliği hem sesten hem kelime zamanlarından aynı miktarda keser.
function boslukKes(hamMp3, kelimeler, cikis) {
  const hz = 24000;
  const c = calis(FF, ["-v", "error", "-i", hamMp3, "-f", "s16le", "-ac", "1", "-ar", String(hz), "-"], { encoding: "buffer" });
  if (!c.ok) dur("ses açılamadı");
  const parca = []; let yer = 0, kay = 0, oncekiSon = 0;
  kelimeler.forEach((k, i) => {
    if (i) {
      const a = oncekiSon + 0.2, b = k.bas - 0.12;
      if (b - a > 0.1) { parca.push(c.out.subarray(yer, Math.round(a * hz) * 2)); yer = Math.round(b * hz) * 2; kay += b - a; }
    }
    oncekiSon = k.son; k.bas -= kay; k.son -= kay;
  });
  parca.push(c.out.subarray(yer, Math.round((oncekiSon + 0.4) * hz) * 2));
  const s = calis(FF, ["-v", "error", "-y", "-f", "s16le", "-ac", "1", "-ar", String(hz), "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-b:a", "192k", cikis], { input: Buffer.concat(parca) });
  if (!s.ok) dur("ses yazılamadı: " + son(s.err));
}

function projeHazirla(p) {
  const a = path.join(p, "assets");
  fs.mkdirSync(a, { recursive: true });
  fs.copyFileSync(path.join(NM, "gsap/dist/gsap.min.js"), path.join(a, "gsap.min.js"));
  fs.copyFileSync(path.join(BEN, "altyazi.js"), path.join(a, "altyazi.js"));
  const h = path.join(p, "hyperframes.json"), x = path.join(p, "index.html");
  if (!fs.existsSync(h)) fs.writeFileSync(h, JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" } }, null, 1));
  if (!fs.existsSync(x)) fs.copyFileSync(path.join(BEN, "sablon.html"), x);
}
function kelimeJs(p) {
  const j = path.join(p, "kelimeler.json");
  if (fs.existsSync(j)) fs.writeFileSync(path.join(p, "assets/kelimeler.js"), "window.KELIMELER = " + fs.readFileSync(j, "utf8") + ";\n");
}

async function ses(ad, kaynak = "erkek") {
  const p = projeYolu(ad), a = path.join(p, "assets");
  projeHazirla(p);
  const cikis = path.join(a, "ses.mp3");
  let kelimeler;
  if (kaynak === "kayit") {
    const k = dosyalar(HAM, { test: (x) => SES.test(x) || VIDEO.test(x) })[0];
    if (!k) dur("Ham Video klasöründe ses ya da video yok.");
    if (!olc(k)?.ses) dur(path.basename(k) + " içinde ses yok.");
    yaz("Kullanılan kayıt: " + path.basename(k));
    const s = ff(["-i", k, "-vn", "-ac", "1", "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-b:a", "192k", cikis]);
    if (!s.ok) dur("kayıt açılamadı: " + son(s.err));
    if (VIDEO.test(k)) {
      const v = ff(["-i", k, "-an", "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30", "-c:v", "libx264", "-crf", "20", "-preset", "fast", "-g", "30", "-pix_fmt", "yuv420p", path.join(a, "ham.mp4")]);
      if (v.ok) yaz("Kaydın görüntüsü: assets/ham.mp4");
    }
    const c = calis(FF, ["-v", "error", "-i", cikis, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], { encoding: "buffer" });
    const ornek = new Float32Array(c.out.buffer.slice(c.out.byteOffset, c.out.byteOffset + c.out.length));
    kelimeler = await dok(ornek);
    if (!kelimeler.length) dur("kayıtta konuşma bulunamadı.");
    fs.writeFileSync(path.join(p, "metin.txt"), kelimeler.map((x) => x.kelime).join(" "));
  } else {
    const mt = path.join(p, "metin.txt");
    if (!fs.existsSync(mt)) dur(`önce sözü ${yol(mt)} dosyasına yaz.`);
    const metin = fs.readFileSync(mt, "utf8").replace(/\s+/g, " ").trim();
    const d = await seslendir(metin, kaynak);
    if (!d.kelimeler.length) dur("ses servisi kelime zamanı vermedi, birkaç dakika sonra yeniden dene.");
    kelimeler = d.kelimeler;
    metindenYaz(kelimeler, metin);
    const ham = path.join(M, "ham.mp3");
    fs.writeFileSync(ham, d.ses);
    boslukKes(ham, kelimeler, cikis);
    fs.rmSync(ham);
  }
  for (const k of kelimeler) { k.bas = +k.bas.toFixed(2); k.son = +k.son.toFixed(2); }
  fs.writeFileSync(path.join(p, "kelimeler.json"), "[\n" + kelimeler.map((k) => JSON.stringify(k)).join(",\n") + "\n]");
  kelimeJs(p);
  const sesSure = olc(cikis).sure, sonKelime = kelimeler.at(-1).son, sure = +(Math.max(sesSure, sonKelime) + 0.5).toFixed(2);
  if (Math.abs(sesSure - sonKelime) > 2) yaz(`DİKKAT: ses ${sesSure.toFixed(1)} sn, son kelime ${sonKelime} sn. Zamanlar kaymış olabilir.`);
  const h = path.join(p, "index.html");
  fs.writeFileSync(h, fs.readFileSync(h, "utf8")
    .replace(/(id="root"[^>]*?data-duration=")[^"]*/, `$1${sure}`).replace(/(id="ses"[^>]*?data-duration=")[^"]*/, `$1${sesSure.toFixed(2)}`));
  yaz(`Video süresi ${sure} sn. Proje: ${yol(h)}`);
  yaz("Kelime zamanları (saniye):\n" + kelimeler.map((k) => `${k.bas} ${k.kelime}`).join(" | "));
}

function stil() {
  const v = dosyalar(STIL, VIDEO).slice(0, 3);
  if (!v.length) dur("Stil Örnekleri klasöründe video yok.");
  const d = path.join(M, "stil");
  fs.rmSync(d, { recursive: true, force: true });
  fs.mkdirSync(d, { recursive: true });
  v.forEach((dosya, i) => {
    const o = olc(dosya), ad = path.basename(dosya);
    if (!o?.boy) return yaz(`AÇILAMADI: ${ad}`);
    const k = path.join(d, `ornek-${i + 1}.mp4`), pano = path.join(d, `ornek-${i + 1}.jpg`);
    // Küçük kopya: Antigravity bir işte sınırlı boyda video açabiliyor.
    const s = ff(["-i", dosya, "-t", "90", "-vf", "scale=480:-2,fps=24", "-c:v", "libx264", "-crf", "30", "-preset", "veryfast", "-maxrate", "900k", "-bufsize", "1800k", "-c:a", "aac", "-b:a", "64k", "-ac", "1", k]);
    if (!s.ok) return yaz(`AÇILAMADI: ${ad} ${son(s.err, 2)}`);
    const sure = olc(k).sure;
    ff(["-i", k, "-vf", `fps=${(20 / sure).toFixed(4)},scale=216:-2,tile=5x4`, "-frames:v", "1", "-q:v", "4", pano]);
    let kesme = null;
    try { kesme = JSON.parse(hf(["measure", "cuts", k, "--json"]).out).cuts.map((x) => +(x.t ?? x.time ?? x.at ?? x.seconds ?? x)).filter(Number.isFinite); } catch { /* ölçülemezse model videodan sayar */ }
    yaz(`\nÖRNEK ${i + 1}: ${ad}\n  video: ${yol(k)} (${sure.toFixed(1)} sn, ${olc(k).mb} MB, ${o.ses ? "sesli" : "SESSİZ"})\n  kareler: ${yol(pano)}\n  ${kesme ? `sert kesme: ${kesme.length}, ortalama çekim ${(sure / (kesme.length + 1)).toFixed(1)} sn, anlar: ${kesme.map((x) => x.toFixed(1)).join(" ")}` : "sert kesme ölçülemedi, videodan say"}`);
  });
}

function kural(sessiz) {
  const k = path.join(STIL, "stil.md");
  if (!fs.existsSync(k)) { if (sessiz) return; dur(`önce stili ${yol(k)} dosyasına yaz.`); }
  const h = path.join(KOK, ".agents/rules/reels-stili.md");
  const metin = `---\ntrigger: always_on\ndescription: Bu klasörde yapılan her Reels'in uyacağı stil\n---\n\nBu klasörde yapılan her Reels aşağıdaki stile uyar. Kullanıcı başka bir şey istemedikçe bundan sapma.\n\n${fs.readFileSync(k, "utf8").trim()}\n`;
  if (Buffer.byteLength(metin) > 20000) dur("stil dosyası çok uzun, yarıya indir.");
  fs.mkdirSync(path.dirname(h), { recursive: true });
  fs.writeFileSync(h, metin);
  if (!sessiz) yaz(`KURAL KAYDEDİLDİ: ${yol(h)}`);
}

// HyperFrames'in içindeki hazır, hesapsız efekt sesleri.
function efekt(ad, ...adlar) {
  const p = projeYolu(ad), d = path.join(p, "assets/efekt");
  if (!adlar.length) dur("efekt adı ver: whoosh pop click impact riser chime");
  fs.mkdirSync(d, { recursive: true });
  for (const e of adlar) {
    const r = /^[a-z-]+$/.test(e) ? hf(["media-use", "resolve", "--type", "sfx", "--intent", e, "--project", "."], p).out : "";
    const m = r.match(/\S*[.]media\S+[.]mp3/), h = path.join(d, e + ".mp3");
    if (!m) { yaz(`YOK ${e}`); continue; }
    fs.copyFileSync(path.join(p, m[0]), h);
    yaz(`assets/efekt/${e}.mp3 (${olc(h).sure.toFixed(1)} sn)`);
  }
}

function kontrol(ad, anlar) {
  const p = projeYolu(ad), x = path.join(p, "index.html");
  if (!fs.existsSync(x)) dur("bu adda proje yok.");
  kural(true);
  kelimeJs(p);
  const c = hf(["check", "--safe-zone", "reels"], p);
  // İlerleme satırlarını ve sözle birlikte aktığı için kısa duran altyazı uyarılarını at, ajan yalnız işe yarar bulguları okusun.
  yaz(son((c.out + "\n" + c.err).split(/\r?\n/).filter((x) => x.trim() && !/^\[hyperframes\] check:|^Report:|^Revision:|line_unread|#altyazi >/.test(x)).join("\n"), 60));
  const d = path.join(p, "kareler");
  fs.rmSync(d, { recursive: true, force: true });
  const sure = +(fs.readFileSync(x, "utf8").match(/id="root"[^>]*?data-duration="([^"]+)/)?.[1] ?? 10);
  const at = anlar || Array.from({ length: 9 }, (_, i) => ((i * sure) / 9).toFixed(1)).join(",");
  const s = hf(["snapshot", "--at", at, "--no-end", "-o", d], p);
  if (!s.ok) dur("kareler alınamadı.\n" + son(s.err + s.out));
  yaz(`\n${c.ok ? "KONTROL TEMİZ" : "KONTROL HATALI: yukarıdaki hataları düzelt"}\nKareler: ${yol(d)}/\n  ${fs.readdirSync(d).filter((r) => /\.(png|jpg)$/.test(r)).sort().join("\n  ")}`);
  if (!c.ok) process.exitCode = 1;
}

function onizle(ad, kapat) {
  const p = projeYolu(ad);
  const s = hf(kapat ? ["preview", "--stop"] : ["preview", "--background", env.MOTOR_TARAYICI === "0" ? "--no-open" : "--open"], p);
  yaz(son(s.out + s.err));
  if (!s.ok) process.exitCode = 1;
}

function render(ad) {
  const p = projeYolu(ad);
  kelimeJs(p);
  let h = path.join(CIKTI, ad + ".mp4");
  for (let i = 2; fs.existsSync(h); i++) h = path.join(CIKTI, `${ad}-${i}.mp4`);
  const s = hf(["render", "-o", h, "--quality", "high", "--fps", "30"], p);
  const o = s.ok && fs.existsSync(h) ? olc(h) : null;
  if (!o) dur("video çıkmadı.\n" + son(s.err + s.out, 25));
  yaz(`VİDEO HAZIR: ${yol(h)} (${o.sure.toFixed(1)} sn, ${o.boy}, ${o.mb} MB, ${o.ses ? "sesli" : "SES YOK"})`);
}

const [is, ...arg] = process.argv.slice(2);
const isler = {
  kur, stil, kural: () => kural(), ses: () => ses(...arg), efekt: () => efekt(...arg), kontrol: () => kontrol(...arg),
  onizle: () => onizle(arg[0] || sonAd()), kapat: () => onizle(arg[0] || sonAd(), true), render: () => render(arg[0] || sonAd()),
};
if (!isler[is]) dur("bilinmeyen iş: " + is);
if (is !== "kur" && !fs.existsSync(path.join(M, "kurulum.json"))) dur("araçlar kurulu değil, önce kur çalışmalı.");
try { await isler[is](); } catch (e) { dur(e.message); }
// Whisper'ın arka plan işleri süreci açık tutmasın.
process.exit(process.exitCode ?? 0);
