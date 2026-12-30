// ───────────── O'YIN QOIDALARI (rasmsiz) ─────────────
// Xarita: janubda (+z) o'tovlar, shimolda (−z) qal'a. Devor z = −18 da, darvoza x = 0 da.
import { S, TUR, USTUN, QUROL, GURUH, QALALAR } from './sozlama.js';

export const DEVOR = { z: -18, old: -15.3, orqa: -20.7, bal: 6.6, darvoza: 2.5 };
export const OTOVLAR = [[-17, 35], [0, 40], [17, 35]];
export const UYLAR = [[-18, -31, 3.4], [18, -31, 3.4], [-19, -45, 3.4], [19, -45, 3.4]];
const TARAN0 = 25, TARAN1 = -11.4;
const tas = (a, b) => a + Math.random() * (b - a), mas = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const chek = (v, a, b) => Math.max(a, Math.min(b, v)), farq = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const ichkari = o => o.z < DEVOR.z;
const tirik = u => u.jon > 0;

function birlik(G, tomon, tur, x, z, q = {}) {
  const t = TUR[tur] ?? { jon: S.jon, kd: 1 }, u = { id: G.keyingi++, tomon, tur, x, z, y: 0, b: tomon ? Math.PI / 2 : -Math.PI / 2, jon: t.jon, toliq: t.jon, kd: tas(.3, t.kd), v: 0, zarba: 0, oq: 0, surx: 0, surz: 0, qara: tas(0, .4), nish: null, vazifa: 'jang', ...q };
  if (tomon) { u.jon *= G.b.kuch; u.toliq *= G.b.kuch; }
  G.odamlar.push(u); return u;
}
function qahramon(G, i, n) {
  const jon = S.jon + (G.sovga.sovut ? 50 : 0);
  return birlik(G, 0, 'qahramon', n === 1 ? 0 : i ? 3 : -3, 29, { jon, toliq: jon, oyinchi: i, qurol: 0, tort: 0, tosiq: false, maxKd: 0, sakraKd: 0, sakra: 0, daxl: 0, zarbaN: 0, tegish: 0, qayt: 0, kd: 0, yugur: 0, tegdi: null });
}
export function oyinYasa(bosqich, rejim = 'bir', sovga = {}) {
  const b = QALALAR[bosqich], n = rejim === 'birga' ? 2 : 1;
  const G = { b, bosqich, rejim, sovga, vaqt: 0, holat: 'oyin', keyingi: 1, odamlar: [], oqlar: [], belgilar: [], hodisalar: [], non: S.nonBosh, buyruq: 'hujum', yiqildi: 0, yengildi: 0,
    otovlar: OTOVLAR.map(([x, z], i) => ({ x, z, i, jon: S.otovJoni, toliq: S.otovJoni })), taran: { z: TARAN0, kuch: 0, zarba: 0 }, darvoza: 100, hujumV: 16, hujumN: 0, yordamV: 12, yordam: 5, bek: null };
  G.oyinchilar = Array.from({ length: n }, (_, i) => qahramon(G, i, n));
  for (const [t, k] of [['qilich', 3], ['nayza', 2], ['kamon', 3]]) for (let i = 0; i < k; i++) birlik(G, 0, t, (i - k / 2 + .5) * 2 + (t === 'nayza' ? 7 : t === 'kamon' ? -7 : 0), 32 + (t === 'kamon' ? 2 : 0));
  for (let i = 0; i < b.devor; i++) { const s = i % 2 ? 1 : -1, x = s * (6 + Math.floor(i / 2) * 5); birlik(G, 1, 'devor', x, DEVOR.z + .4, { y: DEVOR.bal }); }
  for (let i = 0; i < b.manjaniq; i++) birlik(G, 1, 'manjaniq', b.manjaniq === 1 ? 9 : i ? 11 : -11, -38);
  return G;
}
const ayt = (G, tur, h = {}) => G.hodisalar.push({ tur, ...h });
export const tirikOtov = G => G.otovlar.filter(o => o.jon > 0);

