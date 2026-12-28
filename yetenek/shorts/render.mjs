// render_draft.mjs uyarlaması: ses yok, tam çözünürlük.
// node scripts/render.mjs <compId> <out.mp4> <concurrency>
import fs from "node:fs";
import path from "node:path";
const TMP = process.env.REMOTION_TMP || path.resolve("tmp");
fs.mkdirSync(TMP, { recursive: true }); process.env.TEMP = process.env.TMP = TMP;
const { bundle } = await import("./lib/bundle.mjs");
const { renderMedia, selectComposition } = await import("@remotion/renderer");
const { browserExecutable, chromiumOptions } = await import("./lib/chrome.mjs");
const [id, out, conc = "2"] = process.argv.slice(2);
if (fs.existsSync(out)) throw new Error("bu adda film var, yeni ad ver");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions, timeoutInMilliseconds: 180000 });
const t0 = Date.now(); let last = -1;
await renderMedia({ composition, serveUrl, codec: "h264", crf: 16, jpegQuality: 95, colorSpace: "bt709", muted: true, scale: 1, outputLocation: out, concurrency: Number(conc),
  browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
  onBrowserLog: (l) => { if (l.type === "error") console.log("[browser]", l.text.slice(0, 300)); },
  onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; console.log(`render ${Math.round(progress * 100)} % (${((Date.now() - t0) / 1000).toFixed(0)} s)`); } } });
console.log("bitti", ((Date.now() - t0) / 1000).toFixed(1), "s");
process.exit(0);
