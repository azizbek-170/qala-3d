// ───────────── KO'RINISH: jang holatini 3D da chizadi ─────────────
import * as THREE from 'three';
import { QISM, OQ, bor, manjaniq, yig } from './modellar.js';
import * as Sah from './sahna.js';
import { DEVOR, OTOVLAR } from './mantiq.js';
const { sahna, kamera } = Sah, yozuv = document.getElementById('yozuvlar');

// ── Jangchilar: har qism bitta InstancedMesh, yuz kishi ham o'n besh chizishda chiqadi ──
const ENG = 110, qm = {}; for (const [k, g] of Object.entries(QISM)) { const n = k === 'oyoq' || k === 'qol' ? ENG * 2 : k === 'otoyoq' ? 80 : ENG, m = new THREE.InstancedMesh(g, bor(), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.castShadow = true; m.frustumCulled = false; m.setColorAt(0, new THREE.Color('#fff')); m.count = 0; sahna.add(m); qm[k] = { m, n: 0, max: n }; }
const e = new THREE.Euler(), qt = new THREE.Quaternion(), v = new THREE.Vector3(), bir = new THREE.Vector3(1, 1, 1), a1 = new THREE.Matrix4(), a2 = new THREE.Matrix4(), oq = new THREE.Color('#fff'), c = new THREE.Color();
const mat = (M, x, y, z, rx = 0, ry = 0, rz = 0, s) => M.compose(v.set(x, y, z), qt.setFromEuler(e.set(rx, ry, rz)), s ?? bir);
function qoy(k, asos, x, y, z, rx, ry, rz, rang, oqar = 0) { const q = qm[k]; if (q.n >= q.max) return; a1.multiplyMatrices(asos, mat(a2, x, y, z, rx, ry, rz)); q.m.setMatrixAt(q.n, a1); c.set(rang); if (oqar) c.lerp(oq, oqar).multiplyScalar(1 + oqar); q.m.setColorAt(q.n++, c); }
const RANG = [{ qilich: '#2f6fb0', nayza: '#1d8f86', kamon: '#5a7fa8', qahramon: ['#f0e4c8', '#8fd0c4'] }, { qilich: '#b3262f', nayza: '#8e2f4a', kamon: '#c25a2a', devor: '#c25a2a', ot: '#9a2230', bek: '#3a1420' }], BIR = ['#2356a0', '#1d8f86'];
const asos = new THREE.Matrix4(), ota = new THREE.Matrix4(), sc = new THREE.Vector3();
function odamChiz(u, t, yiq = 0) {
  const qah = u.tur === 'qahramon', bek = u.tur === 'bek', ot = u.tur === 'ot', S = qah ? 1.22 : bek ? 1.5 : 1.05, r = qah ? RANG[0].qahramon[u.oyinchi] : RANG[u.tomon][u.tur], f = u.oq * .8, qur = qah ? ['qilich', 'nayza', 'kamon'][u.qurol] : bek ? 'qilich' : u.tur === 'devor' ? 'kamon' : ot ? 'nayza' : u.tur;
  const cho = yiq ? Math.max(0, yiq - 1.4) * .9 : 0, tik = Math.min(1, yiq * 3), tez = u.v, L = t * (4 + tez * 1.1) + u.id, qad = tez > .3 && !yiq ? Math.sin(L) * Math.min(.9, tez * .13) : 0, sak = Math.abs(qad) * .07;
  mat(asos, u.x, u.y - cho + sak, u.z, 0, -u.b, tik * 1.5 + (u.sakra > 0 || u.yugur > 0 ? -.45 : 0), sc.set(S, S, S)); if (ot) {
    qoy('ot', asos, 0, 0, 0, 0, 0, qad * .06, u.id % 2 ? '#7a4a2c' : '#3f2d24', f); for (const [x, z, q] of [[.62, .2, 1], [.62, -.2, -1], [-.62, .2, -1], [-.62, -.2, 1]]) qoy('otoyoq', asos, x, .95, z, 0, 0, qad * q * 1.2, u.id % 2 ? '#7a4a2c' : '#3f2d24', f); a2.makeTranslation(-.05, .95, 0); asos.multiply(a2);
  }
  const z = u.zarba, W = Math.sin(Math.min(1, 1 - z) * Math.PI) * (z > 0 ? 1 : 0), eg = qur === 'qilich' ? -W * .16 : -W * .1;
  for (const s of [-1, 1]) qoy('oyoq', asos, 0, .54, s * .13, 0, ot ? -s * .5 : 0, ot ? 1.1 : qad * s, '#fff', f);
  qoy('tana', asos, 0, 0, 0, 0, 0, eg, r, f); qoy('bosh', asos, 0, 0, 0, 0, 0, eg, '#fff', f); qoy(u.tomon || qah ? 'dubulga' : 'kalpoq', asos, 0, 0, 0, 0, 0, eg, bek || qah ? '#ffd25e' : u.tomon ? '#aab2ba' : '#fff', f); if (qah || bek) qoy('plash', asos, 0, 0, 0, 0, 0, eg - Math.min(.5, tez * .05), bek ? '#8e1020' : BIR[u.oyinchi], f);
  const elka = (s, ry, rz) => { a1.multiplyMatrices(asos, mat(a2, 0, 1.36, s * .29, 0, ry, rz)); ota.copy(a1); const q = qm.qol; if (q.n < q.max) { q.m.setMatrixAt(q.n, a1); c.set(r); if (f) c.lerp(oq, f).multiplyScalar(1 + f); q.m.setColorAt(q.n++, c); } };
  if (qur === 'qilich') {
    const yon = qah && u.zarbaN === 1 ? -1 : 1, kot = bek && u.kut > 0; if (kot) elka(1, 0, 2.9); else if (z > 0) elka(1, (1.5 - (1 - z) * 3.4) * -yon, 1.45 + W * .2); else elka(1, 0, .75 - qad * .5); qoy('qilich', ota, 0, -.52, 0, 0, 0, kot ? -.3 : z > 0 ? -1.45 : .25, '#fff');
    elka(-1, u.tosiq ? .5 : .2, u.tosiq ? 1.5 : .7 + qad * .4); if (!qah || u.qurol === 0) qoy('qalqon', asos, u.tosiq ? .62 : .42, u.tosiq ? 1.25 : 1.02, u.tosiq ? -.02 : -.36, 0, u.tosiq ? 0 : .35, 0, u.tomon ? '#8e1a24' : '#2356a0', f);
  } else if (qur === 'nayza') { const T = u.yugur > 0 ? .9 : W * 1.15; elka(1, 0, 1 + T * .5); qoy('nayza', asos, .15 + T, ot ? 1.2 : 1.08, .32, 0, -.05, qah || z > 0 || tez > .5 ? 0 : .5, '#fff'); elka(-1, -.5, 1.1 + T * .4); }
  else { const tor = u.tort || (u.tur !== 'qahramon' && z < .1 && u.nish ? .7 : 0); elka(-1, 0, 1.5); qoy('kamon', asos, .72, 1.34, -.25, 0, 0, 0, '#fff'); elka(1, .6 * tor, 1.35 + tor * .15); if (tor) { a1.multiplyMatrices(asos, mat(a2, .62 - tor * .32, 1.36, -.2)); oqQosh(a1); } }
}
// ── O'qlar ──
const oqm = new THREE.InstancedMesh(OQ, bor(), 200); oqm.frustumCulled = false; sahna.add(oqm); let on = 0; function oqQosh(M) { if (on < 200) oqm.setMatrixAt(on++, M); }
// ── Uchqun va chang ──
const UN = 420, uch = Array.from({ length: UN }, () => ({ u: 0 })); let ui = 0; const um = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.12), new THREE.MeshBasicMaterial(), UN); um.frustumCulled = false; for (let i = 0; i < UN; i++) um.setColorAt(i, oq); sahna.add(um);
function sach(x, y, z, n, rang, kuch = 5, k2 = {}) { c.set(rang); for (let i = 0; i < n; i++) { const b = Math.random() * 6.28, k = kuch * (.3 + Math.random() * .7); uch[ui] = { x, y, z, vx: Math.cos(b) * k, vy: k2.tepa ?? 1.5 + Math.random() * kuch * .7, vz: Math.sin(b) * k, u: k2.u ?? .35 + Math.random() * .4, g: k2.g ?? 14, s: k2.s ?? 1 }; um.setColorAt(ui, c); ui = (ui + 1) % UN; } um.instanceColor.needsUpdate = true; }
// ── Belgilar, qahramon halqasi, qilich izi, jon chiziqlari ──
const yass = g => g.rotateX(-Math.PI / 2), xavf = Array.from({ length: 8 }, () => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: .8, depthWrite: false }), d = new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: .25, depthWrite: false }); g.add(new THREE.Mesh(yass(new THREE.RingGeometry(.93, 1, 36)), m), new THREE.Mesh(yass(new THREE.CircleGeometry(1, 30)), d)); g.visible = false; sahna.add(g); return g; });
const toshlar = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.6), new THREE.MeshLambertMaterial({ color: '#7d746a' })); m.castShadow = true; m.visible = false; sahna.add(m); return m; });
const halqa = [0, 1].map(i => { const m = new THREE.Mesh(yass(new THREE.RingGeometry(.72, .86, 28)), new THREE.MeshBasicMaterial({ color: i ? '#5fe0cf' : '#ffe08a', transparent: true, opacity: .85, depthWrite: false })); sahna.add(m); return m; });
const iz = [0, 1].map(() => { const m = new THREE.Mesh(yass(new THREE.RingGeometry(1, 2.9, 22, 1, -1.2, 2.4)), new THREE.MeshBasicMaterial({ color: '#fff6dc', transparent: true, opacity: 0, depthWrite: false, side: 2 })); m.visible = false; sahna.add(m); return m; });
const plk = new THREE.PlaneGeometry(1, .13), chiz = ['#2a1512', '#fff'].map((r, i) => { const m = new THREE.InstancedMesh(plk, new THREE.MeshBasicMaterial({ color: r, depthTest: false, transparent: true }), 90); m.renderOrder = 5 + i; m.frustumCulled = false; m.setColorAt(0, oq); sahna.add(m); return m; });
const manj = new Map(), yiqilgan = [];
const mash = new THREE.Mesh(yig([[new THREE.SphereGeometry(.001), '#fff']]), bor()); mash.visible = false; sahna.add(mash);