// ── To'siqlar va yo'l ──
function joyla(G, u, ox, oz) {
  if (u.tur === 'devor' || u.tur === 'manjaniq') return;
  const ochiq = G.darvoza <= 0, D = DEVOR;
  for (const o of ichkari(u) ? UYLAR : G.otovlar.map(t => [t.x, t.z, 3.1])) { const dx = u.x - o[0], dz = u.z - o[1], m = Math.hypot(dx, dz); if (m < o[2] && m > .01) { u.x = o[0] + dx / m * o[2]; u.z = o[1] + dz / m * o[2]; } }
  if (!ichkari(u) && Math.abs(u.x) < 1.5 && Math.abs(u.z - G.taran.z) < 3.3) u.x = u.x < 0 ? -1.5 : 1.5;
  if (u.z > D.old) { u.x = chek(u.x, -36, 36); u.z = Math.min(u.z, 45); }
  else if (u.z < D.orqa) { u.x = chek(u.x, -25, 25); u.z = Math.max(u.z, -58); }
  else if (ochiq && Math.abs(ox) <= D.darvoza + .01 || (ochiq && Math.abs(u.x) <= D.darvoza)) u.x = chek(u.x, -D.darvoza, D.darvoza);
  else u.z = oz > D.z ? D.old : D.orqa;
}
function yolNuqta(G, u, t) {
  if (ichkari(u) === ichkari(t) || G.darvoza > 0) return t;
  const past = !ichkari(u), eshik = Math.abs(u.x) < 2.2 && Math.abs(u.z - DEVOR.z) < 7;
  return { x: 0, z: past === eshik ? -24 : -12 };
}
function yur(G, u, t, tez, dt) {
  const n = yolNuqta(G, u, t), dx = n.x - u.x, dz = n.z - u.z, m = Math.hypot(dx, dz); if (m < .15) return;
  let a = Math.atan2(dz, dx);                                 // o'tov yoki uy yo'lda bo'lsa, aylanib o'tadi
  for (const o of ichkari(u) ? UYLAR : G.otovlar.map(t => [t.x, t.z, 3.1])) { const q = Math.hypot(o[0] - u.x, o[1] - u.z); if (q < o[2] + 1.6 && q < m) { const f = farq(Math.atan2(o[1] - u.z, o[0] - u.x), a); if (Math.abs(f) < 1.1) a += f > 0 ? -1.1 : 1.1; } }
  u.b += chek(farq(a, u.b), -9 * dt, 9 * dt); u.x += Math.cos(a) * tez * dt; u.z += Math.sin(a) * tez * dt; u.v = tez;
}

