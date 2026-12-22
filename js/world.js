// 江戶町 3D 世界
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as TX from './tex.js?v=202612222051';
import { SHOPS, STREET } from './shops.js?v=202612222051';
import { buildTemple } from './temple.js?v=202612222051';
import { buildMeisho, KINKAKU_POND } from './meisho.js?v=202612222051';
import { buildMeisho2, walkSouth } from './meisho2.js?v=202612222051';
import { buildKashi, walkKashi } from './kashi.js?v=202612222051';
import { buildHomeArea, walkHome } from './home.js?v=202612222051';
import { buildHana, walkHana } from './hanamachi.js?v=202612222051';
import { walkForest, walkCave } from './adventure.js?v=202612222051';
import { buildFarm, walkFarm } from './farm.js?v=202612222051';
import { buildOnsen, buildYoichi, walkOnsen } from './onsen.js?v=202612222051';

const PI = Math.PI;
export const ARCH = x => (x > 110 && x < 140) ? 1.7 * Math.sin(PI * (x - 110) / 30) : 0;
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// ---------- 幾何與材質 ----------
function boxG(w, h, d, s = 2) {
  const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0] / s, uv.getY(k) * dims[f][1] / s); }
  return g;
}
const MAT = {}; export const GLOW = []; // 夜間發光材質
function std(key, o) { if (!MAT[key]) { MAT[key] = new THREE.MeshStandardMaterial({ roughness: .88, ...o }); MAT[key].name = key; } return MAT[key]; }
function glow(key, o, k = 1) { if (MAT[key]) return MAT[key]; const m = std(key, o); m.userData.k = k; GLOW.push(m); return m; }
const C = {
  plaster: c => std('pl' + c, { map: TX.plaster('pl' + c, c) }),
  wood: () => std('wood', { map: TX.wood('wood', '#4d3322') }),
  woodL: () => std('woodL', { map: TX.wood('woodL', '#8a6440') }),
  woodD: () => std('woodD', { map: TX.wood('woodD', '#2c1f17') }),
  roof: () => std('roof', { map: TX.roof('roof', '#4f5660'), roughness: .65, metalness: .05 }),
  roofG: () => std('roofG', { map: TX.roof('roofG', '#4f7d6a'), roughness: .6, metalness: .2 }),
  lat: () => std('lat', { map: TX.lattice() }),
  shoji: () => glow('shoji', { map: TX.shoji(), emissive: '#ffb860', emissiveMap: TX.shoji(), emissiveIntensity: 0 }, .55),
  stone: () => std('stone', { map: TX.stone() }),
  red: () => std('red', { color: '#c8402c', roughness: .6 }),
  black: () => std('black', { color: '#1d1a18', roughness: .5 }),
  felt: () => std('felt', { color: '#b3262b', roughness: 1 }),
  pink: () => std('pink', { color: '#f3c1cf', roughness: .9, emissive: '#3a1a22', emissiveIntensity: .25 }),
  leaf: () => std('leaf', { color: '#4f6e35', roughness: .95 }),
  pine: () => std('pine', { color: '#2f4a2c', roughness: .95 }),
  willow: () => std('willow', { color: '#86a64a', roughness: .95, side: THREE.DoubleSide }),
  bark: () => std('bark', { color: '#4a3a30', roughness: 1 }),
};

