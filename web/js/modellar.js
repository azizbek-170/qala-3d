// ───────────── MODELLAR: qurollar, o'tov, taran, manjaniq, qal'a (kod yasaydi) ─────────────
import * as THREE from 'three';
import { DEVOR, UYLAR } from './mantiq.js';
import { shov, kanvas } from './tabiat.js';
const T = Math.PI * 2, H2 = Math.PI / 2, V = (...a) => new THREE.Vector3(...a), Q = (x, y, z, a = 1, b = 1, c = 1) => new THREE.BoxGeometry(x, y, z, a, b, c), Sf = (r, a = 9, b = 7) => new THREE.SphereGeometry(r, a, b), K = (r, h, n = 7) => new THREE.ConeGeometry(r, h, n);
const aylana = (g, r, h) => { g.userData.ur = [r * T, h]; return g; }, C = (a, b, h, n = 10, m = 1, ochiq = false) => aylana(new THREE.CylinderGeometry(a, b, h, n, m, ochiq), Math.max(a, b), h);
const lat = (n, seg = 18) => { let h = 0, r = 0; for (let i = 0; i < n.length; i++) { r = Math.max(r, n[i][0]); if (i) h += Math.hypot(n[i][0] - n[i - 1][0], n[i][1] - n[i - 1][1]); } return aylana(new THREE.LatheGeometry(n.map(q => new THREE.Vector2(...q)), seg), r, h); };
// Sirt turlari: qaysi rasm bilan qoplanishi
export const SILLIQ = 0, PAXSA = 1, GISHT = 2, YOGOCH = 3, KOSHIN = 4, KIGIZ = 5;

