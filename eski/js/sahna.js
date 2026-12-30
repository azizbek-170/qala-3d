// ───────────── SAHNA: osmon, cho'l, yorug'lik, kamera ─────────────
import * as THREE from 'three';
import { S } from './sozlama.js';
import { DEVOR } from './mantiq.js';
import { yig, bor, qala, otov, qarorgoh, taran } from './modellar.js';

export const sahna = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(50, 1, .5, 500);
export const chizgich = new THREE.WebGLRenderer({ canvas: document.getElementById('sahna'), antialias: false, powerPreference: 'high-performance' });
chizgich.shadowMap.enabled = true;
const OSMON = {
  tong: { tepa: '#6f9cc0', ufq: '#f6d3a8', yer: '#d9b27e', nur: '#ffd9a6', kuch: 2.5, asos: 1.25, joy: [-30, 26, 18] },
  kun:  { tepa: '#4f94cf', ufq: '#e8dcc0', yer: '#dcb981', nur: '#fff1d6', kuch: 2.8, asos: 1.35, joy: [-18, 44, 20] },
  shom: { tepa: '#4a4a86', ufq: '#ff9a5c', yer: '#cf9a6c', nur: '#ffb070', kuch: 2.6, asos: 1.15, joy: [-36, 20, 6] },
  tun:  { tepa: '#0c1433', ufq: '#3a4a80', yer: '#a29a9c', nur: '#b4c8ff', kuch: 1.7, asos: 1.15, joy: [22, 38, 20] },
};
const u = { tepa: { value: new THREE.Color() }, ufq: { value: new THREE.Color() }, tun: { value: 0 } };
const gumbaz = new THREE.Mesh(new THREE.SphereGeometry(420, 24, 14), new THREE.ShaderMaterial({ side: 2, depthWrite: false, fog: false, uniforms: u, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `varying vec3 p; uniform vec3 tepa,ufq; uniform float tun; float h(vec2 q){ return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); }
  void main(){ vec3 d=normalize(p); vec3 c=mix(ufq,tepa,smoothstep(0.,.55,d.y)); vec2 q=floor(vec2(atan(d.z,d.x)*90.,d.y*140.)); c+=tun*step(.994,h(q))*h(q+3.)*smoothstep(.05,.3,d.y); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
  }` })); sahna.add(gumbaz);
export const quyosh = new THREE.DirectionalLight('#fff', 2.6), asos = new THREE.HemisphereLight('#dfe8ff', '#b98a5c', 1.2); quyosh.castShadow = true; quyosh.shadow.mapSize.set(1024, 1024); Object.assign(quyosh.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 5, far: 130 }); quyosh.shadow.bias = -.001; quyosh.shadow.normalBias = .08; sahna.add(quyosh, quyosh.target, asos); sahna.fog = new THREE.Fog('#fff', 70, 260);

