// ───────────── SAHNA: osmon, cho'l, tepaliklar, yorug'lik, kamera ─────────────
import * as THREE from 'three';
import { S } from './sozlama.js';
import { DEVOR } from './mantiq.js';
import { qala, otov, qarorgoh, taran } from './modellar.js';
import { yerRasm, tog, otlar, daraxt } from './tabiat.js';

// Soya chegarasi har nuqtada 5 marta emas, 1 marta o'qiladi: ko'rinishi deyarli bir xil, ammo yengil
{ const C = THREE.ShaderChunk, t = C.shadowmap_pars_fragment, i = t.indexOf('float phi = interleaved'), j = t.indexOf(') * 0.2;', i); if (i > 0 && j > 0) C.shadowmap_pars_fragment = t.slice(0, i) + 'shadow = texture( shadowMap, shadowCoord.xyz );' + t.slice(j + 8); }
export const sahna = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(50, 1, .5, 520);
export const chizgich = new THREE.WebGLRenderer({ canvas: document.getElementById('sahna'), antialias: false, powerPreference: 'high-performance' });
chizgich.shadowMap.enabled = true; chizgich.toneMapping = THREE.ACESFilmicToneMapping; chizgich.toneMappingExposure = 1.1; const xar = yerRasm();
const OSMON = {
  tong: { tepa: '#5f8fbe', ufq: '#f0cfa4', yer: '#ab9270', yol: '#84694c', tog: '#8a6a4c', nur: '#ffdcb4', kuch: 3.4, asos: 1.35, joy: [-30, 24, 18], chang: '#c9a878', olov: .35, tun: 0 },
  kun:  { tepa: '#3577bd', ufq: '#e2dcc6', yer: '#ae9874', yol: '#887052', tog: '#8f7354', nur: '#fff0d2', kuch: 3.8, asos: 1.5, joy: [-18, 40, 22], chang: '#cdb084', olov: .0, tun: 0 },
  shom: { tepa: '#3d4a80', ufq: '#f0935a', yer: '#a58a6e', yol: '#7c614c', tog: '#7a5548', nur: '#ffb680', kuch: 3.4, asos: 1.2, joy: [-34, 18, 12], chang: '#c39468', olov: .8, tun: .25 },
  tun:  { tepa: '#0a1230', ufq: '#2c3a66', yer: '#7d705c', yol: '#64584a', tog: '#4a4c5a', nur: '#bccbf5', kuch: 2.2, asos: 1.3, joy: [24, 36, 20], chang: '#45424c', olov: 1, tun: 1 },
};
export let O = OSMON.tong;
const u = { tepa: { value: new THREE.Color() }, ufq: { value: new THREE.Color() }, nur: { value: new THREE.Color() }, q: { value: new THREE.Vector3() }, vaqt: { value: 0 }, xar: { value: xar }, tun: { value: 0 } };
const gumbaz = new THREE.Mesh(new THREE.SphereGeometry(480, 24, 14), new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: u, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 p; uniform vec3 tepa,ufq,nur,q; uniform float vaqt,tun; uniform sampler2D xar; float h(vec2 q){ return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); }
  void main(){ vec3 d=normalize(p); float y=max(d.y,0.); vec3 c=mix(ufq,tepa,pow(smoothstep(0.,.6,y),.7)); vec2 s=d.xz/(y+.16)*.08; float b=texture2D(xar,s+vaqt*.0012).b*.62+texture2D(xar,s*2.7-vaqt*.0009).b*.38; b=smoothstep(.53,.76,b)*smoothstep(.02,.2,y); float k=max(dot(d,q),0.);
  if(tun>.1){ vec2 g=vec2(atan(d.z,d.x)*70.,d.y*110.), e=floor(g); float l=h(e); vec2 o=fract(g)-.5-(vec2(h(e+7.),h(e+9.))-.5)*.6; c+=step(.965,l)*smoothstep(.16,.02,length(o))*h(e+3.)*smoothstep(.06,.35,d.y)*(1.-b)*tun*1.3; }
  c=mix(c,mix(mix(vec3(.93),nur,.45)*(1.02-.2*b),tepa*1.9+.02,step(.9,tun)),b*.75); c+=nur*(pow(k,mix(900.,2600.,step(.9,tun)))*2.+pow(k,14.)*mix(.26,.07,step(.9,tun))); gl_FragColor=vec4(min(c,vec3(1.)),1.);
#include <colorspace_fragment>
  }` })); sahna.add(gumbaz);
export const quyosh = new THREE.DirectionalLight('#fff', 2.6), asos = new THREE.HemisphereLight('#cfdcf2', '#a07a50', 1.2); quyosh.castShadow = true; quyosh.shadow.mapSize.set(896, 896); Object.assign(quyosh.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 5, far: 130 }); quyosh.shadow.bias = -.001; quyosh.shadow.normalBias = .08; sahna.add(quyosh, quyosh.target, asos); sahna.fog = new THREE.Fog('#fff', 60, 420);

// Yer bitta tekislik: qum, bosilgan yo'l, qal'a hovlisining g'ishti va gulxan shu'lasi bir vaqtda bo'yaladi
const yu = { qum: { value: new THREE.Color() }, yol: { value: new THREE.Color() }, olov: { value: 0 }, vaqt: u.vaqt }, yerM = new THREE.MeshLambertMaterial({ map: xar });
yerM.onBeforeCompile = s => {
  Object.assign(s.uniforms, yu); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform vec3 qum, yol; uniform float olov, vaqt; float shula = 0.;').replace('#include <map_fragment>', `vec3 a = texture2D(map, vW * .13).rgb, b = texture2D(map, vW * vec2(.021, .017)).rgb; float w = (b.b - .5) * 7. + (a.g - .5) * 1.6;
    vec3 c = qum * (.46 + a.g * .55) * (.62 + b.b * .8); float iz = smoothstep(4.6, 1.2, abs(vW.x) + w) * step(-17., vW.y); iz = max(iz, smoothstep(13., 5., length((vW - vec2(0., 34.)) * vec2(.42, 1.)) + w)); c = mix(c, yol * (.42 + a.g * .7) * (.75 + b.b * .4), iz * .85);
    float g = abs(abs(vW.x) - 1.15); c *= 1. - .22 * smoothstep(.22, .05, g + (a.r - .5) * .1) * smoothstep(27., 24., vW.y) * step(-15., vW.y);
    float ich = step(abs(vW.x), 27.) * step(vW.y, -18.) * step(-62., vW.y); if (ich > .5) { vec2 p = vW * vec2(1.6, 3.2); p.x += floor(mod(p.y, 2.)) * .5; vec2 f = fract(p), e = floor(p); float j = smoothstep(.0, .08, f.x) * smoothstep(1., .92, f.x) * smoothstep(0., .14, f.y) * smoothstep(1., .86, f.y); float r = fract(sin(dot(e, vec2(12.98, 78.23))) * 437.5); c = mix(c, yol * (.42 + .62 * j * (.72 + r * .4)) * (.7 + a.g * .55), smoothstep(.7, .45, b.b + (a.g - .5) * .3)); }
    float de = min(abs(vW.y + 15.2), 3.) + step(29.5, abs(vW.x)) * 9.; c *= .72 + .28 * smoothstep(0., 2.6, de + step(abs(vW.x), 3.) * 2.);
    vec2 g1 = vW - vec2(-8., 36.), g2 = vW - vec2(8., 36.); shula = (1. / (1. + dot(g1, g1) * .16) + 1. / (1. + dot(g2, g2) * .16)) * (.85 + .15 * sin(vaqt * 13.) * sin(vaqt * 7.3)); diffuseColor.rgb = c;`).replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3(1., .48, .16) * shula * olov * 2.2;\n#include <opaque_fragment>');
}; const yer = new THREE.Mesh(new THREE.CircleGeometry(112, 40).rotateX(-Math.PI / 2), yerM); yer.position.z = -14; yer.receiveShadow = true; yer.renderOrder = 2; gumbaz.renderOrder = 3; sahna.add(yer);   // yaqinlar avval chiziladi: bir joy ikki marta bo'yalmaydi

const ob = new THREE.Object3D(), cr = new THREE.Color();
{ // Quruq o't, yulg'un butalar va qarorgoh yonidagi daraxtlar
  const NO = 520, o = new THREE.InstancedMesh(...otlar('kuz'), NO); for (let i = 0; i < NO; i++) { const s = i % 2 ? 1 : -1, x = s * (i % 5 ? 5 + Math.pow(Math.random(), .8) * 66 : 32 + Math.random() * 34), z = -12 + Math.random() * 62, k = i % 11 === 0 ? 1.9 : .7 + Math.random() * .7; ob.position.set(x, -.03, z); ob.rotation.set(0, Math.random() * 3, 0); ob.scale.set(k * 1.25, k * (.6 + Math.random() * .4), k * 1.25); ob.updateMatrix(); o.setMatrixAt(i, ob.matrix); o.setColorAt(i, cr.setRGB(.62, .6, .6).multiplyScalar(.8 + Math.random() * .5)); } o.frustumCulled = false; sahna.add(o);
  const J = [[-30, 40], [-34, 33], [-38, 42], [31, 41], [36, 35], [40, 43], [-44, 26], [45, 25], [-36, -8], [38, -10], [-42, 4], [44, 6]]; for (const d of daraxt('soy')) { const m = new THREE.InstancedMesh(d.geometry, d.material, J.length); J.forEach(([x, z], i) => { ob.position.set(x, 0, z); ob.rotation.set(0, i * 1.7, 0); ob.scale.setScalar(1.35 + (i * 13 % 7) * .11); ob.updateMatrix(); m.setMatrixAt(i, ob.matrix); }); m.castShadow = true; m.frustumCulled = false; sahna.add(m); }
}
sahna.add(qarorgoh()); export const otovlar = [0, 1, 2].map(i => { const o = otov(i); sahna.add(o); return o; }); export const taranM = taran(); sahna.add(taranM);
// Mash'al va gulxan shu'lasi
const nurR = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 1, 32, 32, 32); q.addColorStop(0, 'rgba(255,236,190,1)'); q.addColorStop(.12, 'rgba(255,190,90,.8)'); q.addColorStop(.4, 'rgba(255,120,30,.22)'); q.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const yulduz = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: nurR, size: 3.4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); yulduz.frustumCulled = false; yulduz.renderOrder = 8; sahna.add(yulduz);
export let qalaM = null; let tepalik = new THREE.Group(); const xotira = {}, tepaliklar = {};
export function qalaQoy(b) {
  if (qalaM) sahna.remove(qalaM); qalaM = xotira[b.korinish] ??= qala(b.korinish); sahna.add(qalaM); O = OSMON[b.osmon]; sahna.remove(tepalik); tepalik = tepaliklar[b.osmon] ??= tog({ yer: O.yer, tog: O.tog, baland: b.korinish === 'ayoz' ? 34 : 20, qir: 7 }, false, xar); tepalik.position.z = -14; tepalik.renderOrder = 2; sahna.add(tepalik);
  u.tepa.value.set(O.tepa); u.ufq.value.set(O.ufq); u.nur.value.set(O.nur); u.q.value.set(...O.joy).normalize(); u.tun.value = O.tun; sahna.fog.color.set(O.ufq); yu.qum.value.set(O.yer).multiplyScalar(1.5); yu.yol.value.set(O.yol).multiplyScalar(1.35); yu.olov.value = O.olov; quyosh.color.set(O.nur); quyosh.intensity = O.kuch; asos.intensity = O.asos; asos.color.set(O.tun === 1 ? '#8c9ccc' : '#cfdcf2'); asos.groundColor.set(O.tun === 1 ? '#54504f' : '#a07a50'); quyosh.userData.joy = O.joy;
  const m = O.olov > .5 ? qalaM.userData.mash : []; yulduz.geometry.dispose(); yulduz.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([[-8, .9, 36], [8, .9, 36], ...m].flat(), 3)); yulduz.material.size = O.olov ? 3 + O.olov * 1.4 : .01;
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
  gumbaz.position.copy(kamera.position); u.vaqt.value = t; { const p = Math.atan2(joy.y - nish.y, Math.hypot(joy.x - nish.x, joy.z - nish.z)) - kamera.fov * Math.PI / 360; gumbaz.visible = tepalik.visible = p < .03 || joy.y / Math.tan(p) - joy.z > 60; }   // ufq ko'rinmasa, osmon chizilmaydi
  yulduz.material.opacity = .85 + Math.sin(t * 11) * .08 + Math.sin(t * 17.3) * .07; const q = quyosh.userData.joy; quyosh.target.position.set(Math.round(nish.x), 0, Math.round(nish.z)); quyosh.position.set(q[0] + quyosh.target.position.x, q[1], q[2] + quyosh.target.position.z);
  const M = qalaM.userData.old, yop = holat === 'oyin' && G.oyinchilar.some(p => p.z < DEVOR.old - 1 && p.z > -46), op = M.material.opacity + ((yop ? 0 : 1) - M.material.opacity) * Math.min(1, dt * 6); M.material.opacity = op; M.material.depthWrite = op > .9; qalaM.userData.oldXom.visible = op > .98; M.visible = op > .04; qalaM.userData.ichXom.castShadow = nish.z < -14;   // uzoqdagi ichki devorlarning soyasi ko'rinmaydi, hisoblanmaydi
}
// Soya har uchinchi kadrda yangilanadi: ko'zga sezilmaydi, ammo ancha yengil
let nav = 0; chizgich.shadowMap.autoUpdate = false; export const soyaNavbat = () => { if (nav++ % 3 === 0) chizgich.shadowMap.needsUpdate = true; };
// ── Sifat: kompyuter ulgurmasa, tasvir o'zi biroz soddalashadi ──
const eski = (() => { const g = chizgich.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'), n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; return /Intel.*HD Graphics/i.test(n); })();   // eski ichki video karta: o'yin birdaniga yengil sifatda boshlanadi
const nuqta = mln => Math.min(devicePixelRatio, S.sifat, Math.sqrt(mln * 1e6 / (innerWidth * innerHeight))), engPast = () => Math.min(.65, nuqta(.45));   // sifat ekran kattaligiga emas, bo'yaladigan nuqtalar soniga qarab tanlanadi
let sifat = eski ? nuqta(.65) : Math.min(devicePixelRatio, S.sifat), ort = 16, kut = 1.5;
export function sifatTekshir(ms, dt) {
  if (ms > 180) return; ort += (ms - ort) * .06; if ((kut -= dt) > 0) return;
  if (ort > 22 && sifat > engPast()) { sifat = Math.max(engPast(), sifat * .84); kut = 1.2; ort = 18; olcham(); } else if (ort > 38 && chizgich.shadowMap.enabled) { chizgich.shadowMap.enabled = false; quyosh.castShadow = false; sahna.traverse(o => { if (o.material) o.material.needsUpdate = true; }); kut = 2; ort = 18; }
}
export function olcham() { chizgich.setPixelRatio(sifat); chizgich.setSize(innerWidth, innerHeight, false); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
addEventListener('resize', olcham); olcham();
