// ───────────── MODELLAR: jangchi qismlari, o'tov, qal'a, taran, manjaniq ─────────────
import * as THREE from 'three';
import { DEVOR, UYLAR } from './mantiq.js';
const T = Math.PI * 2, C = (a, b, h, n = 10, ochiq = false) => new THREE.CylinderGeometry(a, b, h, n, 1, ochiq), Q = (x, y, z) => new THREE.BoxGeometry(x, y, z), Sf = (r, a = 10, b = 8) => new THREE.SphereGeometry(r, a, b);

// Ko'p bo'lakni bitta modelga yig'adi: [shakl, rang, x,y,z, rx,ry,rz, sx,sy,sz]. Shunda video kartaga yengil bo'ladi.
export function yig(qismlar) {
  const p = [], n = [], c = [], o = new THREE.Object3D(), r = new THREE.Color();
  for (const [geo, rang, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1] of qismlar) {
    o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(sx, sy, sz); o.updateMatrix(); const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(o.matrix); r.set(rang);
    p.push(g.attributes.position.array); n.push(g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(r.r, r.g, r.b);
  }
  const ula = a => { const b = new Float32Array(a.reduce((s, q) => s + q.length, 0)); let i = 0; for (const q of a) { b.set(q, i); i += q.length; } return b; }, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(ula(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(ula(n), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3)); return g;
}
export const bor = q => new THREE.MeshLambertMaterial({ vertexColors: true, ...q });

// ── Jangchi qismlari (old tomoni +x, bo'yi ~1.9). Oq joylar askar rangiga bo'yaladi ──
const TERI = '#c98e62', PO = '#cfd6dc', YO = '#7a5230', TE = '#3a2a20', OL = '#e0ad3c';
export const QISM = {
  tana: yig([[C(.2, .27, .55, 9), '#fff', 0, 1.15], [C(.27, .4, .5, 9), '#ddd', 0, .68], [C(.29, .29, .1, 9), OL, 0, .91], [Q(.05, .95, .08), '#eee', .27, .95, 0, 0, 0, .13]]),
  bosh: yig([[Sf(.2, 10, 8), TERI, 0, 1.62], [Q(.04, .05, .05), '#1a1310', .185, 1.65, .075], [Q(.04, .05, .05), '#1a1310', .185, 1.65, -.075], [Q(.05, .04, .2), TE, .195, 1.55], [C(.09, .02, .16, 6), TE, .13, 1.44, 0, 0, 0, .2]]),
  kalpoq: yig([[C(.05, .21, .26, 9), '#fff', 0, 1.87], [C(.24, .24, .11, 10), '#5a4030', 0, 1.74]]),
  dubulga: yig([[new THREE.ConeGeometry(.23, .36, 10), '#fff', 0, 1.93], [C(.235, .235, .08, 10), '#bbb', 0, 1.75], [C(.012, .012, .2, 4), '#fff', 0, 2.16], [C(.235, .27, .2, 10, true), '#8d949b', -.03, 1.6]]),
  oyoq: yig([[Q(.16, .42, .16), '#7b6a58', 0, -.21], [Q(.27, .14, .17), TE, .04, -.48]]),
  qol: yig([[C(.085, .1, .44, 6), '#fff', 0, -.2], [Sf(.085, 6, 5), TERI, 0, -.5]]),
  qilich: yig([[Q(.62, .07, .022), PO, .42], [Q(.4, .065, .022), PO, .87, .06, 0, 0, 0, .3], [Q(.05, .22, .07), OL, .1], [Q(.2, .05, .05), YO, 0]]),
  nayza: yig([[C(.028, .028, 2.9, 5), YO, .45, 0, 0, 0, 0, Math.PI / 2], [new THREE.ConeGeometry(.07, .36, 5), PO, 2.06, 0, 0, 0, 0, -Math.PI / 2], [C(.09, .03, .2, 6), '#b3202c', 1.74, 0, 0, 0, 0, Math.PI / 2]]),
  kamon: yig([[new THREE.TorusGeometry(.46, .03, 4, 10, 1.7), YO, -.2, 0, 0, 0, 0, -.85], [Q(.16, .04, .04), OL, .13, .4, 0, 0, 0, 1], [Q(.16, .04, .04), OL, .13, -.4, 0, 0, 0, -1], [Q(.012, .84, .012), '#efe6d0', .06]]),
  qalqon: yig([[C(.4, .4, .06, 12), '#fff', 0, 0, 0, 0, 0, Math.PI / 2], [C(.29, .29, .08, 12), '#d8c08a', .01, 0, 0, 0, 0, Math.PI / 2], [C(.21, .21, .1, 12), '#fff', .02, 0, 0, 0, 0, Math.PI / 2], [Sf(.1, 8, 6), OL, .07]]),
  plash: yig([[Q(.05, 1.15, .62), '#fff', -.33, .92, 0, 0, 0, -.16], [Q(.06, .1, .66), OL, -.43, .39, 0, 0, 0, -.16]]),
  ot: yig([[C(.36, .4, 1.35, 9), '#fff', 0, 1.15, 0, 0, 0, Math.PI / 2], [Sf(.4), '#fff', .66, 1.2], [Sf(.42), '#fff', -.66, 1.2], [C(.17, .3, .85, 8), '#fff', .98, 1.62, 0, 0, 0, -.65], [C(.12, .18, .55, 8), '#fff', 1.42, 1.86, 0, 0, 0, 1.15], [Q(.08, .7, .09), TE, .82, 1.8, 0, 0, 0, -.65], [C(.07, .02, .85, 5), TE, -1.12, .98, 0, 0, 0, -.25], [Q(.66, .12, .86), '#9b1b34', -.05, 1.55], [Q(.5, .5, .88), '#c79a3a', -.05, 1.3], [new THREE.ConeGeometry(.06, .16, 4), '#fff', 1.2, 2.12, .08], [new THREE.ConeGeometry(.06, .16, 4), '#fff', 1.2, 2.12, -.08]]),
  otoyoq: yig([[C(.12, .07, .85, 6), '#fff', 0, -.42], [Q(.17, .12, .15), TE, .02, -.86]]),
};
export const OQ = yig([[C(.018, .018, 1, 4), '#d9c29a', 0, 0, 0, 0, 0, Math.PI / 2], [new THREE.ConeGeometry(.05, .16, 4), PO, .56, 0, 0, 0, 0, -Math.PI / 2], [Q(.2, .1, .012), '#f2ece0', -.42], [Q(.2, .012, .1), '#c8313a', -.42]]);

// ── O'tov ──
function belbog() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#e9dfc8'; g.fillRect(0, 0, 512, 96); g.strokeStyle = '#c9b996'; for (let x = 0; x < 512; x += 16) { g.beginPath(); g.moveTo(x, 24); g.lineTo(x, 96); g.stroke(); }
  g.fillStyle = '#9b1b2c'; g.fillRect(0, 6, 512, 34); g.fillStyle = '#e8b44a'; g.fillRect(0, 3, 512, 4); g.fillRect(0, 39, 512, 4); for (let x = 0; x < 512; x += 32) { g.fillStyle = x % 64 ? '#f3e8cf' : '#1f3b6e'; g.beginPath(); g.moveTo(x, 23); g.lineTo(x + 16, 9); g.lineTo(x + 32, 23); g.lineTo(x + 16, 37); g.fill(); g.fillStyle = '#9b1b2c'; g.fillRect(x + 12, 19, 8, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2; return t;
}
let bel; const TUGR = ['#2f6fb0', '#1d8f86', '#d08a24'];
export function otov(i) {
  const g = new THREE.Group(), dev = new THREE.Mesh(C(2.75, 2.8, 1.9, 22, true), new THREE.MeshLambertMaterial({ map: bel ??= belbog() })), q = [], N = '#f1e9d6';
  const tom = new THREE.LatheGeometry([[2.86, 1.85], [2.8, 2.0], [2.35, 2.7], [1.6, 3.35], [.75, 3.72], [.5, 3.76]].map(a => new THREE.Vector2(...a)), 22); q.push([tom, N], [new THREE.TorusGeometry(.55, .09, 5, 16), '#7a3b22', 0, 3.8, 0, Math.PI / 2], [Q(1.1, .05, .06), '#7a3b22', 0, 3.84], [Q(.06, .05, 1.1), '#7a3b22', 0, 3.84]);
  for (let k = 0; k < 8; k++) { const a = k * T / 8 + .39; q.push([Q(.09, 1.95, .05), '#a3283a', Math.cos(a) * 2.05, 2.86, Math.sin(a) * 2.05, 0, -a + Math.PI / 2, 0, 1, 1, 1]); q[q.length - 1][5] = 0; q[q.length - 1][6] = -a; q[q.length - 1][7] = .93; }
  q.push([Q(1.3, 1.85, .2), '#8a4a24', 0, .92, -2.75], [Q(1.02, 1.6, .24), '#2f5d8a', 0, .88, -2.76], [Q(.07, 1.6, .27), '#e8b44a', 0, .88, -2.76], [Q(1.55, .2, .28), '#e8b44a', 0, 1.9, -2.74]);
  q.push([C(.06, .07, 5.2, 6), '#6b4527', 3.1, 2.6, -2], [Sf(.14), OL, 3.1, 5.3, -2], [C(.2, .06, .75, 7), '#2a201c', 3.1, 4.8, -2]);   // tug'
  const m = new THREE.Mesh(yig(q), bor({ side: 2 })), bay = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), new THREE.MeshLambertMaterial({ color: TUGR[i], side: 2 })); bay.position.set(3.9, 4.2, -2); dev.position.y = .95; for (const o of [dev, m, bay]) { o.castShadow = true; g.add(o); } g.userData = { bay, rang: [dev.material, m.material] }; return g;
}
export function qarorgoh() {                                      // gulxan, qozon, arava, qo'ra
  const q = []; for (const [x, z] of [[-8, 36], [8, 36]]) { for (let i = 0; i < 9; i++) q.push([Sf(.22, 6, 5), '#8b8178', x + Math.cos(i * T / 9) * .95, .1, z + Math.sin(i * T / 9) * .95]); for (let i = 0; i < 4; i++) q.push([C(.09, .1, 1.3, 6), '#4a2f1c', x, .2, z, Math.PI / 2, i * .8]); }
  q.push([Sf(.62, 12, 8), '#26221f', 8, 1, 36, 0, 0, 0, 1, .7, 1]); for (const s of [-1, 1]) q.push([C(.04, .04, 1.9, 5), '#3b3029', 8 + s * .75, .85, 36, 0, 0, s * .22]);
  for (const [x, z, b] of [[-26, 30, .4], [27, 31, -.5]]) { q.push([Q(2.6, .16, 1.5), '#8a5c34', x, .95, z, 0, b], [Q(2.2, .8, 1.2), '#c9ad74', x, 1.4, z, 0, b]); for (const s of [-1, 1]) q.push([C(.85, .85, .12, 14), '#6b4527', x - Math.sin(b) * s * .85, .85, z - Math.cos(b) * s * .85, Math.PI / 2, 0, b]); }
  for (let i = 0; i < 26; i++) { const x = -34 + i * 2.72; q.push([C(.07, .09, 1.3, 5), '#6b4527', x, .6, 45.5], [Q(2.8, .09, .07), '#8a5c34', x + 1.3, .9, 45.5]); }
  const m = new THREE.Mesh(yig(q), bor()); m.castShadow = m.receiveShadow = true; return m;
}

// ── Taran va manjaniq ──
export function taran() {
  const g = new THREE.Group(), q = [], Y = '#7d5431', Y2 = '#5e3d22'; for (const x of [-1, 1]) { q.push([Q(.2, .22, 5.6), Y, x, .7, 0]); for (const z of [-1.9, 1.9]) q.push([C(.62, .62, .2, 14), Y2, x * 1.2, .62, z, 0, 0, Math.PI / 2], [C(.14, .14, .26, 8), OL, x * 1.24, .62, z, 0, 0, Math.PI / 2]); for (const z of [-2.4, 0, 2.4]) q.push([Q(.16, 2.5, .16), Y, x * .55, 1.85, z, 0, 0, x * .45]); q.push([Q(.1, 2.3, 5.6), '#8f5a4a', x * .82, 2.1, 0, 0, 0, x * .62], [Q(.12, .12, 5.7), '#d9b26a', x * 1.45, 1.22, 0]); }
  q.push([Q(.2, .2, 5.8), Y2, 0, 2.95, 0]); const m = new THREE.Mesh(yig(q), bor()), x = new THREE.Mesh(yig([[C(.3, .3, 5.6, 10), '#6b4527', 0, 0, 0, Math.PI / 2], [new THREE.ConeGeometry(.42, .9, 8), '#5a6068', 0, 0, -3.1, -Math.PI / 2], [C(.36, .36, .2, 10), OL, 0, 0, -2.3, Math.PI / 2], [C(.36, .36, .2, 10), OL, 0, 0, 1.6, Math.PI / 2]]), bor()); x.position.y = 1.35; m.castShadow = x.castShadow = true; g.add(m, x); g.userData.xoda = x; return g;
}
export function manjaniq() {
  const g = new THREE.Group(), q = [], Y = '#7d5431'; for (const z of [-.8, .8]) { q.push([Q(3.4, .25, .22), Y, 0, .2, z]); for (const s of [-1, 1]) q.push([Q(.2, 2.9, .18), Y, s * .7, 1.5, z, 0, 0, s * .48]); } q.push([Q(.2, .2, 2), Y, 1.3, .2, 0], [Q(.2, .2, 2), Y, -1.3, .2, 0]);
  const m = new THREE.Mesh(yig(q), bor()), e = new THREE.Mesh(yig([[Q(4.6, .2, .2), '#5e3d22', .9], [Q(.95, .95, .95), '#8b8178', -1.4, -.3], [C(.35, .2, .22, 8), '#3b3029', 3.1, .15]]), bor()); e.position.y = 2.75; e.rotation.z = -.55; m.castShadow = e.castShadow = true; g.add(m, e); g.userData.yelka = e; return g;
}

// ── Qal'a ──
function devorQ(w, h, d, tepa = .74) { const g = Q(w, h, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setZ(i, p.getZ(i) * tepa); g.computeVertexNormals(); return g; }
function kungura(q, x0, x1, y, z, rang, bur) { const n = Math.round(Math.abs(x1 - x0) / 1.45); for (let i = 0; i <= n; i++) { const a = x0 + (x1 - x0) * i / n; q.push([Q(.85, .75, .5), rang, bur ? z : a, y + .37, bur ? a : z, 0, bur ? Math.PI / 2 : 0], [Q(.5, .4, .5), rang, bur ? z : a, y + .9, bur ? a : z, 0, bur ? Math.PI / 2 : 0]); } }
function burj(q, x, z, r, h, rang, bez, chiz) { q.push([C(r * .8, r * 1.12, h, 14), rang, x, h / 2, z]); for (let i = 0; i < 9; i++) { const a = i * T / 9; q.push([Q(.6, .85, .45), rang, x + Math.cos(a) * r * .74, h + .35, z + Math.sin(a) * r * .74, 0, -a + Math.PI / 2]); } if (chiz) q.push([C(r * .85, r * .87, .55, 14), bez, x, h - .9, z], [C(r * .88, r * .89, .14, 14), '#f1e6cc', x, h - 1.4, z]); }
const KO = {
  ayoz: { d: '#c99c69', t: '#b98a59', y: '#dcb482', bez: '#a87443' }, tuproq: { d: '#c08f5f', t: '#ae7d50', y: '#efe2c6', bez: '#efe2c6' },
  ichan: { d: '#c49467', t: '#b48458', y: '#d4a878', bez: '#1fa5a5', koshin: true }, ark: { d: '#b98a62', t: '#a87a55', y: '#cb9d74', bez: '#2a6fb5', koshin: true },
};
export function qala(nom) {
  const k = KO[nom], f = [], q = [], Z = DEVOR.z, H = DEVOR.bal, guruh = new THREE.Group();
  for (const s of [-1, 1]) {
    f.push([devorQ(24.8, H, 4.7), k.d, s * 15.9, H / 2, Z], [Q(24.8, .5, 5), k.t, s * 15.9, .25, Z], [Q(24.6, .16, .3), k.bez, s * 15.9, H - .55, Z + 1.88]); kungura(f, s * 4.2, s * 27.4, H, Z + 1.45, k.y);
    for (let i = 0; i < 9; i++) { const x = s * (5.6 + i * 2.55); if (Math.abs(Math.abs(x) - 13.6) < 1.9 || Math.abs(x) > 26) continue; f.push(nom === 'tuproq' ? [Q(.7, 5, .4), k.y, x, 2.7, Z + 2.2, -.14] : [C(.5, .72, 5.6, 8), k.t, x, 2.8, Z + 2.05, -.1]); }
    burj(f, s * 4.7, Z + .5, 1.75, 9.6, k.d, k.bez, true); burj(f, s * 13.6, Z + 1, 1.9, 8.2, k.d, k.bez, k.koshin); burj(f, s * 28, Z, 2.7, 9.2, k.d, k.bez, k.koshin);
    f.push([Q(2.1, 2.7, .3), k.t, s * 24, 1.35, Z + 2.55], [Q(1.6, 2.35, .3), '#33241a', s * 24, 1.17, Z + 2.64]);
    q.push([devorQ(42, H, 3.6), k.d, s * 28, H / 2, Z - 22, 0, Math.PI / 2]); kungura(q, Z - 4, Z - 42, H, s * 27, k.y, true); burj(q, s * 28, Z - 44, 2.7, 9.2, k.d, k.bez, k.koshin);
  }
  // Darvoza peshtoqi: nayzasimon ravoq
  const s = new THREE.Shape(); s.moveTo(-3.5, 0); s.lineTo(-3.5, 9); s.lineTo(3.5, 9); s.lineTo(3.5, 0); s.lineTo(2.6, 0); s.lineTo(2.6, 3.5); s.quadraticCurveTo(2.4, 5.2, 0, 6.3); s.quadraticCurveTo(-2.4, 5.2, -2.6, 3.5); s.lineTo(-2.6, 0); f.push([new THREE.ExtrudeGeometry(s, { depth: 4.6, bevelEnabled: false, curveSegments: 6 }), k.d, 0, 0, Z - 2.1]);
  f.push([Q(6.4, .5, .2), k.bez, 0, 8.4, Z + 2.55], [Q(.42, 7, .2), k.bez, -3.1, 4.6, Z + 2.55], [Q(.42, 7, .2), k.bez, 3.1, 4.6, Z + 2.55]); if (k.koshin) for (let i = 0; i < 9; i++) f.push([Q(.42, .42, .14), i % 2 ? '#f1e6cc' : '#1f3b82', -2.4 + i * .6, 7.4, Z + 2.56, 0, 0, .785]); kungura(f, -3, 3, 9, Z + 1.6, k.y);
  // Ichkari
  q.push([devorQ(56, H, 3.6), k.d, 0, H / 2, Z - 44]); kungura(q, -26, 26, H, Z - 43, k.y);
  UYLAR.forEach(([x, z], i) => { q.push([Q(5, 3.3, 4.4), i % 2 ? k.y : k.d, x, 1.65, z], [Q(5.3, .25, 4.7), k.t, x, 3.4, z], [Q(1.1, 2, .2), '#5e3d22', x - Math.sign(x) * 1, 1, z + 2.2], [Q(.8, .6, .15), '#33241a', x + Math.sign(x) * 1.2, 2, z + 2.2]); for (let j = 0; j < 6; j++) q.push([C(.07, .07, .5, 5), '#5e3d22', x - 2.1 + j * .84, 3.15, z + 2.4, Math.PI / 2]); });
  const zs = Z - 50; q.push([Q(24, 11, 9), k.d, 0, 5.5, zs], [Q(24.5, .5, 9.5), k.t, 0, 11, zs]); kungura(q, -11.6, 11.6, 11.2, zs + 4.5, k.y);
  const r = new THREE.Shape(); r.moveTo(-2.6, 0); r.lineTo(-2.6, 3.6); r.quadraticCurveTo(-2.3, 5.4, 0, 6.4); r.quadraticCurveTo(2.3, 5.4, 2.6, 3.6); r.lineTo(2.6, 0); const rg = new THREE.ShapeGeometry(r, 6); q.push([Q(8.4, 14, 1.4), k.y, 0, 7, zs + 4.8], [rg, '#33241a', 0, 6.7, zs + 5.53]); for (const x of [-8.6, -5.6, 5.6, 8.6]) q.push([rg, '#4a3424', x, 7.2, zs + 4.56, 0, 0, 0, .38, .45, 1]);
  const gumbaz = (x, y, z, R) => q.push([C(R * .92, R * .92, R * .6, 16), k.bez, x, y + R * .3, z], [new THREE.SphereGeometry(R, 18, 10, 0, T, 0, T / 4), k.koshin ? '#25b0ad' : k.t, x, y + R * .6, z, 0, 0, 0, 1, 1.12, 1], [C(.05, .1, 1.1, 5), OL, x, y + R * 1.72 + .5, z]);
  if (k.koshin) { gumbaz(0, 11.2, zs - 1, 4); gumbaz(-9, 11.2, zs, 2); gumbaz(9, 11.2, zs, 2); q.push([Q(8, .5, .2), k.bez, 0, 13.4, zs + 5.55]); } else { q.push([Q(9, 5, 7), k.d, 0, 13.5, zs - 1]); kungura(q, -4.2, 4.2, 16, zs + 2.3, k.y); }
  if (nom === 'ichan') { const kos = ['#1fa5a5', '#f1e6cc', '#2a6fb5', '#1fa5a5', '#c49467', '#2a6fb5', '#1fa5a5', '#f1e6cc']; kos.forEach((c, i) => q.push([C(4.4 - i * .16 - .16, 4.4 - i * .16, i % 2 ? 1 : 2.4, 20), c, -21, 6 + i * 1.72, zs - 4])); for (let i = 0; i < 11; i++) q.push([C(1.5 - i * .06 - .06, 1.5 - i * .06, 2, 12), i % 2 ? '#1fa5a5' : '#c49467', 21, 6 + i * 2, zs - 3]); q.push([C(1.4, 1, 1.6, 12), '#d4a878', 21, 28.5, zs - 3], [new THREE.ConeGeometry(1, 1.5, 12), '#25b0ad', 21, 30, zs - 3]); }
  if (nom === 'ark') { burj(q, -16, zs, 3.6, 15, k.d, k.bez, true); burj(q, 16, zs, 3.6, 15, k.d, k.bez, true); }
  const old = new THREE.Mesh(yig(f), bor({ transparent: true })), ich = new THREE.Mesh(yig(q), bor({ side: 2 })); for (const m of [old, ich]) { m.castShadow = m.receiveShadow = true; guruh.add(m); }
  const e = []; for (const x of [-1.3, 1.3]) { e.push([Q(2.5, 5.9, .35), '#6b4527', x, 2.95]); for (let j = 0; j < 4; j++) { e.push([Q(2.5, .2, .42), '#4b4f55', x, .8 + j * 1.45]); for (let i = 0; i < 4; i++) e.push([Sf(.09, 5, 4), OL, x - .9 + i * .6, .8 + j * 1.45, .22]); } }
  const eshik = new THREE.Mesh(yig(e), bor()); eshik.position.set(0, 0, Z + 1); eshik.castShadow = true;
  const bay = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.3, 8, 1), new THREE.MeshLambertMaterial({ color: '#a81e2e', side: 2 })), dasta = new THREE.Mesh(C(.09, .12, 8, 6), new THREE.MeshLambertMaterial({ color: '#6b4527' })), by = k.koshin ? 20.5 : 19.5; dasta.position.set(0, by, zs + 3); bay.position.set(2.05, by + 2.6, zs + 3);
  guruh.add(eshik, dasta, bay); guruh.userData = { old, eshik, bay }; return guruh;
}
