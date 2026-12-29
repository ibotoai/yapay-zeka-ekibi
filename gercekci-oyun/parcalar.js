// Gerçekçi Oyun Ajanı: 12 terim için hazır parçalar (three.js 0.180). Dışarıdan resim, model ya da ses çekmez.
// Oyunun <script type="module"> bloğundaki TERIM-PARCALAR işaret satırının yerine bak.py koyar.
// Sonra hepsi P.<ad> ile çağrılır. Ölçü birimi metredir; oyun başka ölçekteyse P.olcek'i değiştir (1 metre kaç birim).
import * as T3 from 'three';
import { EffectComposer as _Zincir } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass as _Ciz } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass as _AO } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass as _Parlama } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass as _Cikis } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass as _Suzgec } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeGeometries as _birlestir } from 'three/addons/utils/BufferGeometryUtils.js';

const P = (() => {
  const AD = ['Procedural Modeling', 'Instancing', 'PBR', 'Normal Map', 'Shadow Map', 'Ambient Occlusion', 'Planar Reflections', 'Emissive Bloom', 'Volumetric Light', 'Particle System', 'Skeletal Animation', 'Color Grading'];
  // Adres çubuğu: ?terim=5 ilk beş terim · ?kapa=6,10 bunlar hariç · hiçbiri yoksa hepsi açık
  const q = new URLSearchParams(location.search), sayi = q.has('terim') ? +q.get('terim') : 12, kapali = (q.get('kapa') || '').split(',').filter(Boolean).map(Number);
  const acik = n => n <= sayi && !kapali.includes(n);
  // Kendi zar atıcısı: oyunun Math.random sırasını bozmaz, her açılışta aynı dünyayı kurar
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rnd = rng(20), P = { AD, acik, rng, rnd, olcek: 1, birlestir: _birlestir };
  const efekt = o => { o.userData.efekt = true; return o; };

  // ---------- 1 Procedural Modeling, 2 Instancing
  // Aynı şekilden çok sayıda: yerler = [{x, y, z, don, boy, renk}] (don: y ekseninde radyan, boy: sayı ya da [x,y,z])
  P.kopya = (geo, mat, yerler) => {
    const m = new T3.InstancedMesh(geo, mat, yerler.length), o = new T3.Object3D(), c = new T3.Color();
    yerler.forEach((k, i) => {
      o.position.set(k.x || 0, k.y || 0, k.z || 0); o.rotation.set(0, k.don || 0, 0); Array.isArray(k.boy) ? o.scale.set(...k.boy) : o.scale.setScalar(k.boy || 1);
      o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (k.renk !== undefined) m.setColorAt(i, c.set(k.renk));
    });
    m.computeBoundingSphere(); return m;
  };

  // ---------- 3 PBR, 4 Normal Map
  const N = 512;
  function gurultu(f, okt, tohum) { // kenarları birleşen gürültü, 0..1
    const c = new Float32Array(N * N); let amp = 1, top = 0;
    for (let o = 0; o < okt; o++) {
      const F = f * 2 ** o, r = rng(tohum + o * 97), g = new Float32Array(F * F); for (let i = 0; i < g.length; i++) g[i] = r();
      for (let y = 0; y < N; y++) {
        const v = y / N * F, a0 = Math.floor(v), ty = v - a0, sy = ty * ty * (3 - 2 * ty), a = a0 % F * F, b = (a0 + 1) % F * F;
        for (let x = 0; x < N; x++) { const u = x / N * F, x0 = Math.floor(u), tx = u - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % F, p = g[a + x0] + (g[a + x1] - g[a + x0]) * sx, w = g[b + x0] + (g[b + x1] - g[b + x0]) * sx; c[y * N + x] += (p + (w - p) * sy) * amp; }
      }
      top += amp; amp *= .5;
    }
    for (let i = 0; i < c.length; i++) c[i] /= top; return c;
  }
  const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  // [ince gürültü sıklığı, iri gürültü sıklığı, renk oynaması, pürüz alt, pürüz üst, kabartma, metal]
  const TUR = { cim: [96, 5, .3, .8, 1, 4, 0], toprak: [24, 4, .4, .85, 1, 5, 0], kum: [48, 3, .15, .85, 1, 2.5, 0], asfalt: [96, 3, .3, .7, .95, 3, 0], beton: [32, 3, .22, .65, .95, 2, 0], siva: [40, 3, .16, .8, 1, 2, 0], tas: [16, 4, .4, .6, .95, 6, 0], tugla: [40, 4, .3, .75, 1, 6, 0], parke: [40, 4, .3, .5, .9, 7, 0], ahsap: [8, 3, .4, .45, .75, 3, 0], kumas: [128, 3, .12, .85, 1, 2, 0], deri: [48, 4, .12, .35, .6, 2, 0], metal: [64, 3, .12, .25, .5, 1, 1], boya: [64, 3, .05, .25, .4, .5, 0], agac: [24, 5, .5, .9, 1, 6, 0] };
  const onbellek = {};
  // P.malzeme('cim', 0x3f7d2a, {tekrar: 20}) : 3 kapalıyken düz renk, 3 açıkken doku ve pürüz, 4 açıkken kabartma
  P.malzeme = (tur, renk, { tekrar = 1, kabartma = 1, isi = null, isiGuc = 1, ...ek } = {}) => {
    if (!TUR[tur]) throw new Error('P.malzeme: bilinmeyen tür ' + tur + '. Olanlar: ' + Object.keys(TUR).join(', '));
    const [f, g, oyna, p0, p1, kab, met] = TUR[tur], m = new T3.MeshStandardMaterial({ color: renk, roughness: 1, metalness: 0, ...ek });
    if (isi !== null && acik(8)) { m.emissive.set(isi); m.emissiveIntensity = isiGuc; }
    if (!acik(3)) return m;
    if (!onbellek[tur]) {
      const ince = gurultu(f, 3, 11), iri = gurultu(g, 4, 53), h = new Float32Array(N * N), R = new Uint8Array(N * N * 4), Q = new Uint8Array(N * N * 4), B = new Uint8Array(N * N * 4);
      for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
        let a = ince[i] * .7 + iri[i] * .3, k = 1; const u = x / N, v = y / N;
        if (tur === 'tugla' || tur === 'parke') { // sıra sıra bloklar ve aradaki derz
          const sy = tur === 'tugla' ? 12 : 8, sx = tur === 'tugla' ? 4 : 8, r = Math.floor(v * sy), X = u * sx + (r % 2) * .5, fx = X - Math.floor(X), fy = v * sy - r, d = Math.min(Math.min(fx, 1 - fx) * (sy / sx), Math.min(fy, 1 - fy)), blok = rng(((Math.floor(X) % sx) + 1) * 71 + r * 13)();
          k = ss(.03, tur === 'tugla' ? .1 : .16, d); a = k * (.6 + .25 * blok) + a * .3;
        } else if (tur === 'ahsap') { const dl = Math.floor(u * 4), c = Math.min(u * 4 - dl, 1 - u * 4 + dl); a = .5 + .5 * Math.sin((u * 60 + iri[(Math.floor(y / 6) * N + x) % (N * N)] * 14) + dl * 9); a = a * .4 + ince[i] * .3 + rng(dl + 5)() * .3; k = ss(0, .03, c); a *= k; }
        else if (tur === 'kumas') a = .5 + .25 * Math.sin(u * 804) * Math.sin(v * 804) + a * .25;
        else if (tur === 'cim') a = Math.pow(a, 1.3) * 1.15;
        h[i] = a; const c = Math.max(0, 1 - oyna + oyna * 2 * ss(.15, .85, a) * (.55 + .9 * iri[i])) * (.5 + .5 * k), z = Math.min(255, c * 205), p = (p0 + (p1 - p0) * (1 - iri[i])) * 255;
        R[i * 4] = R[i * 4 + 1] = R[i * 4 + 2] = z; R[i * 4 + 3] = 255; Q[i * 4 + 1] = p; Q[i * 4 + 2] = 255; Q[i * 4 + 3] = 255;
      }
      for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
        const nx = (h[y * N + (x + N - 1) % N] - h[y * N + (x + 1) % N]) * kab, ny = (h[(y + N - 1) % N * N + x] - h[(y + 1) % N * N + x]) * kab, w = 1 / Math.hypot(nx, ny, 1);
        B[i * 4] = (nx * w * .5 + .5) * 255; B[i * 4 + 1] = (ny * w * .5 + .5) * 255; B[i * 4 + 2] = (w * .5 + .5) * 255; B[i * 4 + 3] = 255;
      }
      onbellek[tur] = [R, Q, B];
    }
    const t = onbellek[tur].map((d, i) => { const t = new T3.DataTexture(d, N, N); t.wrapS = t.wrapT = T3.RepeatWrapping; Array.isArray(tekrar) ? t.repeat.set(...tekrar) : t.repeat.setScalar(tekrar); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; if (!i) t.colorSpace = T3.SRGBColorSpace; t.needsUpdate = true; return t; });
    m.map = t[0]; m.color.multiplyScalar(1.45); m.roughnessMap = t[1]; m.metalness = ek.metalness ?? met; if (acik(4)) { m.normalMap = t[2]; m.normalScale.setScalar(kabartma); }
    return m;
  };
  // Gökyüzü ve ondan gelen ortam ışığı. tur: 'gun' | 'aksam' | 'gece'. 3 kapalıyken hiçbir şey yapmaz.
  P.gokyuzu = (rend, sahne, { tur = 'gun', guc = .6, zemin = 0x3a3a36 } = {}) => {
    if (!acik(3)) return null;
    const yap = () => { const k = new T3.Mesh(new T3.SphereGeometry(10, 32, 20), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, depthTest: true, uniforms: { m: { value: { gun: 0, aksam: 1, gece: 2 }[tur] } },
      vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww; }',
      fragmentShader: `varying vec3 d; uniform float m;
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float b(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
        void main(){ vec3 q=normalize(d); float y=max(q.y,0.); vec2 p=q.xz/(y+.22)*1.5; float c=b(p+b(p*1.4)*.9);
          vec3 u=m<.5?vec3(.22,.42,.78):m<1.5?vec3(.10,.13,.30):vec3(.010,.022,.065), a=m<.5?vec3(.66,.76,.86):m<1.5?vec3(.95,.46,.20):vec3(.055,.055,.10), w=m<.5?vec3(1.):m<1.5?vec3(.9,.42,.30):vec3(.08,.08,.12);
          vec3 r=mix(a,u,smoothstep(0.,.6,y)); r=mix(r,w,smoothstep(.45,.75,c)*smoothstep(.02,.25,y)*.75); gl_FragColor=vec4(r,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); k.frustumCulled = false; k.renderOrder = -100; return efekt(k); };
    const S = new T3.Scene(); S.add(yap()); const z = new T3.Mesh(new T3.CircleGeometry(90, 24).rotateX(-Math.PI / 2), new T3.MeshBasicMaterial({ color: zemin })); z.position.y = -3; S.add(z);
    const pm = new T3.PMREMGenerator(rend), es = rend.toneMapping; rend.toneMapping = T3.NoToneMapping; sahne.environment = pm.fromScene(S, .02, .1, 200).texture; rend.toneMapping = es; sahne.environmentIntensity = guc; pm.dispose();
    const g = yap(); sahne.background = null; sahne.add(g); return g;
  };

  // ---------- 5 Shadow Map. isik: DirectionalLight ya da SpotLight. alan: gölgenin kapladığı yarıçap (oyun alanı kadar, fazlası gölgeyi bulanıklaştırır)
  P.golge = (rend, sahne, isik, { alan = 15, boy = 2048 } = {}) => {
    if (!acik(5)) return; rend.shadowMap.enabled = true; rend.shadowMap.type = T3.PCFSoftShadowMap; isik.castShadow = true; isik.shadow.mapSize.set(boy, boy); isik.shadow.radius = 4;
    if (isik.isDirectionalLight) { Object.assign(isik.shadow.camera, { left: -alan, right: alan, top: alan, bottom: -alan, near: .5, far: isik.position.distanceTo(isik.target.position) + alan * 2 }); isik.shadow.camera.updateProjectionMatrix(); isik.shadow.bias = -.0004; isik.shadow.normalBias = .02 * P.olcek; } else isik.shadow.bias = -.0006;
    P.golgeAc(sahne);
  };
  P.golgeAc = kok => { if (acik(5)) kok.traverse(o => { if (o.isMesh && !o.userData.efekt && !o.material.transparent) o.castShadow = o.receiveShadow = true; }); }; // sonradan eklenen nesne için

  // ---------- 7 Planar Reflections: düz, yatay zemin ya da su. mesh'in malzemesi MeshStandardMaterial olmalı
  let ayna = null; const aynaU = { aynaT: { value: null }, aynaM: { value: new T3.Matrix4() }, islakK: { value: .7 }, olc: { value: 1 }, suK: { value: 0 }, aynaZ: { value: 0 } };
  P.islak = (mesh, { y = 0, miktar = .7, su = false } = {}) => { // su: true deniz, göl, havuz (tamamı ayna, dalgalı)
    if (!acik(7)) return; const m = mesh.material; aynaU.islakK.value = miktar; aynaU.suK.value = su ? 1 : 0; aynaU.olc.value = P.olcek;
    ayna = { mesh, y, cam: new T3.PerspectiveCamera(), rt: new T3.WebGLRenderTarget(512, 512, { type: T3.HalfFloatType, generateMipmaps: true, minFilter: T3.LinearMipmapLinearFilter }), kes: [new T3.Plane(new T3.Vector3(0, 1, 0), -y + .01 * P.olcek)] }; aynaU.aynaT.value = ayna.rt.texture;
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, aynaU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 aynaM; varying vec4 vAy; varying vec3 vDu;').replace('#include <project_vertex>', '#include <project_vertex>\nvDu=(modelMatrix*vec4(transformed,1.)).xyz; vAy=aynaM*vec4(vDu,1.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D aynaT; uniform float islakK,olc,suK,aynaZ; varying vec4 vAy; varying vec3 vDu;
        float aH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float aN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(aH(i),aH(i+vec2(1,0)),f.x),mix(aH(i+vec2(0,1)),aH(i+vec2(1,1)),f.x),f.y);}`)
        .replace('#include <opaque_fragment>', `{ vec2 w=vDu.xz/olc; float b=aN(w*.55)*.6+aN(w*1.7)*.3+aN(w*5.)*.1; float su=mix(smoothstep(.42,.62,b),1.,suK); vec2 uv=vAy.xy/vAy.w;
          vec2 dal=vec2(aN(w*2.2+aynaZ*.7)-.5,aN(w*2.2+9.-aynaZ*.6)-.5)*suK*.05+(vec2(aN(w*22.),aN(w*22.+5.))-.5)*mix(.02,.003,su)*(1.-suK); uv+=dal;
          float yay=mix(.05,.010,su),lod=mix(3.4,.5,su); vec3 r=vec3(0.); float tp=0.; for(int i=0;i<9;i++){ float k=(float(i)-4.)/4.,g=exp(-k*k*2.2); r+=min(textureLod(aynaT,clamp(uv+vec2(k*yay*.05,k*yay),.001,.999),lod).rgb,vec3(8.))*g; tp+=g; } r/=tp;
          float f=pow(1.-clamp(dot(normalize(vViewPosition),normalize(normal)),0.,1.),2.6),g=mix(.22,.85,su)*clamp(.25+f*1.0,0.,1.)*islakK;
          outgoingLight=outgoingLight*mix(1.,mix(.72,.45,su),islakK)+r*g; }
          #include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'islak'; m.needsUpdate = true;
  };
  function aynaCiz(rend, sahne, cam) {
    const c = ayna.cam, d = new T3.Vector3(), p = new T3.Vector3(), b = new T3.Vector2(); cam.updateMatrixWorld(); cam.getWorldDirection(d); cam.getWorldPosition(p); if (p.y <= ayna.y) return;
    rend.getDrawingBufferSize(b); const w = Math.round(b.x / 2), h = Math.round(b.y / 2); if (ayna.rt.width !== w || ayna.rt.height !== h) ayna.rt.setSize(w, h);
    c.fov = cam.fov || 50; c.aspect = cam.aspect || b.x / b.y; c.near = cam.near; c.far = cam.far; c.updateProjectionMatrix(); c.position.set(p.x, 2 * ayna.y - p.y, p.z); c.up.set(0, 1, 0); c.lookAt(c.position.x + d.x, c.position.y - d.y, c.position.z + d.z); c.updateMatrixWorld();
    aynaU.aynaM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse); aynaU.aynaZ.value = P.zaman;
    const e = rend.clippingPlanes, g = ayna.mesh.visible, tm = rend.toneMapping, sg = rend.shadowMap.autoUpdate; rend.clippingPlanes = ayna.kes; ayna.mesh.visible = false; rend.toneMapping = T3.NoToneMapping;
    rend.setRenderTarget(ayna.rt); rend.clear(); rend.render(sahne, c); rend.setRenderTarget(null); rend.clippingPlanes = e; ayna.mesh.visible = g; rend.toneMapping = tm; rend.shadowMap.autoUpdate = sg;
  }

  // ---------- 8 Emissive Bloom: ışıyan parça (lamba, ekran, neon, pencere). guc 1-4 arası; 8 kapalıyken düz renk
  P.isikli = (renk, guc = 2) => { const m = new T3.MeshStandardMaterial({ color: renk, roughness: .5 }); if (acik(8)) { m.color.multiplyScalar(.2); m.emissive.set(renk); m.emissiveIntensity = guc; } return m; };

  // ---------- 9 Volumetric Light: kaynaktan aşağı inen yumuşak ışık konisi. hedef verilirse oraya döner
  P.huzme = ({ yer = [0, 6, 0], hedef = null, ust = .15, alt = 2.2, boy = 6, renk = 0xffdca8, guc = .25 } = {}) => {
    const m = new T3.Mesh(new T3.CylinderGeometry(ust, alt, boy, 40, 1, true).translate(0, -boy / 2, 0), new T3.ShaderMaterial({ transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.AdditiveBlending, uniforms: { c: { value: new T3.Color(renk) }, g: { value: guc } },
      vertexShader: 'varying vec3 vn,vv; varying float a; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); vn=normalMatrix*normal; vv=-p.xyz; a=uv.y; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying vec3 vn,vv; varying float a; uniform vec3 c; uniform float g; void main(){ float k=abs(dot(normalize(vn),normalize(vv))); gl_FragColor=vec4(c*g*pow(max(k,0.),2.2)*pow(clamp(a,0.,1.),1.6),1.); }' }));
    m.position.set(...yer); if (hedef) m.quaternion.setFromUnitVectors(new T3.Vector3(0, -1, 0), new T3.Vector3(...hedef).sub(m.position).normalize()); m.visible = acik(9); m.renderOrder = 7; return efekt(m);
  };
  // Yanan lamba: ampul + yeri aydınlatan ışık (8) + huzme (9). Işığın gücü uzaklığa göre kendisi ayarlanır; parlak 0.5-2 ile oyna. Döner: {isik, huzme, ampul}
  P.lamba = (sahne, { yer = [0, 5, 0], hedef = [0, 0, 0], renk = 0xffdca8, parlak = 1, aci = .6, ampul = .15, huzme = .25 } = {}) => {
    const d = new T3.Vector3(...yer).distanceTo(new T3.Vector3(...hedef)), a = new T3.Mesh(new T3.SphereGeometry(ampul * P.olcek, 20, 14), P.isikli(renk, 3)); a.position.set(...yer); efekt(a); sahne.add(a);
    const h = P.huzme({ yer, hedef, ust: ampul * P.olcek, alt: Math.tan(aci) * d * .7, boy: d, renk, guc: huzme }); sahne.add(h); let s = null;
    if (acik(8)) { s = new T3.SpotLight(renk, d * d * 4 * parlak, 0, aci, .7, 2); s.position.set(...yer); s.target.position.set(...hedef); sahne.add(s, s.target); }
    return { isik: s, huzme: h, ampul: a };
  };
  P.pus = (sahne, renk = 0x9fb0bd, yogunluk = .012) => { if (acik(9)) sahne.fog = new T3.FogExp2(renk, yogunluk / P.olcek); };

  // ---------- 10 Particle System. tur: 'yagmur' | 'kar' | 'toz' | 'kivilcim' (kameranın çevresinde sürekli)
  const canli = [];
  P.hava = (sahne, tur = 'yagmur', { adet = 5000, renk = null, guc = 1.6 } = {}) => {
    if (!acik(10)) return null; const A = { yagmur: [11, .003, .30, .20, 0xb8ccff], kar: [1.1, .022, .03, .85, 0xffffff], toz: [-.12, .008, .012, .35, 0xffe2b0], kivilcim: [-1.3, .012, .03, 1.5, 0xff8a30] }[tur], r = rng(7), a = new Float32Array(adet * 4); for (let i = 0; i < a.length; i++) a[i] = r();
    const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('o', new T3.InstancedBufferAttribute(a, 4)); g.instanceCount = adet;
    const m = new T3.Mesh(g, new T3.ShaderMaterial({ transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: new T3.Vector3() }, y: { value: new T3.Vector3() }, s: { value: P.olcek }, A: { value: new T3.Vector4(...A.slice(0, 4)) }, c: { value: new T3.Color(renk ?? A[4]).multiplyScalar(guc) } },
      vertexShader: 'attribute vec4 o; uniform float t,s; uniform vec3 k,y; uniform vec4 A; varying float a; varying vec2 u; void main(){ vec3 B=vec3(24.,12.,24.); vec3 h=vec3(o.x*24.+(A.x<5.?sin(t*.7+o.w*40.)*.5:0.),o.y*12.-t*A.x*(.8+o.w*.4),o.z*24.); vec3 K=k/s+y*10.; vec3 p=(mod(h-K+B*.5,B)-B*.5+K)*s; vec4 e=viewMatrix*vec4(p,1.); float d=-e.z/s; vec3 up=normalize(mat3(viewMatrix)*vec3(.05,1.,0.)); float L=A.z*(.7+o.w*.6); if(A.x>5.) e.xyz+=up*position.y*L*s; else e.y+=(position.y-.5)*L*2.*s; e.x+=position.x*(A.y+d*.0004)*s; u=vec2(position.x,position.y); a=A.w*(.5+o.w)*smoothstep(.8,2.5,d)*(1.-smoothstep(14.,22.,d)*.7); gl_Position=projectionMatrix*e; }',
      fragmentShader: 'varying float a; varying vec2 u; uniform vec3 c; void main(){ float v=max(0.,1.-abs(u.x))*max(0.,sin(clamp(u.y,0.,1.)*3.14159)); gl_FragColor=vec4(c*a*v,1.); }' }));
    m.frustumCulled = false; m.renderOrder = 8; sahne.add(efekt(m)); canli.push((dt, cam) => { const U = m.material.uniforms; U.t.value = P.zaman; cam.getWorldPosition(U.k.value); cam.getWorldDirection(U.y.value); }); return m;
  };
  // Bir anda patlayan parçacık (top çarpınca çim, araç kayınca toz, gol olunca konfeti). Döner: patlat(x, y, z)
  P.patlama = (sahne, { adet = 60, renkler = [0x7fae4a], hiz = 4, boy = .06, omur = .9, yercekimi = 9.8 } = {}) => {
    if (!acik(10)) return () => {}; const H = adet * 4, m = new T3.InstancedMesh(new T3.PlaneGeometry(1, 1), new T3.MeshBasicMaterial({ side: T3.DoubleSide }), H), v = Array.from({ length: H }, () => ({ o: 9 })), o = new T3.Object3D(), c = new T3.Color(); let s = 0;
    for (let i = 0; i < H; i++) { o.scale.setScalar(0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(renkler[i % renkler.length])); } m.frustumCulled = false; sahne.add(efekt(m));
    canli.push(dt => { v.forEach((p, i) => { if (p.o > omur) return; p.o += dt; p.vy -= yercekimi * P.olcek * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; o.position.set(p.x, p.y, p.z); o.rotation.set(p.o * p.d, p.o * p.d * 1.3, 0); o.scale.setScalar(p.o > omur ? 0 : p.b * (1 - (p.o / omur) ** 3)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; });
    return (x, y, z) => { for (let i = 0; i < adet; i++) { const a = rnd() * 6.283, h = hiz * P.olcek * (.4 + rnd() * .8), e = rnd() * .7; v[s++ % H] = { x, y, z, vx: Math.cos(a) * h * e, vz: Math.sin(a) * h * e, vy: h * (.5 + rnd() * .6), o: 0, d: 4 + rnd() * 10, b: boy * P.olcek * (.6 + rnd() * .8) }; } };
  };

  // ---------- 11 Skeletal Animation: tek parça, dirsek ve dizden bükülen insan. Ayakları y=0'da, yüzü +z'ye bakar, boyu 1,78 m
  const K = { kalca: [null, 0, .92], govde: ['kalca', 0, 1.02], bas: ['govde', 0, 1.5], kolL: ['govde', -.2, 1.42], onL: ['kolL', -.23, 1.15], kolR: ['govde', .2, 1.42], onR: ['kolR', .23, 1.15], bacL: ['kalca', -.09, .9], dizL: ['bacL', -.09, .48], bacR: ['kalca', .09, .9], dizR: ['bacR', .09, .48] }, KA = Object.keys(K);
  P.insan = ({ ust = 0xb3271e, alt = 0x1c2230, ten = 0xb98566, sac = 0x1a1210, ayak = 0x141210, eldiven = null, kisaKol = false, sort = false } = {}) => {
    const uz = (g, renk, a, b, e, r2, ey) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const p = g.attributes.position, n = p.count, c = new T3.Color(renk), c2 = new T3.Color(r2 ?? renk), C = new Float32Array(n * 3), I = new Uint16Array(n * 4), W = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { const y = p.getY(i), z = r2 != null && y < ey ? c2 : c, t = b ? ss(e - .07, e + .07, y) : 1; C.set([z.r, z.g, z.b], i * 3); I[i * 4] = KA.indexOf(a); I[i * 4 + 1] = KA.indexOf(b || a); W[i * 4] = t; W[i * 4 + 1] = 1 - t; }
      g.setAttribute('color', new T3.BufferAttribute(C, 3)); g.setAttribute('skinIndex', new T3.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new T3.BufferAttribute(W, 4)); return g; };
    const top = (r, x, y, z = 0) => new T3.SphereGeometry(r, 20, 14).translate(x, y, z), kol = (r1, r2, y1, y0, x) => new T3.CylinderGeometry(r1, r2, y1 - y0, 14, 14).translate(x, (y1 + y0) / 2, 0), don = l => new T3.LatheGeometry(l.map(a => new T3.Vector2(...a)), 22);
    const l = [uz(don([[0, .72], [.19, .74], [.2, .95], [.17, 1.1], [.2, 1.3], [.195, 1.42], [.1, 1.5], [.055, 1.53], [0, 1.53]]).scale(1.08, 1, .72), ust, 'govde', 'kalca', 1.0, alt, .94), uz(kol(.052, .058, 1.6, 1.48, 0), ten, 'bas'), uz(top(.11, 0, 1.655, .005).scale(.92, 1, 1), ten, 'bas'), uz(new T3.SphereGeometry(.118, 20, 12, 0, 7, 0, 1.55).translate(0, 1.675, -.012), sac, 'bas'), uz(top(.018, 0, 1.64, .112), ten, 'bas'), uz(top(.013, -.04, 1.672, .1), 0x15100e, 'bas'), uz(top(.013, .04, 1.672, .1), 0x15100e, 'bas')];
    for (const [s, k] of [[-1, 'L'], [1, 'R']]) l.push(uz(top(.07, s * .195, 1.41), ust, 'kol' + k), uz(kol(.064, .042, 1.42, .9, s * .22), ust, 'kol' + k, 'on' + k, 1.15, kisaKol ? ten : ust, 1.24), uz(top(eldiven != null ? .075 : .05, s * .225, .86), eldiven ?? ten, 'on' + k), uz(kol(.088, .05, .92, .07, s * .09), alt, 'bac' + k, 'diz' + k, .48, sort ? ten : alt, .6), uz(new T3.CapsuleGeometry(.05, .15, 4, 10).rotateX(Math.PI / 2).translate(s * .09, .05, .045), ayak, 'diz' + k));
    const b = {}, kl = KA.map(a => { const [e, x, y] = K[a], k = new T3.Bone(), z = e ? K[e] : [0, 0, 0]; k.position.set(x - z[1], y - z[2], 0); b[a] = k; if (e) b[e].add(k); return k; });
    const m = new T3.SkinnedMesh(_birlestir(l), new T3.MeshStandardMaterial({ vertexColors: true, roughness: acik(3) ? .8 : 1 })); m.add(b.kalca); m.updateMatrixWorld(true); m.bind(new T3.Skeleton(kl)); m.frustumCulled = false; if (acik(5)) m.castShadow = m.receiveShadow = true;
    m.scale.setScalar(P.olcek); const G = new T3.Group(); G.add(m); let son = null, gec = 1; const es = {};
    // hareket: 'bekle' | 'yuru' | 'kos' | 'salla' | 'sevin' | 'hazir' (dizler kırık, kollar açık) | 'uzan' (kollar yukarı, dalış) | 'vur' (faz 0..1 ile şut). t: saniye
    const oynat = (t, hareket = 'bekle', faz = 0) => {
      const h = {}, y = (k, x, yy = 0, z = 0) => h[k] = [x, yy, z]; let kal = 0; const n = Math.sin(t * 2), hz = hareket === 'kos' ? 10 : 6, a = t * hz, w = Math.sin(a), g = hareket === 'kos' ? 1.5 : 1;
      if (hareket === 'yuru' || hareket === 'kos') { y('bacL', -w * .5 * g); y('bacR', w * .5 * g); y('dizL', Math.max(0, Math.cos(a)) * .8 * g); y('dizR', Math.max(0, -Math.cos(a)) * .8 * g); y('kolL', w * .5 * g, 0, -.08); y('kolR', -w * .5 * g, 0, .08); y('onL', -.4 * g); y('onR', -.4 * g); y('govde', .06 * g); kal = Math.abs(Math.cos(a)) * .04 * g; }
      else if (hareket === 'salla') { const s = Math.sin(t * 7); y('kolR', 0, 0, 2.5 + s * .16); y('onR', 0, 0, .2 + s * .5); y('kolL', .05, 0, -.12); y('onL', -.25); y('govde', 0, 0, s * .04); }
      else if (hareket === 'sevin') { const s = Math.abs(Math.sin(t * 6)); y('kolL', 0, 0, -2.6 - s * .2); y('kolR', 0, 0, 2.6 + s * .2); y('onL', 0, 0, -.2); y('onR', 0, 0, .2); y('dizL', s < .3 ? .5 : .1); y('dizR', s < .3 ? .5 : .1); y('bacL', s < .3 ? -.25 : 0); y('bacR', s < .3 ? -.25 : 0); kal = s * .28; }
      else if (hareket === 'hazir') { const s = Math.sin(t * 4); y('bacL', -.65, 0, -.22); y('bacR', -.65, 0, .22); y('dizL', 1.0); y('dizR', 1.0); y('govde', .35, 0, s * .05); y('bas', -.3); y('kolL', -.5, 0, -.75); y('kolR', -.5, 0, .75); y('onL', -.8); y('onR', -.8); kal = -.13 + Math.abs(s) * .02; }
      else if (hareket === 'uzan') { y('kolL', -.1, 0, -2.95); y('kolR', -.1, 0, 2.95); y('bacL', -.1, 0, -.12); y('bacR', -.45); y('dizR', .8); y('govde', -.08); }
      else if (hareket === 'vur') { const g2 = ss(0, .45, faz), v2 = ss(.45, .7, faz), s2 = ss(.75, 1, faz), b2 = (g2 * .9 - v2 * 2.1) * (1 - s2); y('bacR', b2); y('dizR', (g2 * 1.3 - v2 * 1.2) * (1 - s2)); y('bacL', -.15 * g2 * (1 - s2)); y('dizL', .3 * g2 * (1 - s2)); y('govde', (.1 + v2 * .15) * (1 - s2), g2 * .3 * (1 - s2)); y('kolL', -.6 * g2 * (1 - s2), 0, -.9 * g2 * (1 - s2)); y('kolR', .7 * g2 * (1 - s2), 0, .3); }
      else { y('govde', n * .015); y('kolL', .04, 0, -.09 - n * .01); y('kolR', .04, 0, .09 + n * .01); y('onL', -.18); y('onR', -.18); }
      if (hareket !== son) { son = hareket; gec = 0; KA.forEach(k => es[k] = [b[k].rotation.x, b[k].rotation.y, b[k].rotation.z]); es.y = m.position.y; } gec = Math.min(1, gec + .12); // hareketler arasında yumuşak geçiş
      KA.forEach(k => { const v = h[k] || [0, 0, 0], e = es[k]; b[k].rotation.set(e[0] + (v[0] - e[0]) * gec, e[1] + (v[1] - e[1]) * gec, e[2] + (v[2] - e[2]) * gec); }); m.position.y = es.y + (kal * P.olcek - es.y) * gec;
    }; oynat(0); return { nesne: G, kemik: b, oynat };
  };

  // ---------- 6, 8, 12 ve hepsinin çizimi. Oyundaki renderer.render(scene, camera) yerine P.ciz(renderer, scene, camera)
  let z = null; P.zaman = 0; let eskiT = null;
  P.ayar = { ao: 1, aoYaricap: .9, parlama: .35, esik: 1, pozlama: 1, sicak: 1 }; // sahneye göre kıs ya da aç
  const Renk = { uniforms: { tDiffuse: { value: null }, t: { value: 0 }, s: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform float t,s; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
      void main(){ vec2 d=u-.5; float k=dot(d,d); vec3 c=clamp(vec3(texture2D(tDiffuse,u+d*k*.006).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k*.006).b),0.,1.); float l=dot(c,vec3(.2126,.7152,.0722));
        c+=(vec3(-.014,.016,.04)*(1.-smoothstep(0.,.45,l))+vec3(.045,.018,-.035)*smoothstep(.3,.95,l))*s; c=mix(vec3(l),c,1.12); c=clamp(c,0.,1.); c=mix(c,c*c*(3.-2.*c),.35); c*=1.06-smoothstep(.12,.6,k)*.45; c+=(h(u*vec2(1080.,1920.))-.5)*.02; gl_FragColor=vec4(c,1.); }` };
  P.ciz = (rend, sahne, cam) => {
    const an = performance.now() / 1000, dt = eskiT === null ? 0 : Math.min(.1, an - eskiT); eskiT = an; P.zaman += dt; canli.forEach(f => f(dt, cam));
    if (!acik(3)) return rend.render(sahne, cam);
    rend.toneMapping = T3.ACESFilmicToneMapping; rend.toneMappingExposure = P.ayar.pozlama; const b = rend.getDrawingBufferSize(new T3.Vector2());
    if (!z || z.cam !== cam || z.sahne !== sahne) {
      const k = new _Zincir(rend, new T3.WebGLRenderTarget(b.x, b.y, { type: T3.HalfFloatType, samples: 4 })); k.setPixelRatio(1); k.addPass(new _Ciz(sahne, cam)); z = { k, cam, sahne, w: 0, h: 0 };
      if (acik(6)) { const ao = z.ao = new _AO(sahne, cam, b.x, b.y), e = ao._overrideVisibility.bind(ao); ao._overrideVisibility = () => { e(); sahne.traverse(o => { if (o.visible && (o.userData.efekt || o.isSprite)) { o.visible = false; ao._visibilityCache.push(o); } }); }; ao.updateGtaoMaterial({ radius: P.ayar.aoYaricap * P.olcek, distanceExponent: 1, thickness: 1.5, scale: 1.5, samples: 16 }); k.addPass(ao); }
      if (acik(8)) k.addPass(z.par = new _Parlama(new T3.Vector2(b.x, b.y), .35, .55, 1)); k.addPass(new _Cikis()); if (acik(12)) k.addPass(z.renk = new _Suzgec(Renk));
    }
    if (z.w !== b.x || z.h !== b.y) { z.k.setSize(b.x, b.y); z.w = b.x; z.h = b.y; }
    if (z.ao) z.ao.blendIntensity = P.ayar.ao; if (z.par) { z.par.strength = P.ayar.parlama; z.par.threshold = P.ayar.esik; } if (z.renk) { z.renk.uniforms.t.value = P.zaman % 10; z.renk.uniforms.s.value = P.ayar.sicak; }
    if (ayna) aynaCiz(rend, sahne, cam); z.k.render();
  };

  // Köşedeki küçük düğme: kutu hali ile son hali arasında geçirir. Kare çekilirken görünmez.
  if (!q.has('kare')) addEventListener('DOMContentLoaded', () => { const d = document.createElement('button'), kutu = sayi === 0; d.textContent = kutu ? 'Gerçekçi hali' : 'Kutu hali'; d.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:9999;padding:8px 12px;font:600 14px sans-serif;color:#eee;background:#2228;border:1px solid #fff5;border-radius:6px;cursor:pointer'; d.onclick = e => { e.stopPropagation(); location.search = kutu ? '' : '?terim=0'; }; ['pointerdown', 'mousedown', 'touchstart', 'pointerup', 'mouseup'].forEach(a => d.addEventListener(a, e => e.stopPropagation())); d.tabIndex = -1; document.body.append(d); });
  return P;
})();
export default P;
