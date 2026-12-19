// 過場引擎：運鏡、上下黑邊、對話框（立繪頭像）、選項、線索卡、章節字卡、配樂情緒
import * as THREE from 'three';

export const C = { A: null, on: false, skip: false, auto: false, cast: {}, stage: null, kick: 0, autoCam: true, t: 0 };
let root, waits = [], path = null, typed = null, beat = 0, beatN = 0, mood = null, lastWho = '', side = 1, pick = null;
const $ = s => root.querySelector(s);
const CSS = `
#cine{position:fixed;inset:0;z-index:40;pointer-events:none;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#f6ecd8;display:none}
#cine.on,#cine.play{display:block}
#cine .bar{position:absolute;left:0;right:0;height:0;background:#0b0808;transition:height .7s cubic-bezier(.2,.7,.2,1)}#cine .bt{top:0}#cine .bb{bottom:0}
#cine.on .bar{height:9vh}
#cine .fade{position:absolute;inset:0;background:#0b0808;opacity:0;transition:opacity .6s}
#cine .flash{position:absolute;inset:0;background:#fff3d0;opacity:0}
#cine .skip{position:absolute;top:calc(1.6vh + env(safe-area-inset-top));right:16px;pointer-events:auto;background:rgba(11,8,8,.55);color:#e9dcc0;border:1px solid rgba(233,220,192,.45);font-size:13px;padding:5px 12px;border-radius:20px;display:none}#cine.on .skip{display:block}
#cine .box{position:absolute;left:50%;bottom:calc(3vh + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(860px,94vw);min-height:124px;background:linear-gradient(180deg,rgba(24,17,14,.9),rgba(14,10,9,.95));border:1px solid #8a6a3c;border-radius:4px;box-shadow:0 0 0 4px rgba(14,10,9,.75),0 14px 40px rgba(0,0,0,.5);padding:22px 26px 18px 190px;pointer-events:auto;cursor:pointer;display:none;box-sizing:border-box}
#cine .gh{z-index:1}#cine .box.show{display:block}#cine .box.nopor{padding-left:30px}
#cine .por{position:absolute;left:10px;bottom:0;width:168px;height:210px;pointer-events:none;-webkit-mask:linear-gradient(#000 82%,transparent);mask:linear-gradient(#000 82%,transparent)}
#cine .nm{position:absolute;top:-17px;left:186px;background:#b8302a;color:#fff6e0;font:400 18px/1 "Yuji Syuku",serif;padding:8px 18px;letter-spacing:.08em}#cine .nopor .nm{left:26px}
#cine .nm small{font:500 12px "Noto Sans TC",sans-serif;opacity:.85;margin-left:8px;letter-spacing:0}
#cine .tx{font-size:18px;line-height:1.75;min-height:62px;white-space:pre-wrap}
#cine .box.think .tx{color:#b9cfe6}
#cine .nx{position:absolute;right:20px;bottom:10px;color:#e8b24a;animation:cnx 1s infinite alternate;display:none}@keyframes cnx{to{transform:translateY(5px)}}
#cine .box.done .nx{display:block}
#cine .ch{position:absolute;left:50%;top:50%;transform:translate(-50%,-56%);width:min(560px,92vw);display:none;flex-direction:column;gap:10px;pointer-events:auto;max-height:76vh;overflow:auto}
#cine .ch.show{display:flex}#cine .got::before{content:'';position:absolute;inset:-100vmax;z-index:-1}#cine .ch h4{background:rgba(18,12,8,.82);border-radius:10px;padding:10px 16px;margin:0 0 4px;text-align:center;font:400 23px "Yuji Syuku",serif;text-shadow:0 2px 10px #000}
#cine .ch>button{background:rgba(20,14,12,.92);color:#f6ecd8;border:1px solid #8a6a3c;border-radius:4px;padding:13px 18px;font-size:16.5px;text-align:left;line-height:1.45}
#cine .ch>button:hover,#cine .ch>button:focus-visible{background:#b8302a;border-color:#f0c878;outline:none}
#cine .cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:10px}
#cine .cl button{background:#efe4ca;color:#2a1d12;border:1px solid #8a6a3c;border-radius:4px;padding:10px;text-align:center;font-size:13px;line-height:1.45}
#cine .cl button:hover,#cine .cl button:focus-visible{background:#fff8e4;box-shadow:0 0 0 3px #b8302a;outline:none}#cine .cl b{display:block;font:400 17px "Yuji Syuku",serif;margin:4px 0}#cine .cl svg{width:60px;height:60px}
#cine .tt{position:absolute;inset:0;display:none;place-items:center;text-align:center;background:radial-gradient(ellipse at center,rgba(11,8,8,.5),rgba(11,8,8,.88))}
#cine .tt.show{display:grid;animation:ctt 3.6s both}@keyframes ctt{0%{opacity:0}15%,82%{opacity:1}100%{opacity:0}}
#cine .tt i{display:block;font:400 18px "Yuji Syuku",serif;color:#e8b24a;letter-spacing:.5em;margin-bottom:12px}#cine .tt b{display:block;font:400 clamp(36px,7vw,66px)/1.2 "Yuji Syuku",serif;letter-spacing:.14em;animation:cls 3.6s both}@keyframes cls{0%{letter-spacing:.5em}30%,100%{letter-spacing:.14em}}
#cine .got{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);background:#efe4ca;color:#2a1d12;width:min(330px,86vw);padding:20px 22px;text-align:center;border:1px solid #8a6a3c;box-shadow:0 0 0 5px rgba(239,228,202,.35),0 20px 60px rgba(0,0,0,.55);display:none;box-sizing:border-box;pointer-events:auto;cursor:pointer}
#cine .got.show{display:block;animation:cgot .5s cubic-bezier(.2,1.5,.4,1) both}@keyframes cgot{from{opacity:0;transform:translate(-50%,-50%) rotate(-7deg) scale(1.5)}}
#cine .got svg{width:104px;height:104px}#cine .got small{color:#b8302a;font-weight:700}#cine .got b{display:block;font:400 25px "Yuji Syuku",serif;margin:4px 0 6px}#cine .got p{margin:0;font-size:14.5px;line-height:1.6}
#cine .cr{position:absolute;inset:0;overflow:hidden;background:rgba(11,8,8,.55);display:none;text-align:center}#cine .cr.show{display:block}#cine .cr div{position:absolute;left:0;right:0;top:100%;animation:ccr 26s linear both;font-size:17px;line-height:2.3;white-space:pre-line}#cine .cr b{font:400 32px "Yuji Syuku",serif;color:#e8b24a}@keyframes ccr{to{transform:translateY(calc(-100% - 100vh))}}
#cine .gh{position:absolute;inset:0;pointer-events:none}
#cine .gh .pill{position:absolute;left:50%;transform:translateX(-50%);background:rgba(14,10,9,.78);border:1px solid #8a6a3c;border-radius:24px;padding:7px 18px;font-size:15px;white-space:nowrap}
#cine .gh button{pointer-events:auto;position:absolute;background:rgba(20,14,12,.82);color:#f6ecd8;border:1.5px solid #e8b24a;border-radius:50%;width:78px;height:78px;font:400 22px "Yuji Syuku",serif;padding:0;touch-action:none}
#cine .gh button:disabled{opacity:.35}
body.cine #hud,body.cine #sta,body.cine #chatBox,body.cine #jobHud,body.cine #advLay,body.cine #seatBar,body.cine .pop{visibility:hidden!important}
body.cine #toast{display:none}
body.cine.cjoy #hud{visibility:visible!important}body.cine.cjoy #hud>*:not(#joy){visibility:hidden!important}body.cine.cjoy #hud>* *{visibility:inherit!important}body.cine.cjoy #cine .gh{pointer-events:none}
@media (max-width:700px){#cine .box{padding:20px 16px 18px 108px;min-height:136px}#cine .por{width:100px;height:136px;left:4px}#cine .nm{left:104px;font-size:16px;padding:7px 12px}#cine .tx{font-size:16px;line-height:1.65}#cine .cl{grid-template-columns:repeat(2,1fr)}#cine .cl p{display:none}}
@media (max-height:480px){#cine .box{min-height:96px;padding-top:18px}#cine .por{height:130px}#cine .tx{font-size:16px;line-height:1.55;min-height:48px}#cine.on .bar{height:5vh}#cine .cl svg{width:38px;height:38px}#cine .ch>button{padding:8px 14px}}
@media (prefers-reduced-motion:reduce){#cine .tt b,#cine .got.show{animation:none}}`;