// ── Zarar ──
export function zararBer(G, n, zarar, kim, q = {}) {
  if (kim?.tomon === 1) zarar *= G.b.kuch;
  if (!tirik(n) || n.sakra > 0 || n.daxl > 0) return false;
  const a = kim ? Math.atan2(kim.z - n.z, kim.x - n.x) : 0;
  if (n.tosiq && kim && Math.abs(farq(a, n.b)) < 1.25) { zarar *= .12; ayt(G, 'tosildi', { x: n.x, z: n.z, y: 1.3 }); if (zarar < 1) zarar = 1; }
  else ayt(G, 'tegdi', { x: n.x, z: n.z, y: n.y + 1.2, dushman: n.tomon === 1, zarar: Math.round(zarar), qahramon: n.tur === 'qahramon', olti: kim?.tur === 'qahramon', usta: q.usta });
  n.jon -= zarar; n.oq = 1; if (n.tomon === 1 && n.vazifa === 'pos') for (const o of G.odamlar) if (o.vazifa === 'pos' && mas(o, n) < 9) o.vazifa = 'jang';
  if (kim && n.tur !== 'devor' && n.tur !== 'manjaniq') { const k = (q.itar ?? 3) * (n.tur === 'bek' || n.tur === 'ot' || n.tur === 'qahramon' ? .35 : 1); n.surx -= Math.cos(a) * k; n.surz -= Math.sin(a) * k; }
  if (n.jon > 0) return true;
  n.jon = 0; ayt(G, 'yiqildi', { u: n, x: n.x, z: n.z });
  if (n.tur === 'qahramon') { G.yiqildi++; n.qayt = S.qaytish; n.tosiq = false; n.tort = 0; }
  else if (n.tomon === 1) { G.yengildi++; G.non = Math.min(99, G.non + S.nonOlja); }
  if (n === G.bek) { G.holat = 'galaba'; ayt(G, 'galaba', { yulduz: 1 + (tirikOtov(G).length === 3) + (G.yiqildi === 0), vaqt: G.vaqt }); }
  return true;
}
const koeff = (q, n) => USTUN[q]?.[n.tur] ?? 1;
function oqOt(G, kim, n, zarar, v = 34, sochil = 0) {
  const y0 = kim.y + 1.45, ny = (n.y ?? 0) + (n.balY ?? 1.1), x = n.x + tas(-sochil, sochil), z = n.z + tas(-sochil, sochil), dx = x - kim.x, dz = z - kim.z, m = Math.max(.5, Math.hypot(dx, dz)), t = m / v, g = 20;
  G.oqlar.push({ x: kim.x, y: y0, z: kim.z, vx: dx / t, vz: dz / t, vy: (ny - y0 + .5 * g * t * t) / t, tomon: kim.tomon, zarar, kim, umr: 3 }); ayt(G, 'oqUzildi', { x: kim.x, z: kim.z, olti: kim.tur === 'qahramon' });
}
function oqlarYur(G, dt) {
  G.oqlar = G.oqlar.filter(o => {
    if (o.turibdi) return (o.umr -= dt) > 0;
    const oz = o.z; o.vy -= 20 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.umr -= dt;
    for (const n of G.odamlar) if (n.tomon !== o.tomon && tirik(n) && Math.abs(n.x - o.x) < 1.1 && Math.abs(n.z - o.z) < 1.1 && o.y > n.y - .2 && o.y < n.y + (n.tur === 'ot' ? 2.9 : 2.2) && Math.hypot(n.x - o.x, n.z - o.z) < (n.tur === 'ot' || n.tur === 'manjaniq' ? 1.1 : .75)) { zararBer(G, n, o.zarar * koeff('kamon', n), o.kim, { itar: 1.5 }); return false; }
    if (o.y <= .05) { o.y = .05; o.turibdi = true; o.umr = 5; ayt(G, 'oqYerga', { x: o.x, z: o.z }); }
    else if (o.y < DEVOR.bal - .2 && (oz - DEVOR.old + .4) * (o.z - DEVOR.old + .4) < 0 || (oz - DEVOR.orqa - .4) * (o.z - DEVOR.orqa - .4) < 0 && o.y < DEVOR.bal - .2) { if (!(G.darvoza <= 0 && Math.abs(o.x) < 2.6)) { o.turibdi = true; o.umr = 5; } }
    return o.umr > 0;
  });
}

