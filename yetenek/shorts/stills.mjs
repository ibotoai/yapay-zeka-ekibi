// diorama-stills.mjs uyarlaması: node scripts/stills.mjs <entry> <compId> <outDir> <scale> <kareler>
import fs from "node:fs";
import path from "node:path";
const TMP = process.env.REMOTION_TMP || path.resolve("tmp");
fs.mkdirSync(TMP, { recursive: true }); process.env.TEMP = process.env.TMP = TMP;
const { bundle } = await import("./lib/bundle.mjs");
const { renderStill, selectComposition, openBrowser } = await import("@remotion/renderer");
const { browserExecutable, chromiumOptions } = await import("./lib/chrome.mjs");
const [entry, id, out, scale = "0.5", frames = "0", props = "{}"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const extra = process.env.CHROME_MODE ? { chromeMode: process.env.CHROME_MODE } : {};
const inputProps = JSON.parse(props);
const tb = Date.now();
const serveUrl = await bundle({ entryPoint: path.resolve(entry), publicDir: path.resolve("public") });
console.log("bundle", ((Date.now() - tb) / 1000).toFixed(1), "s");
const onBrowserLog = (l) => { if (l.type === "error" || /error|warn/i.test(l.text)) console.log("[browser]", l.type, l.text.slice(0, 400)); };
const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions, ...extra });
const c = { serveUrl, browserExecutable, chromiumOptions, inputProps, puppeteerInstance, onBrowserLog, ...extra };
const composition = await selectComposition({ ...c, id, timeoutInMilliseconds: 180000 });
for (const f of frames.split(",").map(Number)) {
  const t0 = Date.now(), file = path.join(out, `f${String(f).padStart(3, "0")}.png`);
  await renderStill({ ...c, composition, frame: f, output: file, imageFormat: "png", scale: Number(scale), timeoutInMilliseconds: 240000 });
  console.log(`kare ${f} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}
await puppeteerInstance.close({ silent: true });
process.exit(0);
