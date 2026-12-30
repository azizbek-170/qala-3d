// ───────────── ASOSIY FAYL: menyu, boshqaruv, sikl ─────────────
import * as THREE from 'three';
import { S, QALALAR, QUROL, GURUH, SOVGA } from './sozlama.js';
import * as M from './mantiq.js';
import { qalaQoy, sifatTekshir, kamera } from './sahna.js';
import * as K from './korinish.js';
import * as O from './ovoz.js';

const $ = id => document.getElementById(id), KALIT = 'qala-saqlash', TEL = matchMedia('(pointer: coarse)').matches;
let xot = { yulduz: {}, sovga: {} }; try { xot = { ...xot, ...JSON.parse(localStorage.getItem(KALIT)) }; } catch { /* birinchi marta */ }
const saqla = () => { try { localStorage.setItem(KALIT, JSON.stringify(xot)); } catch { /* saqlanmasa ham o'yin ishlaydi */ } };
export const H = { G: null, holat: 'menyu', rejim: 'bir', b: 0 };
let bosh = null, xabarV = 0; const el = (t, m, k = '') => { const e = document.createElement(t); e.textContent = m; e.className = k; return e; };

// ── Oynalar ──
const YORDAM = () => TEL ? "Doira: yurish.  Katta tugma: zarba, kamonda bosib turib qo'yib yuboring."
  : H.rejim === 'bir' ? "WASD: yurish    sichqoncha: nishon    chap tugma: zarba (kamonda bosib turib, qo'yib yuboring)\no'ng tugma: qalqon, nayza hamlasi yoki uch o'q    Shift: sakrab qochish    1 2 3: qurol\nZ X C: o'tovdan askar chaqirish    F: askarlarga buyruq"
  : "1-o'yinchi: WASD, Bo'shliq zarba, E maxsus, Shift qochish, Q qurol\n2-o'yinchi: strelkalar, K zarba, L maxsus, I qochish, J qurol\nZ X C: askar chaqirish    F: buyruq. Nishonni o'yin o'zi oladi.";
