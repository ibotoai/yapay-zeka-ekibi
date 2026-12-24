// Her plan(...) hikaye.json'daki bir söze karşılık gelir, sırası aynıdır.
kisi('ali', { shirt: '#ff5040', pants: '#2c4a7f', hair: ['swoop', '#2a1a14'], face: { freckles: true } });
kisi('nine', { shirt: '#8d4dff', skirt: '#7b3f5c', dungarees: '#fff1d6', hat: ['yazma', '#f2a6bd', '#b8323c'], glasses: '#2a2a33', boy: 1 });
kisi('dede', { shirt: '#22c08b', pants: '#4b4b57', skin: '#e8b088', hat: ['cap', '#5d6470'], hair: ['short', '#d8d8d8'], biyik: '#d8d8d8', boy: 1.08 });
kisi('muhtar', { shirt: '#26304a', collar: '#ffffff', pants: '#26304a', hat: ['fotr', '#3a2a22'], hair: ['short', '#4a2a1c'], biyik: '#2a1a14', boy: 1.12 });

// planların ortak düzeni: masa, tabak, börek
function sofra(borek = true, x = 0, z = 2, y = 2.44) {
  koy('masa', { x, z }); koy('tepsi', { x, z, y });
  if (borek) koy('borek', { x, z, y: y + .1, boy: 1.25 });
  koy('cay#1', { x: x - 1.7, z: z + .5, y }); koy('cay#2', { x: x + 1.7, z: z - .4, y });
}

// ilk plan: kural tabelası, kuralın eşyası ve kuralı koyan kişi aynı karede
plan('meydan', { sesler: (c) => [['ding', c.an('böreği')], ['pat', c.an('kimse')]] }, (c) => {
  sofra(true, -7.4, -4.6);
  const uyar = c.t > c.an('kimse');
  poz('muhtar', { ...(uyar ? POSES.point(c.t) : POSES.stand(c.t)), x: -3.2, z: -7, yaw: -16, face: uyar ? 'yell' : 'focus' });
  kamera({ bak: [-6.2, 4.4, -7], uzak: track(c.k, [[0, 25], [1, 19]]), yon: 10, yukseklik: 5 });
});

plan('meydan', { sesler: (c) => [['pop', c.an('sen')], ['pop', c.an('kimse')]] }, (c) => {
  sofra();
  const ikram = (s) => ({ ...POSES.stand(c.t * 2, s), armL: [74 + 8 * Math.sin(c.t * 9 + s), 6, 8], armR: [10, 8, 20], lean: 6 });
  poz('nine', { ...ikram(0), x: -3.7, z: .9, yaw: 68, head: [0, 10, 0], face: 'happy' });
  poz('dede', { ...ikram(2), x: 3.7, z: .9, yaw: -68, face: 'grin' });
  poz('muhtar', { ...POSES.stand(c.t), x: 0, z: -1.7, armL: [20, 40, 70], armR: [20, 40, 70], head: [0, 26 * Math.sin(c.t * 5), 0], face: 'sideeye' });
  if (c.t > c.an('sen')) balon('nine', 'Sen ye!');
  if (c.t > c.an('kimse')) balon('dede', 'Yok, sen ye!');
  kamera({ sigdir: ['nine', 'dede'], yon: 8 * c.k, yukseklik: 5 });
});

plan('meydan', { isik: 'aksam', sesler: (c) => [['ding', c.an('duruyor')]] }, (c) => {
  sofra();
  poz('dede', { x: 2.1, z: -.9, yaw: -20, lean: 16, head: [8, -10, 0], armL: [30, 4, 40], armR: [30, 4, 40], face: 'blink' });
  poz('nine', { x: -2.1, z: -.9, yaw: 20, lean: 12, head: [14, 6, 0], armL: [30, 4, 40], armR: [30, 4, 40], face: 'blink' });
  for (let i = 0; i < 9; i++) koy('kelebek#' + i, { x: Math.sin(c.t * 1.4 + i * 2.1) * 1.5, y: 3.6 + i % 3 * .45, z: 2 + Math.cos(c.t * 1.1 + i) * 1.1, ry: c.t * 90 + i * 40 });
  kamera({ bak: [0, 3.6, 1.6], uzak: track(c.k, [[0, 13], [1, 11]]), yon: 10 - 20 * c.k, yukseklik: 14, fov: 44 });
});
esya('kelebek', (g) => { add(g, block(.05, .22, .05, { r: .02 }), '#1b1a20'); for (const s of [-1, 1]) add(g, block(.24, .02, .26, { r: .01 }), '#fff1d6', s * .14, .05, 0, 0, 0, s * 28); });