const yerM = new THREE.MeshLambertMaterial(); {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { g.fillStyle = ['#ffffff30', '#00000014', '#00000022', '#ffffff40'][i % 4]; const r = i % 40 ? 1 + Math.random() * 3 : 14 + Math.random() * 30; g.beginPath(); g.ellipse(Math.random() * 512, Math.random() * 512, r * 1.6, r, Math.random() * 3, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 26); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; yerM.map = t; const m = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), yerM); m.receiveShadow = true; sahna.add(m);
  const y = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 52).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#8a6238', transparent: true, opacity: .28, depthWrite: false })); y.position.set(0, .02, 11); sahna.add(y);
  const q = [], uzoq = new THREE.SphereGeometry(1, 14, 8, 0, 7, 0, 1.6); for (let i = 0; i < 34; i++) { const b = i / 34 * 6.28, r = 150 + (i * 37 % 60), k = 26 + (i * 53 % 40); q.push([uzoq, i % 3 ? '#d8b98e' : '#c4a077', Math.cos(b) * r, -1, Math.sin(b) * r, 0, b, 0, k, 7 + (i * 29 % 13), k * .8]); } sahna.add(new THREE.Mesh(yig(q), bor()));
  const o = new THREE.Object3D(), ot = new THREE.InstancedMesh(yig([0, 1, 2, 3, 4].map(i => [new THREE.ConeGeometry(.05, .5, 3), '#8f8a4a', Math.cos(i * 1.3) * .12, .22, Math.sin(i * 1.3) * .12, Math.sin(i * 1.3) * .5, 0, -Math.cos(i * 1.3) * .5])), bor(), 260); for (let i = 0; i < 260; i++) { const s = i % 2 ? 1 : -1, ich = i % 3; o.position.set(ich ? s * (5 + Math.random() * 60) : s * (38 + Math.random() * 40), 0, -12 + Math.random() * 62); o.rotation.y = i; o.scale.setScalar(.8 + Math.random()); o.updateMatrix(); ot.setMatrixAt(i, o.matrix); } sahna.add(ot);
}
sahna.add(qarorgoh()); export const otovlar = [0, 1, 2].map(i => { const o = otov(i); sahna.add(o); return o; }); export const taranM = taran(); sahna.add(taranM);
export let qalaM = null; const xotira = {};
export function qalaQoy(b) {
  if (qalaM) sahna.remove(qalaM); qalaM = xotira[b.korinish] ??= qala(b.korinish); sahna.add(qalaM); const o = OSMON[b.osmon], c = r => new THREE.Color(r);
  u.tepa.value.copy(c(o.tepa)); u.ufq.value.copy(c(o.ufq)); u.tun.value = b.osmon === 'tun' ? 1 : 0; sahna.fog.color.copy(c(o.ufq)); yerM.color.copy(c(o.yer)); quyosh.color.copy(c(o.nur)); quyosh.intensity = o.kuch; asos.intensity = o.asos; asos.color.copy(c(b.osmon === 'tun' ? '#8fa4e8' : '#dfe8ff')); quyosh.userData.joy = o.joy;
}
// ── Kamera ──
const nish = new THREE.Vector3(0, 3, -10), joy = new THREE.Vector3(30, 14, 50); let silkin = 0; export const silkit = k => { silkin = Math.max(silkin, k); };
export function kameraYur(G, dt, holat, t) {
  const n = new THREE.Vector3(), j = new THREE.Vector3(); let k = 5; const tor = Math.max(1, 1.35 / kamera.aspect);
  if (holat === 'menyu') { const a = .35 + Math.sin(t * .1) * .3; n.set(0, 5, 4); j.set(Math.sin(a) * 52, 9 + Math.sin(t * .13) * 2, 4 + Math.cos(a) * 52).multiplyScalar(1); k = 1.4; }
  else if (holat === 'galaba') { const a = Math.sin(t * .2) * .35; n.set(0, 11, -62); j.set(Math.sin(a) * 34, 17, -34 + Math.cos(a) * 8); k = 1.2; }
  else {
    const o = G.oyinchilar, x = o.reduce((s, p) => s + p.x, 0) / o.length, z = o.reduce((s, p) => s + p.z, 0) / o.length, m = o.length > 1 ? Math.max(1, Math.abs(o[0].x - o[1].x) / kamera.aspect / 13, Math.abs(o[0].z - o[1].z) / 12) : 1, q = Math.min(2.2, m) * Math.min(1.35, tor);
    n.set(x, 2.6, z - 9); j.set(x, 9.6 * q, z + 12.5 * q);
  }
  const f = 1 - Math.exp(-k * dt); nish.lerp(n, f); joy.lerp(j, f); silkin = Math.max(0, silkin - dt * 1.8); kamera.position.copy(joy); kamera.position.x += (Math.random() - .5) * silkin; kamera.position.y += (Math.random() - .5) * silkin; kamera.lookAt(nish); kamera.updateMatrixWorld();
  gumbaz.position.copy(kamera.position); const q = quyosh.userData.joy; quyosh.target.position.set(Math.round(nish.x), 0, Math.round(nish.z)); quyosh.position.set(q[0] + quyosh.target.position.x, q[1], q[2] + quyosh.target.position.z);
  const M = qalaM.userData.old, yop = holat === 'oyin' && G.oyinchilar.some(p => p.z < DEVOR.old - 1 && p.z > -46), op = M.material.opacity + ((yop ? .22 : 1) - M.material.opacity) * Math.min(1, dt * 6); M.material.opacity = op; M.material.depthWrite = op > .9; M.castShadow = op > .9;
}
// ── Sifat: kompyuter ulgurmasa, tasvir o'zi biroz soddalashadi ──
let sifat = Math.min(devicePixelRatio, S.sifat), ort = 16, kut = 1.5;
export function sifatTekshir(ms, dt) {
  if (ms > 180) return; ort += (ms - ort) * .06; if ((kut -= dt) > 0) return;
  if (ort > 25 && sifat > .65) { sifat = Math.max(.65, sifat * .84); kut = 1.2; ort = 18; olcham(); } else if (ort > 38 && chizgich.shadowMap.enabled) { chizgich.shadowMap.enabled = false; quyosh.castShadow = false; sahna.traverse(o => { if (o.material) o.material.needsUpdate = true; }); kut = 2; ort = 18; }
}
export function olcham() { chizgich.setPixelRatio(sifat); chizgich.setSize(innerWidth, innerHeight, false); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
addEventListener('resize', olcham); olcham();