function oyna(sar, matn, t1, f1, t2, f2) { $('oyna').hidden = false; $('oyna').className = H.holat; $('sarlavha').textContent = sar; $('matn').textContent = matn; $('yulduzlar').textContent = ''; $('tarix').textContent = ''; $('sovgalar').replaceChildren(); $('tanlov').hidden = H.holat !== 'menyu'; bosh = f1; $('boshla').hidden = !t1; $('boshla').textContent = t1 ?? ''; $('ikkinchi').hidden = !t2; $('ikkinchi').textContent = t2 ?? ''; $('ikkinchi').onclick = () => { O.ovozniYoq(); O.chal('bos'); f2(); }; }
const ochiq = i => i === 0 || xot.yulduz[i - 1] > 0;
function menyu() { H.holat = 'menyu'; $('hud').hidden = $('telefon').hidden = true; menyuQala(); oyna("QAL'A", YORDAM(), 'HUJUMGA!', boshla); tanlovChiz(); }
function menyuQala() { H.G = M.oyinYasa(H.b, H.rejim, xot.sovga); qalaQoy(H.G.b); K.tozala(); }
function kichik(b, i) {                                         // menyudagi qal'a surati
  const c = document.createElement('canvas'); c.width = 240; c.height = 128; const g = c.getContext('2d'), R = [['#f6d3a8', '#e7a86a', '#8a5a33'], ['#bfdcec', '#e6c88f', '#94653a'], ['#f29a62', '#c4693f', '#5a2f2a'], ['#22305e', '#46558c', '#141b38']][i]; g.fillStyle = R[0]; g.fillRect(0, 0, 240, 128); g.fillStyle = i === 3 ? '#e8ecff' : '#fff3d0'; g.beginPath(); g.arc(190, 34, 14, 0, 7); g.fill(); g.fillStyle = R[1]; g.fillRect(0, 100, 240, 28); g.fillStyle = R[2];
  if (i > 1) { g.beginPath(); g.arc(120, 52, 22, 0, 7); g.fill(); g.fillRect(118, 20, 4, 14); } else g.fillRect(96, 34, 48, 40); if (i === 2) { g.fillRect(40, 26, 26, 60); g.fillRect(182, 12, 9, 80); } if (i === 3) { g.fillRect(48, 34, 22, 60); g.fillRect(170, 34, 22, 60); } g.fillRect(16, 66, 208, 44); for (let x = 16; x < 224; x += 13) g.fillRect(x, 58, 8, 10); for (const x of [10, 92, 126, 208]) { g.beginPath(); g.moveTo(x, 110); g.lineTo(x + 3, 50); g.lineTo(x + 19, 50); g.lineTo(x + 22, 110); g.fill(); } g.fillStyle = R[1]; g.beginPath(); g.moveTo(112, 110); g.lineTo(112, 90); g.quadraticCurveTo(113, 80, 120, 75); g.quadraticCurveTo(127, 80, 128, 90); g.lineTo(128, 110); g.fill(); return c;
}
const suratlar = QALALAR.map(kichik);
function tanlovChiz() {
  $('rejimlar').replaceChildren(...[['bir', 'BIR KISHI'], ['birga', 'IKKI KISHI BIRGA']].map(([r, n]) => { const t = el('button', n, H.rejim === r ? 'tanlangan' : ''); t.onclick = () => { H.rejim = r; O.ovozniYoq(); O.chal('bos'); menyu(); }; return t; })); $('rejimlar').hidden = TEL;
  $('qalalar').replaceChildren(...QALALAR.map((b, i) => { const t = el('button', '', H.b === i ? 'tanlangan' : ''), y = xot.yulduz[i] ?? 0; t.disabled = !ochiq(i); t.append(suratlar[i], el('b', b.nom), el('small', ochiq(i) ? '★'.repeat(y) + '☆'.repeat(3 - y) : 'yopiq')); t.onclick = () => { H.b = i; O.ovozniYoq(); O.chal('bos'); menyuQala(); tanlovChiz(); }; return t; })); $('tarix').textContent = QALALAR[H.b].tarix;
}
function boshla() { H.G = M.oyinYasa(H.b, H.rejim, xot.sovga); qalaQoy(H.G.b); K.tozala(); H.holat = 'oyin'; $('oyna').hidden = true; $('hud').hidden = false; $('telefon').hidden = !TEL; tozaKir(); $('p2').hidden = H.rejim === 'bir'; darslar = [[.5, H.G.b.dars], [9, H.b ? null : `Devordagi kamonchilarga faqat o'q yetadi: ${TEL ? 'qurolni almashtiring' : H.rejim === 'bir' ? '3 ni bosib, kamon oling' : 'kamonga o\'ting'}`], [19, H.b ? null : `Non yig'ildi: ${TEL ? 'pastdagi tugma bilan' : 'Z, X yoki C bilan'} o'tovdan askar chaqiring`]].filter(d => d[1]); }
let darslar = [];
function pauza() { if (H.holat === 'pauza') { H.holat = 'oyin'; $('oyna').hidden = true; tozaKir(); } else if (H.holat === 'oyin' && H.G.holat === 'oyin') { H.holat = 'pauza'; oyna('PAUZA', YORDAM(), 'DAVOM ETISH', pauza, 'MENYU', menyu); } }
function xabar(m, v = 4) { $('xabar').textContent = m; $('xabar').classList.add('kor'); xabarV = v; }
function tugadi(h) {
  const G = H.G, yangi = h.tur === 'galaba' && !xot.yulduz[H.b]; H.holat = h.tur === 'galaba' ? 'galaba' : 'tamom'; $('telefon').hidden = true; $('xabar').classList.remove('kor'); if (h.tur === 'galaba') { xot.yulduz[H.b] = Math.max(xot.yulduz[H.b] ?? 0, h.yulduz); saqla(); }
  setTimeout(() => {
    if (H.G !== G || H.holat === 'menyu') return; $('hud').hidden = true; if (h.tur === 'maglub') return oyna('HUJUM QAYTARILDI', G.darvoza > 0 ? "O'tovlar yonib ketdi. Dushman orqaga o'tsa, F bilan askarlarni himoyaga qaytaring." : "Bekka yolg'iz bormang: avval askarlarni to'plang, qizil doira chiqsa, qoching.", 'QAYTADAN', boshla, 'MENYU', menyu);
    const ox = H.b === QALALAR.length - 1, son = `${Math.floor(G.vaqt / 60)}:${String(Math.floor(G.vaqt % 60)).padStart(2, '0')}`, keyingi = () => { H.b++; boshla(); }, qolgan = Object.keys(SOVGA).filter(s => !xot.sovga[s]).sort(() => Math.random() - .5).slice(0, 3), tanla = yangi && !ox && qolgan.length;
    oyna(ox ? "HAMMA QAL'A SIZNIKI" : `${G.b.nom.toUpperCase()} OLINDI`, `Vaqt: ${son}    Yengilgan dushmanlar: ${G.yengildi}`, tanla ? null : ox ? 'MENYU' : "KEYINGI QAL'A", ox ? menyu : keyingi, tanla ? null : 'QAYTADAN', boshla);
    $('yulduzlar').replaceChildren(...[["qal'a olindi", 1], ["uchala o'tov omon", M.tirikOtov(G).length === 3], ['bir marta ham yiqilmadingiz', !G.yiqildi]].map(([m, b]) => el('span', `${b ? '★' : '☆'} ${m}`, b ? 'bor' : ''))); $('tarix').textContent = G.b.tarix;
    if (tanla) $('sovgalar').replaceChildren(el('p', "Keyingi qal'aga bitta sovg'a tanlang"), ...qolgan.map(s => { const t = el('button', ''); t.append(el('b', SOVGA[s].nom), el('small', SOVGA[s].izoh)); t.onclick = () => { xot.sovga[s] = 1; saqla(); O.chal('chaqirildi'); keyingi(); }; return t; }));
  }, h.tur === 'galaba' ? 3000 : 1200);
}