function yoz(x, y, z, m, tur = '') { v.set(x, y, z).project(kamera); if (v.z > 1 || yozuv.childElementCount > 26) return; const s = document.createElement('span'); s.textContent = m; s.className = tur; s.style.left = Math.max(5, Math.min(95, (v.x + 1) * 50)) + '%'; s.style.top = Math.max(14, Math.min(88, (1 - v.y) * 50)) + '%'; yozuv.append(s); setTimeout(() => s.remove(), tur === 'zor' ? 1500 : 800); }
export function hodisa(G, h) {
  if (h.tur === 'tegdi') { sach(h.x, h.y, h.z, h.olti ? 7 : 3, h.dushman ? '#ffe6a8' : '#ff8a6a', 4.5); if (h.olti) yoz(h.x, h.y + 1.1, h.z, h.usta ? `${h.zarar}!` : h.zarar, h.usta ? 'usta' : ''); if (h.qahramon) { Sah.silkit(.35); yoz(h.x, h.y + 1.2, h.z, `−${h.zarar}`, 'yomon'); } }
  if (h.tur === 'tosildi') sach(h.x, h.y, h.z, 8, '#fff2b8', 6);
  if (h.tur === 'kesdi') Sah.silkit(.1 + h.n * .04);
  if (h.tur === 'yiqildi') { if (h.u.tur === 'manjaniq') { sach(h.x, 1.5, h.z, 40, '#7d5431', 8); yoz(h.x, 3, h.z, 'MANJANIQ SINDI', 'zor'); } else if (h.u.tur !== 'qahramon') yiqilgan.push({ u: h.u, v: 0 }); sach(h.x, .3, h.z, 8, '#d9c09a', 3); }
  if (h.tur === 'sakradi' || h.tur === 'hamla') sach(h.x, .2, h.z, 10, '#d9c09a', 3.5);
  if (h.tur === 'darvozaUrildi') { sach(0, 2, h.z, 24, '#a9794a', 6); Sah.silkit(.45); } if (h.tur === 'darvozaSindi') { sach(0, 2.5, h.z, 90, '#8a5c34', 11); Sah.silkit(1.3); yoz(0, 5, h.z, 'DARVOZA SINDI!', 'zor'); }
  if (h.tur === 'zilzila' || h.tur === 'toshTushdi') { sach(h.x, .3, h.z, 40, h.tur === 'zilzila' ? '#ffcf7a' : '#b9a78e', 9); Sah.silkit(.7); }
  if (h.tur === 'otovUrildi') sach(h.x, 2, h.z, 5, '#ff8a2a', 3); if (h.tur === 'otovYondi') { sach(h.x, 2, h.z, 60, '#ff8a2a', 8); yoz(h.x, 4, h.z, "O'TOV YONDI", 'yomon'); }
  if (h.tur === 'chaqirildi' || h.tur === 'qaytdi') sach(h.x, .5, h.z - 3, 16, '#bfe8ff', 4);
}
export function tozala() { yiqilgan.length = 0; for (const m of manj.values()) sahna.remove(m); manj.clear(); for (const q of uch) q.u = 0; for (const o of [...xavf, ...toshlar, ...iz]) o.visible = false; yozuv.replaceChildren(); Sah.qalaM.userData.eshik.userData.q = 0; }