export function initCine(api) {
  C.A = api; C.auto = api.QS.has('test') || api.QS.has('cineauto');
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  root = document.createElement('div'); root.id = 'cine';
  root.innerHTML = `<div class="fade"></div><div class="flash"></div><div class="gh"></div><div class="bar bt"></div><div class="bar bb"></div><div class="cr"><div></div></div><div class="tt"><div><i></i><b></b></div></div>
    <div class="got"></div><div class="ch"></div><div class="box"><canvas class="por" width="336" height="420"></canvas><div class="nm"></div><div class="tx"></div><div class="nx">▼</div></div><button class="skip">跳過 »</button>`;
  document.body.appendChild(root);
  $('.box').onclick = advance; $('.got').onclick = advance;
  $('.skip').onclick = e => { e.stopPropagation(); C.skip = true; advance(); };
  // 過場中攔下鍵盤，避免角色跟著動
  addEventListener('keydown', e => {
    if (!C.on) return; e.stopImmediatePropagation();
    if (C.onKey && C.onKey(e.code, e)) { e.preventDefault(); return; }
    if (C.freeKeys) { C.A.keys[e.code] = true; if (/Arrow|Space/.test(e.code)) e.preventDefault(); return; }
    if (['Space', 'Enter', 'KeyE'].includes(e.code)) { if (document.activeElement && document.activeElement.closest && document.activeElement.closest('#cine .ch') && e.code !== 'KeyE') return; e.preventDefault(); if (!e.repeat) advance(); }
    const n = +e.key; if (pick && n >= 1) { const b = $('.ch').querySelectorAll('button')[n - 1]; if (b) b.click(); }
  }, true);
  addEventListener('keyup', e => { if (C.on) C.A.keys[e.code] = false; }, true);
}
function advance() {
  if (!typed) return;
  if (typed.n < typed.s.length && !C.skip) { typed.n = typed.s.length; drawType(); return; }
  const r = typed.res; typed = null; r();
}
function drawType() { $('.tx').textContent = typed.s.slice(0, typed.n); if (typed.n >= typed.s.length) $('.box').classList.add('done'); }