// ── Boshqaruv ──
const bos = new Set(), bir = [{}, {}], sich = { x: 0, y: 0, ot: false, max: false }, joy = { x: 0, z: 0, ot: false, max: false };
function tozaKir() { bos.clear(); sich.ot = sich.max = joy.ot = joy.max = false; joy.x = joy.z = 0; bir[0] = {}; bir[1] = {}; }
const chaqir = i => { if (H.holat === 'oyin') M.chaqir(H.G, i); }, buyruq = () => { if (H.holat === 'oyin') M.buyruqAlmash(H.G); };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; if (H.holat === 'oyin' && (e.code === 'Space' || e.code.startsWith('Arrow'))) e.preventDefault(); if (e.repeat) return; O.ovozniYoq(); const k = e.code;
  if (k === 'KeyP' || k === 'Escape') return pauza(); if (k === 'KeyM') return ovozT(); bos.add(k); if (k === 'KeyF') buyruq(); const z = ['KeyZ', 'KeyX', 'KeyC'].indexOf(k); if (z >= 0) chaqir(z);
  if (k === 'KeyQ') bir[0].qurol = 'keyingi'; if (k === 'ShiftLeft') bir[0].sakra = true; const d = ['Digit1', 'Digit2', 'Digit3'].indexOf(k); if (d >= 0) bir[0].qurol = d; if (H.rejim === 'birga') { if (k === 'KeyJ') bir[1].qurol = 'keyingi'; if (k === 'KeyI') bir[1].sakra = true; } else if (k === 'ShiftRight') bir[0].sakra = true;
});
addEventListener('keyup', e => bos.delete(e.code)); addEventListener('blur', () => { tozaKir(); if (H.holat === 'oyin') pauza(); }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointermove', e => { sich.x = e.clientX; sich.y = e.clientY; }); $('sahna').addEventListener('pointerdown', e => { if (TEL || e.pointerType === 'touch') return; O.ovozniYoq(); sich.x = e.clientX; sich.y = e.clientY; if (e.button === 0) sich.ot = true; if (e.button === 2) sich.max = true; }); addEventListener('pointerup', e => { if (e.button === 0) sich.ot = false; if (e.button === 2) sich.max = false; });
addEventListener('wheel', e => { if (H.holat === 'oyin') bir[0].qurol = (H.G.oyinchilar[0].qurol + (e.deltaY > 0 ? 1 : 2)) % 3; }, { passive: true });
function ovozT() { $('ovoz').textContent = O.ovozAlmash() ? '🔊' : '🔇'; } $('pauza').onclick = pauza; $('ovoz').onclick = ovozT; $('boshla').onclick = () => { O.ovozniYoq(); O.chal('bos'); bosh?.(); }; $('buyruq').onclick = buyruq;
{ const d = $('joystik'), n = d.firstElementChild; let id = null; const sur = e => { const r = d.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, z = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.max(1, Math.hypot(x, z)); joy.x = x / l; joy.z = z / l; n.style.transform = `translate(${joy.x * 42}px,${joy.z * 42}px)`; }, qoy = e => { if (e.pointerId !== id) return; id = null; joy.x = joy.z = 0; n.style.transform = ''; };
  d.onpointerdown = e => { id = e.pointerId; d.setPointerCapture(id); sur(e); }; d.onpointermove = e => e.pointerId === id && sur(e); d.onpointerup = d.onpointercancel = qoy; for (const t of $('amal').children) { const a = t.dataset.a; t.onpointerdown = e => { t.setPointerCapture(e.pointerId); if (a === 'ot' || a === 'max') joy[a] = true; else bir[0][a] = a === 'qurol' ? 'keyingi' : true; }; t.onpointerup = t.onpointercancel = () => { if (a === 'ot' || a === 'max') joy[a] = false; }; } }
const nur = new THREE.Raycaster(), nv = new THREE.Vector3(), tekis = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.8), n2 = new THREE.Vector2();
function nishon(G) {                                            // sichqoncha ostidagi joy; dushmanga yaqin bo'lsa, o'shanga yopishadi
  const p = G.oyinchilar[0]; if (p.qurol === 2) { let m = 52, e = null; for (const u of G.odamlar) { if (u.tomon !== 1 || u.jon <= 0) continue; nv.set(u.x, u.y + 1.1, u.z).project(kamera); if (nv.z > 1) continue; const q = Math.hypot((nv.x + 1) * innerWidth / 2 - sich.x, (1 - nv.y) * innerHeight / 2 - sich.y); if (q < m) { m = q; e = u; } } if (e) return { x: e.x + Math.cos(e.b) * e.v * .45, z: e.z + Math.sin(e.b) * e.v * .45, y: e.y }; }
  nur.setFromCamera(n2.set(sich.x / innerWidth * 2 - 1, 1 - sich.y / innerHeight * 2), kamera); const q = nur.ray.intersectPlane(tekis, nv); if (q && q.distanceTo(kamera.position) < 90) return { x: q.x, z: q.z, y: 0 }; const d = nur.ray.direction; return { x: p.x + d.x * 40, z: p.z + d.z * 40, y: 0 };
}
function kirish(G) {
  const b = (...k) => k.some(q => bos.has(q)), i2 = H.rejim === 'birga', q = bir.map(x => ({ ...x })); bir[0] = {}; bir[1] = {};
  const a = { x: b('KeyD') - b('KeyA'), z: b('KeyS') - b('KeyW'), ot: b('Space'), maxsus: b('KeyE'), ...q[0] }, c = { x: b('ArrowRight') - b('ArrowLeft'), z: b('ArrowDown') - b('ArrowUp'), ot: b('KeyK'), maxsus: b('KeyL'), ...q[1] };
  return i2 ? [a, c] : [{ ...a, x: a.x || c.x || joy.x, z: a.z || c.z || joy.z, ot: a.ot || sich.ot || joy.ot, maxsus: a.maxsus || sich.max || joy.max, nishon: TEL ? null : nishon(G) }];
}

