// Şablonun istediği HDRI (Poly Haven .hdr) ve sky8k.jpg depoda yok: ikisinin kodla üretilmiş karşılığı.
import * as THREE from "three";

const mixN = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** gündüz göğü + ılık zemin sıçraması; RGBELoader çıktısıyla aynı biçim (RGBA half float, equirect) */
export const procEnv = () => {
  const W = 256, H = 128, d = new Uint16Array(W * H * 4), h = THREE.DataUtils.toHalfFloat;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const el = (0.5 - (j + 0.5) / H) * Math.PI, az = (i / W) * Math.PI * 2;
    let r: number, g: number, b: number;
    if (el > 0) {
      const t = sm(0, 1.1, el);
      r = mixN(1.05, 0.28, t); g = mixN(1.0, 0.5, t); b = mixN(0.92, 0.95, t);
      const da = Math.atan2(Math.sin(az - 2.2), Math.cos(az - 2.2)), q = Math.exp(-(da * da + (el - 0.8) ** 2) * 9) * 5;
      r += q; g += q * 0.88; b += q * 0.7;
    } else { r = 0.34; g = 0.29; b = 0.23; }
    const k = (j * W + i) * 4;
    d[k] = h(r); d[k + 1] = h(g); d[k + 2] = h(b); d[k + 3] = h(1);
  }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = true;
  t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true;
  return t;
};

/** göğün üst yarısı (ufuk altta), küçük kümülüslerle */
export const procSky = () => {
  const W = 4096, H = 1024, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!, im = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = 1 - y / H, t = sm(0, 0.7, v);
    const k = (y * W + x) * 4;
    im.data[k] = mixN(250, 70, t); im.data[k + 1] = mixN(226, 150, t); im.data[k + 2] = mixN(196, 214, t); im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  // kümülüsler: üst üste binen yumuşak daireler, altı düz ve ılık
  let q = 11; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) {
    const X = r() * W, Y = H * (0.3 + 0.5 * r()), w = 26 + r() * 40;
    for (const [col, dy] of [["#e9d6c8", 6], ["#fffaf2", 0]] as const) {
      let q2 = 100 + i; const r2 = () => (q2 = (q2 * 16807) % 2147483647) / 2147483647; r2();
      g.save(); g.beginPath(); g.rect(0, 0, W, Y + dy); g.clip(); g.fillStyle = col;
      for (let k = 0; k < 6; k++) { const u = (k / 5) * 2 - 1, R = w * (0.16 + 0.26 * (1 - u * u) + 0.2 * r2()); g.beginPath(); g.ellipse(X + u * w, Y - R * 0.35 + dy, R * 0.85, R * 1.15, 0, 0, 7); g.fill(); }
      g.restore();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
  return t;
};