// ---- 時間 ----
export const wait = s => new Promise(res => waits.push({ t: C.auto ? Math.min(s, .02) : s, res }));
export function updCine(dt) {
  if (!C.A) return; C.t += dt;
  for (let i = waits.length - 1; i >= 0; i--) { const w = waits[i]; w.t -= dt; if (w.t <= 0 || C.skip) { waits.splice(i, 1); w.res(); } }
  for (const k in C.cast) { const c = C.cast[k]; if (c === C.A.G.me) continue; stepActor(c, dt); }
  if (C.stage) C.stage(dt);
  if (typed && typed.n < typed.s.length) { typed.acc += dt * 42; const n = Math.min(typed.s.length, Math.floor(typed.acc)); if (n > typed.n) { typed.n = n; drawType(); if (n % 3 === 0) C.A.SND.pluck(typed.f, .012); } }
  if (path && C.on) {
    path.t += dt; const k = Math.min(1, path.t / path.d), e = path.lin ? k : k * k * (3 - 2 * k), v = path.a.map((a, i) => a + (path.b[i] - a) * e);
    v[0] += Math.sin(C.t * .7) * .012; v[1] += Math.sin(C.t * .9 + 1) * .01; // 手持感
    C.A.G.shot = v;
  }
  if (C.kick > .002 && C.A.G.shot) { const v = C.A.G.shot = C.A.G.shot.slice(), r = () => (Math.random() - .5) * C.kick; v[0] += r(); v[1] += r(); v[3] += r(); v[4] += r(); C.kick *= Math.pow(.02, dt * 2); }
  if (mood) music(dt);
}
// ---- 配樂情緒：都節音階的琴音＋太鼓 ----
const MOOD = {
  calm: { bpm: 66, n: [293.7, , 440, , 392, , 311, , 293.7, , , 233, , 196, , ,], v: .05 },
  tense: { bpm: 92, n: [146.8, , , 155.6, , , 146.8, , , 233, , 220, , , 155.6, ,], v: .055, d: [2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  sad: { bpm: 58, n: [440, , , 466, , 440, , , 349, , , 311, , , 293.7, ,], v: .05 },
  chase: { bpm: 152, n: [293.7, , 293.7, 440, , 466, 440, , 392, , 311, 293.7, , 440, , 587], v: .05, d: [2, 0, 3, 0, 1, 0, 3, 0, 2, 0, 1, 1, 2, 0, 3, 3], alt: [587, , 466, 440, , 392, 440, , 311, , 293.7, 311, , 392, 440,] },
  duel: { bpm: 118, n: [146.8, , , , 220, , , , 233, , , , 155.6, , ,], v: .06, d: [2, 0, 0, 0, 0, 0, 3, 0, 2, 0, 2, 0, 0, 0, 0, 0] },
};
export function setMood(m) { if ((mood === null) !== (m === null)) C.A.SND.duck(!!m); mood = m; beat = 0; beatN = 0; }
function music(dt) {
  const M = MOOD[mood]; beat -= dt; if (beat > 0) return; beat += 30 / M.bpm; if (beat < -.5) beat = 0;
  const i = beatN % 16, seq = M.alt && beatN % 64 >= 32 ? M.alt : M.n; beatN++;
  if (seq[i]) { C.A.SND.pluck(seq[i], M.v); if (i === 0) C.A.SND.pluck(seq[i] / 2, M.v * .8); }
  if (M.d && M.d[i]) C.A.SND.taiko(M.d[i], mood === 'chase' ? .42 : .3);
}

// ---- 演員 ----
export function addActor(id, lk, x, z, ry = 0, y = null, parent = null) {
  removeActor(id); const ch = C.A.makeActor(lk); ch.root.position.set(x, y == null ? C.A.heightAt(x, z) : y, z); ch.root.rotation.y = ry; ch.ry = ry; ch.lk = lk;
  (parent || C.A.scene).add(ch.root); C.cast[id] = ch; return ch;
}
export function removeActor(id) { const c = C.cast[id]; if (!c) return; if (c !== C.A.G.me && c.root.parent) c.root.parent.remove(c.root); delete C.cast[id]; }
function stepActor(c, dt) {
  let sp = 0;
  if (c.to) { const p = c.root.position, dx = c.to.x - p.x, dz = c.to.z - p.z, d = Math.hypot(dx, dz), v = c.to.v;
    if (d < v * dt + .02 || C.skip) { p.x = c.to.x; p.z = c.to.z; const r = c.to.res; c.to = null; c.play(0); r(); } else { p.x += dx / d * v * dt; p.z += dz / d * v * dt; c.root.rotation.y = Math.atan2(dx, dz); c.play(v > 3 ? 2 : 1); sp = v; }
    if (!c.stageY) p.y = C.A.heightAt(p.x, p.z); }
  c.update(dt, c.speed || sp);
}
export const walkTo = (id, x, z, v = 1.6) => new Promise(res => { const c = C.cast[id]; if (!c) return res(); if (C.auto) { c.root.position.x = x; c.root.position.z = z; return res(); } c.to = { x, z, v, res }; });
export const look = (id, x, z) => { const c = C.cast[id], p = c.root.position, r = Math.atan2(x - p.x, z - p.z); if (c === C.A.G.me) C.A.G.ry = r; else c.root.rotation.y = r; };
export const lookAt = (a, b) => { const q = C.cast[b].root.position; look(a, q.x, q.z); };

// ---- 鏡頭 ----
export function shot(a, b, d = 6, lin = false) { path = { a: a.slice(), b: (b || a).slice(), d, t: 0, lin }; C.A.G.shot = a.slice(); }
const clear = (x, y, z, a, d) => { if (y > 30) return d; for (let k = .5; k <= d + .3; k += .25) if (!C.A.okAt(x + Math.sin(a) * k, z + Math.cos(a) * k)) return k - .55; return d; }; // 這個方向有多遠沒被牆擋住
const freest = (x, y, z, as, d) => { let b = as[0], bd = -1; for (const a of as) { const c = clear(x, y, z, a, d); if (c > bd + .15) { bd = c; b = a; } } return [b, Math.max(1.5, bd)]; };
export function face(ch, o = {}) { // 特寫：從人物正前方偏一點的角度，慢慢推近
  const p = ch.root.getWorldPosition(new THREE.Vector3()), ry = ch === C.A.G.me ? C.A.G.ry : ch.root.rotation.y, [a, d] = freest(p.x, p.y, p.z, o.a == null ? [.42, -.42, .15, .8, -.8, 1.15, -1.15].map(k => ry + k * side) : [ry + o.a], o.d || 2.5), h = o.h || 1.15, ly = o.ly || .78, pu = Math.min(d - 1.4, o.push == null ? .35 : o.push);
  const mk = k => [p.x + Math.sin(a) * k, p.y + h, p.z + Math.cos(a) * k, p.x, p.y + ly, p.z];
  shot(mk(d), mk(d - pu), o.dur || 7);
}
export function two(a, b, o = {}) { // 兩人同框：從側面橫移
  const p = a.root.getWorldPosition(new THREE.Vector3()), q = b.root.getWorldPosition(new THREE.Vector3()), mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, fl = o.flip ? -1 : 1, [an, d] = freest(mx, p.y, mz, [1, -1, .7, -.7, 1.3, -1.3].map(k => Math.atan2(q.x - p.x, q.z - p.z) + Math.PI / 2 * fl * k), o.d || 3.6), h = o.h || 1.3, s = o.slide == null ? .5 : o.slide;
  const mk = k => [mx + Math.sin(an + k) * d, p.y + h, mz + Math.cos(an + k) * d, mx, p.y + (o.ly || .8), mz];
  shot(mk(-s * .5), mk(s * .5), o.dur || 8);
}

// ---- 開場／收場 ----
export function open() {
  if (C.on) return; C.on = true; C.skip = false; C.autoCam = true; lastWho = ''; const G = C.A.G; C.A.closePanels(); C.cast.me = G.me; G.goto = null; G.follow = null; G.cu = null; G.emoteT = 0; G.mode = 'story'; document.body.classList.add('cine'); root.classList.add('on');
  for (const k in C.A.keys) C.A.keys[k] = false;
}
export function close() {
  hideBox(); C.on = false; C.skip = false; C.onKey = null; C.freeKeys = false; path = null; const { G, cam } = C.A; G.shot = null; G.mode = 'walk'; G.storyT = null; setMood(null); delete C.cast.me; fade(0);
  cam.tx = G.pos.x; cam.ty = G.pos.y + 1.45; cam.tz = G.pos.z; cam.yaw = G.ry + Math.PI; cam.pitch = .22; document.body.classList.remove('cine', 'cjoy'); root.classList.remove('on', 'play');
}
export function playMode(on, joy) { root.classList.toggle('on', !on); root.classList.toggle('play', on); document.body.classList.toggle('cjoy', !!(on && joy)); C.skip = false; hideBox(); $('.gh').innerHTML = ''; if (on) path = null; return $('.gh'); }
const hideBox = () => { $('.box').classList.remove('show', 'done'); };
export const fade = async (o, s = .6) => { const f = $('.fade'); f.style.transitionDuration = s + 's'; f.style.opacity = o; await wait(s); };
export function flash() { const f = $('.flash'); f.animate([{ opacity: .85 }, { opacity: 0 }], { duration: 320 }); }
export async function chapter(no, name) { hideBox(); const t = $('.tt'); t.querySelector('i').textContent = no; t.querySelector('b').textContent = name; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); C.A.SND.taiko(2); wait(.5).then(() => C.A.SND.taiko(2, .7)); await wait(3.6); t.classList.remove('show'); }
export async function credits(html) { hideBox(); const c = $('.cr'); c.firstElementChild.innerHTML = html; c.classList.add('show'); await wait(26); c.classList.remove('show'); }

// ---- 對話 ----
export const WHO = {}; // id → { n 名字, t 身分, lk 外觀, f 音高 }
const PORS = new Map();
function portrait(id) { // 用立繪直接拍一張半身像
  const A = C.A, lk = id === 'me' ? A.G.look : WHO[id].lk, key = id + JSON.stringify(lk) + (id === 'me' && A.G.me.gm); if (PORS.has(key)) return PORS.get(key);
  const W = 336, H = 420, sc = new THREE.Scene(), cm = new THREE.PerspectiveCamera(20, W / H, .1, 20), ch = A.makeActor(id === 'me' ? { ...lk, f: '' } : lk); if (id === 'me' && A.G.me.gm) { ch.gm = true; ch.setLook(lk); }
  ch.blob && (ch.blob.visible = false); sc.add(ch.root); cm.position.set(.55, 1.12, 3.1); cm.lookAt(0, .95, 0); cm.updateMatrixWorld();
  const oi = ch.mesh && ch.mesh.scale.x > 1.1; if (oi) { cm.position.set(.8, 1.65, 4.4); cm.lookAt(0, 1.4, 0); cm.updateMatrixWorld(); }
  const light = A.SPR_LIGHT.value.clone(); A.SPR_LIGHT.value.setRGB(1.04, 1, .95); A.setSprCam(cm); ch.update(.01, 0);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }), R = A.renderer, old = R.getRenderTarget(), cc = R.getClearColor(new THREE.Color()).clone(), ca = R.getClearAlpha(), sh = R.shadowMap.autoUpdate;
  R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.render(sc, cm); const px = new Uint8Array(W * H * 4); R.readRenderTargetPixels(rt, 0, 0, W, H, px);
  R.setRenderTarget(old); R.setClearColor(cc, ca); R.shadowMap.autoUpdate = sh; A.setSprCam(A.camera); A.SPR_LIGHT.value.copy(light); rt.dispose();
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), im = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = ((H - 1 - y) * W + x) * 4, d = (y * W + x) * 4; for (let k = 0; k < 3; k++) im.data[d + k] = Math.pow(px[s + k] / 255, 1 / 2.2) * 255; im.data[d + 3] = px[s + 3]; }
  g.putImageData(im, 0, 0); PORS.set(key, cv); return cv;
}
export async function say(who, text, o = {}) {
  const A = C.A, w = who === 'me' ? { n: A.G.name, f: 330 } : who ? WHO[who] : { n: '', f: 262 }, box = $('.box'), pc = $('.por');
  const ch = C.cast[who]; if (C.autoCam && ch && who !== lastWho && !o.keep) { side = -side; face(ch, o.cam); } if (who) lastWho = who;
  if (ch && o.act != null) { ch.play(o.act); if (ch === A.G.me) { A.G.emote = o.act; A.G.emoteT = 2; } } if (ch && o.emo) ch.emoji(o.emo);
  $('.nm').innerHTML = w.n ? `${esc(w.n)}${w.t ? `<small>${w.t}</small>` : ''}` : ''; $('.nm').style.display = w.n ? '' : 'none'; box.classList.toggle('nopor', !who); box.classList.toggle('think', !who || !!o.think); pc.style.display = who ? '' : 'none';
  if (who) { const g = pc.getContext('2d'); g.clearRect(0, 0, 336, 420); g.drawImage(portrait(who), 0, 0); if (!C.auto) pc.animate([{ transform: 'translateX(-14px)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' }); }
  box.classList.add('show'); box.classList.remove('done');
  await new Promise(res => { typed = { s: text, n: 0, acc: 0, res, f: w.f || 300 }; $('.tx').textContent = ''; if (C.auto || C.skip) { typed = null; res(); } });
  if (C.auto) await wait(.02); if (ch && o.act != null && ch !== A.G.me) ch.play(0); hideBox();
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 選項：回傳編號。測試時選 o.auto（預設 0）
export function choose(q, opts, o = {}) {
  C.skip = false; const el = $('.ch');
  return new Promise(res => { const done = i => { el.classList.remove('show'); el.innerHTML = ''; pick = null; C.A.sfx(660, .08); res(i); }; if (C.auto) return done(o.auto || 0);
    el.innerHTML = `<h4>${q}</h4>` + opts.map(t => `<button>${t}</button>`).join(''); el.classList.add('show'); pick = done; el.querySelectorAll('button').forEach((b, i) => b.onclick = e => { e.stopPropagation(); done(i); }); });
}
// 拿出證物：回傳線索 id（back＝可以放棄）
export function present(q, clues, o = {}) {
  C.skip = false; const el = $('.ch');
  return new Promise(res => { const done = i => { el.classList.remove('show'); el.innerHTML = ''; pick = null; res(i); }; if (C.auto) return done(o.auto);
    el.innerHTML = `<h4>${q}</h4><div class="cl">${clues.map(c => `<button data-c="${c.id}">${c.svg}<b>${c.n}</b><p style="margin:0">${c.d}</p></button>`).join('')}</div>${o.back ? `<button data-c="">${o.back}</button>` : ''}`; el.classList.add('show'); pick = done;
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = e => { e.stopPropagation(); C.A.sfx(440, .1); done(b.dataset.c || null); }); });
}
export async function gotClue(c) { const g = $('.got'); g.innerHTML = `${c.svg}<br><small>得到線索</small><b>${c.n}</b><p>${c.d}</p>`; g.classList.remove('show'); void g.offsetWidth; g.classList.add('show'); C.A.SND.taiko(3); C.A.SND.pluck(587, .1); wait(.14).then(() => C.A.SND.pluck(880, .1));
  await new Promise(res => { if (C.auto || C.skip) return res(); typed = { s: '', n: 0, acc: 0, res, f: 300 }; }); g.classList.remove('show'); }
export const __cine = { get typed() { return typed; }, advance, get path() { return path; } };