// Ko'p bo'lakni bitta modelga yig'adi: [shakl, rang yoki [rang, sirt], x,y,z, rx,ry,rz, sx,sy,sz]. Shunda video kartaga yengil bo'ladi.
// Bir xil nuqtalarni birlashtiradi: video karta har nuqtani bir marta hisoblaydi. faqatJoy: faqat shakl qoladi (soya va chuqurlik uchun)
export function birlashtir(g, faqatJoy = false) {
  const nom = faqatJoy ? ['position'] : Object.keys(g.attributes), F = nom.map(k => g.attributes[k]), B = F.map(a => new Int32Array(a.array.buffer, a.array.byteOffset, a.array.length)), n = F[0].count, eski = g.index?.array, m = eski ? eski.length : n, H = 1 << Math.ceil(Math.log2(n * 2)), jad = new Int32Array(H).fill(-1), yangi = new Int32Array(n), qol = new Int32Array(n); let s = 0;
  for (let i = 0; i < n; i++) {
    let h = 17; for (let k = 0; k < F.length; k++) for (let w = F[k].itemSize, q = 0; q < w; q++) h = Math.imul(h ^ B[k][i * w + q], 16777619) ^ (h >>> 13); h = (h ^ (h >>> 16)) & (H - 1);
    for (;; h = (h + 1) & (H - 1)) { const j = jad[h]; if (j < 0) { jad[h] = i; yangi[i] = s; qol[s++] = i; break; } let teng = true; for (let k = 0; teng && k < F.length; k++) for (let w = F[k].itemSize, q = 0; q < w; q++) if (B[k][i * w + q] !== B[k][j * w + q]) { teng = false; break; } if (teng) { yangi[i] = yangi[j]; break; } }
  }
  const o = new THREE.BufferGeometry(); nom.forEach((k, t) => { const w = F[t].itemSize, a = new Float32Array(s * w), b = F[t].array; for (let i = 0; i < s; i++) for (let q = 0; q < w; q++) a[i * w + q] = b[qol[i] * w + q]; o.setAttribute(k, new THREE.BufferAttribute(a, w)); });
  const ix = new (s > 65535 ? Uint32Array : Uint16Array)(m); for (let i = 0; i < m; i++) ix[i] = yangi[eski ? eski[i] : i]; o.setIndex(new THREE.BufferAttribute(ix, 1)); return o;
}
export function yig(qismlar) {
  const p = [], n = [], c = [], j = [], o = new THREE.Object3D(), r = new THREE.Color();
  for (const [geo, rang, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1] of qismlar) {
    const [rg, tur] = Array.isArray(rang) ? rang : [rang, 0], ur = geo.userData.ur; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(sx, sy, sz); o.updateMatrix(); const xom = geo.index ? geo.toNonIndexed() : geo.clone(), nb = xom.attributes.normal.array.slice(), pb = xom.attributes.position.array.slice(), uv = xom.attributes.uv, g = xom.applyMatrix4(o.matrix); r.set(rg); const P = g.attributes.position.array, N = g.attributes.normal.array, m = P.length / 3;
    p.push(P); n.push(N); const q = new Float32Array(m * 3);
    for (let i = 0; i < m; i += 3) { const a = Math.abs(nb[i * 3] + nb[i * 3 + 3] + nb[i * 3 + 6]), b = Math.abs(nb[i * 3 + 1] + nb[i * 3 + 4] + nb[i * 3 + 7]), d = Math.abs(nb[i * 3 + 2] + nb[i * 3 + 5] + nb[i * 3 + 8]); for (let k = i; k < i + 3; k++) { const X = pb[k * 3] * sx, Y = pb[k * 3 + 1] * sy, Z = pb[k * 3 + 2] * sz; if (ur && b < 2.4) { q[k * 3] = uv.getX(k) * ur[0] * sx; q[k * 3 + 1] = uv.getY(k) * ur[1] * sy; } else if (b > a && b > d) { q[k * 3] = X + x; q[k * 3 + 1] = Z + z; } else { q[k * 3] = (a > d ? Z : X) + x * .7 + z * .7; q[k * 3 + 1] = Y + y; } q[k * 3 + 2] = tur; if (tur === YOGOCH && Math.max(Math.abs(X), Math.abs(Z)) < Math.abs(Y)) { const w = q[k * 3]; q[k * 3] = q[k * 3 + 1]; q[k * 3 + 1] = w; } } }
    j.push(q); for (let i = 0; i < m; i++) c.push(r.r, r.g, r.b);
  }
  const ula = a => { const b = new Float32Array(a.reduce((s, q) => s + q.length, 0)); let i = 0; for (const q of a) { b.set(q, i); i += q.length; } return b; }, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(ula(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(ula(n), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3)); g.setAttribute('joy', new THREE.BufferAttribute(ula(j), 3)); return birlashtir(g);
}
export const bor = q => new THREE.MeshLambertMaterial({ vertexColors: true, ...q });

// ── Sirt rasmlari: qizil — g'isht, yashil — loy suvoq, ko'k — dog'lar, shaffoflik — yog'och tolasi ──
let sirtR, koshR;
function sirtRasm() {
  const N = 512, D = new Uint8Array(N * N * 4), h = (i, j, s) => { const q = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return q - Math.floor(q); };
  const to = (u, v, k, l, s) => { u *= k; v *= l; const i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const H = (x, y) => h(x % k, y % l, s); return (H(i, j) * (1 - a) + H(i + 1, j) * a) * (1 - b) + (H(i, j + 1) * (1 - a) + H(i + 1, j + 1) * a) * b; };
  const [c, g] = kanvas(N, N); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N); let s = 7; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647;                    // yoriqlar, somon va mayda toshlar
  for (let i = 0; i < 3000; i++) { const k = i % 2 ? 210 : 60; g.strokeStyle = `rgba(${k},${k},${k},.35)`; g.lineWidth = .7 + rn(); const x = rn() * N, y = rn() * N, a = rn() * 6.3, l = 2 + rn() * 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  for (let i = 0; i < 46; i++) { let x = rn() * N, y = rn() * N, a = rn() * 6.3; g.strokeStyle = 'rgba(15,15,15,.5)'; g.lineWidth = .8 + rn() * 1.1; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (rn() - .5) * 1.5; x += Math.cos(a) * 9; y += Math.sin(a) * 9; g.lineTo(x, y); } g.stroke(); }
  const L = g.getImageData(0, 0, N, N).data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4, u = x / N, v = y / N, q = Math.floor(v * 16), e = u * 6 + (q % 2) * .5, bx = Math.floor(e) % 6, fx = e % 1, fy = v * 16 % 1, w = to(u, v, 64, 64, 3) * .12, chok = Math.min(fx * 6, (1 - fx) * 6, fy * 2.6, (1 - fy) * 2.6);
    D[i] = 255 * Math.max(0, Math.min(1, chok < .32 + w ? .2 + w : .5 + h(bx, q, 5) * .32 + (to(u, v, 90, 90, 6) - .5) * .3));
    D[i + 1] = Math.max(0, Math.min(255, L[i] * .75 + 64 * to(u, v, 40, 40, 1))); D[i + 2] = 255 * (to(u, v, 4, 4, 1) * .46 + to(u, v, 9, 9, 2) * .28 + to(u, v, 21, 21, 3) * .16 + to(u, v, 55, 55, 4) * .1);
    const t = v * 5 % 1; D[i + 3] = 255 * Math.min(1, (t < .035 || t > .965 ? .15 : .42) + to(u, v, 5, 120, 8) * .4 + (to(u, v, 9, 60, 9) - .5) * .3);
  }
  const t = new THREE.DataTexture(D, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
function koshinRasm() {                                                             // sakkiz qirrali yulduzli koshin
  const N = 256, [c, g] = kanvas(N, N), yul = (x, y, R, r, n, f, b = 0) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = b + i * Math.PI / n, q = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = f; g.fill(); }; g.fillStyle = '#16407c'; g.fillRect(0, 0, N, N);
  for (const [x, y] of [[0, 0], [N, 0], [0, N], [N, N], [N / 2, N / 2]]) { yul(x, y, 88, 62, 8, '#e9e0c6'); yul(x, y, 80, 57, 8, '#1a8c96'); yul(x, y, 54, 34, 8, '#e9e0c6'); yul(x, y, 48, 30, 8, '#143a78'); yul(x, y, 22, 10, 8, '#d9a93c', .39); } for (const [x, y] of [[N / 2, 0], [0, N / 2], [N, N / 2], [N / 2, N]]) { yul(x, y, 34, 24, 4, '#e9e0c6'); yul(x, y, 26, 18, 4, '#2aa7a4'); yul(x, y, 10, 6, 4, '#d9a93c'); }
  g.strokeStyle = '#0a1c3a55'; g.lineWidth = 1; for (let i = 0; i <= N; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, N); g.moveTo(0, i); g.lineTo(N, i); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// Bino materiali: loy, g'isht, yog'och, koshin va kigiz bitta materialda
export function bino(q = {}) {
  sirtR ??= sirtRasm(); koshR ??= koshinRasm(); const m = bor(q); m.onBeforeCompile = s => {
    s.uniforms.sirt = { value: sirtR }; s.uniforms.kosh = { value: koshR }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 joy; varying vec3 vJ; varying float vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvJ = joy; vB = (modelMatrix * vec4(position, 1.)).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vJ; varying float vB; uniform sampler2D sirt, kosh;').replace('#include <color_fragment>', `#include <color_fragment>
    vec4 a = texture2D(sirt, vJ.xy * .5), b = texture2D(sirt, vJ.xy * .06 + .31); float k = 1.;
    if (vJ.z < .5) k = .72 + b.b * .3 + a.g * .25;
    else if (vJ.z < 1.5) { float oq = texture2D(sirt, vec2(vJ.x * .31, vJ.y * .035)).b, uz = smoothstep(.55, .62, b.b * .8 + a.b * .3), qat = smoothstep(.0, .05, abs(fract(vJ.y * .95 + b.g * .12) - .5) - .012); k = mix((.42 + a.g * .85) * (.8 + .2 * qat), .28 + a.r * .95, uz) * (.62 + b.b * .5) * (.72 + oq * .52); }
    else if (vJ.z < 2.5) k = (.32 + a.r * .95) * (.7 + b.b * .55);
    else if (vJ.z < 3.5) k = .3 + texture2D(sirt, vJ.xy * vec2(.35, .7)).a * 1.25;
    else if (vJ.z < 4.5) { diffuseColor.rgb *= texture2D(kosh, vJ.xy * .55).rgb * 1.5; k = .7 + b.b * .3 + a.g * .15; }
    else k = .62 + b.b * .36 + a.g * .34;
    diffuseColor.rgb *= k * (.62 + .38 * smoothstep(-.1, 1.3, vB));`);
  }; m.customProgramCacheKey = () => 'bino'; return m;
}

// ── Qurollar (old tomoni +x) ──
const PO = '#dfe5ea', YO = '#6f4a2c', TE = '#33241c', OL = '#d3a13a', TEM = '#5b6067';
function egri(nuqta, r, seg = 10, k = 5) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nuqta.map(a => V(...a))), seg, r, k); }
function tig() {                                                                    // egri qilich tig'i
  const N = 9, p = [], ix = []; for (let i = 0; i <= N; i++) { const t = i / N, x = .1 + t * .98, y = t * t * .2, w = .042 * (1 - Math.pow(t, 5)) + .004; p.push(x, y + w, 0, x - .02 * t, y, .011, x, y - w, 0, x - .02 * t, y, -.011); if (i < N) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; ix.push(a, b, a + 4, b, b + 4, a + 4); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const n = g.toNonIndexed(); n.computeVertexNormals(); return n;
}
export const QUROLLAR = {
  qilich: yig([[tig(), PO], [Q(.05, .2, .035), OL, .09], [Sf(.022, 5, 4), OL, .09, .1], [Sf(.022, 5, 4), OL, .09, -.1], [C(.02, .023, .17, 6), TE, 0, 0, 0, 0, 0, H2], [Sf(.032, 6, 5), OL, -.1, -.01]]),
  nayza: yig([[C(.02, .024, 2.5, 6), YO, .35, 0, 0, 0, 0, H2], [K(.055, .36, 4), PO, 1.8, 0, 0, 0, 0, -H2, 1, 1, .45], [C(.03, .036, .12, 6), OL, 1.58, 0, 0, 0, 0, H2], [K(.075, .24, 7), '#7e1a22', 1.44, -.03, 0, 0, 0, H2], [C(.03, .02, .1, 6), TEM, -.9, 0, 0, 0, 0, H2]]),
  kamon: yig([[egri([[-.13, .62, 0], [-.05, .56, 0], [-.1, .42, 0], [.03, .2, 0], [0, 0, 0], [.03, -.2, 0], [-.1, -.42, 0], [-.05, -.56, 0], [-.13, -.62, 0]], .017, 20, 5), YO], [C(.024, .024, .15, 6), TE], [C(.022, .022, .03, 6), OL, .02, .16], [C(.022, .022, .03, 6), OL, .02, -.16]]),
  qalqon: yig([[lat([[0, .13], [.05, .125], [.12, .085], [.26, .055], [.37, .01], [.4, -.012], [.39, -.03], [.2, .02], [0, .04]], 20), '#fff', 0, 0, 0, 0, 0, -H2], [new THREE.TorusGeometry(.39, .016, 5, 24), OL, 0, 0, 0, 0, H2], [lat([[0, .175], [.04, .16], [.085, .115], [.095, .1]], 12), OL, 0, 0, 0, 0, 0, -H2], ...[0, 1, 2, 3, 4, 5].map(i => [Sf(.03, 6, 4), OL, .06, Math.sin(i * T / 6) * .25, Math.cos(i * T / 6) * .25])]),
  plash: (() => { const g = new THREE.PlaneGeometry(1, 1, 8, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = .5 - p.getY(i), w = .2 + v * .17; p.setXYZ(i, -.17 + (1 - u * u) * -.05 - v * .17 + Math.cos(u * 9) * .028 * v, 1.42 - v * 1.0, u * w); } g.computeVertexNormals(); return yig([[g, '#fff']]); })(),
};
export const OQ = yig([[C(.011, .011, .9, 4), '#d9c29a', 0, 0, 0, 0, 0, H2], [K(.028, .11, 4), PO, .5, 0, 0, 0, 0, -H2], [Q(.15, .07, .006), '#f2ece0', -.38], [Q(.15, .006, .07), '#b8313a', -.38]]);

// ── O'tov ──
const zar = (geo, a, s) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + (shov(p.getX(i) * s + 9, p.getY(i) * s + p.getZ(i) * s * 1.3 + 9) - .5) * a; p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } geo.computeVertexNormals(); return geo; };
function belbog() {
  const [c, g] = kanvas(512, 64); g.fillStyle = '#7e1c28'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#c99a3e'; g.fillRect(0, 2, 512, 4); g.fillRect(0, 58, 512, 4);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = '#e8dcc0'; g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 32, 9); g.lineTo(x + 64, 32); g.lineTo(x + 32, 55); g.fill(); g.fillStyle = '#1f3b5e'; g.beginPath(); g.moveTo(x + 10, 32); g.lineTo(x + 32, 16); g.lineTo(x + 54, 32); g.lineTo(x + 32, 48); g.fill(); g.fillStyle = '#c99a3e'; g.fillRect(x + 26, 26, 12, 12); g.fillStyle = '#c99a3e'; for (const y of [15, 49]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }
  for (let i = 0; i < 512; i += 2) { g.fillStyle = `rgba(0,0,0,${i % 4 ? .12 : .02})`; g.fillRect(i, 0, 1, 64); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2; t.anisotropy = 4; return t;
}
let bel; const TUGR = ['#2c5f94', '#1d776f', '#b87a26'];
export function otov(i) {
  const g = new THREE.Group(), q = [], N = ['#d8ccb2', KIGIZ], A = ['#7a5330', YOGOCH], ip = '#8d6f4c'; q.push([zar(lat([[2.86, 0], [2.88, .5], [2.8, 1.2], [2.82, 1.95]], 30), .035, 1.6), N], [zar(lat([[2.94, 1.86], [2.9, 1.98], [2.62, 2.36], [2.1, 2.9], [1.45, 3.36], [.85, 3.62], [.5, 3.68]], 30), .03, 1.6), ['#c3b594', KIGIZ]], [lat([[.52, 3.62], [.6, 3.72], [.45, 3.86], [.05, 3.94]], 14), ['#5f3a22', YOGOCH]], [C(.72, .74, .06, 14), ['#4a3a2a', KIGIZ], .28, 3.86, 0, 0, 0, -.16]);
  for (const y of [.55, .95]) q.push([lat([[2.89, y], [2.91, y + .03], [2.88, y + .06]], 30), ip]);
  for (let k = 0; k < 16; k++) { const a = k * T / 16 + .2; q.push([C(.02, .02, 2.62, 4), ip, Math.cos(a) * 1.86, 2.8, Math.sin(a) * 1.86, 0, -a, .885]); }
  for (let k = 0; k < 12; k++) { const a = k * T / 12 + .13, r = 3.25; if (Math.abs(a - 4.71) < .5) continue; q.push([C(.03, .02, .4, 4), A, Math.cos(a) * r, .16, Math.sin(a) * r, 0, -a, -.3], [C(.012, .012, 1.72, 3), ip, Math.cos(a) * 3.06, 1.0, Math.sin(a) * 3.06, 0, -a, .24]); }
  q.push([Q(1.36, 1.95, .24), ['#5b371f', YOGOCH], 0, .95, -2.82]); for (const s of [-1, 1]) q.push([Q(.52, 1.66, .06), ['#8a5a33', YOGOCH], s * .28, .9, -2.95], [Q(.3, .5, .04), ['#a9713f', YOGOCH], s * .28, 1.28, -2.985], [Q(.3, .5, .04), ['#a9713f', YOGOCH], s * .28, .55, -2.985], [Sf(.035, 6, 4), OL, s * .08, .95, -3.0]); q.push([Q(1.6, .18, .36), ['#8a5a33', YOGOCH], 0, 1.95, -2.86], [C(.16, .16, 1.25, 8), ['#9b8a66', KIGIZ], 0, 2.12, -2.9, 0, 0, H2]);
  q.push([C(.05, .07, 5.2, 7), A, 3.1, 2.6, -2], [Sf(.12), OL, 3.1, 5.25, -2], [C(.09, .13, .16, 9), OL, 3.1, 5.05, -2], [lat([[.05, 0], [.17, -.16], [.2, -.5], [.13, -.85], [.02, -.95]], 9), '#2a201c', 3.1, 5, -2]);   // tug'
  const m = new THREE.Mesh(yig(q), bino({ side: 2 })), dev = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.9, .36, 30, 1, true), new THREE.MeshLambertMaterial({ map: bel ??= belbog() })), bay = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9, 6, 1), new THREE.MeshLambertMaterial({ color: TUGR[i], side: 2 })); bay.geometry.translate(.75, 0, 0); { const p = bay.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 4) * .1); bay.geometry.computeVertexNormals(); } bay.position.set(3.14, 4.2, -2); dev.position.y = 1.72; for (const o of [dev, m, bay]) { o.castShadow = o !== dev; g.add(o); } m.receiveShadow = true; g.userData = { bay, rang: [dev.material, m.material] }; return g;
}
const gildir = (q, x, y, z, r, b = 0, w = .12) => { const ax = Math.cos(b), az = Math.sin(b); q.push([new THREE.TorusGeometry(r, w * .55, 5, 20), ['#5e3f26', YOGOCH], x, y, z, 0, H2 - b], [C(.13 * r + .05, .13 * r + .05, w * 2.4, 8), TEM, x, y, z, 0, -b, H2]); for (let i = 0; i < 4; i++) q.push([Q(w * .6, r * 1.9, w * .75), ['#76512f', YOGOCH], x, y, z, i * Math.PI / 4, -b, 0]); return [ax, az]; };
export function qarorgoh() {                                      // gulxan, qozon, arava, qo'ra
  const q = [], A = ['#7a5330', YOGOCH]; for (const [x, z] of [[-8, 36], [8, 36]]) { for (let i = 0; i < 11; i++) q.push([zar(Sf(.24, 7, 5), .5, 5), ['#80776c', SILLIQ], x + Math.cos(i * T / 11) * 1.0, .08, z + Math.sin(i * T / 11) * 1.0, 0, i, 0, 1, .75, 1]); q.push([C(.8, .9, .06, 12), '#1a1512', x, .03, z]); for (let i = 0; i < 5; i++) q.push([C(.07, .09, 1.25, 6), ['#38241a', YOGOCH], x, .2, z, H2 - .15, i * .66]); }
  q.push([lat([[.02, -.42], [.35, -.36], [.58, -.14], [.62, .1], [.68, .14], [.6, .14], [.5, -.1], [.02, -.3]], 16), '#2a2623', 8, 1.15, 36], [C(.55, .55, .02, 14), '#8a5a2c', 8, 1.18, 36]); for (let i = 0; i < 3; i++) { const a = i * T / 3; q.push([C(.035, .045, 1.9, 5), TEM, 8 + Math.cos(a) * .72, .85, 36 + Math.sin(a) * .72, 0, -a, .16]); }
  for (const [x, z, b] of [[-26, 30, .4], [27, 31, -.5]]) { const ux = Math.cos(b), uz = -Math.sin(b); q.push([Q(2.8, .12, 1.5), A, x, .98, z, 0, b], [Q(2.8, .5, .07), A, x - uz * .74, 1.28, z + ux * .74, 0, b], [Q(2.8, .5, .07), A, x + uz * .74, 1.28, z - ux * .74, 0, b]); for (let i = 0; i < 7; i++) q.push([zar(Sf(.5, 8, 6), .4, 3), [i % 2 ? '#b89a63' : '#a4845a', KIGIZ], x + ux * (-1 + i * .33) + uz * (i % 2 ? .35 : -.35), 1.4 + (i % 3) * .14, z + uz * (-1 + i * .33) + ux * (i % 2 ? .35 : -.35), 0, i, 0, 1, .75, 1]); for (const s of [-1, 1]) { gildir(q, x - uz * s * .95, .86, z + ux * s * .95, .82, b + H2); q.push([C(.05, .06, 2.4, 5), A, x + ux * 2.4 - uz * s * .5, .82, z + uz * 2.4 + ux * s * .5, 0, b, H2 + .12]); } }
  for (let i = 0; i < 26; i++) { const x = -34 + i * 2.72, k = shov(i * 3.1, 2); q.push([C(.06, .09, 1.35 + k * .3, 5), A, x, .62, 45.5 + k * .2, k * .1, 0, k * .12 - .06], [C(.045, .05, 2.8, 5), A, x + 1.3, .95 + k * .08, 45.6, 0, 0, H2 + k * .06], [C(.04, .045, 2.8, 5), A, x + 1.3, .5 + k * .08, 45.6, 0, 0, H2 - k * .05]); }
  for (const [x, z] of [[-11.5, 38.5], [11, 39.5], [-22, 38], [23, 37]]) for (let i = 0; i < 3; i++) q.push([lat([[.02, -.42], [.26, -.4], [.33, 0], [.24, .32], [.13, .42], [.17, .5], [.08, .5]], 11), ['#a5673f', SILLIQ], x + i * .62, .42, z + (i % 2) * .5]);
  const m = new THREE.Mesh(yig(q), bino()); m.castShadow = m.receiveShadow = true; return m;
}

// ── Taran va manjaniq ──
export function taran() {
  const g = new THREE.Group(), q = [], Y = ['#7a5230', YOGOCH], Y2 = ['#58391f', YOGOCH], TR = ['#6e4a3a', KIGIZ];
  for (const x of [-1, 1]) { q.push([Q(.22, .24, 5.6), Y, x, .74, 0]); for (const z of [-1.9, 1.9]) gildir(q, x * 1.24, .64, z, .6, 0, .2); for (const z of [-2.4, 0, 2.4]) q.push([Q(.16, 2.5, .16), Y, x * .55, 1.85, z, 0, 0, x * .45], [Q(.1, 1.4, .1), Y2, x * .72, 1.35, z + .55, .7]); for (let i = 0; i < 8; i++) q.push([Q(.08, 2.3, .72), [i % 3 ? TR[0] : '#5d4334', KIGIZ], x * (.84 + (i % 2) * .03), 2.1, -2.5 + i * .715, 0, 0, x * .62]); q.push([C(.05, .05, 5.7, 6), Y, x * 1.45, 1.2, 0, H2]); }
  for (const z of [-2.4, 0, 2.4]) q.push([Q(2.2, .16, .16), Y, 0, .8, z]); for (const z of [-1.4, 1.4]) for (const x of [-.32, .32]) q.push([C(.025, .025, 1.5, 4), '#a58c62', x * .7, 2.1, z, 0, 0, -x * .6]);
  q.push([C(.13, .13, 5.9, 8), Y2, 0, 2.98, 0, H2]); const x = new THREE.Mesh(yig([[zar(C(.29, .33, 5.6, 12, 5), .12, 2), ['#6d4a2c', YOGOCH], 0, 0, 0, H2], [lat([[.36, .5], [.4, .1], [.36, -.2], [.2, -.45], [.03, -.62]], 10), TEM, 0, 0, -2.95, H2], ...[-2.3, -1.4, 0, 1.4, 2.4].map(z => [new THREE.TorusGeometry(.33, .035, 5, 14), TEM, 0, 0, z])]), bino()), m = new THREE.Mesh(yig(q), bino()); x.position.y = 1.35; m.castShadow = x.castShadow = m.receiveShadow = true; g.add(m, x); g.userData.xoda = x; return g;
}
export function manjaniq() {
  const g = new THREE.Group(), q = [], Y = ['#7a5230', YOGOCH]; for (const z of [-.8, .8]) { q.push([Q(3.5, .26, .24), Y, 0, .2, z], [Q(1.5, .14, .14), Y, 0, 1.3, z]); for (const s of [-1, 1]) q.push([Q(.2, 2.95, .18), Y, s * .7, 1.5, z, 0, 0, s * .48]); } for (const x of [-1.3, 0, 1.3]) q.push([Q(.2, .2, 2), Y, x, .2, 0]); q.push([C(.09, .09, 2, 8), TEM, 0, 2.75, 0, H2]);
  const m = new THREE.Mesh(yig(q), bino()), e = new THREE.Mesh(yig([[C(.09, .15, 4.6, 8), ['#58391f', YOGOCH], .9, 0, 0, 0, 0, -H2], [Q(1, .95, .95), ['#6b4a2c', YOGOCH], -1.4, -.35], [zar(Sf(.55, 8, 6), .4, 3), '#7d746a', -1.4, .15, 0, 0, 0, 0, .9, .5, .9], [lat([[.02, -.1], [.25, -.02], [.36, .16], [.3, .16], [.02, 0]], 10), '#3b3029', 3.1, .1], ...[-.3, .3, 1.5, 2.6].map(x => [new THREE.TorusGeometry(.14, .03, 4, 10), '#a58c62', x, 0, 0, 0, H2])]), bino()); e.position.y = 2.75; e.rotation.z = -.55; m.castShadow = e.castShadow = true; g.add(m, e); g.userData.yelka = e; return g;
}

// ── Qal'a ──
// Yemirilgan paxsa devor: tepaga qarab torayadi, sirti notekis
function devorQ(w, h, d, tepa = .74, kuch = .34) { const g = Q(w, h, d, Math.round(w / 1.1), 7, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / h + .5, x = p.getX(i), z = p.getZ(i), n = shov(x * .55 + 50, y * 4 + (z > 0 ? 0 : 30), 1) * .65 + shov(x * 1.7 + 50, y * 11, 2) * .35; p.setZ(i, z * (1 + (tepa - 1) * y) + Math.sign(z) * ((n - .5) * kuch + Math.max(0, .16 - y) * 1.1)); } g.computeVertexNormals(); return g; }
const kung = (() => { const s = new THREE.Shape(); s.moveTo(-.46, -.1); s.lineTo(.46, -.1); s.lineTo(.44, .62); s.quadraticCurveTo(.34, 1.0, 0, 1.2); s.quadraticCurveTo(-.34, 1.0, -.44, .62); const o = new THREE.Path(); o.moveTo(-.06, .25); o.lineTo(-.06, .62); o.lineTo(.06, .62); o.lineTo(.06, .25); s.holes.push(o); const g = new THREE.ExtrudeGeometry(s, { depth: .42, bevelEnabled: false, curveSegments: 3 }); g.translate(0, 0, -.21); return g; })();
function kungura(q, x0, x1, y, z, rang, bur) { const n = Math.round(Math.abs(x1 - x0) / 1.18); for (let i = 0; i <= n; i++) { const a = x0 + (x1 - x0) * i / n, k = shov(a * 2.3 + 60, z + 60, 4); q.push([kung, [rang, PAXSA], bur ? z : a, y - .02, bur ? a : z, 0, bur ? H2 : 0, (k - .5) * .07, 1, .84 + k * .26, 1]); } }
function burj(q, x, z, r, h, rang, bez, chiz) {
  const n = []; for (let i = 0; i <= 8; i++) { const y = i / 8; n.push([r * (1.16 - .36 * Math.pow(y, .75)), h * y]); } q.push([zar(lat(n, 22), .06, 1.1), [rang, PAXSA], x, 0, z], [C(r * .8, r * .8, .1, 16), [rang, PAXSA], x, h - .06, z]);
  const m = Math.max(8, Math.round(r * 5)); for (let i = 0; i < m; i++) { const a = i * T / m, s = Math.min(1, r * .8 * T / m / 1.08); q.push([kung, [rang, PAXSA], x + Math.cos(a) * r * .76, h - .05, z + Math.sin(a) * r * .76, 0, H2 - a, 0, s, .95, 1]); }
  if (chiz) { const y = h - 1.15, R = r * (1.16 - .36 * Math.pow(y / h, .75)) + .05; q.push([C(R - .03, R + .02, .62, 22, 1, true), ['#fff', KOSHIN], x, y, z]); for (const s of [-.37, .37]) q.push([lat([[R - .02, s - .05], [R + .06, s], [R - .02, s + .05]], 22), [bez, GISHT], x, y, z]); } else for (let i = 0; i < 9; i++) { const a = i * T / 9; q.push([Q(.16, .7, .12), '#2a1d15', x + Math.cos(a) * r * .9, h - 1.7, z + Math.sin(a) * r * .9, 0, H2 - a]); }
}
const RAVOQ = (w, h, k = 6) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(-w, h * .56); s.quadraticCurveTo(-w * .9, h * .83, 0, h); s.quadraticCurveTo(w * .9, h * .83, w, h * .56); s.lineTo(w, 0); return new THREE.ShapeGeometry(s, k); };
function hoshiya(w, h, e) { const s = new THREE.Shape(); s.moveTo(-w - e, 0); s.lineTo(-w - e, h + e * 1.6); s.lineTo(w + e, h + e * 1.6); s.lineTo(w + e, 0); s.lineTo(w, 0); s.lineTo(w, h * .56); s.quadraticCurveTo(w * .9, h * .83, 0, h); s.quadraticCurveTo(-w * .9, h * .83, -w, h * .56); s.lineTo(-w, 0); return s; }
const KO = {
  ayoz: { d: '#b0936c', t: '#9b7f5b', y: '#bfa27a', bez: '#8d7150' }, tuproq: { d: '#a88a62', t: '#947650', y: '#d8c9aa', bez: '#dccaa6' },
  ichan: { d: '#b0906a', t: '#9a7b58', y: '#bc9e78', bez: '#c4a57e', koshin: true }, ark: { d: '#a68768', t: '#92755a', y: '#b39474', bez: '#bd9f7c', koshin: true },
};
export function qala(nom) {
  const k = KO[nom], f = [], q = [], Z = DEVOR.z, H = DEVOR.bal, guruh = new THREE.Group(), D = [k.d, PAXSA], Tq = [k.t, PAXSA], Y = [k.y, PAXSA], G = [k.d, GISHT], A = ['#6b4527', YOGOCH], KS = ['#fff', KOSHIN], QO = '#1d130d', yog = (x, y, z, r, b = 0) => q.push([lat([[.02, 0], [r, .02], [r, .3], [.02, .3]], 6), A, x, y, z, 0, b]);
  const mash = [];
  for (const s of [-1, 1]) {
    f.push([devorQ(24.8, H, 4.7), D, s * 15.9, H / 2, Z]); kungura(f, s * 4.2, s * 27.4, H, Z + 1.45, k.y);
    for (let i = 0; i < 9; i++) {
      const x = s * (5.6 + i * 2.55); if (Math.abs(Math.abs(x) - 13.6) < 1.9 || Math.abs(x) > 26) continue;
      if (nom === 'tuproq') f.push([Q(.75, 5.2, .5), Y, x, 2.75, Z + 2.12, -.09], [Q(1.15, .3, .62), Y, x, 5.35, Z + 1.95, -.09]);
      else if (nom === 'ayoz') { f.push([zar(C(.42, .7, 4.6, 9, 4), .16, 1.3), Tq, x, 2.3, Z + 2.0, -.09]); f.push([Q(.14, .9, .3), QO, x + 1.27, 4.7, Z + 1.98, -.09]); }
      else f.push([zar(lat([[.86, 0], [.8, 1.5], [.7, 3.4], [.56, 5.1], [.4, 5.8], [.05, 6.0]], 11), .08, 1.4), Tq, x, 0, Z + 1.95, -.07]);
      if (i % 3 === 1) f.push([C(.06, .06, 1.1, 5), A, x + 1.2, 5.75, Z + 2.2, H2]);
    }
    burj(f, s * 4.7, Z + .5, 1.75, nom === 'ark' ? 11.4 : 9.6, k.d, k.bez, k.koshin); burj(f, s * 13.6, Z + 1, 1.9, 8.2, k.d, k.bez, k.koshin && nom === 'ichan'); burj(f, s * 28, Z, 2.7, 9.2, k.d, k.bez, false);
    f.push([new THREE.ExtrudeGeometry(hoshiya(.8, 2.5, .3), { depth: .5, bevelEnabled: false, curveSegments: 4 }), Y, s * 24, 0, Z + 2.25], [RAVOQ(.82, 2.5), ['#4a2f1c', YOGOCH], s * 24, 0, Z + 2.6]);
    q.push([devorQ(42, H, 3.6), D, s * 28, H / 2, Z - 22, 0, H2]); kungura(q, Z - 4, Z - 42, H, s * 27, k.y, true); burj(q, s * 28, Z - 44, 2.7, 9.2, k.d, k.bez, false);
    mash.push([s * 3.05, 4.4, Z + 3.0], [s * 13.6, 4.2, Z + 3.3], [s * 24, 3.9, Z + 3.0]); for (const m of mash.slice(-3)) f.push([C(.03, .045, .7, 5), TEM, m[0], m[1] - .4, m[2] - .12, .35], [C(.1, .05, .16, 7), TEM, m[0], m[1] - .06, m[2]]);
  }
  // Darvoza peshtoqi: nayzasimon ravoq
  const s = new THREE.Shape(); s.moveTo(-3.5, 0); s.lineTo(-3.5, 9); s.lineTo(3.5, 9); s.lineTo(3.5, 0); s.lineTo(2.6, 0); s.lineTo(2.6, 3.5); s.quadraticCurveTo(2.4, 5.2, 0, 6.3); s.quadraticCurveTo(-2.4, 5.2, -2.6, 3.5); s.lineTo(-2.6, 0); f.push([new THREE.ExtrudeGeometry(s, { depth: 4.6, bevelEnabled: false, curveSegments: 8 }), k.koshin ? G : D, 0, 0, Z - 2.1]);
  const h = new THREE.Shape(); h.moveTo(-2.95, 0); h.lineTo(-2.95, 3.6); h.quadraticCurveTo(-2.7, 5.5, 0, 6.75); h.quadraticCurveTo(2.7, 5.5, 2.95, 3.6); h.lineTo(2.95, 0); h.lineTo(2.6, 0); h.lineTo(2.6, 3.5); h.quadraticCurveTo(2.4, 5.2, 0, 6.3); h.quadraticCurveTo(-2.4, 5.2, -2.6, 3.5); h.lineTo(-2.6, 0); f.push([new THREE.ExtrudeGeometry(h, { depth: .18, bevelEnabled: false, curveSegments: 8 }), [k.bez, GISHT], 0, 0, Z + 2.5]);
  if (k.koshin) f.push([Q(6.4, .9, .12), KS, 0, 8.2, Z + 2.55], [Q(6.7, .12, .22), G, 0, 8.72, Z + 2.55], [Q(6.7, .12, .22), G, 0, 7.68, Z + 2.55]); else for (let i = 0; i < 6; i++) f.push([RAVOQ(.3, 1.1, 3), QO, -2.5 + i, 7.3, Z + 2.53]);
  if (nom === 'ark') { for (let i = 0; i < 5; i++) f.push([C(.09, .11, 2.2, 7), A, -2.8 + i * 1.4, 10.1, Z + 2.1]); f.push([Q(7.4, .2, 5), A, 0, 11.25, Z + .2], [Q(7.8, .16, 5.4), Tq, 0, 11.42, Z + .2], [Q(6.4, .1, .1), A, 0, 9.75, Z + 2.2], [Q(6.4, 2.2, .3), ['#cbb08a', PAXSA], 0, 10.1, Z - .6]); for (let i = 0; i < 9; i++) f.push([C(.06, .06, 5.3, 5), A, -3.2 + i * .8, 11.1, Z + .3, H2]); } else kungura(f, -3, 3, 9, Z + 1.6, k.y);
  // Ichkari: hovlilar
  q.push([devorQ(56, H, 3.6), D, 0, H / 2, Z - 44]); kungura(q, -26, 26, H, Z - 43, k.y);
  for (const x of [-15, -6, 6, 15]) { const m = [x, 4, Z - 41.7]; mash.push(m); q.push([C(.03, .045, .7, 5), TEM, x, 3.6, Z - 41.8, .35], [C(.1, .05, .16, 7), TEM, x, 3.94, Z - 41.7]); }
  UYLAR.forEach(([x, z], i) => {
    const e = Math.sign(x), R = i % 2 ? Y : D; q.push([devorQ(5.1, 3.5, 4.5, .93, .14), R, x, 1.75, z], [Q(4.3, .1, 3.8), Tq, x, 3.42, z], [RAVOQ(.62, 2.1, 4), ['#5a3820', YOGOCH], x - e, 0, z + 2.32], [Q(1.5, .16, .3), A, x - e, 2.2, z + 2.24], [Q(.85, .7, .2), A, x + e * 1.2, 2.0, z + 2.18], [Q(.65, .5, .24), QO, x + e * 1.2, 2.0, z + 2.19]); for (let j = 0; j < 7; j++) q.push([C(.07, .07, .7, 5), A, x - 2.1 + j * .7, 3.05, z + 2.35, H2]);
    for (const s of [-1, 1]) q.push([C(.07, .09, 2.5, 6), A, x + s * 2, 1.25, z + 4]); q.push([Q(4.8, .12, .14), A, x, 2.55, z + 4]); for (let j = 0; j < 8; j++) q.push([C(.04, .04, 2.2, 4), ['#8a6a44', YOGOCH], x - 2.2 + j * .63, 2.66, z + 3.2, H2]); for (let j = 0; j < 3; j++) q.push([lat([[.02, -.42], [.26, -.4], [.33, 0], [.24, .32], [.13, .42], [.17, .5], [.08, .5]], 9), '#a5673f', x + e * 2.9, .42, z - 1 + j * .7]);
  });
  // Saroy
  const zs = Z - 50, old = zs + 4.5; q.push([devorQ(24, 11, 9, .94, .2), D, 0, 5.5, zs], [Q(23, .1, 8.2), Tq, 0, 10.9, zs]); kungura(q, -11.4, 11.4, 11, old - .5, k.y);
  q.push([Q(8.4, 14, 1.6), k.koshin ? G : D, 0, 7, zs + 4.7], [RAVOQ(2.7, 8.2, 8), QO, 0, 0, zs + 5.52], [new THREE.ExtrudeGeometry(hoshiya(2.7, 8.2, .55), { depth: .22, bevelEnabled: false, curveSegments: 8 }), k.koshin ? KS : Y, 0, 0, zs + 5.42], [RAVOQ(1.1, 3.6), A, 0, 0, zs + 5.56]);
  for (const x of [-9.6, -6.4, 6.4, 9.6]) for (const y of [0, 5.6]) q.push([RAVOQ(1, 3.7, 5), y ? '#2a1c13' : ['#4a3020', YOGOCH], x, y + .5, old + .16], [new THREE.ExtrudeGeometry(hoshiya(1, 3.7, .24), { depth: .16, bevelEnabled: false, curveSegments: 5 }), k.koshin ? [k.bez, GISHT] : Y, x, y + .5, old + .08]);
  const gumbaz = (x, y, z, R) => { const n = []; for (let i = 0; i <= 12; i++) { const t = i / 12; n.push([Math.max(.02, R * (1.02 * Math.cos(t * H2) + .1 * Math.sin(t * Math.PI))), R * 1.28 * Math.pow(Math.sin(t * H2), .92)]); } const g = lat(n, 48), p = g.attributes.position; if (k.koshin) { for (let i = 0; i < p.count; i++) { const b = Math.atan2(p.getZ(i), p.getX(i)), w = 1 + Math.abs(Math.cos(b * 12)) * .045; p.setXYZ(i, p.getX(i) * w, p.getY(i), p.getZ(i) * w); } g.computeVertexNormals(); } q.push([C(R * .93, R * .93, R * .6, 24), k.koshin ? KS : D, x, y + R * .3, z], [g, k.koshin ? '#1f9a9c' : D, x, y + R * .6, z], [C(.03, .07, 1.2, 6), OL, x, y + R * 1.88 + .5, z], [Sf(.16), OL, x, y + R * 1.88 + .45, z]); };
  if (k.koshin) { gumbaz(0, 11, zs - 1, 4); gumbaz(-9, 11, zs, 2); gumbaz(9, 11, zs, 2); q.push([Q(8, 1.1, .16), KS, 0, 12.9, zs + 5.54], [Q(8.7, .2, 1.9), G, 0, 14.05, zs + 4.7]); } else { q.push([devorQ(9, 5, 7, .92, .2), D, 0, 13.5, zs - 1]); kungura(q, -4.1, 4.1, 16, zs + 2.1, k.y); }
  if (nom === 'ichan') {                                                            // Kaltaminor va Islomxo'ja minorasiga o'xshash minoralar
    const KR = ['#6fd0c8', '#c9a273', '#ffffff', '#c9a273', '#5fb7d8', '#c9a273', '#8fe0d0', '#c9a273', '#ffffff', '#c9a273']; let y = 0; const R = y => 4.5 - y * .075; KR.forEach((c, i) => { const h = i % 2 ? .7 : 2.7; q.push([C(R(y + h), R(y), h, 28), i % 2 ? [c, GISHT] : [c, KOSHIN], -21, y + h / 2, zs - 4]); y += h; }); let e = 0; const r = y => 1.75 - y * .032; for (let i = 0; i < 16; i++) { const h = i % 2 ? .55 : 2.6; q.push([C(r(e + h), r(e), h, 18), i % 2 ? ['#9fe0dc', KOSHIN] : ['#b98b5c', GISHT], 21, e + h / 2, zs - 3]); e += h; } q.push([lat([[r(e), 0], [1.35, .5], [1.5, .75], [1.5, .95]], 16), ['#c9a273', GISHT], 21, e, zs - 3], [C(.85, .95, 1.9, 12), QO, 21, e + 1.8, zs - 3], [lat([[1.25, 0], [1.1, .7], [.6, 1.3], [.05, 1.8]], 16), '#1f9a9c', 21, e + 2.7, zs - 3], [C(.03, .05, .9, 5), OL, 21, e + 4.8, zs - 3]); for (let i = 0; i < 8; i++) q.push([C(.08, .1, 1.9, 6), ['#c9a273', GISHT], 21 + Math.cos(i * T / 8) * 1.2, e + 1.8, zs - 3 + Math.sin(i * T / 8) * 1.2]);
  }
  if (nom === 'ark') { burj(q, -16, zs, 3.6, 15, k.d, k.bez, true); burj(q, 16, zs, 3.6, 15, k.d, k.bez, true); }
  const oldM = new THREE.Mesh(yig(f), bino({ transparent: true })), ich = new THREE.Mesh(yig(q), bino({ side: 2 })); for (const m of [oldM, ich]) { m.receiveShadow = true; guruh.add(m); }
  const e = []; for (const x of [-1.3, 1.3]) { for (let i = 0; i < 5; i++) e.push([Q(.49, 5.9, .3), [i % 2 ? '#7a5230' : '#6a4526', YOGOCH], x - 1 + i * .5, 2.95]); for (let j = 0; j < 4; j++) { e.push([Q(2.5, .2, .4), TEM, x, .8 + j * 1.45]); for (let i = 0; i < 6; i++) e.push([K(.08, .12, 6), OL, x - 1.05 + i * .42, .8 + j * 1.45, .24, H2]); } e.push([new THREE.TorusGeometry(.2, .035, 5, 12), OL, x * .25, 2.7, .27]); } e.push([Q(5.2, 5.9, .08), ['#4a2f1a', YOGOCH], 0, 2.95, -.12], [Q(.16, 5.9, .1), ['#58391f', YOGOCH], 0, 2.95, .14], [C(.17, .17, 4.6, 8), ['#58391f', YOGOCH], 0, 3.1, -.35, 0, 0, H2]);
  const eshik = new THREE.Mesh(yig(e), bino()); eshik.position.set(0, 0, Z + 1); eshik.castShadow = eshik.receiveShadow = true;
  const bay = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.3, 12, 1), new THREE.MeshLambertMaterial({ color: '#8f1c28', side: 2 })), dasta = new THREE.Mesh(yig([[C(.08, .12, 8, 8), A], [Sf(.2), OL, 0, 4.05]]), bino()), by = k.koshin ? 21 : 19.5; dasta.position.set(0, by, zs + 3); bay.position.set(2.05, by + 2.6, zs + 3); if (k.koshin) dasta.position.y = by - .5;
  guruh.add(eshik, dasta, bay);
  // Avval faqat chuqurlik chiziladi: to'silgan devorlar keyin bo'yalmaydi, video karta ishi ikki barobar kamayadi
  const xom = [oldM, ich].map(m => { const d = new THREE.Mesh(birlashtir(m.geometry, true), new THREE.MeshBasicMaterial({ colorWrite: false, fog: false, side: m.material.side })); d.renderOrder = -10; d.castShadow = true; guruh.add(d); return d; });
  guruh.userData = { old: oldM, oldXom: xom[0], ichXom: xom[1], eshik, bay, mash }; return guruh;
}
