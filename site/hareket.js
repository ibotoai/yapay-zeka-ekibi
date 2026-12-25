/* Kaydırma hareketleri. Sayfaya yalnız işaret koyulur, gerisini bu dosya yapar. GSAP, ScrollTrigger ve SplitText'ten sonra yüklenir.
   data-belir="satir|kelime|yumusak"   yazı kaydırdıkça belirir
   data-derinlik="0.15"                çerçevesindeki görsel sayfadan farklı hızda akar (0.08 - 0.3)
   data-yuz="-60"                      öge, kaydırma boyunca bu kadar piksel yukarı (eksi) ya da aşağı süzülür
   data-buyu                           görsel küçük başlar, ekrana geldikçe büyüyüp yerine oturur
   data-yatay                          içindeki [data-serit] bilgisayarda yana doğru akar; telefonda parmakla kayar
   Betik, GSAP ya da hareket izni yoksa sayfa olduğu gibi, eksiksiz görünür. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  // Satır maskesi ş, ğ, İ, Ö gibi harflerin kuyruğunu ve noktasını kesmesin
  document.head.insertAdjacentHTML("beforeend", "<style>.belir-satir-mask{padding:.22em .06em .26em;margin:-.22em -.06em -.26em}</style>");
  const hepsi = (s) => gsap.utils.toArray(s);
  const basla = () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ilkEkranda = (e) => e.getBoundingClientRect().top + scrollY < innerHeight * 0.95;
      const tetik = (e) => (ilkEkranda(e) ? {} : { scrollTrigger: { trigger: e, start: "top 86%", once: true } });

      hepsi("[data-belir]").forEach((e) => {
        const tur = e.dataset.belir;
        if (window.SplitText && (tur === "satir" || tur === "kelime")) {
          SplitText.create(e, {
            type: tur === "satir" ? "lines" : "lines,words", mask: "lines", autoSplit: true, linesClass: "belir-satir",
            onSplit: (s) => gsap.from(tur === "satir" ? s.lines : s.words, { yPercent: 160, duration: 1, ease: "power4.out", stagger: tur === "satir" ? 0.1 : 0.035, ...tetik(e) }),
          });
        } else gsap.from(e, { y: 36, autoAlpha: 0, duration: 0.9, ease: "power3.out", clearProps: "transform", ...tetik(e) });
      });

      hepsi("[data-derinlik]").forEach((e) => {
        const g = e.matches("img,video") ? e : e.querySelector("img,video");
        const kutu = g && (g === e ? e.parentElement : e);
        if (!g) return;
        const o = Math.min(0.3, Math.abs(parseFloat(e.dataset.derinlik) || 0.15));
        kutu.style.overflow = "clip";
        gsap.fromTo(g, { yPercent: -o * 50, scale: 1 + o }, { yPercent: o * 50, scale: 1 + o, ease: "none", scrollTrigger: { trigger: kutu, start: "top bottom", end: "bottom top", scrub: true } });
      });

      hepsi("[data-yuz]").forEach((e) => {
        const y = parseFloat(e.dataset.yuz) || -60;
        gsap.fromTo(e, { y: ilkEkranda(e) ? 0 : -y }, { y, ease: "none", scrollTrigger: { trigger: e, start: ilkEkranda(e) ? "top top" : "top bottom", end: "bottom top", scrub: 0.6 } });
      });

      hepsi("[data-buyu]").forEach((e) => {
        gsap.fromTo(e, { clipPath: "inset(12% 16% 12% 16% round 20px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: e, start: "top 85%", end: "top 20%", scrub: 0.4 } });
      });
    });

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      hepsi("[data-yatay]").forEach((e) => {
        const s = e.querySelector("[data-serit]");
        if (!s) return;
        const yol = () => Math.max(0, s.scrollWidth - e.clientWidth);
        if (yol() < 80) return;
        e.style.overflow = "clip"; s.style.overflow = "visible";
        gsap.to(s, { x: () => -yol(), ease: "none", scrollTrigger: { trigger: e, start: "center center", end: () => "+=" + yol(), pin: true, scrub: 0.5, invalidateOnRefresh: true } });
      });
    });
    addEventListener("load", () => ScrollTrigger.refresh());
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(basla);
})();