// 無貼圖、不發光、不透明的材質：顏色存進頂點，同一區塊只畫一次（?nomerge 可關掉比較）
const VMAT = {}; const NOMERGE = typeof location !== 'undefined' && new URLSearchParams(location.search).has('nomerge');
function vKey(m) {
  if (NOMERGE || !m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.transparent || m.alphaTest || m.vertexColors || !m.fog || m.wireframe || Object.keys(m.userData).length) return null;
  if (m.map || m.normalMap || m.bumpMap || m.roughnessMap || m.metalnessMap || m.alphaMap || m.emissiveMap || m.aoMap || m.envMap || m.emissive.getHex() !== 0) return null;
  return m.side + (m.flatShading ? 'f' : '');
}
function vMat(k, src) {
  if (VMAT[k]) return VMAT[k];
  const m = VMAT[k] = new THREE.MeshStandardMaterial({ vertexColors: true, side: src.side, flatShading: src.flatShading }); m.name = 'vmerge' + k;
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aRM; varying vec2 vRM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRM = aRM;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRM;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRM.y;');
  };
  m.customProgramCacheKey = () => 'vmerge'; return m;
}
// 貼圖陣列：回傳 [分組鍵]，不適用回傳 null
function aKey(m) {
  if (NOMERGE || !m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || !m.map || m.transparent || m.alphaTest || m.vertexColors || !m.fog || m.wireframe) return null;
  if (m.normalMap || m.bumpMap || m.roughnessMap || m.metalnessMap || m.alphaMap || m.aoMap || m.envMap || Object.keys(m.userData).some(k => k !== 'k')) return null;
  const t = m.map, im = t.image, e = m.emissiveMap; if (!im || !im.width || im.width > 512 || im.height > 512 || !t.flipY || t.rotation) return null;
  if (e && (e.image !== im || e.repeat.x !== t.repeat.x || e.repeat.y !== t.repeat.y || !e.offset.equals(t.offset) || e.colorSpace !== t.colorSpace)) return null; if (!e && m.emissive.getHex() !== 0) return null;
  return [im.width, im.height, t.wrapS, t.wrapT, t.colorSpace, t.anisotropy, t.minFilter, t.magFilter, m.side, m.flatShading ? 1 : 0, e ? 'e' + m.emissive.getHex() + '_' + (m.userData.k ?? 'c' + m.emissiveIntensity) : ''].join('_');
}
function arrMat(src, mats) {
  const t0 = src.map, w = t0.image.width, h = t0.image.height, imgs = [...new Set(mats.map(m => m.map.image))], size = w * h * 4; let buf = null;
  const build = () => { if (buf) return buf; const data = new Uint8Array(size * imgs.length);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true });
  imgs.forEach((im, i) => { g.clearRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h); data.set(g.getImageData(0, 0, w, h).data, i * size); }); cv.width = cv.height = 0; return buf = data; };
  const tx = new THREE.DataArrayTexture(null, w, h, imgs.length); Object.defineProperty(tx.image, 'data', { get: build, set() {}, configurable: true }); tx.onUpdate = () => { buf = null; }; /* 用到才產生、上傳完就放掉；顯示卡重置時會自動重做 */ tx.format = THREE.RGBAFormat; tx.colorSpace = t0.colorSpace; tx.wrapS = t0.wrapS; tx.wrapT = t0.wrapT; tx.minFilter = t0.minFilter; tx.magFilter = t0.magFilter; tx.anisotropy = t0.anisotropy; tx.generateMipmaps = true; tx.needsUpdate = true;
  const em = !!src.emissiveMap, m = new THREE.MeshStandardMaterial({ vertexColors: true, side: src.side, flatShading: src.flatShading }); m.name = 'amerge' + w + 'x' + h + (em ? 'E' : '');
  if (em) { m.emissive.copy(src.emissive); m.emissiveIntensity = src.emissiveIntensity; if (src.userData.k !== undefined) { m.userData.k = src.userData.k; GLOW.push(m); } }
  m.onBeforeCompile = s => {
    s.uniforms.uArr = { value: tx };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aRM; attribute vec3 aUL; varying vec2 vRM; varying vec2 vAU; flat varying float vAL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRM = aRM; vAU = aUL.xy; vAL = aUL.z;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2DArray uArr; varying vec2 vRM; varying vec2 vAU; flat varying float vAL;').replace('#include <map_fragment>', 'vec4 arrC = texture(uArr, vec3(vAU, floor(vAL + .5))); diffuseColor *= arrC;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRM.y;').replace('#include <emissivemap_fragment>', em ? 'totalEmissiveRadiance *= arrC.rgb;' : '');
  };
  m.customProgramCacheKey = () => 'amerge' + (em ? 'E' : ''); return { m, layer: x => imgs.indexOf(x.map.image) };
}
class Batcher {
  constructor() { this.m = new Map(); }
  add(geo, mat, mx) {
    if (Array.isArray(mat)) {
      const base = geo.index ? geo : null;
      for (const gr of geo.groups) { const g2 = geo.clone(); g2.setIndex(Array.from(base.index.array.slice(gr.start, gr.start + gr.count))); g2.clearGroups(); this.add(g2, mat[gr.materialIndex], mx); }
      return;
    }
    let g = geo.clone(); g.applyMatrix4(mx);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); }
    if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(g);
  }
  bake(obj) {
    obj.updateMatrixWorld(true); const rm = [];
    obj.traverse(o => { if (o.isMesh && !o.userData.dyn) { this.add(o.geometry, o.material, o.matrixWorld); rm.push(o); } });
    rm.forEach(o => o.parent && o.parent.remove(o));
  }
  finish(scene) {
    // 依位置切成 CELL 公尺一區再合併：鏡頭與影子都能裁掉看不到的區塊（大物件如地面、富士山留在同一塊）
    const CELL = 110; // 極小扁平物件（≤12 面：暖簾/看板/幟）不投影，省陰影繪製
    const VM = new Map(); const still = mesh => { mesh.updateMatrixWorld(true); mesh.matrixAutoUpdate = false; mesh.matrixWorldAutoUpdate = false; scene.add(mesh); };
    const AK = new Map(), AM = new Map(); for (const mat of this.m.keys()) { const k = aKey(mat); if (k) { if (!AK.has(k)) AK.set(k, []); AK.get(k).push(mat); } }
    for (const [k, ms] of AK) if (ms.length > 1) { const a = arrMat(ms[0], ms); for (const m of ms) AM.set(m, { k, m: a.m, layer: a.layer(m) }); }
    for (const [mat, list] of this.m) {
      const cells = new Map();
      for (const g of list) {
        g.computeBoundingBox(); const b = g.boundingBox, sx = b.max.x - b.min.x, sz = b.max.z - b.min.z;
        const key = (sx > CELL * 1.5 || sz > CELL * 1.5) ? 'big' : Math.floor((b.min.x + b.max.x) / 2 / CELL) + ',' + Math.floor((b.min.z + b.max.z) / 2 / CELL);
        if (!cells.has(key)) cells.set(key, []); cells.get(key).push(g);
      }
      for (const [key, gs] of cells) {
        const g = mergeGeometries(gs, false); g.computeBoundingSphere(); const ntri = (g.index ? g.index.count : g.attributes.position.count) / 3; const am = AM.get(mat), vk = am ? am.k : vKey(mat);
        if (vk !== null) {
          const n = g.attributes.position.count, col = new Uint16Array(n * 3), rm = new Uint16Array(n * 2), c = mat.color, q = v => Math.round(Math.min(1, Math.max(0, v)) * 65535);
          for (let i = 0; i < n; i++) { col[i * 3] = q(c.r); col[i * 3 + 1] = q(c.g); col[i * 3 + 2] = q(c.b); rm[i * 2] = q(mat.roughness); rm[i * 2 + 1] = q(mat.metalness); }
          if (am) { /* 貼圖座標＋層號；陣列貼圖不能翻轉 Y，改翻座標 */
            const uv = g.attributes.uv, ul = new Float32Array(n * 3), t = mat.map; t.updateMatrix(); const v = new THREE.Vector2();
            for (let i = 0; i < n; i++) { v.set(uv.getX(i), uv.getY(i)).applyMatrix3(t.matrix); ul[i * 3] = v.x; ul[i * 3 + 1] = 1 - v.y; ul[i * 3 + 2] = am.layer; }
            g.setAttribute('aUL', new THREE.BufferAttribute(ul, 3));
          }
          g.deleteAttribute('uv'); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setAttribute('aRM', new THREE.BufferAttribute(rm, 2, true));
          const id = [vk, key, ntri > 12 ? 1 : 0].join('|'); if (!VM.has(id)) VM.set(id, { m: am ? am.m : vMat(vk, mat), key, cast: ntri > 12, gs: [] }); VM.get(id).gs.push(g); continue;
        }
        const mesh = new THREE.Mesh(g, mat);
        mesh.castShadow = !mat.userData.noShadow && ntri > 12; mesh.receiveShadow = true; mesh.frustumCulled = key !== 'big'; still(mesh);
      }
    }
    for (const { m, key, cast, gs } of VM.values()) {
      const g = mergeGeometries(gs, false); g.computeBoundingSphere(); const mesh = new THREE.Mesh(g, m); mesh.castShadow = cast; mesh.receiveShadow = true; mesh.frustumCulled = key !== 'big'; still(mesh);
    }
  }
}
function M(g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; }
function tri(z0, z1, zc, y0, y1, x, sign, mat) {
  const sh = new THREE.Shape(); const f = v => sign > 0 ? -v : v;
  sh.moveTo(f(z0), y0); sh.lineTo(f(z1), y0); sh.lineTo(f(zc), y1); sh.closePath();
  const g = new THREE.ShapeGeometry(sh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2, uv.getY(i) / 2);
  g.rotateY(sign * PI / 2); g.translate(x, 0, 0); return new THREE.Mesh(g, mat);
}
function norenTex(str, color) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 512, 160);
  const n = Math.max(3, [...str].length + 1);
  g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 1; i < n; i++) g.fillRect(i * 512 / n - 2, 40, 4, 120);
  g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, 0, 512, 36);
  g.fillStyle = '#f6f0e2'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 92px ${TX.FONT}`; const ch = [...str];
  ch.forEach((s, i) => g.fillText(s, (i + (n - ch.length) / 2 + .5) * 512 / n, 92));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const LANTERN_G = (() => { const pts = []; for (let i = 0; i <= 10; i++) { const y = i / 10; pts.push(new THREE.Vector2(.07 + .17 * Math.sin(y * PI), y * .55)); } return new THREE.LatheGeometry(pts, 14); })();
function lanternMat(ch, col = '#c8322a') {
  const k = 'lan' + ch + col; if (MAT[k]) return MAT[k];
  const t = TX.text(ch, { w: 256, h: 128, bg: col, fg: '#1a1210', vertical: false });
  t.repeat.set(2, 1);
  return glow(k, { map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0, roughness: .7 }, 4.2);
}

// ---------- 建築 ----------
function house(o) {
  const g = new THREE.Group(); const r = o.rand || Math.random;
  const w = o.w, d = o.d || 9, two = o.floors === 2, H1 = 3.0, H2 = 2.4;
  const pl = C.plaster(o.wall || '#e8e0cc'), wd = C.wood(), wl = C.woodL(), roofM = o.copper ? C.roofG() : C.roof();
  const lan = []; const info = { lanterns: lan };
  // 床・柱・牆
  g.add(M(boxG(w - .1, .4, d), wd, 0, .2, -d / 2));
  g.add(M(boxG(w, .3, d + .1), C.stone(), 0, .15, -d / 2 - .05));
  const postM = o.red ? C.red() : wd;
  const np = Math.max(2, Math.round(w / 3.2));
  for (let i = 0; i <= np; i++) g.add(M(boxG(.22, H1, .22), postM, -w / 2 + .11 + i * (w - .22) / np, H1 / 2, -.12));
  g.add(M(boxG(w, .26, .26), postM, 0, H1 - .13, -.12));
  g.add(M(boxG(w, H1, .2), pl, 0, H1 / 2, -d + .1));
  for (const s of [-1, 1]) { g.add(M(boxG(.2, H1, d), pl, s * (w / 2 - .1), H1 / 2, -d / 2)); g.add(M(boxG(.24, 1.1, d), wd, s * (w / 2 - .1), .85, -d / 2)); }
  if (!o.shop) {
    g.add(M(boxG(w - .5, 2.55, .1), C.lat(), 0, .4 + 1.27, -.45));
    if (r() < .5) { const t = norenTex(['御', '宿', '米', '油', '薬', '酒', '炭', '紙'][Math.floor(r() * 8)], ['#24406e', '#5a3420', '#2c2c34', '#3b6a5a'][Math.floor(r() * 4)]); const m = std('nor' + t.uuid, { map: t, side: THREE.DoubleSide }); g.add(M(new THREE.PlaneGeometry(Math.min(2.4, w - 1), .8), m, 0, 2.45, -.3)); }
  }
  // 屋頂
  const a = two ? .48 : .42;
  const roofAt = (base, zf, zb, wide) => {
    const hd = (zf - zb) / 2, zc = (zf + zb) / 2, L = hd / Math.cos(a) + .15, rise = hd * Math.tan(a);
    g.add(M(boxG(wide, .16, L, 1.5), roofM, 0, base + rise / 2, zf - hd / 2, a, 0, 0));
    g.add(M(boxG(wide, .16, L, 1.5), roofM, 0, base + rise / 2, zb + hd / 2, -a, 0, 0));
    g.add(M(boxG(wide + .1, .26, .34), C.black(), 0, base + rise + .06, zc));
    for (const s of [-1, 1]) g.add(M(new THREE.CylinderGeometry(.16, .16, .3, 8), C.black(), s * (wide / 2), base + rise + .06, zc, 0, 0, PI / 2));
    return { zc, top: base + rise };
  };
  if (two) {
    const zf = -1.1; // 二樓前牆
    g.add(M(boxG(w, H2, .2), pl, 0, H1 + H2 / 2, zf));
    g.add(M(boxG(w, H2, .2), pl, 0, H1 + H2 / 2, -d + .1));
    for (const s of [-1, 1]) g.add(M(boxG(.2, H2, d + zf), pl, s * (w / 2 - .1), H1 + H2 / 2, (zf - d) / 2));
    g.add(M(boxG(w + .02, .18, .24), wd, 0, H1 + .1, zf));
    // 虫籠窓／障子
    const nw = Math.max(1, Math.floor(w / 4.5)); const lit = o.shop || r() < .55;
    for (let i = 0; i < nw; i++) {
      const x = -w / 2 + (i + .5) * w / nw;
      if (!o.shop || i !== Math.floor(nw / 2) || nw === 1 && false) g.add(M(boxG(Math.min(2.2, w / nw - 1), .8, .12), lit ? C.shoji() : C.lat(), x, H1 + 1.2, zf + .07));
    }
    // 庇
    const ha = .3, hz0 = 1.5, hz1 = zf + .1, hl = (hz0 - hz1) / Math.cos(ha);
    g.add(M(boxG(w + .5, .14, hl + .1, 1.5), roofM, 0, H1 + .05 + (hz0 - hz1) / 2 * Math.tan(ha), (hz0 + hz1) / 2, ha, 0, 0));
    const R = roofAt(H1 + H2, zf + .9, -d - .6, w + .7);
    for (const s of [-1, 1]) g.add(tri(zf, -d, R.zc, H1 + H2, R.top - .1, s * (w / 2 - .05), s, pl));
    if (o.udatsu) for (const s of [-1, 1]) { g.add(M(boxG(.3, 1.5, 1.2), pl, s * (w / 2 + .1), H1 + 1, zf + .4)); g.add(M(boxG(.6, .12, 1.5), roofM, s * (w / 2 + .1), H1 + 1.8, zf + .4)); }
    info.signY = H1 + 1.25; info.signZ = zf + .14;
  } else {
    const R = roofAt(H1, 1.6, -d - .6, w + .7);
    for (const s of [-1, 1]) g.add(tri(0, -d, R.zc, H1, R.top - .1, s * (w / 2 - .05), s, pl));
    info.signY = null;
  }
  if (o.chimney) { g.add(M(boxG(1.2, 8, 1.2), C.plaster('#8a7b6a'), w / 2 - 1.5, 4, -d + 1.5)); info.chimney = new THREE.Vector3(w / 2 - 1.5, 8.2, -d + 1.5); }
  return { g, info };
}

// 縁日屋台：四柱＋條紋布棚＋櫃台＋招牌＋提燈＋商品擺設
function yataiStall(def) {
  const g = new THREE.Group(), w = def.w, wd = C.wood(), info = { owner: { x: 0, y: 0, z: -1.15, face: 0 }, seats: [], lanterns: [] };
  for (const sx of [-1, 1]) for (const z of [.35, -2.2]) g.add(M(boxG(.1, 2.7, .1), wd, sx * (w / 2), 1.35, z));
  // 條紋布棚（店色／白交錯）
  const n = 7, sw = (w + .6) / n;
  for (let i = 0; i < n; i++) { const b = M(boxG(sw, .04, 3.0), std('yt' + (i % 2 ? 'w' : def.noren), { color: i % 2 ? '#f4efe2' : def.noren, roughness: .8 }), -w / 2 - .3 + sw * (i + .5), 2.75, -.95, .14, 0, 0); g.add(b); }
  for (let i = 0; i < n; i++) g.add(M(boxG(sw, .28, .02), std('yt' + (i % 2 ? 'w' : def.noren), { color: i % 2 ? '#f4efe2' : def.noren }), -w / 2 - .3 + sw * (i + .5), 2.6, .56)); // 布棚垂邊
  // 櫃台＋前面的布（寫店名）
  g.add(M(boxG(w, .92, .62), wd, 0, .46, -.2));
  g.add(M(new THREE.BoxGeometry(w - .2, .5, .02), std('ytc' + def.id, { map: TX.text(def.sign, { w: 512, h: 128, bg: def.noren, fg: '#fff8e8', vertical: false }) }), 0, .58, .12));
  g.add(M(boxG(w + .1, .05, .7), C.woodL(), 0, .95, -.2));
  g.add(M(boxG(w, 1.5, .08), std('ytb', { color: '#d8c8a8', roughness: .9 }), 0, 1.6, -2.2)); // 後板
  // 招牌
  g.add(M(new THREE.BoxGeometry(w * .72, .42, .05), std('yts' + def.id, { map: TX.text(def.name, { w: 512, h: 150, bg: '#f6efe0', fg: '#2a1d14', vertical: false, grain: true }) }), 0, 2.3, .4));
  // 提燈
  for (const sx of [-1, 1]) { const lp = { x: sx * (w / 2 - .25), y: 1.95, z: .42 }; g.add(M(LANTERN_G, lanternMat(def.sign[0], def.noren), lp.x, lp.y, lp.z)); info.lanterns.push({ x: lp.x, y: lp.y + .25, z: lp.z }); }
  // 商品擺設
  const top = .98, P = def.prop;
  const sph = (r, col, x, y, z, sy = 1) => { const m = M(new THREE.SphereGeometry(r, 10, 8), std('yp' + col, { color: col, roughness: .45 }), x, y, z); m.scale.y = sy; g.add(m); return m; };
  const stick = (x, y, z, h = .3) => g.add(M(new THREE.CylinderGeometry(.008, .008, h, 4), C.woodL(), x, y + h / 2, z));
  if (P === 'takoyaki' || P === 'yakisoba') { g.add(M(boxG(1.6, .06, .5), std('iron', { color: '#2a2a2a', metalness: .6, roughness: .4 }), 0, top + .04, -.3)); if (P === 'takoyaki') for (let i = 0; i < 12; i++) sph(.045, '#c98a3a', -.6 + (i % 6) * .24, top + .1, -.42 + Math.floor(i / 6) * .22, .8); else for (let i = 0; i < 9; i++) { const m = M(new THREE.TorusGeometry(.12, .02, 4, 10), std('noodle', { color: '#c89a5a' }), -.55 + (i % 3) * .5, top + .09, -.42 + Math.floor(i / 3) * .12, PI / 2, 0, i); g.add(m); } }
  if (P === 'wataame') for (let i = 0; i < 5; i++) { stick(-1.2 + i * .6, top, -.5, .5); sph(.16, i % 2 ? '#c6e2f6' : '#f6c6dc', -1.2 + i * .6, top + .62, -.5); }
  if (P === 'ringo') for (let i = 0; i < 10; i++) { const x = -1.3 + (i % 5) * .65, z = -.55 + Math.floor(i / 5) * .25; stick(x, top, z, .22); sph(.07, i % 3 ? '#c8202e' : '#f0a030', x, top + .27, z); }
  if (P === 'ika') for (let i = 0; i < 6; i++) { const x = -1.2 + i * .48; stick(x, top, -.5, .32); const m = M(new THREE.ConeGeometry(.07, .3, 6), std('ika', { color: '#c87a3a', roughness: .4 }), x, top + .5, -.5, PI); g.add(m); }
  if (P === 'ame') for (let i = 0; i < 6; i++) { const x = -1.2 + i * .48; stick(x, top, -.5, .3); sph(.06, ['#f6f2f6', '#f05a28', '#f2d27a'][i % 3], x, top + .36, -.5); sph(.035, ['#f6f2f6', '#f05a28', '#f2d27a'][i % 3], x + .05, top + .42, -.5); }
  if (P === 'wanage') { for (let i = 0; i < 8; i++) { const x = -1.4 + (i % 4) * .93, z = -1.4 - Math.floor(i / 4) * .45, y = .2 + Math.floor(i / 4) * .35; g.add(M(boxG(.5, y * 2, .3), C.woodL(), x, y, z)); sph(.1, ['#e8455c', '#3f97ad', '#e8c56a', '#5c9a68'][i % 4], x, y * 2 + .1, z); } }
  if (P === 'yoyo') { g.add(M(new THREE.CylinderGeometry(1.0, .95, .35, 20), std('tubY', { color: '#5a9ab8', roughness: .4 }), 0, .18, 1.6)); g.add(M(new THREE.CylinderGeometry(.95, .95, .02, 20), std('tubWater', { color: '#4f9ac0', roughness: .1, metalness: .2, transparent: true, opacity: .85 }), 0, .34, 1.6)); for (let i = 0; i < 9; i++) sph(.09, ['#e8455c', '#f2d27a', '#7ab8e8', '#f29ac0', '#8ad89a'][i % 5], Math.cos(i * 2.3) * .55, .4, 1.6 + Math.sin(i * 2.3) * .55); }
  if (P === 'kuji') { g.add(M(boxG(.7, .5, .5), std('kujibox', { color: '#c8322a' }), 0, top + .25, -.35)); for (let i = 0; i < 14; i++) g.add(M(new THREE.CylinderGeometry(.004, .004, .6, 3), std('kstr', { color: '#f4efe2' }), -.3 + i * .045, top + .2, -.05)); for (let i = 0; i < 6; i++) g.add(M(boxG(.3, .3, .3), std('prize' + i, { color: ['#e8c56a', '#e8455c', '#3f97ad', '#5c9a68', '#f29ac0', '#c9a868'][i] }), -1.5 + i * .6, 1.9, -2.05)); }
  // 吃東西的攤子：前面兩張小板凳
  if (!def.play) for (const sx of [-.8, .8]) { g.add(M(boxG(.36, .38, .36), C.woodD(), sx, .19, .95)); info.seats.push({ x: sx, y: .42, z: .95, face: PI, dlx: sx, dly: .99, dlz: -.15 }); }
  return { g, info };
}
function shopHouse(def, rand) {
  const w = def.w, d = 9;
  const { g, info } = house({ w, d, floors: def.floors, wall: def.wall, shop: def, rand, udatsu: false, chimney: def.chimney });
  const wd = C.wood(), wl = C.woodL();
  // 櫃台
  g.add(M(boxG(w - 1.4, .65, .55), wd, 0, .4 + .325, -.55));
  g.add(M(boxG(w - 1.25, .07, .68), wl, 0, 1.085, -.55));
  // 後方架子與商品
  for (let k = 0; k < 2; k++) g.add(M(boxG(w - 1.2, .06, .5), wl, 0, 1.4 + k * .7, -d + .5));
  const col = ['#7a3b2a', '#2f4f6a', '#c9a24a', '#5c7a3a', '#e8e0d0', '#6a3a5a'];
  for (let k = 0; k < 2; k++) for (let x = -w / 2 + 1; x < w / 2 - 1; x += .55 + rand() * .3) {
    const c = col[Math.floor(rand() * col.length)];
    if (def.id === 'gofuku' || def.id === 'komamono') g.add(M(boxG(.45, .3, .4), std('it' + c, { color: c }), x, 1.6 + k * .7, -d + .5));
    else g.add(M(new THREE.CylinderGeometry(.13, .16, .38, 10), std('it' + c, { color: c, roughness: .4 }), x, 1.62 + k * .7, -d + .5));
  }
  if (!def.service) { // かまど＋鍋
    g.add(M(boxG(1.8, .8, 1), C.plaster('#6e5f52'), -w / 2 + 1.6, .8, -d + 1.6));
    g.add(M(new THREE.CylinderGeometry(.4, .3, .35, 14), C.black(), -w / 2 + 1.6, 1.35, -d + 1.6));
    info.steam = new THREE.Vector3(-w / 2 + 1.6, 1.6, -d + 1.6);
  }
  if (def.id === 'ukiyoe') for (let i = 0; i < 6; i++) { const c = ['#2b5c8a', '#c46a2c', '#e8d4a8', '#5c7a3a', '#a33', '#334'][i]; g.add(M(boxG(.8, 1.1, .03), std('pr' + c, { color: c }), -w / 2 + 1.2 + i * 1.5, 2.1, -d + .25)); }
  if (def.id === 'kamiyui') { g.add(M(boxG(.6, .9, .05), std('mirror', { color: '#cfd8dc', metalness: .9, roughness: .15 }), 2, 1.8, -d + .3)); }
  if (def.id === 'yuya') { g.add(M(boxG(1.4, 1.3, 1), wl, w / 2 - 2, 1.05, -1.6)); }
  // 暖簾・のれん
  const nm = std('noren' + def.id, { map: norenTex(def.sign, def.noren), side: THREE.DoubleSide, roughness: 1 });
  if (def.rope) for (let x = -w / 2 + 1; x < w / 2 - 1; x += .12) g.add(M(new THREE.CylinderGeometry(.015, .015, .8, 4), std('rope', { color: '#7a6040' }), x, 2.45, -.05));
  else g.add(M(new THREE.PlaneGeometry(w - 1.2, .75), nm, 0, 2.47, .03));
  // 招牌
  const KB = { soba: 0, chaya: 4, gofuku: 6, sushi: 1, ukiyoe: 10, unagi: 3, izakaya: 1, dango: 5, tempura: 8, kamiyui: 9, wagashi: 2, komamono: 0, ekisha: 6, yuya: 5 };
  const kt = TX.kanban(def.name, KB[def.id] ?? 0);
  const kan = std('kan' + def.id, kt ? { map: kt, transparent: true, alphaTest: .4 } : { map: TX.text(def.name, { w: 512, h: 160, bg: '#2a1d14', fg: '#e8c56a', vertical: false, grain: true, border: '#7a5a3a' }) });
  if (info.signY) { const sh = 1.05, sw = kt ? sh * kt.userData.ratio : Math.min(w * .5, 5); g.add(M(new THREE.PlaneGeometry(sw, sh), kan, 0, info.signY, info.signZ + .03)); }
  else if (kt) { const sh = .56, sw = sh * kt.userData.ratio; g.add(M(new THREE.PlaneGeometry(sw, sh), kan, 0, 3.3, .12)); }
  const tate = std('tate' + def.id, { map: TX.text(def.sign, { w: 128, h: 384, bg: '#efe6d0', fg: '#1a1410', grain: true }) });
  g.add(M(new THREE.BoxGeometry(.55, 1.8, .1), [wd, wd, wd, wd, tate, tate], w / 2 - .45, 1.0, 1.15));
  g.add(M(boxG(.75, .1, .4), wd, w / 2 - .45, .05, 1.15));
  // 長幟（のぼり）
  if (def.nobori) { const [nc, nt] = def.nobori, nx = -w / 2 + .45; g.add(M(new THREE.CylinderGeometry(.035, .035, 3.6, 6), C.woodL(), nx, 1.8, 1.5)); g.add(M(new THREE.CylinderGeometry(.025, .025, .7, 5), C.woodL(), nx + .3, 3.45, 1.5, 0, 0, PI / 2));
    g.add(M(new THREE.PlaneGeometry(.6, 2.3), std('nobori' + def.id, { map: TX.text(nt, { w: 120, h: 460, bg: nc, fg: '#fdf8ec', border: '#fdf8ec' }), side: THREE.DoubleSide, roughness: 1 }), nx + .32, 2.25, 1.52)); }
  // 金魚池
  if (def.play === 'kingyo') { g.add(M(new THREE.CylinderGeometry(1.15, 1.05, .42, 24), std('tubW', { color: '#8aa0b0', roughness: .4 }), 0, .21, 1.9)); g.add(M(new THREE.CylinderGeometry(1.08, 1.08, .02, 24), std('tubWater', { color: '#4f9ac0', roughness: .1, metalness: .2, transparent: true, opacity: .85 }), 0, .4, 1.9));
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = .3 + (i % 4) * .18; const f = M(new THREE.SphereGeometry(.06, 8, 6), std(i % 3 ? 'kgy' : 'kgr', { color: i % 3 ? '#f05a28' : '#e02a3a', emissive: '#401000', emissiveIntensity: .2 }), Math.cos(a) * r, .41, 1.9 + Math.sin(a) * r, 0, -a, 0); f.scale.set(1.6, .5, .8); g.add(f); }
    for (let i = 0; i < 4; i++) { g.add(M(new THREE.TorusGeometry(.08, .012, 4, 12), C.woodL(), -1.1 + i * .3, 1.1, -.5, PI / 2, 0, 0)); g.add(M(new THREE.CylinderGeometry(.008, .008, .16, 4), C.woodL(), -1.1 + i * .3, 1.1, -.36, PI / 2, 0, 0)); } }
  // 射的：階梯獎品架與軟木塞槍
  if (def.play === 'shateki') { for (let k = 0; k < 3; k++) g.add(M(boxG(w - 2, .1, .5), std('redCloth', { color: '#a8232e' }), 0, 1.4 + k * .45, -2.4 - k * .4));
    const pc = ['#e8c56a', '#3f97ad', '#e84a6a', '#5c9a68', '#f4efe2', '#6a4a8a']; for (let k = 0; k < 3; k++) for (let x = -w / 2 + 1.6; x < w / 2 - 1.4; x += .7) g.add(M(boxG(.28, .32 - k * .05, .2), std('prz' + pc[(k * 3 + Math.round(x * 2)) % 6 + 0] , { color: pc[Math.abs(k * 3 + Math.round(x * 2)) % 6] }), x, 1.62 + k * .45, -2.4 - k * .4));
    for (let i = 0; i < 3; i++) { g.add(M(boxG(.07, .06, .6), C.woodD(), -1 + i * 1, 1.15, -.55)); g.add(M(new THREE.CylinderGeometry(.03, .03, .04, 8), std('cork', { color: '#c9a868' }), -1 + i * 1, 1.15, -.22, PI / 2, 0, 0)); } }
  // 面具牆
  if (def.style === 'masks') { for (const y of [1.55, 2.15]) g.add(M(boxG(w - 1, .06, .06), C.woodL(), 0, y + .25, .25));
    const mc = ['#f7f3ea', '#c8322a', '#f0c9a0', '#efe6d0', '#fbfaf6', '#b8282e', '#2f6a4a'];
    for (const y of [1.55, 2.15]) for (let x = -w / 2 + 1; x < w / 2 - .8; x += .62) { const c = mc[Math.abs(Math.round(x * 3 + y * 7)) % mc.length]; g.add(M(new THREE.SphereGeometry(.2, 12, 8, 0, PI * 2, 0, PI / 2), std('mask' + c, { color: c, roughness: .45 }), x, y, .3, PI / 2, 0, 0));
      g.add(M(new THREE.BoxGeometry(.06, .015, .01), C.black(), x - .06, y + .04, .5)); g.add(M(new THREE.BoxGeometry(.06, .015, .01), C.black(), x + .06, y + .04, .5)); g.add(M(new THREE.SphereGeometry(.025, 6, 4), std('maskN', { color: '#c8322a' }), x, y - .03, .5)); } }
  // 浴衣展示架
  if (def.style === 'yukata') { [6, 7, 8, 9].forEach((pk, i) => { const x = -w / 2 + 1.6 + i * ((w - 3.2) / 3); g.add(M(boxG(1.3, .06, .06), C.woodD(), x, 2.55, .6)); g.add(M(new THREE.CylinderGeometry(.03, .03, 2.5, 6), C.woodD(), x, 1.3, .6));
    g.add(M(new THREE.PlaneGeometry(1.15, 1.7), std('yk' + pk, { map: TX.pattern(pk, ['#f4f0e8', '#f4f0e8', '#24406e', '#3f97ad'][i], i < 2 ? '#5a5a66' : '#f4efe2'), side: THREE.DoubleSide, roughness: .9 }), x, 1.65, .64)); }); }
  // 提燈
  const lm = lanternMat(def.sign[0], def.id === 'izakaya' ? '#e8dcc0' : '#c8322a');
  for (const s of [-1, 1]) {
    const lx = s * (w / 2 - .35);
    g.add(M(new THREE.CylinderGeometry(.008, .008, .4, 3), C.black(), lx, 2.7, .3));
    g.add(M(LANTERN_G, lm, lx, 1.95, .3));
    g.add(M(new THREE.CylinderGeometry(.09, .09, .05, 10), C.black(), lx, 2.52, .3));
    g.add(M(new THREE.CylinderGeometry(.09, .09, .05, 10), C.black(), lx, 1.95, .3));
    info.lanterns.push(new THREE.Vector3(lx, 2.2, .3));
  }
  // 座位
  const seats = [];
  if (def.umbrella) {
    g.add(M(new THREE.CylinderGeometry(.04, .04, 3.4, 6), wd, 0, 1.7, 3.3));
    const u = M(new THREE.ConeGeometry(2.3, .7, 20, 1, true), std('umb', { color: '#c0302e', side: THREE.DoubleSide, roughness: .8 }), 0, 3.25, 3.3); g.add(u);
    for (const s of [-1, 1]) {
      const bx = s * 1.6; g.add(M(boxG(2.4, .08, .8), C.felt(), bx, .46, 2.4)); g.add(M(boxG(2.4, .38, .7), wd, bx, .21, 2.4));
      for (const q of [-.55, .55]) seats.push({ lx: bx + q, ly: .5, lz: 2.4, face: PI, dlx: bx + q + (q > 0 ? .5 : -.5), dly: .55, dlz: 2.4 });
    }
  }
  const nStool = def.play ? 0 : Math.min(3, Math.floor((w - 2) / 1.6));
  for (let i = 0; i < nStool; i++) {
    const x = (i - (nStool - 1) / 2) * 1.7;
    g.add(M(new THREE.CylinderGeometry(.2, .22, .45, 10), wl, x, .225, .4));
    seats.push({ lx: x, ly: .45, lz: .4, face: PI, dlx: x, dly: 1.13, dlz: -.5 });
  }
  info.seats = seats; info.owner = { lx: 0, ly: .4, lz: -1.45, face: 0 };
  return { g, info };
}

// ---------- 樹木 ----------
function sakura(B, x, z, s, r) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = r() * 6;
  g.add(M(new THREE.CylinderGeometry(.18, .32, 2.6, 8), C.bark(), 0, 1.3, 0, 0, 0, .08));
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28 + r(); g.add(M(new THREE.CylinderGeometry(.06, .13, 2, 6), C.bark(), Math.cos(a) * .6, 2.9, Math.sin(a) * .6, Math.sin(a) * .7, 0, -Math.cos(a) * .7)); }
  const blob = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 9; i++) { const a = r() * 6.28, rr = r() * 1.6; const m = M(blob, C.pink(), Math.cos(a) * rr, 3.3 + r() * 1.4, Math.sin(a) * rr); m.scale.set(1.1 + r() * .6, .8 + r() * .4, 1.1 + r() * .6); g.add(m); }
  B.bake(g);
}
function willow(B, x, z, s, r) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(M(new THREE.CylinderGeometry(.16, .28, 3.6, 8), C.bark(), 0, 1.8, 0, 0, 0, .1));
  g.add(M(new THREE.IcosahedronGeometry(1.1, 1), C.willow(), .2, 3.9, 0));
  const strand = new THREE.PlaneGeometry(.35, 3.2);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28 + r() * .2, rr = .9 + r() * .7; g.add(M(strand, C.willow(), .2 + Math.cos(a) * rr, 2.6 - r() * .4, Math.sin(a) * rr, (r() - .5) * .2, -a, 0)); }
  B.bake(g);
}
function pine(B, x, z, s, r) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = r() * 6;
  g.add(M(new THREE.CylinderGeometry(.14, .3, 3, 7), C.bark(), 0, 1.5, 0, 0, 0, .15));
  g.add(M(new THREE.CylinderGeometry(.1, .14, 2.2, 7), C.bark(), -.35, 3.6, 0, 0, 0, -.35));
  const disc = new THREE.SphereGeometry(1, 10, 6);
  for (let i = 0; i < 4; i++) { const m = M(disc, C.pine(), (r() - .5) * 2, 3.2 + i * .75, (r() - .5) * 1.4); m.scale.set(1.5 - i * .2, .35, 1.2 - i * .15); g.add(m); }
  B.bake(g);
}
function toro(B, x, z, rot = 0) { // 石燈籠
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; const st = C.stone();
  g.add(M(boxG(.8, .3, .8, 1), st, 0, .15, 0)); g.add(M(new THREE.CylinderGeometry(.16, .2, 1.2, 8), st, 0, .9, 0));
  g.add(M(boxG(.7, .15, .7, 1), st, 0, 1.55, 0));
  g.add(M(boxG(.42, .4, .42, 1), glow('toro', { color: '#d9c9a0', emissive: '#ffb050', emissiveIntensity: 0 }, 3.2), 0, 1.83, 0));
  g.add(M(new THREE.ConeGeometry(.65, .45, 4), st, 0, 2.25, 0, 0, PI / 4, 0)); g.add(M(new THREE.SphereGeometry(.1, 8, 6), st, 0, 2.5, 0));
  B.bake(g); return new THREE.Vector3(x, 1.85, z);
}

// ---------- 天空與水 ----------
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uTop: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uStars: { value: 0 }, uTime: { value: 0 } },
  vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = vec4(p.xy, p.w*.99999, p.w); }`,
  fragmentShader: `varying vec3 vDir; uniform vec3 uTop,uBot,uSunDir,uSunCol; uniform float uStars,uTime;
  void main(){ vec3 d=normalize(vDir); float y=d.y;
    vec3 col=mix(uBot,uTop,smoothstep(-.02,.55,y));
    float sd=max(dot(d,uSunDir),0.); col+=uSunCol*(pow(sd,900.)*6.+pow(sd,12.)*.35+pow(sd,3.)*.12)*smoothstep(-.15,.05,uSunDir.y);
    float md=max(dot(d,-uSunDir),0.); col+=vec3(1.,.96,.85)*(smoothstep(.99955,.9998,md)*1.6+pow(md,60.)*.08)*uStars;
    vec3 q=floor(d*260.); float h=fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);
    col+=vec3(step(.9978,h)*uStars*smoothstep(.02,.25,y)*(.55+.45*sin(uTime*2.+h*90.)));
    col=mix(col,uBot*.75,smoothstep(0.,-.25,y));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
});
const waterMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uSky: { value: new THREE.Color() }, uDeep: { value: new THREE.Color('#1d3b3a') }, uSunDir: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uFogD: { value: .006 }, uGlow: { value: 0 } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `varying vec3 vW; uniform float uTime,uFogD,uGlow; uniform vec3 uSky,uDeep,uSunDir,uSunCol,uFog;
  float H(vec2 p){ return sin(p.x*.9+uTime*1.1)*.35+sin(p.y*.7-uTime*.9)*.35+sin((p.x+p.y)*2.1+uTime*2.3)*.15+sin((p.x*1.3-p.y)*3.7-uTime*3.1)*.07; }
  void main(){ vec2 p=vW.xz; float e=.08;
    vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e*4.,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
    vec3 v=normalize(cameraPosition-vW); float fr=pow(1.-max(dot(n,v),0.),4.);
    vec3 col=mix(uDeep,uSky,.18+.75*fr);
    vec3 rf=reflect(-v,n); col+=uSunCol*pow(max(dot(rf,uSunDir),0.),180.)*2.5*smoothstep(-.1,.1,uSunDir.y);
    float st=sin(vW.z*.35+H(p)*3.)*.5+.5; col+=vec3(1.,.6,.25)*uGlow*.12*pow(st,6.)*fr;
    float dist=length(cameraPosition-vW); float f=1.-exp(-uFogD*uFogD*dist*dist);
    col=mix(col,uFog,f);
    gl_FragColor=vec4(col,.92);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`, transparent: true
});

// 晝夜關鍵影格 [t, 天頂, 地平, 霧, 日光色, 日光強度, 環境光, 燈籠, 星星]
const KEYS = [
  [0, '#0a0f24', '#1c2446', '#1a2140', '#a8bcf0', .55, .55, 1, 1],
  [.21, '#121836', '#38325a', '#2c2a48', '#9db0e8', .35, .42, 1, .8],
  [.265, '#46669f', '#f2a173', '#c79a8a', '#ffb070', 1.0, .6, .45, 0],
  [.33, '#5a8ccd', '#ead4b4', '#c9c7bf', '#ffe2b4', 2.3, .85, 0, 0],
  [.5, '#4d84d4', '#cfe1f0', '#bfcfdb', '#fff6e8', 3.0, 1.0, 0, 0],
  [.68, '#5884c6', '#f1ddc2', '#d1c7bb', '#ffe2b8', 2.5, .9, 0, 0],
  [.745, '#485d98', '#ff9a58', '#d79a7a', '#ff9450', 1.4, .65, .55, 0],
  [.795, '#232d5a', '#b05e70', '#5f4a66', '#c07a88', .5, .48, 1, .35],
  [.85, '#0c1230', '#252a50', '#1c2242', '#a8bcf0', .55, .55, 1, 1],
  [1, '#0a0f24', '#1c2446', '#1a2140', '#a8bcf0', .55, .55, 1, 1],
].map(k => [k[0], new THREE.Color(k[1]), new THREE.Color(k[2]), new THREE.Color(k[3]), new THREE.Color(k[4]), k[5], k[6], k[7], k[8]]);
export function sampleDay(t) {
  let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] < t) i++;
  const a = KEYS[i], b = KEYS[i + 1], f = (t - a[0]) / (b[0] - a[0] || 1);
  const L = (x, y) => x + (y - x) * f, LC = (x, y) => x.clone().lerp(y, f);
  return { top: LC(a[1], b[1]), bot: LC(a[2], b[2]), fog: LC(a[3], b[3]), sun: LC(a[4], b[4]), sunI: L(a[5], b[5]), hemi: L(a[6], b[6]), lan: L(a[7], b[7]), stars: L(a[8], b[8]) };
}

// ---------- 粒子：櫻花、螢火蟲、蒸氣 ----------
function petalTex() { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#ffd6e2'; g.beginPath(); g.ellipse(16, 16, 12, 7, .6, 0, 7); g.fill(); g.fillStyle = '#f7aec4'; g.beginPath(); g.ellipse(18, 15, 5, 3, .6, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
class Petals {
  constructor(scene, n = 700) {
    this.n = n; this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { this.p[i * 3] = (Math.random() - .5) * 60; this.p[i * 3 + 1] = Math.random() * 14; this.p[i * 3 + 2] = (Math.random() - .5) * 60; this.v[i * 2] = Math.random() * 6; this.v[i * 2 + 1] = .5 + Math.random() * .6; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ map: petalTex(), size: .16, transparent: true, depthWrite: false, alphaTest: .1 }));
    this.pts.frustumCulled = false; scene.add(this.pts); this.c = new THREE.Vector3();
  }
  update(dt, t, c) {
    const p = this.p;
    for (let i = 0; i < this.n; i++) {
      const k = i * 3; p[k + 1] -= this.v[i * 2 + 1] * dt; p[k] += (Math.sin(t * 1.3 + this.v[i * 2]) * .6 + .5) * dt; p[k + 2] += Math.cos(t + this.v[i * 2]) * .3 * dt;
      if (p[k + 1] < 0) { p[k + 1] = 10 + Math.random() * 5; p[k] = c.x + (Math.random() - .5) * 60; p[k + 2] = c.z + (Math.random() - .5) * 60; }
      if (Math.abs(p[k] - c.x) > 32) p[k] = c.x + (p[k] > c.x ? -30 : 30);
      if (Math.abs(p[k + 2] - c.z) > 32) p[k + 2] = c.z + (p[k + 2] > c.z ? -30 : 30);
    }
    this.pts.geometry.attributes.position.needsUpdate = true;
  }
}
class Fireflies {
  constructor(scene) {
    const n = 140; this.n = n; this.b = new Float32Array(n * 3); this.p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { this.b[i * 3] = 100 + Math.random() * 50; this.b[i * 3 + 1] = .3 + Math.random() * 2; this.b[i * 3 + 2] = (Math.random() - .5) * 70; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    this.m = new THREE.PointsMaterial({ map: TX.radial('ff', 'rgba(230,255,140,1)', 'rgba(200,255,100,0)'), size: .35, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    this.pts = new THREE.Points(g, this.m); this.pts.frustumCulled = false; scene.add(this.pts);
  }
  update(t, night) {
    this.m.opacity = night; this.pts.visible = night > .02; if (!this.pts.visible) return;
    for (let i = 0; i < this.n; i++) { const k = i * 3; this.p[k] = this.b[k] + Math.sin(t * .4 + i) * 1.5; this.p[k + 1] = this.b[k + 1] + Math.sin(t * .7 + i * 3) * .5; this.p[k + 2] = this.b[k + 2] + Math.cos(t * .3 + i * 2) * 1.5; }
    this.pts.geometry.attributes.position.needsUpdate = true;
  }
}
class Puffs {
  constructor(scene, n = 90) {
    this.list = []; this.em = [];
    const tex = TX.radial('puff', 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)');
    for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); this.list.push({ s, life: 0 }); }
  }
  emitter(pos, rate, size, col, rise = .6) { this.em.push({ pos, rate, size, col: new THREE.Color(col), acc: 0, rise }); }
  update(dt, cam) {
    for (const e of this.em) {
      if (e.pos.distanceToSquared(cam) > 3600) continue;
      e.acc += dt * e.rate;
      while (e.acc > 1) { e.acc--; const q = this.list.find(q => q.life <= 0); if (!q) break; q.life = 1; q.max = 2.5 + Math.random(); q.s.position.copy(e.pos).add(new THREE.Vector3((Math.random() - .5) * .3, 0, (Math.random() - .5) * .3)); q.size = e.size; q.rise = e.rise; q.s.material.color.copy(e.col); q.s.visible = true; q.age = 0; }
    }
    for (const q of this.list) if (q.life > 0) {
      q.age += dt; const f = q.age / q.max; if (f >= 1) { q.life = 0; q.s.visible = false; continue; }
      q.s.position.y += dt * q.rise; q.s.position.x += dt * .15; const sc = q.size * (.5 + f * 1.8); q.s.scale.set(sc, sc, 1); q.s.material.opacity = Math.sin(f * PI) * .5;
    }
  }
}

// ---------- 建構世界 ----------
export function buildWorld(scene) {
  const B = new Batcher(); const rand = rng(12345);
  const W = { shops: [], seats: [], colliders: [], lanterns: [], spots: [], far: [], blockers: [] };
  // 鏡頭阻擋框：以群組的區域座標給，轉成世界座標的 AABB
  const blk = (g, x0, x1, y0, y1, z0, z1) => { g.updateMatrixWorld(true); const a = new THREE.Vector3(x0, y0, z0).applyMatrix4(g.matrixWorld), b = new THREE.Vector3(x1, y1, z1).applyMatrix4(g.matrixWorld);
    W.blockers.push({ x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), y0: Math.min(a.y, b.y), y1: Math.max(a.y, b.y), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z) }); };
  W.blk = blk; const wblk = (x0, x1, y0, y1, z0, z1) => W.blockers.push({ x0, x1, y0, y1, z0, z1 });
  const col = (x, z, r) => W.colliders.push({ x, z, r });
  const box = (x0, z0, x1, z1) => W.colliders.push({ x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1) });

  // 天空
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 32, 16), skyMat); sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky); W.sky = sky;
  // 地面
  const gmat = std('grass', { map: TX.ground('g2'), color: '#a8a383' }); gmat.map = TX.ground('g2').clone(); gmat.map.repeat.set(160, 300); gmat.map.needsUpdate = true;
  const gW = new THREE.Mesh(new THREE.PlaneGeometry(912, 1600), gmat); gW.rotation.x = -PI / 2; gW.position.set(-344, 0, 0); gW.receiveShadow = true; scene.add(gW);
  const gE = new THREE.Mesh(new THREE.PlaneGeometry(662, 1600), gmat); gE.rotation.x = -PI / 2; gE.position.set(469, 0, 0); gE.receiveShadow = true; scene.add(gE);
  const dmat = std('dirt', { map: TX.ground('dirt').clone() }); dmat.map.repeat.set(TX.IMG.dirt ? 60 : 26, TX.IMG.dirt ? 5 : 3); dmat.map.needsUpdate = true;
  const street = new THREE.Mesh(new THREE.PlaneGeometry(212, 18), dmat); street.rotation.x = -PI / 2; street.position.set(3, .015, 0); street.receiveShadow = true; scene.add(street);
  for (const [x, w] of [[106, 12], [160, 44]]) { const emat = new THREE.MeshStandardMaterial({ roughness: .88, map: TX.ground('dirt').clone() }); emat.map.repeat.set(w / 8, 10); emat.map.needsUpdate = true; const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 80), emat); p.rotation.x = -PI / 2; p.position.set(x, .012, 0); p.receiveShadow = true; scene.add(p); }
  const gv = std('gravel', { map: TX.gravel().clone() }); gv.map.repeat.set(14, 14); gv.map.needsUpdate = true;
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(54, 52), gv); plaza.rotation.x = -PI / 2; plaza.position.set(-125, .02, 0); plaza.receiveShadow = true; scene.add(plaza);
  const sp = std('spath', { map: TX.stone().clone() }); sp.map.repeat.set(16, 1.5); sp.map.needsUpdate = true;
  const path = new THREE.Mesh(new THREE.PlaneGeometry(36, 3), sp); path.rotation.x = -PI / 2; path.position.set(-116, .03, 0); path.receiveShadow = true; scene.add(path);
  // 溝・石の縁
  for (const s of [-1, 1]) B.bake(M(boxG(206, .12, .35, 2), C.stone(), 3, .06, s * 7.05));

  // 河川
  const riv = new THREE.Mesh(new THREE.PlaneGeometry(26, 1600), waterMat); riv.rotation.x = -PI / 2; riv.position.set(125, -1.0, 0); scene.add(riv);
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(26, 1600), std('bed', { color: '#2a3328' })); bed.rotation.x = -PI / 2; bed.position.set(125, -2.4, 0); scene.add(bed);
  const wallM = std('ishigaki', { map: TX.stone('ishi').clone() }); wallM.map.repeat.set(400, 1.2); wallM.map.needsUpdate = true;
  for (const x of [111.7, 138.3]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, 2.6, 1600), wallM); m.position.set(x, -1.2, 0); m.receiveShadow = true; scene.add(m); }

  // 日本橋（太鼓橋）
  {
    const g = new THREE.Group(); const N = 20, wd = C.wood(), wl = C.woodL();
    for (let i = 0; i < N; i++) {
      const x0 = 110 + 30 * i / N, x1 = 110 + 30 * (i + 1) / N, y0 = ARCH(x0), y1 = ARCH(x1);
      const len = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0);
      g.add(M(boxG(len + .05, .25, 5, 1), wl, (x0 + x1) / 2, (y0 + y1) / 2 - .12, 0, 0, 0, ang));
      for (const s of [-1, 1]) {
        g.add(M(boxG(.16, 1.0, .16), wd, x0, y0 + .4, s * 2.4));
        g.add(M(boxG(len + .05, .1, .14), wd, (x0 + x1) / 2, (y0 + y1) / 2 + .9, s * 2.4, 0, 0, ang));
        g.add(M(boxG(len + .05, .08, .1), wd, (x0 + x1) / 2, (y0 + y1) / 2 + .45, s * 2.4, 0, 0, ang));
      }
    }
    const brz = std('bronze', { color: '#6a7a4a', metalness: .6, roughness: .45 });
    for (const x of [110.2, 139.8]) for (const s of [-1, 1]) { g.add(M(boxG(.3, 1.3, .3), wd, x, .65, s * 2.4)); g.add(M(new THREE.SphereGeometry(.2, 10, 8), brz, x, 1.45, s * 2.4)); g.add(M(new THREE.ConeGeometry(.1, .3, 8), brz, x, 1.7, s * 2.4)); }
    for (let x = 114; x < 137; x += 4.5) for (const s of [-1, 0, 1]) g.add(M(new THREE.CylinderGeometry(.18, .18, 3.4, 8), wd, x, ARCH(x) - 1.9, s * 1.8));
    B.bake(g);
  }
  // 高札場（遊戲說明板）
  {
    const g = new THREE.Group(); g.position.set(104, 0, -9.5); g.rotation.y = PI / 2 + .35;
    g.add(M(boxG(3.6, .5, 1, 1), C.stone(), 0, .25, 0));
    for (const s of [-1, 1]) g.add(M(boxG(.2, 3, .2), C.wood(), s * 1.6, 1.5, 0));
    g.add(M(new THREE.BoxGeometry(3.4, 1.4, .08), std('kousatsu', { map: TX.text('江戸町 御触書', { w: 512, h: 210, bg: '#e9dfc4', fg: '#1a1410', vertical: false, grain: true }) }), 0, 2.2, 0));
    g.add(M(boxG(4, .14, 1.2), C.roof(), 0, 3.1, 0, .25, 0, 0));
    B.bake(g); W.spots.push({ type: 'board', x: 104, z: -8.5, label: '📜 看御觸書（遊戲說明）' }); col(104, -9.5, 1.6);
  }
  // 奉加帳（贊助箱）
  {
    const g = new THREE.Group(); g.position.set(104, 0, 9.5); g.rotation.y = 2.78; const wd = C.wood();
    g.add(M(boxG(1.4, .9, .8, 1), C.woodD(), 0, .45, 0));
    g.add(M(boxG(1.5, .06, .9, 1), C.woodL(), 0, .93, 0));
    for (let i = 0; i < 5; i++) g.add(M(boxG(.06, .03, .7), C.black(), -.5 + i * .25, .97, 0));
    for (const s of [-1, 1]) g.add(M(boxG(.14, 2.4, .14), wd, s * .8, 1.2, -.25));
    g.add(M(new THREE.BoxGeometry(1.5, .55, .06), std('houga', { map: TX.text('奉加帳', { w: 384, h: 140, bg: '#2a1d14', fg: '#e8c56a', vertical: false, grain: true }) }), 0, 2.15, -.25));
    g.add(M(boxG(1.9, .1, .9), C.roof(), 0, 2.55, -.2, .2, 0, 0));
    const lan = M(LANTERN_G, lanternMat('奉', '#c8322a'), 1.05, 1.45, .1); g.add(lan);
    g.updateMatrixWorld(true); W.lanterns.push(new THREE.Vector3(1.05, 1.7, .1).applyMatrix4(g.matrixWorld));
    B.bake(g); W.spots.push({ type: 'donate', x: 104, z: 8.3, label: '☕ 奉加帳（支持作者）' }); col(104, 9.5, 1.0);
  }

  // 店鋪
  for (const def of SHOPS) {
    const { g, info } = def.yatai ? yataiStall(def) : shopHouse(def, rand);
    if (def.pos) { g.position.set(def.pos.x, 0, def.pos.z); g.rotation.y = def.pos.ry; } else { g.position.set(def.x, 0, def.side * STREET.front); g.rotation.y = def.side > 0 ? PI : 0; } g.updateMatrixWorld(true);
    const tw = v => new THREE.Vector3(v.lx ?? v.x, v.ly ?? v.y, v.lz ?? v.z).applyMatrix4(g.matrixWorld);
    const rot = g.rotation.y;
    const shop = { def, rot, front: tw({ x: 0, y: 0, z: def.play === 'kingyo' ? 3.7 : 1.1 }), owner: { ...tw(info.owner), r: rot + info.owner.face }, seats: [], lanterns: info.lanterns.map(tw) };
    info.seats.forEach((s, i) => { const p = tw(s), d = tw({ x: s.dlx, y: s.dly, z: s.dlz }); const seat = { x: p.x, y: p.y, z: p.z, r: rot + s.face, shop: def.id, i, dish: d, kind: 'shop' }; shop.seats.push(seat); W.seats.push(seat); });
    if (info.steam) shop.steam = tw(info.steam);
    if (info.chimney) shop.chimney = tw(info.chimney);
    W.lanterns.push(...shop.lanterns);
    if (def.umbrella) { const u = tw({ x: 0, y: 0, z: 3.3 }); col(u.x, u.z, .2); }
    if (def.play === 'kingyo') { const u = tw({ x: 0, y: 0, z: 1.9 }); col(u.x, u.z, 1.2); }
    if (def.yatai) { const w2 = def.w / 2; blk(g, -w2, w2, 0, 2.7, -.1, -2.4); const c0 = tw({ x: 0, y: 0, z: -1.2 }); col(c0.x, c0.z, 1.7); B.bake(g); W.shops.push(shop); continue; }
    { const w2 = def.w / 2, top = def.floors === 2 ? 7 : 4.6; blk(g, -w2, w2, 0, top, -2.2, -9.6); blk(g, -w2, -w2 + .25, 0, 3.1, .1, -9); blk(g, w2 - .25, w2, 0, 3.1, .1, -9);
      if (def.floors === 2) { blk(g, -w2 - .35, w2 + .35, 2.95, 4.1, 1.6, -1.1); blk(g, -w2, w2, 3, 7, -1.1, -9.6); } else blk(g, -w2 - .35, w2 + .35, 3.0, 4.6, 1.6, -2.2); }
    B.bake(g); W.shops.push(shop);
  }
  // 填空民家
  for (const side of [-1, 1]) {
    const occ = SHOPS.filter(s => s.side === side).map(s => [s.x - s.w / 2, s.x + s.w / 2]).sort((a, b) => a[0] - b[0]);
    let x = -98; const ends = [...occ, [101, 101]];
    for (const [a, b] of ends) {
      while (a - x > 1.2) {
        let w = Math.min(a - x - .2, 6 + rand() * 5); if (a - x - .2 - w < 4.5) w = a - x - .2;
        const kura = rand() < .15;
        const { g, info } = house({ w, d: 8 + rand() * 2, floors: rand() < .6 ? 2 : 1, wall: kura ? '#f4f2ea' : ['#e8e0cc', '#ded2b8', '#e9e4d6', '#d6c7a8'][Math.floor(rand() * 4)], rand, udatsu: false });
        g.position.set(x + .1 + w / 2, 0, side * STREET.front); g.rotation.y = side > 0 ? PI : 0;
        if (rand() < .3) { const lx = (rand() - .5) * (w - 2); const m = M(LANTERN_G, lanternMat(['御', '宿', '酒', '茶'][Math.floor(rand() * 4)], '#e8dcc0'), lx, 1.95, .3); g.add(m); g.updateMatrixWorld(true); W.lanterns.push(new THREE.Vector3(lx, 2.2, .3).applyMatrix4(g.matrixWorld)); }
        if (rand() < .35) { // 天水桶
          const bx = (rand() - .5) * (w - 1.5), bz = 1.0; const bm = std('oke', { color: '#5a4030', map: TX.wood('oke', '#5a4030') });
          g.add(M(new THREE.CylinderGeometry(.42, .38, .8, 12), bm, bx, .4, bz)); g.add(M(new THREE.CylinderGeometry(.32, .3, .5, 12), bm, bx, 1.05, bz)); g.add(M(new THREE.CylinderGeometry(.22, .2, .4, 10), bm, bx, 1.5, bz));
          g.updateMatrixWorld(true); const p = new THREE.Vector3(bx, 0, bz).applyMatrix4(g.matrixWorld); col(p.x, p.z, .45);
        }
        blk(g, -w / 2, w / 2, 0, 7, -.3, -10.6); blk(g, -w / 2 - .3, w / 2 + .3, 2.95, 4.2, 1.6, -.3);
        B.bake(g); x += w + .2;
      }
      x = Math.max(x, b + .2);
    }
  }
  // 屋台小車、井戶
  {
    const g = new THREE.Group(); g.position.set(-8, 0, 3.8); g.rotation.y = .3; const wd = C.wood();
    g.add(M(boxG(2.2, .12, 1.1), wd, 0, .55, 0)); for (const s of [-1, 1]) g.add(M(new THREE.TorusGeometry(.5, .06, 6, 16), wd, -.4, .5, s * .62)); g.add(M(boxG(1.6, .1, .1), wd, 1.9, .55, .4)); g.add(M(boxG(1.6, .1, .1), wd, 1.9, .55, -.4));
    g.add(M(boxG(.6, .5, .5), std('it#e8e0d0', { color: '#e8e0d0' }), -.3, .85, 0)); g.add(M(boxG(.5, .4, .4), std('it#7a3b2a', { color: '#7a3b2a' }), .4, .8, .1));
    B.bake(g); col(-8, 3.8, 1.3);
    const w = new THREE.Group(); w.position.set(30, 0, -3.5); const st = C.stone();
    w.add(M(new THREE.CylinderGeometry(.8, .85, .8, 16, 1, true), st, 0, .4, 0)); w.add(M(new THREE.CylinderGeometry(.7, .7, .05, 16), std('wellw', { color: '#1d2a2a' }), 0, .5, 0));
    for (const s of [-1, 1]) w.add(M(boxG(.14, 2.2, .14), C.wood(), s * .9, 1.1, 0)); w.add(M(boxG(2, .14, .14), C.wood(), 0, 2.15, 0)); w.add(M(boxG(2.2, .1, 1.4), C.roof(), 0, 2.45, 0, .0, 0, 0));
    w.add(M(new THREE.CylinderGeometry(.18, .15, .3, 10), std('oke', { color: '#5a4030' }), .5, .95, .3));
    B.bake(w); col(30, -3.5, 1.0); W.spots.push({ type: 'well', x: 30, z: -2.3, label: '🪣 打水（井戶）' });
  }
  // 火の見櫓
  {
    const g = new THREE.Group(); g.position.set(8, 0, -26); const wd = C.wood();
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(M(boxG(.3, 15, .3), wd, sx * 1.3, 7.5, sz * 1.3, sz * .03, 0, -sx * .03));
    for (let y = 2; y < 14; y += 3) for (const r of [0, PI / 2]) { const b = M(boxG(2.8, .14, .14), wd, 0, y, 0); b.rotation.y = r; b.position.x = r ? 1.25 : 0; b.position.z = r ? 0 : 1.25; g.add(b); const b2 = b.clone(); b2.position.x *= -1; b2.position.z *= -1; g.add(b2); }
    g.add(M(boxG(3.4, .2, 3.4), wd, 0, 13.4, 0)); g.add(M(new THREE.ConeGeometry(2.6, 1.4, 4), C.roof(), 0, 15.6, 0, 0, PI / 4, 0));
    g.add(M(new THREE.CylinderGeometry(.25, .35, .6, 10), std('bronze', { color: '#6a7a4a', metalness: .6, roughness: .45 }), 0, 14.4, 0));
    B.bake(g);
  }

  // 神社
  {
    const vm = C.red();
    const torii = (x, s) => { const g = new THREE.Group(); g.position.set(x, 0, 0); g.scale.setScalar(s);
      for (const z of [-2.4, 2.4]) { g.add(M(new THREE.CylinderGeometry(.24, .28, 5.6, 14), vm, 0, 2.8, z)); g.add(M(new THREE.CylinderGeometry(.34, .34, .35, 14), C.black(), 0, .17, z)); }
      g.add(M(boxG(.5, .3, 7, 1), vm, 0, 5.55, 0)); g.add(M(boxG(.6, .22, 7.6, 1), C.black(), 0, 5.8, 0)); g.add(M(boxG(.32, .3, 5.8, 1), vm, 0, 4.7, 0)); g.add(M(boxG(.3, .9, .3), vm, 0, 5.1, 0));
      B.bake(g); col(x, -2.4 * s, .4); col(x, 2.4 * s, .4); };
    torii(-100, 1.1); torii(-112, .85);
    for (const x of [-106, -118, -124]) for (const z of [-3.4, 3.4]) { W.lanterns.push(toro(B, x, z)); col(x, z, .5); }
    const { g, info } = house({ w: 11, d: 9, floors: 1, wall: '#efe7d4', red: true, copper: true, rand, shop: { id: 'shrine' } });
    g.position.set(-131, .5, 0); g.rotation.y = PI / 2;
    g.add(M(boxG(13, .5, 11, 1), C.stone(), 0, -.25, -4.5));
    g.add(M(boxG(2.4, .9, .9), C.woodD(), 0, .85, .5)); // 賽錢箱
    { const sm = M(new THREE.TorusGeometry(4.5, .16, 8, 30, PI), std('rope2', { color: '#d8c890' }), 0, 3.0, .25, 0, 0, PI); sm.scale.set(1, .1, 1); g.add(sm); }
    for (let i = 0; i < 4; i++) g.add(M(boxG(.08, .5, .02), std('shide', { color: '#fff' }), -2.4 + i * 1.6, 2.4, .25));
    g.add(M(new THREE.SphereGeometry(.22, 12, 10), std('bronze', { color: '#c9a24a', metalness: .8, roughness: .3 }), 0, 2.7, .6));
    g.add(M(new THREE.CylinderGeometry(.04, .04, 1.6, 6), std('rope3', { color: '#c8392b' }), 0, 1.75, .6));
    B.bake(g); box(-142, -6.5, -129.8, 6.5); box(-142, -6.5, -129.8, 6.5);
    W.spots.push({ type: 'pray', x: -128.6, z: 0, label: '🙏 參拜（投香油錢）' });
    for (const [x, z] of [[-104, 8], [-104, -8], [-116, 9], [-116, -9], [-128, 11], [-128, -11], [-138, 12], [-138, -12], [-96, 12], [-95, -14]]) { sakura(B, x, z, 1 + rand() * .3, rand); col(x, z, .45); }
    pine(B, -142, 16, 1.4, rand); pine(B, -144, -17, 1.3, rand); pine(B, -120, 18, 1.2, rand); pine(B, -120, -18, 1.1, rand);
    // 神木
    const gk = new THREE.Group(); gk.position.set(-112, 0, -15);
    gk.add(M(new THREE.CylinderGeometry(.9, 1.3, 7, 12), C.bark(), 0, 3.5, 0)); gk.add(M(new THREE.TorusGeometry(1.15, .1, 6, 24), std('rope2', { color: '#d8c890' }), 0, 2.4, 0, PI / 2, 0, 0));
    for (let i = 0; i < 10; i++) { const m = M(new THREE.IcosahedronGeometry(2.4, 1), C.leaf(), (rand() - .5) * 6, 7.5 + rand() * 3, (rand() - .5) * 6); gk.add(m); }
    B.bake(gk); col(-112, -15, 1.4);
    // 玉垣（圍欄）
    for (const z of [-24, 24]) for (let x = -148; x < -100; x += 2) if (Math.abs(x + 125) > 2) B.bake(M(boxG(.15, 1, .15), C.stone(), x, .5, z));
    for (const z of [-24, 24]) { B.bake(M(boxG(21, .15, .12), C.stone(), -137.5, .95, z)); B.bake(M(boxG(23, .15, .12), C.stone(), -111.5, .95, z)); } // 北門通千本鳥居、南門通名所南區
  }

  // 河岸：柳樹、長椅
  for (let z = -36; z <= 36; z += 9) if (Math.abs(z) > 4) { willow(B, 109.5, z + rand() * 2, 1, rand); col(109.5, z, .4); willow(B, 140.5, z + 3 + rand() * 2, 1, rand); col(140.5, z + 3, .4); }
  const bench = (x, z, r) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; g.add(M(boxG(2.2, .08, .7), C.felt(), 0, .46, 0)); g.add(M(boxG(2.2, .38, .6), C.wood(), 0, .21, 0)); B.bake(g);
    for (const q of [-.55, .55]) { const p = new THREE.Vector3(q, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), r); W.seats.push({ x: x + p.x, y: .5, z: z + p.z, r, kind: 'view', dish: new THREE.Vector3(x - p.x, .55, z - p.z) }); }
  };
  bench(107.5, -14, PI / 2); bench(107.5, 14, PI / 2); bench(107.5, -26, PI / 2); bench(142.5, -20, -PI / 2); bench(-110, 15, PI); bench(-110, -15 + 4, 0);
  sakura(B, 106, 22, 1.2, rand); sakura(B, 106, -20, 1.1, rand); sakura(B, 146, 26, 1.2, rand);

  // 對岸：露天風呂
  {
    const cx = 160, cz = 14; const g = new THREE.Group(); g.position.set(cx, 0, cz);
    const rk = std('rock', { color: '#6d6a62', roughness: 1, flatShading: true });
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; const m = M(new THREE.DodecahedronGeometry(.7 + rand() * .3, 0), rk, Math.cos(a) * 3.6, .25, Math.sin(a) * 3.6, rand(), rand(), rand()); m.scale.y = .7; g.add(m); }
    g.add(M(new THREE.CylinderGeometry(3.4, 3.4, .1, 32), std('onsen', { color: '#7fb8b4', roughness: .1, metalness: .1, transparent: true, opacity: .85 }), 0, .2, 0));
    g.add(M(new THREE.CylinderGeometry(3.4, 3.4, .5, 32, 1, true), rk, 0, -.1, 0));
    for (let i = 0; i < 7; i++) g.add(M(boxG(1.7, 2.2, .12), C.lat(), -4.9, 1.1, -5.4 + i * 1.75, 0, PI / 2, 0));
    g.add(M(boxG(3, .12, 3), C.roof(), -3.2, 2.8, -4, .2, 0, 0)); for (const s of [-1, 1]) for (const t of [-1, 1]) g.add(M(boxG(.15, 2.8, .15), C.wood(), -3.2 + s * 1.3, 1.4, -4 + t * 1.3));
    B.bake(g); col(cx, cz, 4.1);
    W.bath = [];
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .2; W.bath.push({ x: cx + Math.cos(a) * 2.6, y: -.35, z: cz + Math.sin(a) * 2.6, r: Math.atan2(-Math.cos(a), -Math.sin(a)), kind: 'bath' }); }
    W.bathSteam = new THREE.Vector3(cx, .4, cz);
    // 湯屋後方小屋
    for (const [x, z, w] of [[168, -12, 9]]) { const { g: h } = house({ w, d: 7, floors: rand() < .5 ? 2 : 1, wall: '#e3d9c3', rand }); h.position.set(x, 0, z); h.rotation.y = -PI / 2; B.bake(h); box(x - 0, z - w / 2, x + 7.5, z + w / 2); }
  }

  // 背景街區（instanced）
  {
    const n = 900; const fac = new THREE.TextureLoader().load('img/tex/facade.jpg'); fac.colorSpace = THREE.SRGBColorSpace; fac.anisotropy = 4; // 手繪町家立面
    const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('bgw', { color: '#ffffff', map: fac }), n);
    const sh = new THREE.Shape(); sh.moveTo(-.5, 0); sh.lineTo(.5, 0); sh.lineTo(0, .45); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false }); rg.translate(0, 0, -.5); rg.rotateY(PI / 2);
    const roofs = new THREE.InstancedMesh(rg, std('bgr', { color: '#4c535d', roughness: .7 }), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); let k = 0;
    for (let gx = -260; gx < 260 && k < n; gx += 11) for (let gz = -170; gz < 170 && k < n; gz += 10) {
      if (Math.abs(gz) < 19) continue; if (gx > 102 && gx < 148) continue; if (gx < -96 && gx > -152 && Math.abs(gz) < 30) continue;
      if (gx > 140 && gx < 190 && Math.abs(gz) < 34) continue; if (gx > 132 && gx < 228 && gz > 28 && gz < 120) continue; if (gx > -142 && gx < -108 && gz < -20 && gz > -90) continue; if (gx > -196 && gx < -50 && gz < -76 && gz > -170) continue; // 名所區・妖怪の森
      if (gx > 132 && gx < 224 && gz < -30 && gz > -114) continue; if (Math.abs(gx - 8) < 6 && Math.abs(gz + 26) < 6) continue; if (gx > 74 && gx < 104 && gz < -28 && gz > -146) continue; if (gx > -60 && gx < 104 && gz < -50 && gz > -146) continue; // 隅田川河岸・新開地
      if (gx > -212 && gx < -94 && gz > 22 && gz < 148) continue; if (gx > -110 && gx < -12 && gz > 36 && gz < 150) continue; if (gx > 176 && gx < 274 && Math.abs(gz) < 46) continue; // 郊外農村・溫泉鄉 if (gx > -296 && gx < -206 && gz > 46 && gz < 138) continue; // 名所南區・江戶城
      if (rand() < .1) continue;
      const w = 6 + rand() * 4, d = 6 + rand() * 3, h = 2.8 + (rand() < .4 ? 2.4 : 0);
      const x = gx + (rand() - .5) * 3, z = gz + (rand() - .5) * 2, ry = rand() < .5 ? 0 : PI / 2;
      e.set(0, ry, 0); q.setFromEuler(e);
      m4.compose(new THREE.Vector3(x, h / 2, z), q, new THREE.Vector3(w, h, d)); walls.setMatrixAt(k, m4);
      m4.compose(new THREE.Vector3(x, h, z), q, new THREE.Vector3(w + 1, d * .9, d + 1)); roofs.setMatrixAt(k, m4); k++;
    }
    { const wc = ['#ffffff', '#f6efe2', '#efe6d6', '#fbf4e8', '#e8dcc8', '#f2e8da'], rc = ['#4c535d', '#3f4650', '#5a4a3e', '#4d5a52', '#565b66', '#6a5848'], col = new THREE.Color(), r2 = rng(99);
      for (let i = 0; i < k; i++) { walls.setColorAt(i, col.set(wc[Math.floor(r2() * wc.length)])); roofs.setColorAt(i, col.set(rc[Math.floor(r2() * rc.length)])); } walls.material.color.set('#ffffff'); roofs.material.color.set('#ffffff'); }
    walls.count = roofs.count = k; walls.castShadow = roofs.castShadow = true; walls.receiveShadow = roofs.receiveShadow = true;
    scene.add(walls, roofs);
    for (let i = 0; i < 70; i++) { const x = -250 + rand() * 500, z = (rand() < .5 ? -1 : 1) * (25 + rand() * 140); if (x > 100 && x < 150) continue; if (x > -196 && x < -50 && z < -76) continue; if (x > 74 && x < 112 && z < -28 && z > -146) continue; if (x > -56 && x < 90 && z < -50 && z > -144) continue; if (x > -300 && x < -94 && z > 22 && z < 148) continue; if (x > -106 && x < -16 && z > 40 && z < 140) continue; if (x > 178 && x < 272 && Math.abs(z) < 44) continue; (rand() < .5 ? pine : sakura)(B, x, z, 1 + rand() * .6, rand); }
  }

  // 遠景：富士山、江戶城、群山
  {
    const fogless = (c) => { const m = new THREE.MeshLambertMaterial({ color: c, fog: false }); m.userData.base = new THREE.Color(c); W.far.push(m); return m; };
    const pts = []; for (let i = 0; i <= 20; i++) { const y = i / 20 * .96; const r = 1 - Math.pow(y, .75); pts.push(new THREE.Vector2(r * 900, y * 520)); } pts.push(new THREE.Vector2(0, .955 * 520));
    const fg = new THREE.LatheGeometry(pts, 48); const cols = []; const pos = fg.attributes.position;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 520; const ang = Math.atan2(pos.getZ(i), pos.getX(i)); const snow = y > .62 + Math.sin(ang * 9) * .06 ? 1 : 0; const c = snow ? new THREE.Color('#f4f6fb') : new THREE.Color('#5a6c8c'); cols.push(c.r, c.g, c.b); }
    fg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const fm = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }); fm.userData.base = new THREE.Color('#ffffff'); W.far.push(fm); W.fujiMat = fm;
    const fuji = new THREE.Mesh(fg, fm); fuji.position.set(-2300, -40, -140); fuji.scale.set(1.35, 1.35, 1.35); scene.add(fuji); W.fuji = fuji;
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r = 1300 + rand() * 200; if (Math.abs(a - Math.PI) < .45) continue; const m = new THREE.Mesh(new THREE.ConeGeometry(300 + rand() * 300, 90 + rand() * 120, 7), fogless('#4f6278')); m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); m.scale.z = .5 + rand() * .5; scene.add(m); }
    // 江戶城
    const cg = new THREE.Group(); cg.position.set(260, 0, -560);
    const wm = fogless('#e9e6dc'), rm = fogless('#3d4a52'), sm = fogless('#7d7a70'), gm = fogless('#caa44a');
    const base = new THREE.Mesh(new THREE.CylinderGeometry(52, 70, 22, 4), sm); base.rotation.y = PI / 4; base.position.y = 11; cg.add(base);
    let y = 22; for (let i = 0; i < 5; i++) { const s = 40 - i * 7; const b = new THREE.Mesh(new THREE.BoxGeometry(s, 9, s * .8), wm); b.position.y = y + 4.5; cg.add(b); const r = new THREE.Mesh(new THREE.ConeGeometry(s * .85, 6, 4), rm); r.rotation.y = PI / 4; r.scale.z = .8; r.position.y = y + 11; cg.add(r); y += 11; }
    for (const s of [-1, 1]) { const sh = new THREE.Mesh(new THREE.ConeGeometry(1.2, 4, 6), gm); sh.position.set(s * 6, y + 2, 0); cg.add(sh); }
    for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(160, 8, 3), wm); t.position.set(s * 0, 4, s * 70); cg.add(t); }
    scene.add(cg);
  }

  buildTemple({ M, boxG, C, std, glow, toro, pine, B, W, col, box, rand, TX, lanternMat, LANTERN_G, scene });
  buildMeisho({ M, boxG, C, std, glow, toro, pine, B, W, col, box, rand, TX, lanternMat, LANTERN_G, scene });
  buildMeisho2({ M, boxG, std, toro, pine, sakura, B, W, col, box, rand, TX, scene });
  buildKashi({ M, boxG, std, willow, toro, B, W, col, TX, scene });
  buildHomeArea({ M, boxG, std, B, W, col, TX, scene });
  buildHana({ M, boxG, std, B, W, col, TX, scene });
  buildFarm({ M, boxG, std, B, W, col, TX, scene, pine });
  buildOnsen({ M, boxG, std, B, W, col, TX, scene }); buildYoichi({ M, boxG, std, B, W, col, TX, scene });
  wblk(157, 199, 0, 27, -104.5, -77.6); wblk(167.4, 175.3, 0, 21, -50.6, -43.4); wblk(180.7, 188.6, 0, 21, -50.6, -43.4); wblk(165, 191, 9.6, 21, -54, -40);
  wblk(198, 208, 6.4, 10.5, -71, -61); wblk(-142.5, -129.6, 0, 9, -7, 7); wblk(154.6, 159.2, 1.8, 3.3, 7.6, 11.6);
  wblk(168, 175.5, 0, 7, -16.5, -7.5);

  B.finish(scene);

  // 河上小舟（動態）
  {
    const g = new THREE.Group(); const wd = C.woodL();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.4, .5, 6), wd); hull.position.y = .1; g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(.7, 1.6, 4), wd); bow.rotation.set(PI / 2, PI / 4, 0); bow.position.set(0, .1, 3.7); bow.scale.set(1, 1, .4); g.add(bow);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 4.5, 4), C.wood()); pole.position.set(.4, 1.2, -2.2); pole.rotation.x = .5; g.add(pole);
    g.traverse(o => o.castShadow = true); scene.add(g); W.boat = g;
  }

  const sun = new THREE.DirectionalLight('#fff', 2.5); sun.castShadow = true;
  sun.shadow.camera.left = sun.shadow.camera.bottom = -45; sun.shadow.camera.right = sun.shadow.camera.top = 45; sun.shadow.camera.near = 1; sun.shadow.camera.far = 220; sun.shadow.bias = -.0005; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#d8e4ff', '#9a7c54', 1.05); scene.add(hemi);
  scene.fog = new THREE.FogExp2('#c0d0dc', .006);
  const pool = []; for (let i = 0; i < 8; i++) { const l = new THREE.PointLight('#ffb070', 0, 13, 1.7); scene.add(l); pool.push(l); }
  const petals = new Petals(scene), ff = new Fireflies(scene), puffs = new Puffs(scene);
  for (const s of W.shops) { if (s.steam) puffs.emitter(s.steam, s.def.smoke ? 3 : 1.4, s.def.smoke ? 1.4 : .9, s.def.smoke ? '#9a9088' : '#ffffff'); if (s.chimney) puffs.emitter(s.chimney, 1, 2.6, '#a8a098', 1.2); }
  puffs.emitter(W.bathSteam, 5, 3, '#ffffff', .5);
  if (W.templeSmoke) puffs.emitter(W.templeSmoke, 3.5, 1.2, '#d8d4cc', .5);
  W.ringRope = () => { W.temple.ropeT = 2.2; }; W.strike = () => { W.temple.strikeT = 1.6; };

  // 手繪雲：14 朵合併成一個網格（1 次繪製），繞天空慢慢飄，顏色跟早晚變
  {
    const tex = new THREE.TextureLoader().load('img/tex/clouds.png'); tex.colorSpace = THREE.SRGBColorSpace;
    const r = rng(77), geos = [];
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * PI * 2 + r() * .3, R = 650 + r() * 450, w = 340 + r() * 380, h = w * .5, y = 190 + r() * 260, q = Math.floor(r() * 4);
      const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; const u0 = (q % 2) * .5, v0 = q < 2 ? .5 : 0;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + uv.getX(k) * .5, v0 + uv.getY(k) * .5);
      g.rotateY(-a - PI / 2); g.translate(Math.cos(a) * R, y, Math.sin(a) * R); geos.push(g);
    }
    const cm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide });
    const clouds = new THREE.Mesh(mergeGeometries(geos), cm); clouds.renderOrder = -0.5; clouds.frustumCulled = false; scene.add(clouds); W.clouds = clouds;
  }
  W.hemi = hemi; W.petals = petals; W.skyMat = skyMat; W.sunLight = sun; /* 給 weather.js 疊天氣用 */
  let lt = 0; const sunDir = new THREE.Vector3(); const tmp = new THREE.Vector3();
  W.update = (dt, time, tday, focus, camPos, quality) => {
    const D = sampleDay(tday);
    if (W.clouds) { const day = Math.max(0, Math.min(1, (D.hemi - .4) / .6)); W.clouds.rotation.y = time * .004; W.clouds.material.color.setRGB(1, 1, 1).lerp(D.sun, .35).multiplyScalar(.28 + .72 * day); W.clouds.material.opacity = .65 + .35 * day; }
    const th = (tday - .25) * PI * 2; sunDir.set(Math.cos(th) * .85, Math.sin(th), .42).normalize();
    skyMat.uniforms.uTop.value.copy(D.top); skyMat.uniforms.uBot.value.copy(D.bot); skyMat.uniforms.uSunDir.value.copy(sunDir); skyMat.uniforms.uSunCol.value.copy(D.sun); skyMat.uniforms.uStars.value = D.stars; skyMat.uniforms.uTime.value = time;
    sky.position.copy(camPos);
    const ld = sunDir.y > -.02 ? sunDir : tmp.copy(sunDir).negate();
    sun.position.copy(focus).addScaledVector(ld, 100); sun.target.position.copy(focus); sun.color.copy(D.sun); sun.intensity = D.sunI * (sunDir.y > -.02 ? Math.min(1, sunDir.y * 6 + .3) : .9);
    hemi.intensity = D.hemi; hemi.color.copy(D.top).lerp(new THREE.Color('#ffffff'), .5); hemi.groundColor.set('#8a6c48').multiplyScalar(.6 + D.hemi * .4);
    scene.fog.color.copy(D.fog); scene.fog.density = .0045 + D.lan * .0035;
    waterMat.uniforms.uTime.value = time; waterMat.uniforms.uSky.value.copy(D.bot).lerp(D.top, .3); waterMat.uniforms.uSunDir.value.copy(sunDir); waterMat.uniforms.uSunCol.value.copy(D.sun); waterMat.uniforms.uFog.value.copy(D.fog); waterMat.uniforms.uFogD.value = scene.fog.density; waterMat.uniforms.uGlow.value = D.lan;
    waterMat.uniforms.uDeep.value.set('#1d3b3a').multiplyScalar(.35 + .65 * (1 - D.lan));
    for (const m of GLOW) m.emissiveIntensity = D.lan * m.userData.k;
    for (const m of W.far) { m.color.copy(m.userData.base).lerp(D.fog, m === W.fujiMat ? .38 + D.lan * .2 : .62); }
    W.night = D.lan; W.D = D;
    // 燈籠點光源：每 0.4 秒挑最近的
    lt -= dt; if (lt < 0) { lt = .4; const near = W.lanterns.map(p => [p, p.distanceToSquared(focus)]).sort((a, b) => a[1] - b[1]).slice(0, pool.length); pool.forEach((l, i) => { if (near[i]) l.position.copy(near[i][0]).add(new THREE.Vector3(0, -.2, 0)); }); }
    pool.forEach((l, i) => l.intensity = D.lan * (quality > 0 ? 28 : 0) * (1 + Math.sin(time * 9 + i * 3) * .04));
    petals.update(dt, time, focus); ff.update(time, D.lan); puffs.update(dt, camPos);
    // 寺院：搖鈴繩、撞木擺動
    if (W.temple) {
      const T = W.temple;
      if (T.ropeT > 0) { T.ropeT -= dt; const k = T.ropeT / 2.2; T.rope.rotation.x = Math.sin((2.2 - T.ropeT) * 9) * .35 * k; T.rope.rotation.z = Math.sin((2.2 - T.ropeT) * 6.5) * .18 * k; } else T.rope.rotation.x = Math.sin(time * .8) * .02;
      if (T.striker) { if (T.strikeT > 0) { T.strikeT -= dt; const e = 1.6 - T.strikeT; T.striker.rotation.z = e < .45 ? -Math.sin(e / .45 * PI / 2) * .55 + Math.sin(e / .45 * PI) * .0 : (e < .55 ? -.55 + (e - .45) / .1 * .62 : .07 * Math.cos((e - .55) * 6) * Math.max(0, 1 - (e - .55))); } else T.striker.rotation.z = 0; }
    }
    // 小舟
    const bz = ((time * 1.6) % 360) - 180; W.boat.position.set(122 + Math.sin(time * .05) * 2, -.95 + Math.sin(time * 1.5) * .04, bz); W.boat.rotation.z = Math.sin(time * 1.2) * .03;
  };
  return W;
}

// 可走區域
export function walkable(x, z) {
  if (walkForest(x, z) || walkCave(x, z)) return true;
  if (x > -100 && x < 106 && Math.abs(z) < 6.9) return true;
  if (x >= -150 && x <= -98 && Math.abs(z) < 23.5) return x > -129.6 || Math.abs(z) > 7.5 || true;
  if (x >= 103 && x <= 111.6 && Math.abs(z) < 40) return true;
  if (x >= 110 && x <= 140 && Math.abs(z) < 2.15) return true;
  if (x >= 138.4 && x <= 185 && Math.abs(z) < 40) return true;
  if (x >= 140 && x <= 216 && z <= -38 && z >= -107) return true;
  if (x >= -126.1 && x <= -123.9 && z <= -23 && z >= -76) return true; // 千本鳥居
  if (walkSouth(x, z)) return true; // 名所南區・江戶城
  if (walkKashi(x, z)) return true; // 隅田川河岸
  if (walkHome(x, z)) return true; // 新開地（建地）
  if (walkHana(x, z)) return true; // 花街・金波楼
  if (walkFarm(x, z)) return true; // 郊外農村
  if (walkOnsen(x, z)) return true; // 溫泉鄉
  if (x >= 140 && x <= 216 && z >= 38 && z <= 112) { const P = KINKAKU_POND; return ((x - P.x) / (P.rx + 1)) ** 2 + ((z - P.z) / (P.rz + 1)) ** 2 > 1; } // 金閣寺庭園（池子不能走）
  return false;
}
export function heightAt(x, z) { return (x > 110 && x < 140 && Math.abs(z) < 2.6) ? ARCH(x) : 0; }