// ── Ekrandagi yozuvlar ──
GURUH.forEach((g, i) => { const t = el('button', ''); t.append(el('kbd', 'ZXC'[i]), el('b', g.nom), el('small', `${g.narx} non`), el('i', '')); t.onclick = () => { O.ovozniYoq(); chaqir(i); t.blur(); }; $('guruhlar').append(t); });
for (const id of ['p1', 'p2']) { $(id).innerHTML = '<div class="jon"><i></i></div><div class="qurollar"></div>'; $(id).lastElementChild.append(...QUROL.map((q, i) => el('span', id === 'p1' && !TEL ? `${i + 1} ${q.nom}` : q.nom))); }
const BUY = { hujum: 'Hujum', ergash: 'Ortimdan', himoya: 'Himoya' };
function hud(G) {
  G.oyinchilar.forEach((p, i) => { const e = $(i ? 'p2' : 'p1'); e.querySelector('.jon i').style.width = p.jon / p.toliq * 100 + '%'; e.classList.toggle('past', p.jon < p.toliq * .3); [...e.lastElementChild.children].forEach((s, j) => { s.classList.toggle('bor', p.qurol === j); }); });
  const bek = G.bek, d = G.darvoza > 0; let m, k; if (!d) { m = bek.vazifa === 'pos' ? "Qal'a begini toping va yenging" : "Qal'a begi"; k = bek.jon / bek.toliq; } else if (G.taran.z > -11.3) { m = G.taran.tosiq ? "Dushman taranni to'sdi!" : G.taran.kuch ? "Taranni darvozaga yetkazing" : 'Taran turibdi: yoniga boring'; k = (25 - G.taran.z) / 36.4; } else { m = 'Darvozani sindiring'; k = G.darvoza / 100; }
  $('maqsad').textContent = m; $('tola').style.width = k * 100 + '%'; $('chiziq').className = !d ? 'bek' : ''; $('non').textContent = `${Math.floor(G.non)} non`; $('vaqt').textContent = `${Math.floor(G.vaqt / 60)}:${String(Math.floor(G.vaqt % 60)).padStart(2, '0')}`; $('buyruqN').textContent = BUY[G.buyruq];
  [...$('guruhlar').children].forEach((t, i) => { const o = G.otovlar[i]; t.classList.toggle('yetmas', G.non < GURUH[i].narx || o.jon <= 0); t.lastElementChild.style.width = o.jon / o.toliq * 100 + '%'; t.children[2].textContent = o.jon > 0 ? `${GURUH[i].narx} non` : 'yondi'; });
}
const XAB = { hujumChiqdi: h => h.ot ? "Qal'adan otliqlar chiqdi! Nayza oling" : "Qal'adan dushman chiqdi: o'tovlarni qo'riqlang", darvozaSindi: () => "Darvoza ochildi! Ichkariga!", bekUygondi: () => "Qal'a begi jangga kirdi. Qizil doiradan qoching", otovYondi: h => `${GURUH[h.i].nom} o'tovi yondi`, xato: h => h.sabab, buyruq: h => `Askarlarga buyruq: ${BUY[h.b].toLowerCase()}`, yordam: () => 'Saroydan yordam keldi' };

