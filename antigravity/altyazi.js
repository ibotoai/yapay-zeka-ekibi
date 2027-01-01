// Kelime kelime altyazı: kelimeler.js'teki zamanlarla #altyazi kutusunu doldurur, okunan kelimeyi yakar.
// index.html'de çizelge kurulduktan sonra altyaziKur(tl) diye çağrılır. Görünüşü index.html'deki stil belirler.
window.altyaziKur = function (tl, ayar) {
  const { enCok = 3, harf = 20 } = ayar || {};
  const kutu = document.getElementById("altyazi");
  const gruplar = [];
  for (const w of window.KELIMELER || []) {
    const g = gruplar[gruplar.length - 1];
    const once = g && g[g.length - 1];
    const yeni = !g || g.length >= enCok || g.map((x) => x.kelime).join(" ").length + w.kelime.length > harf ||
      w.bas - once.son > 0.45 || /[.!?:,]$/.test(once.kelime);
    if (yeni) gruplar.push([w]); else g.push(w);
  }
  gruplar.forEach((g, i) => {
    const satir = document.createElement("div");
    satir.className = "altyazi-satir";
    const sonraki = gruplar[i + 1];
    const bitis = sonraki ? Math.min(sonraki[0].bas, g[g.length - 1].son + 0.6) : g[g.length - 1].son + 0.4;
    g.forEach((w, j) => {
      const s = document.createElement("span");
      s.textContent = w.kelime;
      satir.append(s, " ");
      tl.set(s, { className: "okunan" }, w.bas);
      if (g[j + 1]) tl.set(s, { className: "" }, g[j + 1].bas);
    });
    kutu.append(satir);
    tl.set(satir, { visibility: "visible" }, i === 0 ? 0 : g[0].bas);
    tl.set(satir, { visibility: "hidden" }, bitis);
  });
};
