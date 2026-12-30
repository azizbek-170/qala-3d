// ───────────── MODEL: Blender'da tayyorlangan jangchi va ot ─────────────
// Hamma jangchi bitta chizishda chiqadi: har birining suyaklari kichik rasmga yoziladi, video karta uni o'sha yerdan o'qiydi.
import * as THREE from 'three';
const url = f => new URL('../model/' + f, import.meta.url), [bosh, blob, teri] = await Promise.all([fetch(url('model.json')).then(r => r.json()), fetch(url('model.bin')).then(r => r.arrayBuffer()), new THREE.TextureLoader().loadAsync(url('teri.png').href)]);
teri.flipY = false; teri.colorSpace = THREE.SRGBColorSpace; teri.anisotropy = 4;
const TUR = { P: [Float32Array, 3], N: [Int8Array, 3, true], U: [Float32Array, 2], J: [Uint8Array, 2], G: [Uint8Array, 2, true], R: [Uint8Array, 1] }, NOM = { P: 'position', N: 'normal', U: 'uv', J: 'suyakN', G: 'suyakG', R: 'qism' };

// Bir xil suyakli guruh. qosh() yangi qator ochadi, q[] ga burchaklar yoziladi, yoz() suyaklarni hisoblaydi.
export class Guruh {
  constructor(tur, eng) {
    this.s = bosh.suyak[tur]; this.B = this.s.length; this.eng = eng; this.n = 0; this.en = this.B * 3 + 4; this.i = Object.fromEntries(this.s.map((b, i) => [b[0], i]));
    this.d = new Float32Array(this.en * eng * 4); this.rasm = new THREE.DataTexture(this.d, this.en, eng, THREE.RGBAFormat, THREE.FloatType); this.q = new Float32Array(this.B * 6); this.M = new Float32Array(this.B * 12); this.qism = [];
  }
  // surish: shu qism qaysi rangga bo'yaladi; yaltir: yaltirashi
  shakl(nom, sahna, surish = 0, yaltir = .3) {
    const p = bosh.qism[nom], g = new THREE.InstancedBufferGeometry(), eng = this.eng; for (const [k, [T, n, norm]] of Object.entries(TUR)) g.setAttribute(NOM[k], new THREE.BufferAttribute(new T(blob, p[k][0], p[k][1]), n, !!norm));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(blob, p.F[0], p.F[1]), 1)); const qator = new THREE.InstancedBufferAttribute(new Float32Array(eng), 1).setUsage(THREE.DynamicDrawUsage); g.setAttribute('qator', qator); g.instanceCount = 0;
    const bir = !p.orta, ora = bir ? [0, p.asosiy] : [p.asosiy, p.orta - p.asosiy], toliq = [0, p.asosiy], soya = bir ? ora : [p.orta, p.F[1] - p.orta], u = { suy: { value: this.rasm } };
    const bosh1 = `#include <common>\nattribute vec2 suyakN, suyakG; attribute float qator, qism; uniform highp sampler2D suy; mat4 bitta(float b){ int x = int(b + .5) * 3, y = int(qator + .5); vec4 p = texelFetch(suy, ivec2(x, y), 0), q = texelFetch(suy, ivec2(x + 1, y), 0), r = texelFetch(suy, ivec2(x + 2, y), 0); return mat4(p.x, q.x, r.x, 0., p.y, q.y, r.y, 0., p.z, q.z, r.z, 0., p.w, q.w, r.w, 1.); } mat4 suyakM(){ return bitta(suyakN.x) * suyakG.x + bitta(suyakN.y) * suyakG.y; }`;
    const m = new THREE.MeshLambertMaterial({ map: teri }), soyaM = new THREE.MeshDepthMaterial(); soyaM.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', bosh1).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = (suyakM() * vec4(transformed, 1.)).xyz;'); }; soyaM.customProgramCacheKey = () => 'jangSoya';
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u); const R = this.B * 3; s.vertexShader = s.vertexShader.replace('#include <common>', bosh1 + ' varying vec4 vT; varying float vO;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nmat4 bM = suyakM(); objectNormal = mat3(bM) * objectNormal;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed = (bM * vec4(transformed, 1.)).xyz; int qi = int(qism + .5) + ${surish}, qy = int(qator + .5); vec4 r0 = texelFetch(suy, ivec2(${R}, qy), 0); vO = r0.w; vT = vec4(qi == 0 ? vec3(1.) : qi == 1 ? r0.rgb : texelFetch(suy, ivec2(${R - 1} + qi, qy), 0).rgb, ${yaltir.toFixed(2)} * (qi == 0 ? .3 : 1.));`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vT; varying float vO;').replace('#include <map_fragment>', 'vec4 tr = texture2D(map, vMapUv); float bo = clamp(tr.a * 2. - 1., 0., 1.); diffuseColor.rgb *= tr.rgb * mix(vec3(1.), vT.rgb, bo);')
        .replace('#include <opaque_fragment>', '#if NUM_DIR_LIGHTS > 0\nvec3 yarim = normalize(directionalLights[0].direction + normalize(vViewPosition)); float yl = pow(max(dot(normalize(normal), yarim), 0.), 22.) * vT.a; outgoingLight += (reflectedLight.directDiffuse * 2.2 + reflectedLight.directDiffuse.ggg * .5) * yl;\n#endif\noutgoingLight = mix(outgoingLight, vec3(1.), vO * .15);\n#include <opaque_fragment>');
    }; m.customProgramCacheKey = () => `jang${this.B}_${surish}_${yaltir}`;
    const o = new THREE.Mesh(g, m); o.customDepthMaterial = soyaM; o.castShadow = true; o.frustumCulled = false; const hol = { o, g, qator, n: 0, ora, yaqin: b => { hol.ora = b ? toliq : ora0; g.setDrawRange(...hol.ora); } }, ora0 = ora; g.setDrawRange(...ora); o.onBeforeShadow = () => g.setDrawRange(...soya); o.onAfterShadow = () => g.setDrawRange(...hol.ora); sahna.add(o); this.qism.push(hol); return hol;
  }
  boshla() { this.n = 0; for (const h of this.qism) h.n = 0; }
  qosh() { if (this.n >= this.eng) return false; this.q.fill(0); return true; }
  bur(nom, x, y, z) { const i = this.i[nom] * 6; this.q[i] = x; this.q[i + 1] = y; this.q[i + 2] = z; }
  sur(nom, x, y, z) { const i = this.i[nom] * 6; this.q[i + 3] = x; this.q[i + 4] = y; this.q[i + 5] = z; }
  // ildiz: THREE.Matrix4. Har suyak ota suyagiga nisbatan o'z bo'g'imida buriladi.
  hisob(ildiz) {
    const { s, q, M, B } = this, e = ildiz.elements;
    for (let i = 0; i < B; i++) {
      const [, o, x, y, z] = s[i], k = i * 6, a = q[k], b = q[k + 1], c = q[k + 2]; let p0, p1, p2, p3, p4, p5, p6, p7, p8, t0, t1, t2;
      if (o < 0) { p0 = e[0]; p1 = e[4]; p2 = e[8]; t0 = e[12]; p3 = e[1]; p4 = e[5]; p5 = e[9]; t1 = e[13]; p6 = e[2]; p7 = e[6]; p8 = e[10]; t2 = e[14]; } else { const j = o * 12; p0 = M[j]; p1 = M[j + 1]; p2 = M[j + 2]; t0 = M[j + 3]; p3 = M[j + 4]; p4 = M[j + 5]; p5 = M[j + 6]; t1 = M[j + 7]; p6 = M[j + 8]; p7 = M[j + 9]; p8 = M[j + 10]; t2 = M[j + 11]; }
      const X = x + q[k + 3], Y = y + q[k + 4], Z = z + q[k + 5], A = Math.cos(a), S = Math.sin(a), C = Math.cos(b), D = Math.sin(b), E = Math.cos(c), F = Math.sin(c), r0 = C * E, r1 = -C * F, r2 = D, r3 = A * F + S * E * D, r4 = A * E - S * F * D, r5 = -S * C, r6 = S * F - A * E * D, r7 = S * E + A * F * D, r8 = A * C, j = i * 12;
      const m0 = p0 * r0 + p1 * r3 + p2 * r6, m1 = p0 * r1 + p1 * r4 + p2 * r7, m2 = p0 * r2 + p1 * r5 + p2 * r8, m3 = p3 * r0 + p4 * r3 + p5 * r6, m4 = p3 * r1 + p4 * r4 + p5 * r7, m5 = p3 * r2 + p4 * r5 + p5 * r8, m6 = p6 * r0 + p7 * r3 + p8 * r6, m7 = p6 * r1 + p7 * r4 + p8 * r7, m8 = p6 * r2 + p7 * r5 + p8 * r8;
      M[j] = m0; M[j + 1] = m1; M[j + 2] = m2; M[j + 3] = p0 * X + p1 * Y + p2 * Z + t0 - m0 * x - m1 * y - m2 * z; M[j + 4] = m3; M[j + 5] = m4; M[j + 6] = m5; M[j + 7] = p3 * X + p4 * Y + p5 * Z + t1 - m3 * x - m4 * y - m5 * z; M[j + 8] = m6; M[j + 9] = m7; M[j + 10] = m8; M[j + 11] = p6 * X + p7 * Y + p8 * Z + t2 - m6 * x - m7 * y - m8 * z;
    }
  }
  suyak(nom, m) { const j = this.i[nom] * 12, M = this.M; return m.set(M[j], M[j + 1], M[j + 2], M[j + 3], M[j + 4], M[j + 5], M[j + 6], M[j + 7], M[j + 8], M[j + 9], M[j + 10], M[j + 11], 0, 0, 0, 1); }
  yoz(ranglar, oq, qismlar) { let k = this.n * this.en * 4; this.d.set(this.M, k); k += this.B * 12; ranglar.forEach((r, i) => { this.d[k + i * 4] = r.r; this.d[k + i * 4 + 1] = r.g; this.d[k + i * 4 + 2] = r.b; }); this.d[k + 3] = oq; for (const h of qismlar) h.qator.array[h.n++] = this.n; this.n++; }
  tugat() { this.rasm.needsUpdate = true; for (const h of this.qism) { h.g.instanceCount = h.n; h.o.visible = h.n > 0; h.qator.needsUpdate = true; } }
}
