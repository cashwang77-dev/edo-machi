// 江戶町繪圖引擎：PlayCanvas 2.25（WebGL2）
// 遊戲邏輯用 three 的「資料層」（場景樹／數學／幾何，不含繪圖器）描述世界，這裡每幀把場景鏡射到 PlayCanvas 來畫。
import * as THREE from 'three';
import * as pc from '../vendor/edo-pc.js';
const K = pc.K, IPI = 1 / Math.PI, tmpC = new THREE.Color(), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpS = new THREE.Sphere(), tmpB = new THREE.Box3();

// ================= 著色器 =================
const VS_DECL = `
#ifdef EDO_MAP
attribute vec2 vertex_texCoord0; uniform mat3 uMapT; varying vec2 vEU;
#endif
#ifdef EDO_VCOL
attribute vec4 vertex_color; varying vec3 vEC;
#endif
#ifdef EDO_ICOL
attribute vec4 aIC; varying vec3 vIC;
#endif
#ifdef EDO_RM
attribute vec2 aRM; varying vec2 vRM;
#endif
#ifdef EDO_ARR
attribute vec3 aUL; varying vec2 vAU; flat varying float vAL;
#endif
#ifdef EDO_TOON
varying float vWy; varying vec3 vOP;
#endif
`;
const VS_END = `
#ifdef EDO_MAP
vEU = (uMapT * vec3(vertex_texCoord0, 1.)).xy;
#endif
#ifdef EDO_VCOL
vEC = vertex_color.rgb;
#endif
#ifdef EDO_ICOL
vIC = aIC.rgb;
#endif
#ifdef EDO_RM
vRM = aRM;
#endif
#ifdef EDO_ARR
vAU = aUL.xy; vAL = aUL.z;
float edoK = fract(aUL.z + .5) - .5;
if (abs(edoK) > .004) { // 暖簾、長幟隨風飄：擺動量在層號小數（world.js CLOTH）
  vec3 p = vPositionW; float g = .55 + .45 * sin(p.x * .12 - uTimeE * 1.1);
  vPositionW += (edoK > 0. ? vec3(0., 0., 1.) : vec3(1., 0., 0.)) * abs(edoK) * g * (.32 * sin(uTimeE * 2.6 - (p.x + p.z) * 2.2 + p.y * 1.7) + .16 * sin(uTimeE * 4.3 + p.x * 3.7 + p.z * 3.1));
  gl_Position = matrix_viewProjection * vec4(vPositionW, 1.);
}
#endif
#ifdef EDO_TOON
vOP = vertex_position.xyz; vWy = vPositionW.y - dModelMatrix[3].y;
#endif
`;
const FS_DECL = `
uniform vec3 uDif; uniform float uOp;
#ifdef EDO_MAP
uniform sampler2D uMap; varying vec2 vEU;
#endif
#ifdef EDO_VCOL
varying vec3 vEC;
#endif
#ifdef EDO_ICOL
varying vec3 vIC;
#endif
#ifdef EDO_RM
varying vec2 vRM;
#else
uniform vec2 uRM;
#endif
#ifdef EDO_ARR
uniform mediump sampler2DArray uArr; varying vec2 vAU; flat varying float vAL;
#endif
#ifdef EDO_TOON
varying float vWy; varying vec3 vOP;
#endif
vec4 edoTex;
uniform float uTimeE;
uniform float uWet;
uniform vec3 uSkyE;
float edoH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float edoN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(edoH(i), edoH(i + vec2(1., 0.)), f.x), mix(edoH(i + vec2(0., 1.)), edoH(i + vec2(1., 1.)), f.x), f.y); }
`;
const ALBEDO = `
void getAlbedo() {
  dAlbedo = uDif;
  #ifdef EDO_MAP
    edoTex = texture2D(uMap, vEU); dAlbedo *= edoTex.rgb;
  #endif
  #ifdef EDO_ARR
    edoTex = texture(uArr, vec3(vAU, floor(vAL + .5))); dAlbedo *= edoTex.rgb;
  #endif
  #ifdef EDO_VCOL
    dAlbedo *= vEC;
  #endif
  #ifdef EDO_ICOL
    dAlbedo *= vIC;
  #endif
}`;
const OPACITY = `
void getOpacity() {
  dAlpha = uOp;
  #ifdef EDO_MAP
    dAlpha *= texture2D(uMap, vEU).a;
  #endif
}`;
const EMISSION = `
uniform vec3 uEmi;
#ifdef EDO_EMAP
uniform sampler2D uEmiMap;
#endif
void getEmission() {
  dEmission = uEmi;
  #ifdef EDO_EMAP
    dEmission *= texture2D(uEmiMap, vEU).rgb;
  #endif
  #ifdef EDO_EARR
    dEmission *= edoTex.rgb;
  #endif
}`;
const RM_X = `
#ifdef EDO_RM
#define EDO_R vRM.x
#define EDO_MT vRM.y
#else
#define EDO_R uRM.x
#define EDO_MT uRM.y
#endif
`;
const GLOSS = RM_X + `
void getGlossiness() { float r = clamp(EDO_R, .05, 1.); r = mix(r, min(r, .28), uWet * smoothstep(.5, .95, dVertexNormalW.y)); dGlossiness = 1. - r + .0000001; }`; // uWet：下雨時朝上的表面變濕亮
const METAL = `
void getMetalness() {
  #ifdef EDO_RM
    dMetalness = vRM.y;
  #else
    dMetalness = uRM.y;
  #endif
}`;
// 半球光：天空色／地面反彈色；屋簷底、牆腳會被地面反彈的暖光照亮
const AMBIENT = `
uniform vec3 uHemiS, uHemiG;
void addAmbient(vec3 worldNormal) {
  dDiffuseLight += mix(uHemiG, uHemiS, .5 * worldNormal.y + .5);
}`;
const LAMBERT = `
float getLightDiffuse(vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm) {
  float d = dot(worldNormal, -lightDirNorm);
  #ifdef EDO_TOON
    float q = clamp(d * .5 + .5, 0., .9999) * 4.; float i = floor(q), f = smoothstep(.90, 1., q - i);
    vec4 T = vec4(.5294, .7137, .8863, 1.); // 四階色階，交界留一點點柔邊
    return mix(T[int(i)], T[min(int(i) + 1, 3)], f);
  #else
    return max(d, 0.);
  #endif
}`;
const FALLOFF = `
float getFalloffWindow(float lightRadius, vec3 lightDir) { float s = dot(lightDir, lightDir) / (lightRadius * lightRadius); return square(saturate(1. - s * s)); }
float getFalloffInvSquared(float lightRadius, vec3 lightDir) {
  float d2 = dot(lightDir, lightDir); float s = d2 / (lightRadius * lightRadius);
  return min(pow(d2, -.85), 100.) * square(saturate(1. - s * s));
}`;
const END = `
  gl_FragColor.rgb = combineColor(litArgs_albedo, litArgs_sheen_specularity, litArgs_clearcoat_specularity);
  gl_FragColor.rgb += litArgs_emission;
  #ifdef EDO_POOL
  if (uWet > .02) { // 雨天積水：低窪處映天光、雨滴打出漣漪
    vec2 q = vPositionW.xz; float n = edoN(q * .33) * .65 + edoN(q * 1.1) * .35, pd = smoothstep(.5, .62, n) * uWet, rp = 0.;
    vec2 c = floor(q * 1.6), f = fract(q * 1.6) - .5; float h = edoH(c), t = fract(uTimeE * .9 + h * 7.), r = length(f - (vec2(h, fract(h * 57.)) - .5) * .4);
    rp = smoothstep(.05, 0., abs(r - t * .32)) * (1. - t);
    float fr = .16 + .84 * pow(1. - max(dot(vec3(0., 1., 0.), dViewDirW), 0.), 4.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb * (1. - .3 * pd), uSkyE, pd * min(fr + rp * .35, .85));
  }
  #endif
  #ifdef EDO_TOON
  {
    vec3 o = gl_FragColor.rgb;
    #ifdef EDO_OKUMI
    if (vOP.z > 0. && vOP.y < .17) { float ex = -.03 - (.17 - vOP.y) * .06, dl = vOP.x - ex; // 右衽交疊線
      o *= 1. - .38 * (1. - smoothstep(.0, .006, abs(dl))); if (dl > .006 && dl < .016) o *= 1.08; }
    #endif
    float lum = dot(o, vec3(.299, .587, .114)), base = max(dot(litArgs_albedo, vec3(.299, .587, .114)), .02);
    float shd = clamp(lum / base, 0., 1.5); o *= mix(vec3(1.06, .9, .92), vec3(1.), smoothstep(.5, .95, shd)); // 手繪風暖色陰影
    float ndv = abs(dot(litArgs_worldNormal, dViewDirW));
    o *= mix(.74, 1., smoothstep(.06, .42, ndv));               // 邊緣暗化（描邊感）
    o += litArgs_albedo * dDiffuseLight * pow(1. - ndv, 3.) * .3; // 柔和邊緣光
    o *= mix(.86, 1., smoothstep(.02, .32, vWy));               // 腳邊略暗（接地感）
    gl_FragColor.rgb = o;
  }
  #endif
  gl_FragColor.rgb = addFog(gl_FragColor.rgb);
  gl_FragColor.rgb = toneMap(gl_FragColor.rgb);
  gl_FragColor.rgb = gammaCorrectOutput(gl_FragColor.rgb);
`;
// 不受光材質（Basic／Sprite／Points／Line）與自訂 ShaderMaterial 共用的前置
const PRE_VS = `
attribute vec3 vertex_position;
#ifdef INSTANCING
attribute vec4 instance_line1, instance_line2, instance_line3, instance_line4;
#endif
uniform mat4 matrix_model; uniform vec3 view_position;
#define position vertex_position
#define viewMatrix matrix_view
#define projectionMatrix matrix_projection
#define cameraPosition view_position
#ifdef INSTANCING
#define modelMatrix (matrix_model * mat4(instance_line1, instance_line2, instance_line3, instance_line4))
#else
#define modelMatrix matrix_model
#endif
#define modelViewMatrix (matrix_view * modelMatrix)
#ifdef PREPASS_PASS
varying float vLinearDepth;
#endif
`;
const PRE_FS = `
#include "gammaPS"
#include "tonemappingPS"
#include "fogPS"
#ifdef PREPASS_PASS
varying float vLinearDepth;
#include "floatAsUintPS"
#endif
uniform vec3 view_position;
uniform mat4 matrix_view;
#define cameraPosition view_position
#define viewMatrix matrix_view
`;
const OUT_FS = `
  #ifdef PREPASS_PASS
    gl_FragColor = float2vec4(vLinearDepth);
  #else
    #ifndef EDO_NOFOG
      gl_FragColor.rgb = addFog(gl_FragColor.rgb);
    #endif
    #ifndef EDO_NOTONE
      gl_FragColor.rgb = toneMap(gl_FragColor.rgb);
    #endif
    gl_FragColor.rgb = gammaCorrectOutput(gl_FragColor.rgb);
  #endif
`;
const BASIC_VS = `
#include <common>
#ifdef EDO_POINTS
#undef EDO_MAP
#endif
#if defined(EDO_MAP) || defined(EDO_UV)
attribute vec2 vertex_texCoord0;
#define uv vertex_texCoord0
#endif
#ifdef EDO_NRM
attribute vec3 vertex_normal;
#define normal vertex_normal
#endif
#ifdef EDO_MAP
uniform mat3 uMapT; varying vec2 vMapUv;
#endif
#ifdef EDO_VCOL
attribute vec4 vertex_color; varying vec4 vColor;
#endif
#ifdef EDO_ICOL
attribute vec4 aIC; varying vec3 vIC;
#endif
#ifdef EDO_SPRITE
uniform vec2 uCenter; uniform float uRot;
#endif
#ifdef EDO_POINTS
uniform float uSize, uPtScale;
#endif
void main() {
  #ifdef EDO_MAP
    vMapUv = (uMapT * vec3(vertex_texCoord0, 1.)).xy;
  #endif
  #ifdef EDO_VCOL
    vColor = vertex_color;
  #endif
  #ifdef EDO_ICOL
    vIC = aIC.rgb;
  #endif
  vec3 transformed = vertex_position;
  #include <begin_vertex>
  #ifdef EDO_SPRITE
    vec4 mvPosition = matrix_view * matrix_model[3];
    vec2 sc = vec2(length(matrix_model[0].xyz), length(matrix_model[1].xyz));
    #ifdef EDO_NOATT
      sc *= -mvPosition.z;
    #endif
    vec2 al = (vertex_position.xy - (uCenter - vec2(.5))) * sc;
    mvPosition.xy += vec2(cos(uRot) * al.x - sin(uRot) * al.y, sin(uRot) * al.x + cos(uRot) * al.y);
  #else
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
  #endif
  gl_Position = matrix_projection * mvPosition;
  #ifdef EDO_POINTS
    gl_PointSize = uSize;
    #ifndef EDO_NOATT
      gl_PointSize *= uPtScale / max(-mvPosition.z, .001);
    #endif
  #endif
  #ifdef PREPASS_PASS
    vLinearDepth = -mvPosition.z;
  #endif
}`;
const BASIC_FS = `
#include <common>
uniform vec3 uDif; uniform float uOp;
#ifdef EDO_MAP
uniform sampler2D map;
#ifndef EDO_POINTS
varying vec2 vMapUv;
#endif
#endif
#ifdef EDO_VCOL
varying vec4 vColor;
#endif
#ifdef EDO_ICOL
varying vec3 vIC;
#endif
#ifdef EDO_ALPHA
uniform float uAT;
#endif
void main() {
  vec4 diffuseColor = vec4(uDif, uOp);
  #include <map_fragment>
  #ifdef EDO_VCOL
    diffuseColor *= vColor;
  #endif
  #ifdef EDO_ICOL
    diffuseColor.rgb *= vIC;
  #endif
  #ifdef EDO_ALPHA
    if (diffuseColor.a < uAT) discard;
  #endif
  #ifndef EDO_BLEND
    diffuseColor.a = 1.;
  #endif
  gl_FragColor = diffuseColor;
  ${OUT_FS}
}`;
const MAP_FRAG = `
  #ifdef EDO_MAP
    #ifdef EDO_POINTS
      diffuseColor *= texture2D(map, (uMapT * vec3(gl_PointCoord.x, 1. - gl_PointCoord.y, 1.)).xy);
    #else
      diffuseColor *= texture2D(map, vMapUv);
    #endif
  #endif`;