// ── Qahramon ──
function yaqinDushman(G, p, uzoq, devor = false) {
  let e = null, m = uzoq; for (const n of G.odamlar) if (n.tomon === 1 && tirik(n) && (devor || n.tur !== 'devor') && (n.tur === 'devor' ? !ichkari(p) : ichkari(n) === ichkari(p))) { const q = mas(n, p); if (q < m) { m = q; e = n; } } return e;
}
function qahramonYur(G, p, k, dt) {
  if (p.jon <= 0) {
    if ((p.qayt -= dt) <= 0) { const o = tirikOtov(G).sort((a, b) => mas(a, p) - mas(b, p))[0]; if (o) { p.jon = p.toliq; p.x = o.x; p.z = o.z - 4.5; p.b = -Math.PI / 2; p.daxl = 2.5; p.surx = p.surz = 0; ayt(G, 'qaytdi', { x: p.x, z: p.z }); } else p.qayt = 1; }
    return;
  }
  for (const q of ['kd', 'maxKd', 'sakraKd', 'sakra', 'daxl', 'yugur']) p[q] = Math.max(0, p[q] - dt);
  p.oxirgi = (p.oxirgi ?? 0) + dt; if (p.oq > .9) p.oxirgi = 0; if (p.oxirgi > 5) p.jon = Math.min(p.toliq, p.jon + 7 * dt);
  if (k.qurol !== undefined && k.qurol !== null) { const q = k.qurol === 'keyingi' ? (p.qurol + 1) % 3 : k.qurol; if (q !== p.qurol) { p.qurol = q; p.tort = 0; p.tegish = 0; p.tosiq = false; ayt(G, 'qurol', { qurol: q }); } }
  const Q = QUROL[p.qurol], l = Math.hypot(k.x, k.z), hx = l > 1 ? k.x / l : k.x, hz = l > 1 ? k.z / l : k.z;
  const dushman = k.nishon ? null : yaqinDushman(G, p, p.qurol === 2 ? 27 : 5.5, p.qurol === 2);
  const qar = k.nishon ? Math.atan2(k.nishon.z - p.z, k.nishon.x - p.x) : dushman && (k.ot || k.maxsus || p.tort) ? Math.atan2(dushman.z - p.z, dushman.x - p.x) : l > .2 ? Math.atan2(hz, hx) : p.b;
  if (!p.sakra && !p.yugur) p.b += chek(farq(qar, p.b), -14 * dt, 14 * dt);
  if (k.sakra && !p.sakraKd) { p.sakra = .26; p.sakraKd = .95; p.sb = l > .2 ? Math.atan2(hz, hx) : p.b + Math.PI; p.tort = 0; ayt(G, 'sakradi', { x: p.x, z: p.z }); }
  let tez = S.tezlik * (p.tosiq ? .45 : p.tort ? .55 : p.zarba > .3 ? .6 : 1); p.v = l * tez;
  if (p.sakra > 0) { p.x += Math.cos(p.sb) * 17 * dt; p.z += Math.sin(p.sb) * 17 * dt; }
  else if (p.yugur > 0) {                                      // nayza bilan yugurib sanchish
    p.x += Math.cos(p.b) * 19 * dt; p.z += Math.sin(p.b) * 19 * dt; p.v = 12;
    for (const n of G.odamlar) if (n.tomon === 1 && n.tur !== 'devor' && !p.tegdi.has(n.id) && mas(n, p) < 2.6) { p.tegdi.add(n.id); zararBer(G, n, Q.zarar * 1.2 * (G.sovga.nayza ? 1.3 : 1) * koeff('nayza', n), p, { itar: 9 }); }
  } else { p.x += hx * tez * dt; p.z += hz * tez * dt; }
  // Maxsus harakat: qilichda qalqon, nayzada hamla, kamonda uch o'q
  p.tosiq = p.qurol === 0 && !!k.maxsus && !p.sakra && p.zarba < .3;
  if (k.maxsus && p.qurol === 1 && !p.maxKd && !p.sakra) { p.yugur = .42; p.maxKd = 3; p.tegdi = new Set(); p.b = qar; ayt(G, 'hamla', { x: p.x, z: p.z }); }
  const kamonZ = Q.zarar * (G.sovga.kamon ? 1.3 : 1), nq = () => { if (k.nishon) return k.nishon; if (dushman) return { x: dushman.x, z: dushman.z, y: dushman.y }; return { x: p.x + Math.cos(p.b) * 20, z: p.z + Math.sin(p.b) * 20, y: 0 }; };
  if (k.maxsus && p.qurol === 2 && !p.maxKd && !p.sakra) { p.maxKd = 5; const n = nq(), a = Math.atan2(n.z - p.z, n.x - p.x), m = Math.max(4, mas(n, p)); for (const d of [-.13, 0, .13]) oqOt(G, p, { x: p.x + Math.cos(a + d) * m, z: p.z + Math.sin(a + d) * m, y: n.y }, kamonZ * .8, 38); p.zarba = 1; }
  if (p.qurol === 2) {
    if (k.ot && !p.kd && !p.sakra) p.tort = Math.min(1, p.tort + dt / .75);
    else if (!k.ot && p.tort > 0) { if (p.tort > .18) { oqOt(G, p, nq(), kamonZ * (.35 + .65 * p.tort), 26 + 16 * p.tort); p.zarba = 1; p.kd = Q.kd; } p.tort = 0; }
  } else if (k.ot && !p.kd && !p.sakra && !p.yugur && !p.tosiq) { p.zarbaN = (p.zarbaN + 1) % 3; p.kd = Q.kd * (p.qurol === 0 && p.zarbaN === 2 ? 1.4 : 1); p.zarba = 1; p.tegish = p.qurol ? .16 : .1; ayt(G, 'siltadi', { x: p.x, z: p.z, qurol: p.qurol }); }
  if (p.tegish > 0 && (p.tegish -= dt) <= 0) {
    const uch = p.zarbaN === 2; let n = 0;
    for (const e of G.odamlar) {
      if (e.tomon !== 1 || !tirik(e) || e.tur === 'devor' || ichkari(e) !== ichkari(p)) continue; const m = mas(e, p) - (e.tur === 'manjaniq' ? 1 : e.tur === 'ot' ? .4 : 0), f = Math.abs(farq(Math.atan2(e.z - p.z, e.x - p.x), p.b));
      if (p.qurol === 0 ? m < (uch ? 3.3 : 2.8) && f < (uch ? 2.2 : 1.15) || m < 1 : m < 4.6 && Math.sin(Math.min(f, 1.57)) * m < 1 && f < 1.2) { zararBer(G, e, Q.zarar * (G.sovga[Q.id] ? 1.3 : 1) * (uch ? 1.4 : 1) * koeff(Q.id, e), p, { itar: uch ? 8 : 4, usta: koeff(Q.id, e) > 1 }); n++; }
    }
    if (n) ayt(G, 'kesdi', { n, x: p.x, z: p.z });
  }
}