const o = new THREE.Object3D(); let sindi = 0;
export function chizish(G, dt, t, holat) {
  Sah.kameraYur(G, dt, holat, t); for (const q of Object.values(qm)) q.n = 0; on = 0;
  for (const u of G.odamlar) if (u.tur === 'manjaniq') { let m = manj.get(u.id); if (!m) { m = manjaniq(); sahna.add(m); manj.set(u.id, m); m.userData.bor = u; } m.position.set(u.x, 0, u.z); m.rotation.y = -Math.PI / 2; m.userData.yelka.rotation.z = -.55 + u.zarba * 2.1; } else if (u.jon > 0) odamChiz(u, t); else { u.yv = Math.min(1.3, (u.yv ?? 0) + dt); odamChiz(u, t, u.yv); } for (const u of G.oyinchilar) if (u.jon > 0) u.yv = 0;
  for (const [i, m] of [...manj]) if (!(m.userData.bor.jon > 0)) { sahna.remove(m); manj.delete(i); }
  for (let i = yiqilgan.length - 1; i >= 0; i--) { const y = yiqilgan[i]; y.v += dt; y.u.v = 0; y.u.zarba = 0; y.u.oq = Math.max(0, y.u.oq - dt * 5); if (y.u.y > 0 && y.v > .15) { y.u.y = Math.max(0, y.u.y - 16 * dt); y.u.z += 3 * dt; } odamChiz(y.u, t, y.v); if (y.v > 2.6) yiqilgan.splice(i, 1); }
  for (const q of G.oqlar) { if (!q.turibdi) q.bb = [Math.atan2(q.vz, q.vx), Math.atan2(q.vy, Math.hypot(q.vx, q.vz))]; const b = q.bb ?? [0, -1]; oqQosh(mat(a1, q.x, q.y + (q.turibdi ? .3 : 0), q.z, 0, 0, 0).multiply(a2.makeRotationY(-b[0])).multiply(a2.makeRotationZ(b[1])).multiply(a2.makeScale(1.25, 1.6, 1.6))); }
  for (const q of Object.values(qm)) { q.m.count = q.n; q.m.instanceMatrix.needsUpdate = q.m.instanceColor.needsUpdate = true; } oqm.count = on; oqm.instanceMatrix.needsUpdate = true;
  // Taran, darvoza, bayroq, o'tovlar
  const T = Sah.taranM, D = Sah.qalaM.userData; T.visible = G.darvoza > 0; T.position.set(0, T.position.y = G.taran.yuryapti ? Math.sin(t * 16) * .03 : 0, G.taran.z); T.userData.xoda.position.z = G.taran.zarba > 0 ? -Math.sin(G.taran.zarba * Math.PI) * 1.1 : 0; if (G.taran.yuryapti && Math.random() < .3) sach(Math.random() < .5 ? -1.2 : 1.2, .1, G.taran.z + 2, 1, '#d9c09a', 1.5);
  sindi = G.darvoza > 0 ? 0 : Math.min(1, sindi + dt * 1.8); D.eshik.rotation.x = -sindi * sindi * 1.52; D.eshik.position.set(G.taran.zarba > .6 ? Math.sin(t * 90) * .06 : 0, sindi * .15, DEVOR.z + 1);
  D.bay.material.color.set(G.holat === 'galaba' ? '#2f7fd0' : '#a81e2e'); const p = D.bay.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(t * 5 - p.getX(i) * 1.5) * .16 * (p.getX(i) + 2)); p.needsUpdate = true;
  G.otovlar.forEach((q, i) => { const m = Sah.otovlar[i], k = q.jon / q.toliq; m.position.set(OTOVLAR[i][0], 0, OTOVLAR[i][1]); m.scale.y = q.jon > 0 ? 1 : .42; for (const r of m.userData.rang) r.color.setScalar(q.jon > 0 ? .45 + k * .55 : .16); m.userData.bay.visible = q.jon > 0; m.userData.bay.rotation.y = Math.sin(t * 3 + i) * .25; if (k < .75 && Math.random() < (q.jon > 0 ? .5 : .15)) sach(q.x + (Math.random() - .5) * 3.5, 1.5 + Math.random() * 1.5, q.z + (Math.random() - .5) * 3.5, 1, Math.random() < .6 ? '#ff8a2a' : '#5a4a44', .6, { tepa: 3, g: -2, u: .9, s: 1.8 }); });
  for (const x of [-8, 8]) if (Math.random() < .35) sach(x + (Math.random() - .5) * .5, .3, 36, 1, Math.random() < .5 ? '#ffb02a' : '#ff6a1a', .4, { tepa: 2, g: -1, u: .5, s: 1.3 });
  // Xavf doiralari va uchayotgan tosh
  xavf.forEach((m, i) => { const b = G.belgilar[i]; m.visible = !!b; if (b) { m.position.set(b.x, .07, b.z); m.scale.setScalar(b.r); m.children[1].scale.setScalar(Math.max(.02, 1 - b.v / b.max)); } }); const tb = G.belgilar.filter(b => b.tosh); toshlar.forEach((m, i) => { const b = tb[i]; m.visible = !!b; if (b) { const k = 1 - b.v / b.max; m.position.set(b.tosh.x + (b.x - b.tosh.x) * k, 3 + Math.sin(k * Math.PI) * 19 - 2.7 * k, b.tosh.z + (b.z - b.tosh.z) * k); m.rotation.set(t * 5, t * 3, 0); } });
  halqa.forEach((m, i) => { const p = G.oyinchilar[i]; m.visible = !!p && p.jon > 0 && holat !== 'menyu'; if (m.visible) { m.position.set(p.x, .05, p.z); m.material.opacity = p.daxl > 0 ? .4 + Math.sin(t * 20) * .4 : .85; } });
  iz.forEach((m, i) => { const p = G.oyinchilar[i]; m.visible = !!p && p.jon > 0 && p.qurol === 0 && p.zarba > .25; if (m.visible) { m.position.set(p.x, 1.35, p.z); m.rotation.y = -p.b + (p.zarbaN === 1 ? 1 : -1) * (p.zarba - .6) * 1.6; m.scale.setScalar(p.zarbaN === 2 ? 1.2 : 1); m.material.opacity = (p.zarba - .25) * .75; } });
  let n = 0; if (holat === 'oyin') for (const u of G.odamlar) if (u.jon > 0 && u.jon < u.toliq && u.tur !== 'bek' && n < 90) { const w = u.tur === 'qahramon' ? 1.5 : 1, k = u.jon / u.toliq, y = u.y + (u.tur === 'ot' ? 3.3 : u.tur === 'manjaniq' ? 4.2 : 2.5); o.quaternion.copy(kamera.quaternion); o.position.set(u.x, y, u.z); o.scale.set(w + .08, 1.5, 1); o.updateMatrix(); chiz[0].setMatrixAt(n, o.matrix); o.position.x -= w * (1 - k) / 2; o.scale.set(w * k, 1, 1); o.updateMatrix(); chiz[1].setMatrixAt(n, o.matrix); chiz[1].setColorAt(n++, c.set(u.tomon ? '#ff5a3a' : '#7fe07a')); } for (const m of chiz) { m.count = n; m.instanceMatrix.needsUpdate = true; } chiz[1].instanceColor.needsUpdate = true;
  o.quaternion.identity(); for (let i = 0; i < UN; i++) { const q = uch[i]; if (q.u > 0) { q.u -= dt; q.vy -= q.g * dt; q.x += q.vx * dt; q.y = Math.max(.05, q.y + q.vy * dt); q.z += q.vz * dt; o.position.set(q.x, q.y, q.z); o.scale.setScalar(Math.max(0, Math.min(1, q.u * 2.2)) * q.s); } else o.scale.setScalar(0); o.updateMatrix(); um.setMatrixAt(i, o.matrix); } um.instanceMatrix.needsUpdate = true;
  Sah.chizgich.render(sahna, kamera);
}