// ── Asosiy sikl ──
let old = performance.now(), qoldi = 0, umr = 0, toxta = 0;
function sikl(hozir) {
  requestAnimationFrame(sikl); const dt = Math.min(.05, (hozir - old) / 1000); sifatTekshir(hozir - old, dt); old = hozir; if (H.holat === 'pauza') return; umr += dt; const G = H.G;
  if (H.holat !== 'menyu') {
    qoldi = toxta > 0 ? 0 : qoldi + dt; toxta -= dt; while (qoldi >= 1 / 60) { qoldi -= 1 / 60; M.qadam(G, 1 / 60, H.holat === 'oyin' ? kirish(G) : []); }
    for (const h of G.hodisalar.splice(0)) { K.hodisa(G, h); O.chal(h.tur, h); if (h.tur === 'kesdi') toxta = .035; if (XAB[h.tur]) xabar(XAB[h.tur](h), h.tur === 'xato' ? 1.8 : 4); if (h.tur === 'yiqildi' && h.u.tur === 'qahramon' && M.tirikOtov(G).length) xabar(`Yiqildingiz: ${S.qaytish} soniyada o'tovdan qaytasiz`); if (h.tur === 'galaba' || h.tur === 'maglub') tugadi(h); }
    if (darslar.length && G.vaqt > darslar[0][0]) xabar(darslar.shift()[1], 6); if (H.holat === 'oyin') hud(G); if (xabarV > 0 && (xabarV -= dt) <= 0) $('xabar').classList.remove('kor');
  }
  O.kuyKuchi(H.holat === 'oyin' ? (G.darvoza > 0 ? .45 : 1) : .05); O.kuy(); K.chizish(G, dt, umr, H.holat === 'pauza' ? 'oyin' : H.holat === 'tamom' ? 'oyin' : H.holat);
}
while (H.b < QALALAR.length - 1 && xot.yulduz[H.b] > 0) H.b++;
menyu(); requestAnimationFrame(sikl);