// ── Askarlar aqli ──
function nishonTop(G, u, uzoq) {
  let e = null, m = uzoq; const kamon = u.tur === 'kamon' || u.tur === 'devor';
  for (const n of G.odamlar) {
    if (n.tomon === u.tomon || !tirik(n)) continue;
    if (n.tur === 'devor') { if (!kamon || ichkari(u)) continue; } else if (u.tur === 'devor' ? ichkari(n) : ichkari(n) !== ichkari(u) && G.darvoza > 0) continue;
    else if (kamon && u.tur !== 'devor' && ichkari(n) !== ichkari(u)) continue;
    const q = mas(n, u) * (USTUN[u.tur]?.[n.tur] ? .75 : 1); if (q < m) { m = q; e = n; }
  }
  return e;
}
function hujumQil(G, u, n, dt) {                                // nishonga borib uradi
  const T = TUR[u.tur], m = mas(u, n), a = Math.atan2(n.z - u.z, n.x - u.x), birTomon = ichkari(u) === ichkari(n) || n.tur === 'devor';
  if (m > T.uzoq || !birTomon) { yur(G, u, n, T.tez, dt); return; }
  u.b += chek(farq(a, u.b), -9 * dt, 9 * dt); if (u.tur === 'kamon' && m < 5 && u.tomon === 1) { u.x -= Math.cos(a) * 2.2 * dt; u.z -= Math.sin(a) * 2.2 * dt; u.v = 2; }
  if (u.kd > 0) return; u.kd = T.kd * tas(.9, 1.15); u.zarba = 1;
  if (u.tur === 'kamon' || u.tur === 'devor') oqOt(G, u, n, T.zarar * (u.tomon === 0 && G.sovga.kamon ? 1.3 : 1), 27, n.tur === 'devor' ? .55 : .5 + m * .035);
  else zararBer(G, n, T.zarar * koeff(u.tur, n) * (u.tomon === 0 && G.sovga[u.tur] ? 1.3 : 1), u, { itar: u.tur === 'ot' ? 7 : 2.5 });
}
function askar(G, u, dt) {
  const T = TUR[u.tur]; if ((u.qara -= dt) <= 0 || (u.nish && !tirik(u.nish))) {
    u.qara = tas(.3, .5); const p = G.buyruq === 'himoya';
    u.nish = nishonTop(G, u, u.tomon === 1 ? (u.vazifa === 'yoqish' ? 6 : u.tur === 'devor' ? T.uzoq : u.vazifa === 'pos' ? 14 : 40) : u.tur === 'kamon' ? 21 : G.buyruq === 'ergash' ? 7 : p ? 16 : ichkari(u) ? 45 : 9);
    if (u.vazifa === 'pos' && u.nish) u.vazifa = 'jang';
  }
  if (u.tur === 'devor') { if (u.nish) hujumQil(G, u, u.nish, dt); return; }
  if (u.nish) return hujumQil(G, u, u.nish, dt);
  if (u.tomon === 1) {
    if (u.vazifa === 'pos') return;
    const o = tirikOtov(G).sort((a, b) => mas(a, u) - mas(b, u))[0];
    if (!ichkari(u) && o) { if (mas(o, u) > 4.2) yur(G, u, o, T.tez, dt); else { u.b = Math.atan2(o.z - u.z, o.x - u.x); if (u.kd <= 0) { u.kd = 1.2; u.zarba = 1; o.jon = Math.max(0, o.jon - 9); ayt(G, o.jon ? 'otovUrildi' : 'otovYondi', { x: o.x, z: o.z, i: o.i }); } } }
    else if (!ichkari(u)) { const p = G.oyinchilar.find(tirik); if (p) yur(G, u, p, T.tez, dt); }
    return;
  }
  const i = u.id % 7, p = G.oyinchilar[u.id % G.oyinchilar.length]; let t;
  if (G.buyruq === 'ergash' && tirik(p)) t = { x: p.x + (i - 3) * 1.5, z: p.z + 3 + (u.id % 3) * 1.4 };
  else if (G.buyruq === 'himoya') t = { x: (i - 3) * 5, z: 28 - (u.id % 2) * 2 };
  else if (G.darvoza > 0) t = u.tur === 'kamon' ? { x: (i - 3) * 3.4, z: Math.max(2.5, G.taran.z + 7) } : { x: i % 2 ? 2.1 : -2.1, z: G.taran.z + 2.4 - (i >> 1) * 1.7 };
  else t = { x: (i - 3) * 1.6, z: ichkari(u) ? -50 : -26 };
  if (mas(u, t) > .8) yur(G, u, t, T.tez, dt); else if (G.buyruq === 'hujum' && G.darvoza > 0) u.b += farq(-Math.PI / 2, u.b) * dt * 6;
}
function bekYur(G, u, dt) {
  u.maxKd = Math.max(0, (u.maxKd ?? 4) - dt);
  if (u.kut > 0) { u.kut -= dt; u.zarba = 1; if (u.kut <= 0) { for (const n of G.odamlar) if (n.tomon === 0 && mas(n, u) < 4.6) zararBer(G, n, 34, u, { itar: 13 }); ayt(G, 'zilzila', { x: u.x, z: u.z }); } return; }
  const n = u.nish && tirik(u.nish) ? u.nish : (u.nish = nishonTop(G, u, u.vazifa === 'pos' ? 13 : 60)); if ((u.qara -= dt) <= 0) { u.qara = .8; u.nish = null; }
  if (!n) return; if (u.vazifa === 'pos') { u.vazifa = 'jang'; ayt(G, 'bekUygondi', { x: u.x, z: u.z }); }
  if (!u.maxKd && mas(n, u) < 4) { u.maxKd = 6.5; u.kut = 1; G.belgilar.push({ x: u.x, z: u.z, r: 4.6, v: 1, max: 1 }); ayt(G, 'moljal', { x: u.x, z: u.z }); return; }
  hujumQil(G, u, n, dt);
}
function manjaniqOt(G, u, dt) {
  const p = G.odamlar.filter(n => n.tomon === 0 && tirik(n)); if (u.kd > 0 || !p.length || G.vaqt < 14) return;
  u.kd = TUR.manjaniq.kd * tas(.9, 1.2); u.zarba = 1; const h = G.oyinchilar.filter(tirik), n = h.length && Math.random() < .55 ? h[Math.floor(Math.random() * h.length)] : p[Math.floor(Math.random() * p.length)];
  G.belgilar.push({ x: n.x + tas(-1, 1), z: n.z + tas(-1, 1), r: 3.3, v: 2.1, max: 2.1, tosh: { x: u.x, z: u.z }, kim: u }); ayt(G, 'manjaniq', { x: u.x, z: u.z });
}