const INST_ATTR = { instance_line1: K.SEMANTIC_ATTR11, instance_line2: K.SEMANTIC_ATTR12, instance_line3: K.SEMANTIC_ATTR14, instance_line4: K.SEMANTIC_ATTR15 };
// three 屬性名 → PlayCanvas 語意（自訂屬性固定位置）
const SEM = { position: K.SEMANTIC_POSITION, normal: K.SEMANTIC_NORMAL, uv: K.SEMANTIC_TEXCOORD0, color: K.SEMANTIC_COLOR, aRM: K.SEMANTIC_TEXCOORD2, aUL: K.SEMANTIC_TEXCOORD3, seed: K.SEMANTIC_TEXCOORD1, e: K.SEMANTIC_TEXCOORD5 };
const strip = s => s.replace(/^\s*#include <[^>]+>\s*$/gm, '');

// ================= 貼圖 =================
const WRAP = { [THREE.RepeatWrapping]: K.ADDRESS_REPEAT, [THREE.ClampToEdgeWrapping]: K.ADDRESS_CLAMP_TO_EDGE, [THREE.MirroredRepeatWrapping]: K.ADDRESS_MIRRORED_REPEAT };
const FILT = { [THREE.NearestFilter]: K.FILTER_NEAREST, [THREE.LinearFilter]: K.FILTER_LINEAR, [THREE.NearestMipmapNearestFilter]: K.FILTER_NEAREST_MIPMAP_NEAREST, [THREE.NearestMipmapLinearFilter]: K.FILTER_NEAREST_MIPMAP_LINEAR, [THREE.LinearMipmapNearestFilter]: K.FILTER_LINEAR_MIPMAP_NEAREST, [THREE.LinearMipmapLinearFilter]: K.FILTER_LINEAR_MIPMAP_LINEAR };
class Textures {
  constructor(dev) { this.dev = dev; this.m = new Map(); this.once = []; this.white = this.make(1, 1, { data: new Uint8Array([255, 255, 255, 255]), width: 1, height: 1 }, {}); }
  make(w, h, img, t) {
    const mip = t.generateMipmaps !== false && t.minFilter !== undefined && t.minFilter !== THREE.LinearFilter && t.minFilter !== THREE.NearestFilter, srgb = t.colorSpace === THREE.SRGBColorSpace;
    const x = new pc.Texture(this.dev, { name: 'edo', width: w, height: h, format: srgb ? K.PIXELFORMAT_SRGBA8 : K.PIXELFORMAT_RGBA8, mipmaps: mip, flipY: t.flipY ?? false, premultiplyAlpha: !!t.premultiplyAlpha,
      minFilter: FILT[t.minFilter] ?? K.FILTER_LINEAR, magFilter: FILT[t.magFilter] ?? K.FILTER_LINEAR, addressU: WRAP[t.wrapS] ?? K.ADDRESS_CLAMP_TO_EDGE, addressV: WRAP[t.wrapT] ?? K.ADDRESS_CLAMP_TO_EDGE, anisotropy: t.anisotropy || 1, ...(t.isDataArrayTexture ? { arrayLength: img.depth } : {}) });
    if (t.isDataArrayTexture) { const up = x.impl.upload; x.impl.upload = function (d, q) { d.setUnpackFlipY(false); d.setUnpackPremultiplyAlpha(false); return up.call(this, d, q); }; // 用到才產生像素、上傳完就放掉（見 world.js arrMat）
      const n = img.depth, sz = w * h * 4; let hold = null; Object.defineProperty(x._levels, 0, { configurable: true, enumerable: true, get() { if (!hold) { const d = img.data; hold = Array.from({ length: n }, (_, i) => d.subarray(i * sz, (i + 1) * sz)); } return hold; }, set() {} }); x.upload(); this.once.push({ x, f: () => { hold = null; t.onUpdate && t.onUpdate(t); } });
    } else { x._levels[0] = img.data ? (img.data instanceof Uint8Array ? img.data : new Uint8Array(img.data.buffer, img.data.byteOffset, img.data.byteLength)) : img; x.upload(); }
    return x;
  }
  get(t) {
    if (!t) return this.white; if (t._pc) return t._pc; // 內部貼圖（RenderTarget）
    let r = t.__e; const im = t.source.data; if (!im) return this.white;
    if (r && r.v === t.version && r.sv === t.source.version && !r.dead) return r.x;
    const w = im.width || im.videoWidth || im.naturalWidth, h = im.height || im.videoHeight || im.naturalHeight; if (!w || !h || (im.tagName === 'IMG' && !im.complete)) return this.white;
    const key = [t.source.uuid, t.colorSpace, t.wrapS, t.wrapT, t.minFilter, t.magFilter, t.anisotropy, t.flipY, t.generateMipmaps].join('_');
    if (r && r.key !== key) { this.drop(t); r = null; }
    let s = this.m.get(key);
    if (!s) this.m.set(key, s = { x: null, sv: -1, users: 0 });
    if (s.sv !== t.source.version || !s.x || s.x.width !== w || s.x.height !== h) {
      if (s.x && s.x.width === w && s.x.height === h && !t.isDataArrayTexture) { s.x._levels[0] = im.data || im; s.x.upload(); } else { s.x && s.x.destroy(); s.x = this.make(w, h, im, t); }
      s.sv = t.source.version;
    }
    if (!r) { s.users++; r = t.__e = { key }; Object.defineProperty(t, '__e', { enumerable: false }); if (!t.__eh) { t.__eh = 1; t.addEventListener('dispose', () => this.drop(t)); } }
    r.v = t.version; r.sv = t.source.version; return r.x = s.x;
  }
  drop(t) { const r = t.__e; if (!r) return; const s = this.m.get(r.key); if (s && --s.users <= 0) { s.x && s.x.destroy(); this.m.delete(r.key); } Object.defineProperty(t, '__e', { value: undefined, writable: true, configurable: true, enumerable: false }); }
  after() { if (this.once.length) this.once = this.once.filter(o => { if (o.x._needsUpload) return true; o.f(); return false; }); }
}

// ================= 幾何 =================
const TY = [[Float32Array, K.TYPE_FLOAT32, 4], [Uint8Array, K.TYPE_UINT8, 1], [Uint8ClampedArray, K.TYPE_UINT8, 1], [Int8Array, K.TYPE_INT8, 1], [Uint16Array, K.TYPE_UINT16, 2], [Int16Array, K.TYPE_INT16, 2]];
let GEOS = 0;
class Geo {
  constructor(dev, g, need) {
    this.dev = dev; this.g = g; this.meshes = new Map(); this.refs = 0; GEOS++; this.need = need; this.build();
    g.addEventListener('dispose', this.onD = () => this.destroy());
  }
  build() {
    const g = this.g, n = this.n = g.attributes.position.count; this.src = [];
    for (const k in g.attributes) { const a = g.attributes[k]; if (!a.isInterleavedBufferAttribute) continue; const s = a.itemSize, d = new Float32Array(a.count * s); for (let i = 0; i < a.count; i++) for (let j = 0; j < s; j++) d[i * s + j] = a.getComponent(i, j); g.setAttribute(k, new THREE.BufferAttribute(d, s)); } // Sprite 的交錯頂點攤平
    if ((this.need & 1) && !g.attributes.normal) g.computeVertexNormals();
    if ((this.need & 2) && !g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if ((this.need & 4) && !g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    const desc = [];
    for (const k in g.attributes) {
      const a = g.attributes[k], sem = SEM[k]; if (!sem || a.isInterleavedBufferAttribute) continue;
      let ty = TY.find(t => a.array instanceof t[0]), comp = a.itemSize, conv = null; if (!ty) { ty = TY[0]; conv = 'f'; }
      if ((comp * ty[2]) % 4) { comp = Math.ceil(comp * ty[2] / 4) * 4 / ty[2]; conv = 'pad'; }
      desc.push({ semantic: sem, components: comp, type: ty[1], normalize: !!a.normalized }); this.src.push({ k, a, v: a.version, T: ty[0], comp, conv, bytes: comp * ty[2] * n });
    }
    const fmt = new pc.VertexFormat(this.dev, desc, n); let off = 0;
    for (const s of this.src) { const el = fmt.elements[this.src.indexOf(s)]; s.off = el.offset; off = Math.max(off, s.off + s.bytes); }
    this.bytes = fmt.verticesByteSize || off;
    this.vb = new pc.VertexBuffer(this.dev, fmt, n, { usage: K.BUFFER_STATIC, data: this.pack() }); this.lazy(this.vb, () => this.pack());
    const ix = g.index; this.ixA = ix; this.ixV = ix ? ix.version : 0; this.ib = null;
    if (ix) { const mk = () => { const a = ix.array, u32 = n > 65535; return (u32 ? (a instanceof Uint32Array ? a : new Uint32Array(a)) : (a instanceof Uint16Array ? a : new Uint16Array(a))); }; const d = mk(); this.ib = new pc.IndexBuffer(this.dev, n > 65535 ? K.INDEXFORMAT_UINT32 : K.INDEXFORMAT_UINT16, ix.count, K.BUFFER_STATIC, d.byteOffset || d.byteLength !== d.buffer.byteLength ? d.slice().buffer : d.buffer); this.lazy(this.ib, () => { const q = mk(); return q.byteOffset || q.byteLength !== q.buffer.byteLength ? q.slice().buffer : q.buffer; }); }
    this.box();
  }
  lazy(b, f) { const n = b.numBytes; let hold = null; Object.defineProperty(b, 'storage', { configurable: true, get: () => hold || (this.dead ? { byteLength: n } : f()), set: v => { hold = v; } }); b.edoHold = v => { hold = v; }; } // 不重複保留頂點資料：顯示卡重置時再重新打包
  pack() {
    const buf = new ArrayBuffer(this.bytes);
    for (const s of this.src) {
      const a = s.a, src = a.array; if (!s.conv && a.itemSize === s.comp) { new s.T(buf, s.off, s.comp * this.n).set(src.length > s.comp * this.n ? src.subarray(0, s.comp * this.n) : src); continue; }
      const d = new s.T(buf, s.off, s.comp * this.n), c = a.itemSize; for (let i = 0; i < this.n; i++) for (let j = 0; j < s.comp; j++) d[i * s.comp + j] = j < c ? src[i * c + j] : (s.T === Uint8Array ? 255 : 1);
    }
    return buf;
  }
  box() { const g = this.g; if (!g.boundingBox || this.dyn) g.computeBoundingBox(); const b = g.boundingBox; this.bb = b; for (const m of this.meshes.values()) this.setBox(m); }
  setBox(m) { const b = this.bb; m.aabb.center.set((b.min.x + b.max.x) / 2 || 0, (b.min.y + b.max.y) / 2 || 0, (b.min.z + b.max.z) / 2 || 0); m.aabb.halfExtents.set((b.max.x - b.min.x) / 2 || 0, (b.max.y - b.min.y) / 2 || 0, (b.max.z - b.min.z) / 2 || 0); }
  sync(need, frame) {
    if (this.fr === frame && (this.need & need) === need) return; this.fr = frame; const g = this.g;
    if ((this.need & need) !== need || g.index !== this.ixA || g.attributes.position.count !== this.n || this.src.some(s => g.attributes[s.k] !== s.a)) { this.need |= need; this.rebuild(); return; }
    let ch = false, pos = false; for (const s of this.src) if (s.a.version !== s.v) { s.v = s.a.version; ch = true; if (s.k === 'position') pos = true; }
    if (ch) { this.dyn = true; this.vb.edoHold(this.pack()); this.vb.unlock(); this.vb.edoHold(null); if (pos) this.box(); }
    if (this.ib && g.index.version !== this.ixV) { this.ixV = g.index.version; this.ib.unlock(); }
    const r = g.drawRange; if (this.dr0 !== r.start || this.dr1 !== r.count) { this.dr0 = r.start; this.dr1 = r.count; for (const m of this.meshes.values()) this.range(m); }
  }
  rebuild() { const v = this.vb, i = this.ib; this.build(); for (const m of this.meshes.values()) { m.vertexBuffer = this.vb; m.indexBuffer[0] = this.ib; this.setBox(m); this.range(m); } v.destroy(); i && i.destroy(); this.ver = (this.ver || 0) + 1; }
  range(m) { const g = this.g, all = this.ib ? g.index.count : this.n, gr = m.edoGr, p = m.primitive[0]; let s = gr ? gr.start : 0, e = gr ? gr.start + gr.count : all; s = Math.max(s, g.drawRange.start); e = Math.min(e, all, g.drawRange.start + g.drawRange.count); p.base = s; p.count = Math.max(0, e - s); }
  mesh(i, prim) {
    const k = i + '_' + prim; let m = this.meshes.get(k); if (m) return m;
    m = new pc.Mesh(this.dev); m.vertexBuffer = this.vb; m.indexBuffer[0] = this.ib; m.primitive[0] = { type: prim, base: 0, count: 0, indexed: !!this.ib }; m.edoGr = i >= 0 ? this.g.groups[i] : null; m.aabb = new pc.BoundingBox(); this.setBox(m); this.range(m); m.incRefCount(); this.meshes.set(k, m); return m;
  }
  destroy() { if (this.dead) return; this.dead = true; GEOS--; this.g.removeEventListener('dispose', this.onD); for (const m of this.meshes.values()) { m.vertexBuffer = null; m.indexBuffer.length = 0; m.indexBuffer[0] = null; } this.meshes.clear(); this.vb.destroy(); this.ib && this.ib.destroy(); if (this.g.__e === this) this.g.__e = null; }
}

// ================= 材質 =================
const BL = m => !m.transparent && m.blending === THREE.NormalBlending ? K.BLEND_NONE : m.blending === THREE.AdditiveBlending ? K.BLEND_ADDITIVEALPHA : m.blending === THREE.MultiplyBlending ? K.BLEND_MULTIPLICATIVE : K.BLEND_NORMAL;
const CU = m => m.side === THREE.DoubleSide ? K.CULLFACE_NONE : m.side === THREE.BackSide ? K.CULLFACE_FRONT : K.CULLFACE_BACK;
let MID = 0;
class Mat {
  constructor(R, m, kind, ic) {
    this.R = R; this.m = m; this.kind = kind; this.ic = ic; this.lit = !!(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshToonMaterial || m.isMeshPhongMaterial); this.sig = ''; this.build();
    m.addEventListener('dispose', this.onD = () => { this.dead = true; });
  }
  signature() { const m = this.m; return (m.transparent ? 1 : 0) + '|' + m.blending + '|' + m.side + '|' + (m.depthWrite ? 1 : 0) + (m.depthTest ? 1 : 0) + '|' + (m.alphaTest > 0 ? 1 : 0) + '|' + (m.map ? 1 : 0) + (m.emissiveMap ? 1 : 0) + (m.vertexColors ? 1 : 0) + (m.fog ? 1 : 0) + (m.toneMapped ? 1 : 0) + (m.flatShading ? 1 : 0) + '|' + (m.polygonOffset ? m.polygonOffsetFactor + ',' + m.polygonOffsetUnits : ''); }
  get need() { const m = this.m; return this.lit ? 1 | (m.map ? 2 : 0) | (m.vertexColors ? 4 : 0) : m.isShaderMaterial ? 0 : (m.map && this.kind !== 'points' ? 2 : 0) | (m.vertexColors ? 4 : 0); }
  build() {
    const m = this.m, old = this.p; this.sig = this.signature(); let p, u = this.uni = [];
    const D = (k, v = '') => p.setDefine(k, v);
    if (this.lit) {
      p = new pc.StandardMaterial(); const ud = m.userData, std = !!m.isMeshStandardMaterial;
      p.useSkybox = false; p.ambient.set(1, 1, 1); p.useMetalness = std; p.metalness = 1; p.gloss = 1; if (!std) { p.specular.set(0, 0, 0); } p.occludeDirect = false;
      p.useFog = m.fog !== false; p.useTonemap = m.toneMapped !== false; p.alphaTest = m.alphaTest || 0; p.twoSidedLighting = m.side === THREE.DoubleSide && !m.flatShading; p.flatShading = !!m.flatShading;
      if (m.map) { D('EDO_MAP'); p.setAttribute('vertex_texCoord0', K.SEMANTIC_TEXCOORD0); } if (m.vertexColors) { D('EDO_VCOL'); p.setAttribute('vertex_color', K.SEMANTIC_COLOR); } if (this.ic) { D('EDO_ICOL'); p.setAttribute('aIC', K.SEMANTIC_TEXCOORD4); }
      if (ud.edo) { D('EDO_RM'); p.setAttribute('aRM', K.SEMANTIC_TEXCOORD2); if (ud.edo.arr) { D('EDO_ARR'); p.setAttribute('aUL', K.SEMANTIC_TEXCOORD3); if (ud.edo.em) D('EDO_EARR'); } }
      if (m.emissiveMap && m.map) D('EDO_EMAP'); if (m.isMeshToonMaterial) D('EDO_TOON'); if (ud.edoOkumi) D('EDO_OKUMI'); if (ud.edoWind) D('EDO_WIND'); if (ud.edoPool) D('EDO_POOL');
    } else {
      let vs, fs; const attrs = { vertex_position: K.SEMANTIC_POSITION, ...INST_ATTR };
      if (m.isShaderMaterial) {
        const conv = s => s.replace(/#include <tonemapping_fragment>/g, 'gl_FragColor.rgb = toneMap(gl_FragColor.rgb);').replace(/#include <colorspace_fragment>/g, 'gl_FragColor.rgb = gammaCorrectOutput(gl_FragColor.rgb);').replace(/#include <fog_fragment>/g, 'gl_FragColor.rgb = addFog(gl_FragColor.rgb);');
        vs = PRE_VS + strip(m.vertexShader); fs = PRE_FS + strip(conv(m.fragmentShader)); u.push(m.uniforms);
        for (const k of ['uv', 'normal', 'color']) if (new RegExp('\\b' + k + '\\b').test(m.vertexShader)) vs = vs.replace('#ifdef PREPASS_PASS', `attribute vec${k === 'uv' ? 2 : 3} ${k};\n#ifdef PREPASS_PASS`), attrs[k] = SEM[k];
        for (const k of ['seed', 'e', 'aRM', 'aUL']) if (new RegExp('attribute \\w+ ' + k + '\\b').test(m.vertexShader)) attrs[k] = SEM[k];
      } else {
        const sh = { vertexShader: BASIC_VS, fragmentShader: BASIC_FS, uniforms: {} }; m.onBeforeCompile(sh, this.R); u.push(sh.uniforms);
        vs = PRE_VS + strip(sh.vertexShader); fs = PRE_FS + '#ifdef EDO_POINTS\nuniform mat3 uMapT;\n#endif\n' + strip(sh.fragmentShader.replace('#include <map_fragment>', MAP_FRAG));
        if (m.map && this.kind !== 'points') attrs.vertex_texCoord0 = K.SEMANTIC_TEXCOORD0; if (m.vertexColors) attrs.vertex_color = K.SEMANTIC_COLOR; if (this.ic) attrs.aIC = K.SEMANTIC_TEXCOORD4;
      }
      const h = this.R.shId(vs + '\0' + fs);
      p = new pc.ShaderMaterial({ uniqueName: 'edo' + h, vertexGLSL: vs, fragmentGLSL: fs, attributes: attrs });
      if (m.map) D('EDO_MAP'); if (m.vertexColors) D('EDO_VCOL'); if (this.ic) D('EDO_ICOL'); if (m.alphaTest > 0) D('EDO_ALPHA'); if (BL(m) !== K.BLEND_NONE) D('EDO_BLEND'); if (m.fog === false) D('EDO_NOFOG'); if (m.toneMapped === false) D('EDO_NOTONE');
      if (this.kind === 'sprite') D('EDO_SPRITE'); if (this.kind === 'points') D('EDO_POINTS'); if (m.sizeAttenuation === false) D('EDO_NOATT');
    }
    p.name = m.name || m.type; p.cull = CU(m); p.blendType = BL(m); p.depthWrite = m.depthWrite; p.depthTest = m.depthTest; if (m.polygonOffset) { p.depthBias = m.polygonOffsetUnits; p.slopeDepthBias = m.polygonOffsetFactor; }
    this.p = p; this.last = {}; this.fr = -1; this.push(); p.update();
    if (old) { for (const mi of old.meshInstances.slice()) mi.material = p; old.destroy(); }
  }
  set3(k, r, g, b) { const l = this.last[k]; if (l) { if (l[0] === r && l[1] === g && l[2] === b) return; l[0] = r; l[1] = g; l[2] = b; } else this.p.setParameter(k, this.last[k] = [r, g, b]); }
  set1(k, v) { if (this.last[k] !== v) { this.last[k] = v; this.p.setParameter(k, v); } }
  setT(k, t) { const x = this.R.tex.get(t); if (this.last[k] !== x) { this.last[k] = x; this.p.setParameter(k, x); } }
  setM(k, t) { if (t.matrixAutoUpdate) t.updateMatrix(); const e = t.matrix.elements, l = this.last[k]; if (l) { for (let i = 0; i < 9; i++) l[i] = e[i]; } else this.p.setParameter(k, this.last[k] = new Float32Array(e)); }
  push() { // 每幀把會變的數值送進去（只送有變的）
    const m = this.m;
    if (!m.isShaderMaterial) {
      const c = m.color; this.set3('uDif', c.r, c.g, c.b); this.set1('uOp', m.opacity);
      if (m.map) { this.setT(this.lit ? 'uMap' : 'map', m.map); this.setM('uMapT', m.map); }
      if (this.lit) {
        const e = m.emissive, i = m.emissiveIntensity; this.set3('uEmi', e.r * i, e.g * i, e.b * i); const ud = m.userData.edo; if (!ud) { const l = this.last.uRM, r = m.roughness ?? 1, t = m.metalness ?? 0; if (!l) this.p.setParameter('uRM', this.last.uRM = [r, t]); else { l[0] = r; l[1] = t; } }
        if (m.emissiveMap && m.map) this.setT('uEmiMap', m.emissiveMap); if (ud && ud.arr) this.setT('uArr', ud.arr);
      } else {
        if (m.alphaTest > 0) this.set1('uAT', m.alphaTest); if (this.kind === 'sprite') this.set1('uRot', m.rotation || 0);
        if (this.kind === 'points') { this.set1('uSize', m.size * (m.sizeAttenuation === false ? this.R.pr : 1)); this.set1('uPtScale', this.R.ptScale); }
      }
    }
    for (const us of this.uni) for (const k in us) {
      const v = us[k].value; if (v === null || v === undefined) continue;
      if (typeof v === 'number' || typeof v === 'boolean') this.set1(k, +v); else if (v.isTexture) this.setT(k, v); else if (v.isColor) this.set3(k, v.r, v.g, v.b); else if (v.isVector3) this.set3(k, v.x, v.y, v.z);
      else { let l = this.last[k]; const a = v.isVector2 ? [v.x, v.y] : v.isVector4 ? [v.x, v.y, v.z, v.w] : v.elements ? v.elements : Array.isArray(v) && v[0] && typeof v[0] === 'object' ? v.flatMap(o => o.toArray()) : v; if (!l) { l = this.last[k] = new Float32Array(a); this.p.setParameter(Array.isArray(v) || ArrayBuffer.isView(v) ? k + '[0]' : k, l); } else l.set(a); }
    }
  }
  sync(frame) { if (this.fr === frame) return; this.fr = frame; if (this.signature() !== this.sig) this.build(); else this.push(); this.fr = frame; }
  destroy() { this.m.removeEventListener('dispose', this.onD); this.p.destroy(); }
}

// ================= 繪圖器 =================
export const FX = { time: 0, sky: [.5, .6, .7], ssao: true, bloom: .18, sat: 1.06, con: 1, bri: 1.04, tint: [1, 1, 1], vig: .2, wet: 0, bounce: 1 }; // 遊戲每幀可調的畫面效果
export class Renderer {
  constructor(o = {}) {
    const cv = this.domElement = document.createElement('canvas'); cv.style.display = 'block';
    const dev = this.dev = new pc.WebglGraphicsDevice(cv, { antialias: !!o.antialias, powerPreference: o.powerPreference, alpha: false, stencil: false, deviceTypes: ['webgl2'] });
    const app = this.app = new pc.AppBase(cv), op = new pc.AppOptions(); op.graphicsDevice = dev; op.componentSystems = [pc.CameraComponentSystem, pc.LightComponentSystem]; op.resourceHandlers = []; app.init(op); app.autoRender = false;
    const ch = pc.ShaderChunks.get(dev, K.SHADERLANGUAGE_GLSL);
    for (const [k, v] of Object.entries({ litUserDeclarationVS: VS_DECL, litUserMainEndVS: VS_END, litUserDeclarationPS: FS_DECL, diffusePS: ALBEDO, opacityPS: OPACITY, emissivePS: EMISSION, glossPS: GLOSS, metalnessPS: METAL, ambientPS: AMBIENT, lightDiffuseLambertPS: LAMBERT, falloffInvSquaredPS: FALLOFF, endPS: END })) ch.set(k, v);
    ch.set('transformCoreVS', ch.get('transformCoreVS').replace('vec3 getLocalPosition(', 'uniform float uTimeE;\nvec3 getLocalPosition(').replace('vec3 localPos = vertexPosition;', `vec3 localPos = vertexPosition;
  #ifdef EDO_WIND
    { vec3 wp = getModelMatrix()[3].xyz; float g = sin(wp.x * .12 - uTimeE * 1.1) * .5 + .5, k = vertexPosition.y * vertexPosition.y; localPos.x += k * (sin(uTimeE * 2.3 + wp.x * .9 + wp.z) * .07 + g * .14); localPos.z += k * cos(uTimeE * 1.9 + wp.z * .8) * .06; } // 草花隨風搖，風一陣一陣掃過
  #endif`));
    this.tex = new Textures(dev); this.objs = new Set(); this.dirL = new Map(); this.frame = 0; this.pr = 1; this.w = this.h = 1; this.quality = 1; this.exposure = 1.06; this.sh = new Map();
    this.info = { autoReset: true, reset() { this.render.calls = this.render.triangles = 0; }, render: { calls: 0, triangles: 0 }, memory: { get geometries() { return GEOS; }, textures: 0 }, programs: [] };
    const dr = dev.draw.bind(dev), I = this.info; dev.draw = (p, ib, n = 1, ...a) => { I.render.calls++; if (p.type === K.PRIMITIVE_TRIANGLES) I.render.triangles += p.count / 3 * n | 0; return dr(p, ib, n, ...a); };
    this.shadowMap = { enabled: true, autoUpdate: true, needsUpdate: false }; this.debug = {};
    const sc = app.scene; sc.exposure = this.exposure; sc.ambientLight.set(0, 0, 0); sc.clusteredLightingEnabled = true; sc.lighting.shadowsEnabled = false; sc.lighting.cookiesEnabled = false; sc.lighting.cells = new pc.Vec3(12, 4, 12); sc.lighting.maxLightsPerCell = 24;
    this.world = sc.layers.getLayerById(K.LAYERID_WORLD); this.port = new pc.Layer({ name: 'Portrait' }); sc.layers.push(this.port);
    const mk = (n, ls) => { const e = new pc.Entity(n); e.addComponent('camera', { layers: ls, clearColor: new pc.Color(0, 0, 0, 0), toneMapping: K.TONEMAP_ACES2, gammaCorrection: 1, frustumCulling: true }); app.root.addChild(e); return e; };
    this.cam = mk('main', [this.world.id]); this.pcam = mk('portrait', [this.port.id]); this.pcam.enabled = false;
    this.lights = new Map(); this.U = n => dev.scope.resolve(n); this.setHemi([0, 0, 0], [0, 0, 0]);
  }
  shId(s) { let i = this.sh.get(s); if (i === undefined) this.sh.set(s, i = this.sh.size); return i; }
  getContext() { return this.dev.gl; }
  setPixelRatio(p) { this.pr = p; this.size(); }
  setSize(w, h, css = true) { this.w = w; this.h = h; if (css) { this.domElement.style.width = w + 'px'; this.domElement.style.height = h + 'px'; } this.size(); }
  getSize(v) { return v.set(this.w, this.h); }
  size() { const W = Math.max(1, Math.floor(this.w * this.pr)), H = Math.max(1, Math.floor(this.h * this.pr)); if (this.dev.canvas.width !== W || this.dev.canvas.height !== H) this.dev.setResolution(W, H); this.ptScale = H * .5; }
  setQuality(q) { // 0 低：直接畫　1 中：直接畫＋陰影　2 高：HDR 後製（環境光遮蔽／光暈／調色）
    this.quality = q;
    if (q === 2) { if (!this.cf) { const c = this.cf = new pc.CameraFrame(this.app, this.cam.camera); c.rendering.samples = 4; c.rendering.toneMapping = K.TONEMAP_ACES2; } this.cf.enabled = true; } else if (this.cf) this.cf.enabled = false;
  }
  updFx() {
    const c = this.cf; if (!c || !c.enabled) return;
    c.ssao.type = FX.ssao ? K.SSAOTYPE_LIGHTING : K.SSAOTYPE_NONE; c.ssao.intensity = .4; c.ssao.radius = .9; c.ssao.samples = 10; c.ssao.power = 1.6; c.ssao.minAngle = 14; c.ssao.scale = .5; c.ssao.blurEnabled = true;
    c.bloom.intensity = FX.bloom * .1; c.bloom.blurLevel = 7; c.bloom.threshold = .9;
    c.grading.enabled = true; c.grading.saturation = FX.sat; c.grading.contrast = FX.con; c.grading.brightness = FX.bri; c.grading.tint.set(...FX.tint);
    c.vignette.intensity = FX.vig; c.vignette.inner = .55; c.vignette.outer = 1.25; c.vignette.curvature = .6;
    c.update();
  }
  setHemi(s, g) { // 太陽照到地面後反彈的暖光：加進環境光，屋簷下和陰影裡才不會死黑
    const b = this.sunB, k = FX.bounce; if (b) { s = [s[0] + b[0] * .10 * k, s[1] + b[1] * .10 * k, s[2] + b[2] * .11 * k]; g = [g[0] + b[0] * .30 * k, g[1] + b[1] * .25 * k, g[2] + b[2] * .18 * k]; }
    this.U('uHemiS').setValue(this._hs = s); this.U('uHemiG').setValue(this._hg = g); this.U('uWet').setValue(FX.wet); this.U('uTimeE').setValue(FX.time); this.U('uSkyE').setValue(FX.sky); }
  // ---- 材質／物件 ----
  mat(m, kind, ic) { const k = kind + (ic ? 'i' : ''), c = m.__e || (Object.defineProperty(m, '__e', { value: {}, enumerable: false, configurable: true, writable: true }), m.__e); let r = c[k]; if (r && r.dead) { r.destroy(); r = null; } if (!r) r = c[k] = new Mat(this, m, kind, ic); return r; }
  geo(g, need) { let r = g.__e; if (!r) { Object.defineProperty(g, '__e', { value: null, enumerable: false, configurable: true, writable: true }); r = g.__e = new Geo(this.dev, g, need); } r.sync(need, this.frame); return r; }
  touch(o, layer) {
    const kind = o.isSprite ? 'sprite' : o.isPoints ? 'points' : o.isLine ? 'line' : 'mesh', multi = Array.isArray(o.material), g = o.geometry; if (!g || !g.attributes.position || !o.material) return;
    let r = o.__e;
    if (!r) { Object.defineProperty(o, '__e', { value: null, enumerable: false, configurable: true, writable: true }); r = o.__e = { o, items: [], node: new pc.GraphNode(), fr: 0, g: null, m: null, layer }; r.node.getWorldTransform(); r.wt = r.node.worldTransform.data; r.node._dirtyLocal = r.node._dirtyWorld = false; r.wt[0] = NaN; this.objs.add(r); }
    const ic = !!(o.isInstancedMesh && o.instanceColor);
    if (r.g !== g || r.m !== o.material || r.ic !== ic || r.dead || (r.ge && r.ge.dead)) {
      this.clear(r); r.g = g; r.m = o.material; r.ic = ic; r.dead = false; let need = 0; r.mats = (multi ? o.material : [o.material]).map(m => { const t = this.mat(m, kind, ic); need |= t.need; return t; }); r.need = need; const ge = r.ge = this.geo(g, need); ge.refs++;
      const prim = kind === 'points' ? K.PRIMITIVE_POINTS : kind === 'line' ? (o.isLineSegments ? K.PRIMITIVE_LINES : o.isLineLoop ? K.PRIMITIVE_LINELOOP : K.PRIMITIVE_LINESTRIP) : K.PRIMITIVE_TRIANGLES;
      const add = (gi, mt) => { const mi = new pc.MeshInstance(ge.mesh(gi, prim), mt.p, r.node); mi.edo = mt; r.items.push(mi); };
      if (multi) g.groups.forEach((gr, i) => { const mt = r.mats[gr.materialIndex]; if (mt) add(i, mt); }); else add(-1, r.mats[0]);
      r.cs = r.rs = r.cu = r.ro = undefined;
      if (o.isInstancedMesh) this.inst(r, true);
      const mis = r.items; for (const mi of mis) mi.castShadows = false; layer.addMeshInstances(mis, true); r.layer = layer; r.inS = false;
      if (kind === 'sprite') for (const mi of mis) { const b = new pc.BoundingBox(); b.halfExtents.set(.75, .75, .75); mi.setCustomAabb ? mi.setCustomAabb(b) : (mi._customAabb = b); }
    } else {
      r.ge.sync(r.need, this.frame); if (r.gv !== r.ge.ver) { r.gv = r.ge.ver; for (const mi of r.items) mi._updateFormatShaderDefs && mi._updateFormatShaderDefs(r.ge.vb), mi.clearShaders(); }
      let dead = false; for (const m of r.mats) if (m.dead) dead = true; if (dead) { r.dead = true; return this.touch(o, layer); }
      if (o.isInstancedMesh) this.inst(r, false);
    }
    for (const m of r.mats) m.sync(this.frame);
    if (kind === 'sprite') { const c = o.center, l = r.cen; if (!l) { r.cen = [c.x, c.y]; for (const mi of r.items) mi.setParameter('uCenter', r.cen); } else { l[0] = c.x; l[1] = c.y; } }
    const e = o.matrixWorld.elements, w = r.wt; let ch = false; for (let i = 0; i < 16; i++) if (w[i] !== e[i]) { w[i] = e[i]; ch = true; }
    if (ch) { const n = r.node; n._aabbVer++; n._dirtyNormal = true; n._worldScaleSign = 0; }
    const cs = o.castShadow && kind === 'mesh' && r.mats[0].m.depthWrite !== false; if (cs !== r.cs) { r.cs = cs; for (const mi of r.items) mi.castShadows = cs; if (cs) layer.addShadowCasters(r.items); else if (r.inS) layer.removeShadowCasters(r.items); r.inS = cs; }
    if (o.receiveShadow !== r.rs) { r.rs = o.receiveShadow; for (const mi of r.items) mi.receiveShadows = r.rs; }
    if (o.frustumCulled !== r.cu) { r.cu = o.frustumCulled; for (const mi of r.items) mi.cull = r.cu && !(o.isInstancedMesh && !r.ibx); }
    if (o.renderOrder !== r.ro) { r.ro = o.renderOrder; const b = Math.max(0, Math.min(255, 127 - Math.round(r.ro * 2))); for (const mi of r.items) mi.drawBucket = b; }
    if (r.fr !== this.frame - 1) for (const mi of r.items) mi.visible = true; r.fr = this.frame;
  }
  inst(r, fresh) { // 大量重複物件：矩陣（＋顏色）放同一個 instancing buffer
    const o = r.o, n = o.count, im = o.instanceMatrix, ic = o.instanceColor, S = ic ? 20 : 16, cap = im.count;
    if (fresh || !r.ivb || r.icap !== cap) {
      r.ivb && r.ivb.destroy(); const el = [K.SEMANTIC_ATTR11, K.SEMANTIC_ATTR12, K.SEMANTIC_ATTR14, K.SEMANTIC_ATTR15].map(s => ({ semantic: s, components: 4, type: K.TYPE_FLOAT32 })); if (ic) el.push({ semantic: K.SEMANTIC_TEXCOORD4, components: 4, type: K.TYPE_FLOAT32 });
      r.ivb = new pc.VertexBuffer(this.dev, new pc.VertexFormat(this.dev, el), cap, { usage: K.BUFFER_DYNAMIC }); r.icap = cap; r.iv = -1; for (const mi of r.items) mi.setInstancing(r.ivb, false);
    }
    const v = im.version * 4096 + (ic ? ic.version : 0);
    if (v !== r.iv) { r.iv = v; const d = new Float32Array(r.ivb.lock()), a = im.array, c = ic && ic.array; if (!ic) d.set(a.subarray(0, cap * 16)); else for (let i = 0; i < cap; i++) { for (let j = 0; j < 16; j++) d[i * S + j] = a[i * 16 + j]; d[i * S + 16] = c[i * 3]; d[i * S + 17] = c[i * 3 + 1]; d[i * S + 18] = c[i * 3 + 2]; d[i * S + 19] = 1; } r.ivb.unlock(); }
    if (r.icn !== n || fresh) { r.icn = n; for (const mi of r.items) mi.instancingCount = n; }
  }
  clear(r) { if (r.items.length) { r.layer.removeMeshInstances(r.items, true); r.layer.removeShadowCasters(r.items); for (const mi of r.items) mi.destroy(); r.items = []; if (r.ge) r.ge.refs--; } if (r.ivb) { r.ivb.destroy(); r.ivb = null; } r.cen = null; }
  light(o) {
    let r = this.lights.get(o); const dir = o.isDirectionalLight;
    if (!r) { const e = new pc.Entity(); e.addComponent('light', { type: dir ? 'directional' : 'omni', castShadows: false, intensity: 0, range: 10, falloffMode: 1 }); this.app.root.addChild(e); this.lights.set(o, r = { e, l: e.light, fr: 0 }); }
    const l = r.l, on = o.intensity > .001; if (r.on !== on) { r.on = on; r.e.enabled = on; } r.fr = this.frame; if (!on) return;
    tmpC.copy(o.color).convertLinearToSRGB(); if (r.cr !== tmpC.r || r.cg !== tmpC.g || r.cb !== tmpC.b) { r.cr = tmpC.r; r.cg = tmpC.g; r.cb = tmpC.b; l.color = new pc.Color(tmpC.r, tmpC.g, tmpC.b); }
    const it = o.intensity * IPI; if (r.it !== it) { r.it = it; l.intensity = it; }
    tmpV.setFromMatrixPosition(o.matrixWorld);
    if (dir) {
      tmpV2.setFromMatrixPosition(o.target.matrixWorld).sub(tmpV).normalize(); if (!r.d || r.d.distanceToSquared(tmpV2) > 1e-9) { (r.d ||= new THREE.Vector3()).copy(tmpV2); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), tmpV2); r.e.setRotation(q.x, q.y, q.z, q.w); }
      const sy = Math.max(0, -tmpV2.y) * it; this.sunB = [o.color.r * sy, o.color.g * sy, o.color.b * sy];
      const s = o.castShadow && this.shadowMap.enabled, q = this.quality, key = s ? q : -1; if (r.sk !== key) { r.sk = key; l.castShadows = s; if (s) { l.shadowType = q === 2 ? K.SHADOW_PCF5_32F : K.SHADOW_PCF3_32F; l.shadowResolution = q === 2 ? 2048 : 1024; l.numCascades = q === 2 ? 3 : 2; l.cascadeDistribution = .55; l.shadowDistance = q === 2 ? 110 : 70; l.shadowBias = .18; l.normalOffsetBias = .06; l.shadowIntensity = 1; } }
    } else { if (r.x !== tmpV.x || r.y !== tmpV.y || r.z !== tmpV.z) { r.x = tmpV.x; r.y = tmpV.y; r.z = tmpV.z; r.e.setPosition(tmpV.x, tmpV.y, tmpV.z); } const d = o.distance || 30; if (r.rg !== d) { r.rg = d; l.range = d; } }
  }
  walk(o, layer) {
    if (!o.visible) return;
    if (o.isMesh || o.isSprite || o.isPoints || o.isLine) this.touch(o, layer);
    else if (o.isLight) { if (o.isHemisphereLight) { const s = this.hs, g = this.hg, i = o.intensity * IPI; s[0] += o.color.r * i; s[1] += o.color.g * i; s[2] += o.color.b * i; g[0] += o.groundColor.r * i; g[1] += o.groundColor.g * i; g[2] += o.groundColor.b * i; } else if (o.isAmbientLight) { const i = o.intensity * IPI; for (const a of [this.hs, this.hg]) { a[0] += o.color.r * i; a[1] += o.color.g * i; a[2] += o.color.b * i; } } else this.light(o); }
    const c = o.children; for (let i = 0, n = c.length; i < n; i++) this.walk(c[i], layer);
  }
  setCam(e, cam, W, H) {
    const c = e.camera, p = cam.matrixWorld; tmpV.setFromMatrixPosition(p); const q = this._q ||= new THREE.Quaternion(); q.setFromRotationMatrix(p); e.setPosition(tmpV.x, tmpV.y, tmpV.z); e.setRotation(q.x, q.y, q.z, q.w);
    c.nearClip = cam.near; c.farClip = cam.far; c.fov = cam.fov; const el = cam.projectionMatrix.elements; c.calculateProjection = m => { m.data.set(el); }; if (!cam.view) { c.aspectRatioMode = 1; c.aspectRatio = cam.aspect; }
  }
  sync(scene, layer) {
    this.frame++; this.hs = [0, 0, 0]; this.hg = [0, 0, 0]; if (scene.matrixWorldAutoUpdate) scene.updateMatrixWorld(); this.walk(scene, layer); const f = this.frame, gone = [];
    for (const r of this.objs) if (r.layer === layer && r.fr !== f) { if (r.fr === f - 1 || r.fr > 0 && !r.hid) { for (const mi of r.items) mi.visible = false; r.hid = 1; r.hf = f; } else if (f - r.hf > 900) gone.push(r); } else r.hid = 0;
    for (const r of gone) { this.clear(r); this.objs.delete(r); r.o.__e = null; }
    if (layer === this.world) for (const [o, r] of this.lights) if (r.fr !== f) { if (r.on) { r.on = false; r.e.enabled = false; } if (f - r.fr > 900) { r.e.destroy(); this.lights.delete(o); } }
    this.setHemi(this.hs, this.hg);
  }
  render(scene, cam) {
    if (this.info.autoReset) this.info.reset(); if (!cam.parent) cam.updateMatrixWorld();
    const sc = this.app.scene, fg = scene.fog; if (fg && fg.isFogExp2) { sc.fog.type = K.FOG_EXP2; tmpC.copy(fg.color).convertLinearToSRGB(); sc.fog.color.set(tmpC.r, tmpC.g, tmpC.b); sc.fog.density = fg.density; } else sc.fog.type = K.FOG_NONE;
    sc.exposure = this.exposure; this.sync(scene, this.world); this.setCam(this.cam, cam);
    this.updFx(); this.app.update(.016); this.app.render(); this.tex.after(); this.info.memory.textures = this.tex.m.size;
  }
  compile() {}
  renderToCanvas(scene, cam, W, H) { // 立繪拍照：獨立圖層＋透明背景
    const t = new pc.Texture(this.dev, { width: W, height: H, format: K.PIXELFORMAT_RGBA8, mipmaps: false }), rt = new pc.RenderTarget({ colorBuffer: t, depth: true, samples: 4 }), c = this.pcam.camera, f = this.frame, hs = this._hs, hg = this._hg, sb = this.sunB;
    if (!cam.parent) cam.updateMatrixWorld(); this.sync(scene, this.port); this.setCam(this.pcam, cam); c.renderTarget = rt; this.pcam.enabled = true; this.cam.enabled = false; this.app.render(); this.pcam.enabled = false; this.cam.enabled = true; c.renderTarget = null;
    const r1 = new pc.RenderTarget({ colorBuffer: t, depth: false }); this.dev.setRenderTarget(r1); this.dev.updateBegin(); /* 抗鋸齒畫布不能直接讀像素，改讀解析後的貼圖 */ const px = new Uint8Array(W * H * 4); this.dev.readPixels(0, 0, W, H, px); this.dev.updateEnd(); this.dev.setRenderTarget(null);
    for (const r of [...this.objs]) if (r.layer === this.port) { this.clear(r); this.objs.delete(r); r.o.__e = null; } this.sunB = sb; this.U('uHemiS').setValue(this._hs = hs); this.U('uHemiG').setValue(this._hg = hg);
    const flip = rt.flipY; r1.destroy(); rt.destroy(); t.destroy(); const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), im = g.createImageData(W, H);
    for (let y = 0; y < H; y++) im.data.set(px.subarray((flip ? y : H - 1 - y) * W * 4, ((flip ? y : H - 1 - y) + 1) * W * 4), y * W * 4); g.putImageData(im, 0, 0); return cv;
  }
}