plan('meydan', { sesler: (c) => [['dramatik', .1], ['vuh', c.an('kaptı') - .1]] }, (c) => {
  const al = c.t > c.an('kaptı') + .12;
  sofra(!al);
  const uzan = { ...POSES.stand(c.t), armR: [92, -8, 0], lean: 20, face: 'shock' };
  const kapti = { ...POSES.cheer(c.t), armL: [20, 30, 30], armR: [165, 10, 5] };
  const p = al ? mix(uzan, kapti, smooth(c.an('kaptı') + .12, c.an('kaptı') + .4, c.t)) : mix({ ...POSES.panic(c.t), face: 'worry' }, uzan, smooth(c.an('böreği') - .2, c.an('böreği') + .2, c.t));
  poz('ali', { ...p, x: 0, z: -.7, face: al ? 'grin' : p.face });
  if (al) elde('ali', 'R', 'borek', { boy: 1.1, y: -1.1 });
  kamera({ bak: 'ali', kaldir: -.3, uzak: track(c.t, [[0, 13], [c.an('kaptı'), 10], [c.s, 12]]), yon: -10, yukseklik: 6, sars: al ? .5 * (1 - smooth(0, .4, c.t - c.an('kaptı'))) : 0 });
});

plan('meydan', { sesler: (c) => [['dramatik', c.an('sustu')]] }, (c) => {
  const don = smooth(0, .25, c.t);
  poz('nine', { x: -3, z: 0, yaw: 10 * don, face: 'shock', armL: [60, 10, 110], armR: [60, 10, 110] });
  poz('dede', { x: 0, z: 1, face: 'shock', lean: 6 });
  poz('muhtar', { x: 3, z: 0, yaw: -10 * don, face: 'scared', armL: [150, -10, 100], armR: [150, -10, 100] });
  kalabalik(0, { n: 10, alan: [-8, -5, 8, -3], face: 'shock' });
  if (c.t > c.sozSonu) balon('dede', '...');
  kamera({ bak: [0, 4.4, 0], uzak: track(c.k, [[0, 21], [1, 16.5]]), yukseklik: 3 });
});

plan('meydan', { sesler: (c) => [['pat', c.an('koydu')]] }, (c) => {
  const b = c.t > c.an('koydu');
  sofra(b);
  const tut = { armR: [80, -4, 14], armL: [10, 8, 20], lean: 4, head: [6, 0, 0], face: 'awkward' };
  poz('ali', { ...mix(tut, { ...tut, armR: [62, -8, 0], lean: 22 }, smooth(c.an('geri'), c.an('koydu'), c.t)), x: 0, z: -.7, face: b ? 'worry' : c.k < .4 ? 'wince' : 'awkward' });
  if (!b) elde('ali', 'R', 'borek', { boy: 1.1, y: -1.1 });
  kamera({ bak: 'ali', kaldir: -.6, uzak: 9.5, yon: 12, yukseklik: 7 });
});

plan('meydan', { sesler: (c) => [['supriz', c.sozSonu]] }, (c) => {
  const bitti = c.t > c.sozSonu;
  sofra();
  poz('ali', { ...(bitti ? POSES.shrug() : { ...POSES.stand(c.t), armR: [84, 4, 6] }), x: 0, z: -1.2, face: bitti ? 'grin' : 'smile' });
  const s = (i) => bitti ? { ...POSES.cheer(c.t, i), y: Math.abs(Math.sin(c.t * 7 + i)) * .5 } : { ...POSES.stand(c.t, i), face: 'happy' };
  poz('nine', { ...s(1), x: -4, z: -.4, yaw: 30 }); poz('dede', { ...s(2), x: 4, z: -.4, yaw: -30 }); poz('muhtar', { ...s(3), x: 2.3, z: -3.4 });
  kalabalik(c.t, { n: 10, alan: [-9, -6, 9, -4.5], hal: bitti ? 'cheer' : 'stand' });
  if (c.t > c.an('Sen')) balon('ali', 'Sen ye!');
  kamera(bitti ? { sigdir: ['nine', 'dede'], yon: -6, yukseklik: 7 } : { bak: 'ali', uzak: 13, yon: -6, yukseklik: 7 });
});