// ── Taran, darvoza, hujumlar ──
function taranYur(G, dt) {
  const t = G.taran; t.zarba = Math.max(0, t.zarba - dt * 1.6); t.yuryapti = false; if (G.darvoza <= 0) return;
  let biz = 0, ular = 0; for (const u of G.odamlar) if (tirik(u) && !ichkari(u) && u.tur !== 'devor' && Math.hypot(u.x, u.z - t.z) < 5) u.tomon ? ular++ : biz += u.tur === 'qahramon' ? 2 : u.tur === 'kamon' ? 0 : 1;
  t.kuch = biz; t.tosiq = ular > 0 && ular >= biz * .6; if (!biz || t.tosiq) return;
  if (t.z > TARAN1) { t.z = Math.max(TARAN1, t.z - S.taranTez * Math.min(1, .28 + biz * .09) * dt); t.yuryapti = true; return; }
  if ((t.kd = (t.kd ?? 1) - dt * Math.min(1.25, .5 + biz * .09)) <= 0) {
    t.kd = 1.8; t.zarba = 1; G.darvoza = Math.max(0, G.darvoza - S.taranZarba * (G.sovga.taran ? 1.4 : 1)); ayt(G, 'darvozaUrildi', { x: 0, z: DEVOR.old });
    if (G.darvoza <= 0) { ayt(G, 'darvozaSindi', { x: 0, z: DEVOR.z }); ichkiQosh(G); G.hujumV = 40; }
  }
}
function ichkiQosh(G) {
  G.b.ichki.forEach((t, i) => birlik(G, 1, t, ((i % 4) - 1.5) * 5, -28 - Math.floor(i / 4) * 8, { vazifa: 'pos' }));
  const j = TUR.bek.jon * G.b.bek * (G.rejim === 'birga' ? 1.35 : 1); G.bek = birlik(G, 1, 'bek', 0, -53, { jon: j, toliq: j, vazifa: 'pos', maxKd: 3 });
}
function hujumlar(G, dt) {
  if ((G.hujumV -= dt) <= 0 && G.darvoza > 0) {
    G.hujumV = G.b.oraliq; G.hujumN++; const s = G.hujumN % 2 ? 1 : -1, soni = Math.min(G.b.hujum.length + (G.hujumN > 4) + (G.rejim === 'birga' ? 1 : 0), 7);
    if (G.odamlar.filter(u => u.tomon === 1 && !ichkari(u) && tirik(u)).length < 10) { for (let i = 0; i < soni; i++) birlik(G, 1, G.b.hujum[i % G.b.hujum.length], s * 24 + (i % 3 - 1) * 1.6, DEVOR.old + .6 + Math.floor(i / 3) * 1.6, { vazifa: i % 2 ? 'jang' : 'yoqish' }); ayt(G, 'hujumChiqdi', { x: s * 24, z: DEVOR.old, ot: G.b.hujum.includes('ot') }); }
  }
  if (G.darvoza <= 0 && G.yordam > 0 && (G.yordamV -= dt) <= 0) { G.yordamV = 10; G.yordam--; for (const s of [-1, 1]) birlik(G, 1, s < 0 ? 'qilich' : 'nayza', s * 6, -56); ayt(G, 'yordam', { x: 0, z: -56 }); }
}
export function chaqir(G, i) {                                   // o'tovdan askar chaqirish
  const g = GURUH[i], o = G.otovlar[i]; if (G.holat !== 'oyin') return false;
  const son = G.odamlar.filter(u => u.tomon === 0 && tirik(u) && u.tur !== 'qahramon').length;
  const sabab = o.jon <= 0 ? "Bu o'tov yonib ketgan" : son + 3 > S.engKopAskar ? "Askarlar yetarli" : G.non < g.narx ? `Non yetmaydi: ${g.narx} kerak` : null;
  if (sabab) { ayt(G, 'xato', { sabab }); return false; }
  G.non -= g.narx; for (let k = 0; k < 3; k++) birlik(G, 0, g.tur, o.x + (k - 1) * 1.4, o.z - 4); ayt(G, 'chaqirildi', { x: o.x, z: o.z, i }); return true;
}
export function buyruqAlmash(G) { const q = ['hujum', 'ergash', 'himoya']; G.buyruq = q[(q.indexOf(G.buyruq) + 1) % 3]; for (const u of G.odamlar) if (u.tomon === 0) u.nish = null; ayt(G, 'buyruq', { b: G.buyruq }); }

export function qadam(G, dt, kirish) {
  if (G.holat !== 'oyin') { for (const u of G.odamlar) { u.oq = Math.max(0, u.oq - dt * 5); u.zarba = Math.max(0, u.zarba - dt * 3); u.v = 0; } return; }
  G.vaqt += dt; G.non = Math.min(99, G.non + tirikOtov(G).length * S.nonTez * (G.sovga.non ? 1.35 : 1) * dt);
  for (const u of G.odamlar) {
    if (u.tur !== 'qahramon' && !tirik(u)) continue; const ox = u.x, oz = u.z; u.v = 0; u.oq = Math.max(0, u.oq - dt * 5); u.zarba = Math.max(0, u.zarba - dt * (u.tur === 'qahramon' ? 3 : 2.4));
    if (u.tur === 'qahramon') qahramonYur(G, u, kirish[u.oyinchi], dt); else { u.kd -= dt; if (u.tur === 'bek') bekYur(G, u, dt); else if (u.tur === 'manjaniq') manjaniqOt(G, u, dt); else askar(G, u, dt); }
    u.x += u.surx * dt; u.z += u.surz * dt; const s = Math.exp(-7 * dt); u.surx *= s; u.surz *= s;
    joyla(G, u, ox, oz); if (G.holat !== 'oyin') return;
  }
  const T = G.odamlar.filter(u => tirik(u) && u.tur !== 'devor');   // bir-birini surish
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const a = T[i], b = T[j], dx = b.x - a.x, dz = b.z - a.z, r = (a.tur === 'ot' || b.tur === 'ot' ? 1.4 : .95) + (a.tur === 'manjaniq' || b.tur === 'manjaniq' ? .8 : 0), m = Math.hypot(dx, dz); if (m >= r || m < .001) continue;
    const k = (r - m) / m * .25, ma = a.tur === 'manjaniq' ? 0 : 1, mb = b.tur === 'manjaniq' ? 0 : 1, ax = a.x, az = a.z, bx = b.x, bz = b.z; a.x -= dx * k * ma; a.z -= dz * k * ma; b.x += dx * k * mb; b.z += dz * k * mb; joyla(G, a, ax, az); joyla(G, b, bx, bz);
  }
  oqlarYur(G, dt); if (G.holat !== 'oyin') return; taranYur(G, dt); hujumlar(G, dt);
  G.belgilar = G.belgilar.filter(b => { if ((b.v -= dt) > 0) return true; if (b.tosh) { for (const n of G.odamlar) if (n.tomon === 0 && mas(n, b) < b.r) zararBer(G, n, TUR.manjaniq.zarar, b, { itar: 9 }); ayt(G, 'toshTushdi', { x: b.x, z: b.z }); } return false; });
  G.odamlar = G.odamlar.filter(u => u.jon > 0 || u.tur === 'qahramon');
  if (G.holat === 'oyin' && !tirikOtov(G).length && G.oyinchilar.every(p => p.jon <= 0)) { G.holat = 'maglub'; ayt(G, 'maglub'); }
}
