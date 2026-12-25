// 捕物帳的三種實戰：月下屋頂追逐（背後視角）、黑倉潛入（俯瞰視角）、十手對決（側面視角）
import * as THREE from 'three';
import * as TX from './tex.js?v=202612260116';
import { C, playMode, flash, setMood } from './cine.js?v=202612260116';

const R = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const touch = () => document.body.classList.contains('touch');
let M = null; // 共用材質
function mats() {
  if (M) return M;
  const win = document.createElement('canvas'); win.width = 256; win.height = 128; const g = win.getContext('2d'); g.fillStyle = '#1d1a26'; g.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 4; x++) { const lit = x !== 2; g.fillStyle = lit ? '#f2b45a' : '#2a2634'; g.fillRect(x * 64 + 8, 34, 48, 58); g.strokeStyle = '#15121b'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(x * 64 + 8 + i * 12, 34); g.lineTo(x * 64 + 8 + i * 12, 92); g.stroke(); } for (let i = 0; i <= 3; i++) { g.beginPath(); g.moveTo(x * 64 + 8, 34 + i * 19); g.lineTo(x * 64 + 56, 34 + i * 19); g.stroke(); } }
  const wt = new THREE.CanvasTexture(win); wt.colorSpace = THREE.SRGBColorSpace; wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
  const rt = TX.roof().clone(); rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(1, 1); rt.needsUpdate = true;
  const gl = document.createElement('canvas'); gl.width = gl.height = 64; const q = gl.getContext('2d'), gr = q.createRadialGradient(32, 32, 1, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); const glow = new THREE.CanvasTexture(gl);
  const b = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  return M = { wall: b('#ffffff', { map: wt }), roofL: b('#8fa4d8', { map: rt }), roofD: b('#4a5684', { map: rt }), ridge: b('#39415f'), tip: b('#7c8cc0'), chim: b('#8a7a78'), chimD: b('#4e4450'), board: b('#9a6a3c'), red: b('#c8382a'), cloth: [b('#d8dcec', { side: 2 }), b('#b8485a', { side: 2 }), b('#4a6cae', { side: 2 })], pole: b('#6a5238'), gold: b('#ffd86a', { toneMapped: false }), glow,
    add: (c, o = .8) => new THREE.SpriteMaterial({ map: glow, color: c, blending: THREE.AdditiveBlending, transparent: true, opacity: o, depthWrite: false, fog: false, toneMapped: false }) };
}
const mesh = (g, m, x, y, z, p) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); if (p) p.add(o); return o; };
const BOX = new THREE.BoxGeometry(1, 1, 1), COIN = new THREE.CylinderGeometry(.2, .26, .07, 10);
const box = (m, x, y, z, w, h, d, p) => { const o = mesh(BOX, m, x, y, z, p); o.scale.set(w, h, d); return o; };
const free = o => { if (o.parent) o.parent.remove(o); o.traverse(c => { if (c.geometry && c.geometry !== BOX && c.geometry !== COIN && !c.geometry.keep && c.isMesh && c.userData.own) c.geometry.dispose(); }); };

// ================= 屋頂 =================
const ORG = new THREE.Vector3(0, 60, 900), HW = 3.7, SL = .34;
function roofGeo(len) { // 山形屋頂：北坡亮、南坡暗
  const v = [], uv = [], u = len / 2.4, e = HW + .3, d = e * SL;
  const quad = (a, b, c, dd, fl) => { for (const p of [a, b, c, a, c, dd]) v.push(...p); for (const p of fl) uv.push(...p); };
  const q = [[0, 0], [u, 0], [u, 1.9], [0, 0], [u, 1.9], [0, 1.9]];
  quad([0, -d, e], [len, -d, e], [len, 0, 0], [0, 0, 0], q); quad([len, -d, -e], [0, -d, -e], [0, 0, 0], [len, 0, 0], q);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.addGroup(0, 6, 0); g.addGroup(6, 6, 1); return g;
}
export function roofStage(foxLook, meLook, gm) {
  const m = mats(), A = C.A, S = { g: new THREE.Group(), roofs: [], x: 0, coins: [], obs: [] }; S.g.position.copy(ORG); A.scene.add(S.g);
  const actor = lk => { const c = A.makeActor(lk); S.g.add(c.root); return c; };
  S.fox = actor(foxLook); if (meLook) { S.me = actor({ ...meLook, f: '' }); if (gm) { S.me.gm = true; S.me.setLook(meLook); } }
  // 遠景：剪影町家、萬家燈火、大月亮
  const far = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m.wall, 110), cap = new THREE.InstancedMesh(new THREE.ConeGeometry(.78, 1, 4, 1), m.ridge, 110); far.frustumCulled = cap.frustumCulled = false; S.g.add(far, cap);
  const hs = Array.from({ length: 110 }, (_, i) => ({ x: R(-30, 190), z: (i % 2 ? 1 : -1) * R(13, 95), w: R(7, 14), h: R(4, 8), d: R(6, 10) }));
  const gnd = mesh(new THREE.PlaneGeometry(700, 700), new THREE.MeshBasicMaterial({ color: '#12131f' }), 0, -11, 0, S.g); gnd.rotation.x = -Math.PI / 2;
  const moon = mesh(new THREE.CircleGeometry(34, 48), new THREE.MeshBasicMaterial({ color: '#fff2cf', fog: false, toneMapped: false, depthWrite: false }), 0, 74, 0, S.g), halo = new THREE.Sprite(m.add('#ffdf9a', .5)); halo.scale.setScalar(190); S.g.add(halo);
  const tmp = new THREE.Matrix4(), qq = new THREE.Quaternion(), q45 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 4, 0)), vv = new THREE.Vector3(), ss = new THREE.Vector3();
  S.scenery = px => { for (let i = 0; i < hs.length; i++) { const h = hs[i]; if (h.x < px - 35) h.x += 225; far.setMatrixAt(i, tmp.compose(vv.set(h.x, -11 + h.h / 2, h.z), qq, ss.set(h.w, h.h, h.d))); cap.setMatrixAt(i, tmp.compose(vv.set(h.x, -11 + h.h + 1.3, h.z), q45, ss.set(h.w * 1.02, 2.8, h.d * 1.12))); }
    far.instanceMatrix.needsUpdate = cap.instanceMatrix.needsUpdate = true; gnd.position.x = px; moon.position.x = px + 330; moon.rotation.y = -Math.PI / 2; halo.position.set(px + 325, 74, 0); };
  S.addRoof = (plain) => {
    const last = S.roofs[S.roofs.length - 1], n = S.roofs.n = (S.roofs.n || 0) + 1, big = !plain && n % 6 === 0, gap = !last ? 0 : plain ? 2 : big ? 5.4 : R(2.2, 3.8), x0 = last ? last.x1 + gap : -14, len = !last ? 40 : plain ? 26 : R(17, 30), h = last ? clamp(last.h + R(-1, .8), -2.5, 2.5) : 0, r = { x0, x1: x0 + len, h, big, gap, g: new THREE.Group() };
    r.g.position.set(x0, h, 0); S.g.add(r.g); const rm = mesh(roofGeo(len), [m.roofL, m.roofD], 0, 0, 0, r.g); rm.userData.own = 1;
    const wg = new THREE.PlaneGeometry(len - .8, 5); { const u = wg.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * Math.round(len / 4)); } for (const s of [1, -1]) { const w = mesh(wg, m.wall, len / 2, -HW * SL - 2.5, s * (HW - .5), r.g); w.userData.own = 1; if (s < 0) w.rotation.y = Math.PI; } box(m.chimD, len / 2, -HW * SL - 2.5, 0, len - .9, 5, HW * 2 - 1.1, r.g);
    for (let x = .3; x < len; x += 1.05) box(m.ridge, x, .08, 0, .9, .24, .42, r.g); for (const x of [0, len]) { box(m.tip, x, .3, 0, .3, .7, .62, r.g); }
    if (last && !plain) { // 障礙與小判
      let x = 6; while (x < len - 4.5) { const k = Math.random(), z = [-2.1, 0, 2.1][Math.floor(Math.random() * 3)];
        if (k < .4) { box(m.chim, x, -Math.abs(z) * SL + .7, z, .95, 1.9, .95, r.g); box(m.chimD, x, -Math.abs(z) * SL + 1.7, z, 1.15, .22, 1.15, r.g); S.obs.push({ x: x0 + x, z, hw: .85, hx: .6, top: 2, r }); if (Math.random() < .6) coins(r, x - 1, z === 0 ? 2 : 0, 3); }
        else if (k < .72) { for (const s of [-1, 1]) { const o = box(m.board, x, -HW * SL * .5 + .34, s * HW * .5, .16, .5, HW * 1.06, r.g); o.rotation.x = s * Math.atan(SL); const t = box(m.red, x, -HW * SL * .5 + .62, s * HW * .5, .24, .1, HW * 1.06, r.g); t.rotation.x = s * Math.atan(SL); } S.obs.push({ x: x0 + x, z: 0, hw: 9, hx: .3, top: .62, r }); coins(r, x - 1, R(-1.5, 1.5), 3, 1); }
        else { const s = Math.random() < .5 ? -1 : 1; box(m.pole, x, .5, s * .25, .1, 2.6, .1, r.g); box(m.pole, x, .2, s * 3.1, .1, 3, .1, r.g); box(m.pole, x, 1.72, s * 1.7, .08, .08, 3.2, r.g); for (let i = 0; i < 3; i++) { const c = box(m.cloth[i], x, 1.02, s * (.75 + i * .95), .04, 1.35, .8, r.g); c.userData.sw = i; (r.sw = r.sw || []).push(c); } S.obs.push({ x: x0 + x, z: s * 1.7, hw: 1.75, hx: .3, top: 1.9, r }); coins(r, x - 1, -s * 1.8, 4); }
        x += R(6.4, 8.6) + (S.easy || 0); } }
    S.roofs.push(r); return r;
  };
  const coins = (r, x, z, n, arc) => { for (let i = 0; i < n; i++) { const a = arc ? Math.sin((i + .5) / n * Math.PI) * .9 : 0, c = mesh(COIN, m.gold, x + (i - 1) * 1.1 + 1, -Math.abs(z) * SL + .55 + a, z, r.g); c.rotation.x = Math.PI / 2; S.coins.push({ o: c, x: r.x0 + c.position.x, z, y: r.h + c.position.y, r }); } };
  S.roofAt = x => S.roofs.find(r => x >= r.x0 - .25 && x <= r.x1 + .25);
  S.ground = (x, z) => { const r = S.roofAt(x); return r ? r.h - Math.abs(z) * SL + .06 : -99; };
  S.autoY = x => { const r = S.roofAt(x); if (r) return r.h; const a = [...S.roofs].reverse().find(r => r.x1 < x), b = S.roofs.find(r => r.x0 > x); if (!a || !b) return 0; const k = (x - a.x1) / (b.x0 - a.x1); return a.h + (b.h - a.h) * k + Math.sin(k * Math.PI) * 1.2; };
  S.tend = (px, plain) => { while (S.roofs[S.roofs.length - 1].x1 < px + 95) S.addRoof(plain); while (S.roofs[0].x1 < px - 22) { const r = S.roofs.shift(); free(r.g); S.obs = S.obs.filter(o => o.r !== r); S.coins = S.coins.filter(c => c.r !== r); } for (const r of S.roofs) if (r.sw) for (const c of r.sw) c.rotation.z = Math.sin(C.t * 3 + c.userData.sw) * .12; S.scenery(px); };
  S.end = () => { for (const r of S.roofs) free(r.g); A.scene.remove(S.g); for (const o of [far, cap, gnd, moon]) o.geometry.dispose(); };
  S.addRoof(true); S.tend(0, true); return S;
}
// 過場用：狐影獨自跑過屋頂
export function foxRun(foxLook) { const S = roofStage(foxLook); S.fox.play(2); S.fx = 4; S.upd = dt => { S.fx += 6.5 * dt; S.tend(S.fx, true); S.fox.root.position.set(S.fx, S.autoY(S.fx) + .06, 0); S.fox.root.rotation.y = Math.PI / 2; S.fox.update(dt, 4.4); }; S.upd(0); return S; }

// 追逐戰：回傳 { win, time, hits, coins }
export function chase(foxLook, o = {}) {
  const A = C.A, G = A.G, gh = playMode(true), m = mats(), S = roofStage(foxLook, G.look, G.me.gm); S.easy = o.easy || 0; setMood('chase');
  gh.innerHTML = `<div class="pill" style="top:calc(14px + env(safe-area-inset-top));width:min(440px,74vw);height:34px;padding:0;box-sizing:border-box"><div style="position:absolute;left:38px;right:44px;top:15px;height:3px;background:#5a4a38"></div><span data-me style="position:absolute;top:4px;left:8px;font-size:17px">🏃</span><span data-fox style="position:absolute;top:3px;font-size:18px">🦊</span></div>
    <div class="pill" style="top:calc(58px + env(safe-area-inset-top));font-size:13px" data-hint>${touch() ? '左右滑動閃避　點一下跳躍' : 'A／D 閃避　空白鍵 跳躍　Shift 疾走'}</div><button data-dash style="right:calc(22px + env(safe-area-inset-right));bottom:calc(30px + env(safe-area-inset-bottom))" disabled>疾走</button>
    <div style="position:absolute;right:calc(22px + env(safe-area-inset-right));bottom:calc(116px + env(safe-area-inset-bottom));width:78px;text-align:center;font-size:13px;text-shadow:0 1px 4px #000" data-co></div><div data-pop style="position:absolute;left:50%;top:32%;transform:translateX(-50%);font:400 44px 'Yuji Syuku',serif;text-shadow:0 2px 12px #000,0 0 4px #000;opacity:0"></div>`;
  const q = s => gh.querySelector(s), pop = t => { const e = q('[data-pop]'); e.textContent = t; e.animate([{ opacity: 0, transform: 'translateX(-50%) scale(1.7)' }, { opacity: 1, transform: 'translateX(-50%) scale(1)', offset: .25 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 950 }); };
  const s = { x: 0, y: .06, z: 0, vy: 0, air: false, gap: o.gap || 25, v: 8.6, hurt: 0, dash: 0, coin: 0, all: 0, t: 0, hits: 0, slow: 0, sideK: 0, drag: null, steer: 0, fireT: 5, fires: [], over: false, buf: 0, fz: 0, dust: [] };
  const need = 8, K = A.keys; C.freeKeys = true;
  const jump = () => { s.buf = .16; }, dash = () => { if (s.coin >= need && s.dash <= 0) { s.coin -= need; s.dash = 1.5; pop('疾走！'); A.SND.taiko(2); flash(); } };
  C.onKey = (c, e) => { if (['Space', 'KeyW', 'ArrowUp'].includes(c)) { if (!e.repeat) jump(); return true; } if (c.startsWith('Shift')) { dash(); return true; } return false; };
  const pd = e => { if (e.target.closest && e.target.closest('button')) return; s.drag = { x: e.clientX, y: e.clientY, z: s.z, t: s.t, mv: 0, id: e.pointerId }; }, pm = e => { if (!s.drag || e.pointerId !== s.drag.id) return; const d = e.clientX - s.drag.x; s.drag.mv = Math.max(s.drag.mv, Math.abs(d)); if (s.drag.mv > 10) s.tz = clamp(s.drag.z + d / innerWidth * 11, -2.9, 2.9); if (s.drag.y - e.clientY > 46 && !s.drag.j) { s.drag.j = 1; jump(); } }, pu = e => { if (s.drag && e.pointerId === s.drag.id) { if (s.drag.mv < 12 && !s.drag.j) jump(); s.drag = null; s.tz = null; } };
  addEventListener('pointerdown', pd, true); addEventListener('pointermove', pm, true); addEventListener('pointerup', pu, true); q('[data-dash]').onpointerdown = e => { e.stopPropagation(); dash(); };
  const puff = new THREE.Sprite(m.add('#9fb4ff', .0)); puff.scale.setScalar(1.2); S.g.add(puff); const foxGlow = new THREE.Sprite(m.add('#ff9a4a', .5)); foxGlow.scale.setScalar(2.6); S.g.add(foxGlow);
  S.me.play(2); S.fox.play(2); let cx = 0, cy = 3, cz = 0, done;
  const hit = w => { if (s.hurt > 0 || s.dash > 0) return; s.hurt = .95; s.hits++; s.gap += 3.6; C.kick = .5; A.SND.taiko(2); A.sfx(120, .2, 'square', .05); pop(w); S.me.emoji('💦'); };
  const end = win => { if (s.over) return; s.over = true; s.win = win; s.endT = win ? 1.2 : .9; if (win) { pop('追上了！'); flash(); } else pop('跟丟了…'); };
  const bot = () => { const ob = S.obs.filter(b => b.x > s.x - .5 && b.x < s.x + 9 && b.r === (S.roofAt(b.x) || {})).sort((a, b) => a.x - b.x)[0], f = s.fires.find(f => f.t < 1.1 && Math.abs(f.x - s.x) < 10), r = S.roofAt(s.x); let z = s.z;
    if (ob) { if (ob.hw > 5) { if (ob.x - s.x < 2.4) jump(); } else z = ob.z > .1 ? ob.z - ob.hw - .9 : ob.z < -.1 ? ob.z + ob.hw + .9 : s.z >= 0 ? 2 : -2; } if (f && Math.abs(f.z - z) < 1.4) z = f.z > 0 ? f.z - 2 : f.z + 2; if (r && r.x1 - s.x < .9) jump(); dash(); s.tz = clamp(z, -2.9, 2.9); };
  C.stage = real => {
    s.slow = Math.max(0, s.slow - real); const dt = real * (s.slow > 0 ? .42 : 1) * (s.over && s.win ? .35 : 1); s.t += s.over ? 0 : dt;
    if (o.bot || C.auto) bot();
    if (s.over) { s.endT -= real; if (s.endT <= 0 && done) { const d = done; done = null; removeEventListener('pointerdown', pd, true); removeEventListener('pointermove', pm, true); removeEventListener('pointerup', pu, true); C.stage = null; C.onKey = null; C.freeKeys = false; S.end(); playMode(false); setMood(null); d({ win: s.win, time: s.t, hits: s.hits, coins: s.all }); return; } }
    let sx = ((K.KeyD || K.ArrowRight) ? 1 : 0) - ((K.KeyA || K.ArrowLeft) ? 1 : 0); s.hurt = Math.max(0, s.hurt - dt); s.dash = Math.max(0, s.dash - dt); s.buf -= real;
    const v = s.v * (s.hurt > 0 ? .55 : s.dash > 0 ? 1.4 : 1), oz = s.z; s.x += v * dt; if (sx) s.z += sx * 5.6 * dt; else if (s.tz != null) s.z += clamp(s.tz - s.z, -8 * dt, 8 * dt); s.z = clamp(s.z, -3, 3);
    s.gap += (s.over ? (s.win ? -1.4 : 6) : s.dash > 0 ? -4.2 : s.hurt > 0 ? .6 : -.5 - Math.min(.35, s.t / 160)) * dt; if (!s.over) { if (s.gap < 2.1) end(true); else if (s.gap > 42) end(false); }
    S.tend(s.x); const gy = S.ground(s.x, s.z), r = S.roofAt(s.x);
    if (!s.air && s.buf > 0 && gy > -50) { s.vy = 6.5; s.air = true; s.buf = 0; A.sfx(520, .07, 'sine', .04); const nx = S.roofs.find(q => q.x0 > s.x); if (nx && nx.big && nx.x0 - nx.gap - s.x < 2.6) { s.slow = 1.5; s.sideK = 1; } }
    if (s.air || gy < -50) { s.air = true; s.vy -= 16.5 * dt; s.y += s.vy * dt; if (gy > -50 && s.y <= gy && s.vy <= 0) { if (s.y < gy - 1.5) s.y = gy; s.y = gy; s.vy = 0; s.air = false; puff.position.set(s.x, gy + .2, s.z); puff.material.opacity = .5; A.SND.taiko(3, .35); }
      else if (gy > -50 && s.y < gy - .05) { s.y = gy; s.air = false; s.vy = 0; hit('攀上去'); }
      if (s.y < -9) { const n = S.roofs.find(q => q.x0 > s.x - 1) || S.roofs[S.roofs.length - 1]; s.x = n.x0 + 1; s.z = 0; s.y = n.h + .06; s.vy = 0; s.air = false; s.hurt = 0; hit('踩空！'); s.gap += 1.5; } } else s.y = gy;
    for (const b of S.obs) if (!b.hit && Math.abs(b.x - s.x) < b.hx + .25 && Math.abs(b.z - s.z) < b.hw + .18 && s.y < b.r.h - Math.abs(s.z) * SL + b.top - .08) { b.hit = 1; hit(b.hw > 5 ? '絆倒了' : '撞上了'); }
    for (let i = S.coins.length - 1; i >= 0; i--) { const c = S.coins[i]; c.o.rotation.z += dt * 3; if (Math.abs(c.x - s.x) < .7 && Math.abs(c.z - s.z) < .95 && Math.abs(c.y - s.y - .5) < 1) { S.coins.splice(i, 1); c.o.visible = false; s.coin = Math.min(need * 2, s.coin + 1); s.all++; A.sfx(900 + (s.coin % 8) * 70, .07, 'sine', .04); } }
    // 狐影：蛇行、丟狐火
    const fx = s.x + Math.max(1.1, s.gap * .62); s.fz += clamp(Math.sin(s.t * .9) * 2.2 - s.fz, -2.6 * dt, 2.6 * dt); const fr = S.roofAt(fx); S.fox.root.position.set(fx, S.autoY(fx) - (fr ? Math.abs(s.fz) * SL : 0) + .06, s.fz); S.fox.root.rotation.y = Math.PI / 2; S.fox.update(dt, 4.4); foxGlow.position.copy(S.fox.root.position); foxGlow.position.y += .7; foxGlow.position.x += .3;
    s.fireT -= dt; if (s.fireT < 0 && !s.over) { s.fireT = R(3.4, 5.4) + S.easy * .2; const tx = s.x + v * 1.35; if (S.roofAt(tx)) { const z = clamp(s.z + R(-.6, .6), -2.8, 2.8), ring = mesh(new THREE.RingGeometry(.75, 1.05, 28), new THREE.MeshBasicMaterial({ color: '#ff7a2a', transparent: true, opacity: .9, side: 2, depthWrite: false, toneMapped: false }), tx, S.ground(tx, z) + .12, z, S.g); ring.rotation.x = -Math.PI / 2 + Math.sign(z) * Math.atan(SL); const fl = new THREE.Sprite(m.add('#ffb04a', 1)); fl.scale.setScalar(1.1); S.g.add(fl); s.fires.push({ x: tx, z, t: 1.35, ring, fl, from: S.fox.root.position.clone() }); A.sfx(300, .25, 'sawtooth', .02); } }
    for (let i = s.fires.length - 1; i >= 0; i--) { const f = s.fires[i]; f.t -= dt; const k = clamp(1 - f.t / 1.35, 0, 1); f.ring.scale.setScalar(1.5 - k * .5); if (f.t > 0) { f.fl.position.lerpVectors(f.from, f.ring.position, k); f.fl.position.y += Math.sin(k * Math.PI) * 3; } else { f.fl.position.copy(f.ring.position); f.fl.position.y += .8; f.fl.scale.setScalar(1.1 + (-f.t) * 12); f.fl.material.opacity = Math.max(0, 1 + f.t * 2.6); if (!f.b) { f.b = 1; A.SND.boom(.16); if (Math.abs(f.x - s.x) < 1.25 && Math.abs(f.z - s.z) < 1.15 && s.y < S.ground(f.x, f.z) + .9) hit('狐火！'); } if (f.t < -.4) { S.g.remove(f.ring, f.fl); f.ring.geometry.dispose(); s.fires.splice(i, 1); } } }
    S.me.root.position.set(s.x, s.y, s.z); S.me.root.rotation.y = Math.PI / 2 - clamp((s.z - oz) / Math.max(dt, .001) * .06, -.5, .5); S.me.update(dt, s.air ? 1.2 : s.dash > 0 ? 6 : 4.4); S.me.mesh && (S.me.mesh.visible = !(s.hurt > 0 && Math.floor(s.t * 16) % 2)); puff.material.opacity = Math.max(0, puff.material.opacity - dt * 1.6); puff.scale.setScalar(1.2 + (0.5 - puff.material.opacity) * 3);
    // 鏡頭：背後跟拍；大跳躍時切到側面慢動作
    s.sideK += ((s.slow > 0 ? 1 : 0) - s.sideK) * Math.min(1, real * (s.slow > 0 ? 9 : 4)); const k = s.sideK, port = A.camera.aspect < 1 ? 1.35 : 1; cx = s.x; cy += (Math.max(s.y, (r ? r.h : s.y) - 1) - cy) * Math.min(1, real * 5); cz += (s.z * .6 - cz) * Math.min(1, real * 6);
    const bx = cx - 5.6 * port, by = cy + 2.7 * port, bz = cz; G.shot = [ORG.x + bx + (cx + 1 - bx) * k, ORG.y + by + (cy + .9 - by) * k, ORG.z + bz + (cz + 7.2 - bz) * k, ORG.x + cx + 5 - 3.6 * k, ORG.y + cy + .9 - .2 * k, ORG.z + cz * (1 - k * .3)];
    const fov = s.dash > 0 ? 74 : 60; A.camera.fov += (fov - A.camera.fov) * Math.min(1, real * 7); A.camera.updateProjectionMatrix();
    q('[data-fox]').style.left = `calc(34px + (100% - 96px) * ${clamp(s.gap / 42, 0, 1)})`; q('[data-fox]').style.filter = s.gap > 34 ? 'hue-rotate(-40deg) brightness(1.3)' : ''; const b = q('[data-dash]'); b.disabled = s.coin < need; q('[data-co]').textContent = `小判 ${s.coin}／${need}`; if (s.t > 9 && q('[data-hint]')) q('[data-hint]').remove();
  };
  window.__chase = s; C.stage(0); pop('追！'); return new Promise(r => done = r);
}

// ================= 黑倉潛入 =================
const MAP = ['####################', '#K....#.....#....B.#', '#.....#..o..#......#', '#..o.....o.....oo..#', '#..o..#..o..#......#', '####.###..####.#####', '#......o......o....#', '#..oo..o..oo..o..o.#', '#..................#', '#.o..ooo....ooo..o.#', '#........o.........#', '#S.......o........E#', '####################'];
const CS = 1.7, SO = new THREE.Vector3(500, 60, 900), FAN = 22, HALF = .46, RNG = 5.6;
const GUARDS = [[[2, 8], [17, 8]], [[4, 4], [4, 1], [2, 1]], [[13, 4], [18, 4], [18, 2], [14, 2]], [[17, 10], [11, 10]]];
export function sneak(guardLook, o = {}) {
  const A = C.A, G = A.G, gh = playMode(true, true), m = mats(), g = new THREE.Group(); g.position.copy(SO); A.scene.add(g); setMood('tense');
  const cell = (x, z) => (MAP[Math.round(z / CS)] || '')[Math.round(x / CS)] || '#', solid = (x, z) => '#o'.includes(cell(x, z));
  const own = []; const add = (geo, mat, x, y, z) => { own.push(geo); return mesh(geo, mat, x, y, z, g); };
  const gt = TX.gravel().clone(); gt.repeat.set(12, 8); gt.needsUpdate = true; const gr = add(new THREE.PlaneGeometry(20 * CS, 13 * CS), new THREE.MeshBasicMaterial({ map: gt, color: '#5b6488' }), 9.5 * CS, 0, 6 * CS); gr.rotation.x = -Math.PI / 2; const out = add(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({ color: '#10111b' }), 9.5 * CS, -.1, 6 * CS); out.rotation.x = -Math.PI / 2;
  const wallT = new THREE.MeshBasicMaterial({ color: '#c9cbe0' }), wallB = new THREE.MeshBasicMaterial({ color: '#23222e' }), straw = new THREE.MeshBasicMaterial({ color: '#a88a50' }), strawD = new THREE.MeshBasicMaterial({ color: '#6c5630' }), capM = m.roofD; const cyl = new THREE.CylinderGeometry(.36, .36, 1.3, 10); own.push(cyl);
  let K0, B0, S0, E0; MAP.forEach((row, z) => [...row].forEach((c, x) => { const X = x * CS, Z = z * CS;
    if (c === '#' && z === 12) box(m.ridge, X, .14, Z, CS, .28, CS * .5, g); else if (c === '#') { box(wallB, X, .45, Z, CS, .9, CS, g); box(wallT, X, 1.35, Z, CS, .9, CS, g); box(m.ridge, X, 1.92, Z, CS * 1.08, .26, CS * 1.08, g); }
    if (c === 'o') for (let i = 0; i < 3; i++) { const b = mesh(cyl, i === 2 ? straw : strawD, X + (i === 2 ? 0 : (i - .5) * .74), .36 + (i === 2 ? .62 : 0), Z, g); b.rotation.x = Math.PI / 2; }
    if (c === 'K') K0 = [X, Z]; if (c === 'B') B0 = [X, Z]; if (c === 'S') S0 = [X, Z]; if (c === 'E') E0 = [X, Z]; }));
  const mark = (p, col) => { const a = new THREE.Sprite(m.add(col, .9)); a.position.set(p[0], .6, p[1]); a.scale.setScalar(1.8); g.add(a); const b = box(m.board, p[0], .25, p[1], .7, .5, .5, g); return { a, b, p }; };
  const items = [{ ...mark(K0, '#ffcf6a'), n: '二重帳簿' }, { ...mark(B0, '#ffcf6a'), n: '假印章' }], exit = mark(E0, '#7affc0'); exit.b.visible = false; exit.a.visible = false;
  const me = A.makeActor({ ...G.look, f: '' }); g.add(me.root); if (G.me.gm) { me.gm = true; me.setLook(G.look); }
  const los = (ax, az, bx, bz) => { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / .35); for (let i = 1; i < n; i++) if (solid(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; };
  const gs = GUARDS.map((w, i) => { const ch = A.makeActor({ ...guardLook, k: [3, 6, 0, 3][i], aiH: guardLook.h }); g.add(ch.root); const geo = new THREE.BufferGeometry(), pos = new Float32Array((FAN + 2) * 3), idx = []; for (let k = 0; k < FAN; k++) idx.push(0, k + 1, k + 2); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); own.push(geo); const mt = new THREE.MeshBasicMaterial({ color: '#ffd45a', transparent: true, opacity: .34, side: 2, depthWrite: false, fog: false, toneMapped: false }), cone = new THREE.Mesh(geo, mt); cone.frustumCulled = false; g.add(cone); const lamp = new THREE.Sprite(m.add('#ffb45a', .75)); lamp.scale.setScalar(1.5); g.add(lamp);
    return { ch, w: w.map(p => [p[0] * CS, p[1] * CS]), i: 0, d: 1, x: w[0][0] * CS, z: w[0][1] * CS, r: 0, wait: 0, cone, pos, lamp, look: 0 }; });
  gh.innerHTML = `<div class="pill" data-g style="top:calc(14px + env(safe-area-inset-top))"></div><div class="pill" data-h style="top:calc(58px + env(safe-area-inset-top));font-size:13px">${touch() ? '搖桿走動，別踏進燈光。丟石子引開守衛' : 'WASD 走動，別踏進燈光。空白鍵 丟石子引開守衛'}</div><button data-st style="right:calc(22px + env(safe-area-inset-right));bottom:calc(36px + env(safe-area-inset-bottom))">石子<br><small style="font:600 13px sans-serif"></small></button><div data-al style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(200,30,10,.75));opacity:0"></div>`;
  const q = s => gh.querySelector(s), s = { x: S0[0], z: S0[1], r: Math.PI, al: 0, got: 0, n: 0, st: 4, stone: null, t: 0, chk: [...S0], caught: 0, over: 0 }; let done; C.freeKeys = true;
  const toss = () => { if (s.st <= 0 || s.stone || s.caught) return; s.st--; const d = 5.2; let tx = s.x, tz = s.z; for (let i = .3; i <= d; i += .3) { const nx = s.x + Math.sin(s.r) * i, nz = s.z + Math.cos(s.r) * i; if (cell(nx, nz) === '#') break; tx = nx; tz = nz; } const o = box(m.tip, s.x, 1, s.z, .16, .16, .16, g); s.stone = { o, t: 0, a: [s.x, s.z], b: [tx, tz] }; };
  C.onKey = (c, e) => { if (c === 'Space') { if (!e.repeat) toss(); return true; } return false; }; q('[data-st]').onpointerdown = e => { e.stopPropagation(); toss(); };
  const K = A.keys, J = A.joy, hud = () => { q('[data-g]').textContent = s.got < 2 ? `找出證據　${s.got}／2` : '到東南角的後門（綠光）脫身'; q('[data-st] small').textContent = '剩 ' + s.st; q('[data-st]').disabled = s.st <= 0; }; hud();
  const fan = gd => { const p = gd.pos; p[0] = gd.x; p[1] = .06; p[2] = gd.z; for (let k = 0; k <= FAN; k++) { const a = gd.r - HALF + 2 * HALF * k / FAN, sx = Math.sin(a), sz = Math.cos(a); let d = .3; while (d < RNG && !solid(gd.x + sx * d, gd.z + sz * d)) d += .25; p[k * 3 + 3] = gd.x + sx * d; p[k * 3 + 4] = .06; p[k * 3 + 5] = gd.z + sz * d; } gd.cone.geometry.attributes.position.needsUpdate = true; };
  let cx = s.x, cz = s.z;
  C.stage = dt => {
    s.t += dt; if (s.over) { s.over -= dt; if (s.over <= 0 && done) { const d = done; done = null; C.stage = null; C.onKey = null; C.freeKeys = false; A.scene.remove(g); own.forEach(x => x.dispose()); playMode(false); setMood(null); d({ win: true, time: s.t, caught: s.n }); } return; }
    let ix = ((K.KeyD || K.ArrowRight) ? 1 : 0) - ((K.KeyA || K.ArrowLeft) ? 1 : 0), iz = ((K.KeyS || K.ArrowDown) ? 1 : 0) - ((K.KeyW || K.ArrowUp) ? 1 : 0); if (J.mag > .12) { ix += J.x; iz += J.y; } const l = Math.hypot(ix, iz); let sp = 0;
    if (C.auto && !s.caught) { const t = s.got < 2 ? items.find(i => !i.done).p : E0; s.x = t[0]; s.z = t[1]; }
    if (s.caught > 0) { s.caught -= dt; if (s.caught <= 0) { s.caught = 0; s.x = s.chk[0]; s.z = s.chk[1]; s.al = 0; s.st = Math.max(s.st, 3); gs.forEach(v => { v.look = 0; v.ch.play(0); }); hud(); } }
    else if (l > .1) { sp = 3 * Math.min(1, l); const dx = ix / l * sp * dt, dz = iz / l * sp * dt, ok = (x, z) => ![[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].some(c => solid(x + c[0], z + c[1])); if (ok(s.x + dx, s.z)) s.x += dx; if (ok(s.x, s.z + dz)) s.z += dz; s.r = Math.atan2(ix, iz); }
    me.play(sp > 0 ? 1 : 0); me.root.position.set(s.x, 0, s.z); me.root.rotation.y = s.r; me.update(dt, sp);
    if (s.stone) { const k = s.stone; k.t += dt * 1.9; const e = Math.min(1, k.t); k.o.position.set(k.a[0] + (k.b[0] - k.a[0]) * e, .9 * (1 - e) + Math.sin(e * Math.PI) * 1.6 + .1, k.a[1] + (k.b[1] - k.a[1]) * e); if (k.t >= 1) { A.SND.taiko(3, .8); for (const v of gs) if (Math.hypot(v.x - k.b[0], v.z - k.b[1]) < 9) { v.look = 3.6; v.lt = k.b; v.ch.emoji('❓'); } g.remove(k.o); s.stone = null; hud(); } }
    let see = 0; for (const v of gs) {
      let sp2 = 0, tr = v.r; if (s.caught > 0) tr = Math.atan2(s.x - v.x, s.z - v.z);
      else if (v.look > 0) { v.look -= dt; tr = Math.atan2(v.lt[0] - v.x, v.lt[1] - v.z); const d = Math.hypot(v.lt[0] - v.x, v.lt[1] - v.z), nx = v.x + Math.sin(tr) * .7, nz = v.z + Math.cos(tr) * .7; if (d > 1.6 && !solid(nx, nz)) { v.x += Math.sin(tr) * 1.5 * dt; v.z += Math.cos(tr) * 1.5 * dt; sp2 = 1.5; } }
      else if (v.wait > 0) { v.wait -= dt; tr = v.r0 + Math.sin(v.wait * 2.4) * .7; }
      else { const t = v.w[v.i], dx = t[0] - v.x, dz = t[1] - v.z, d = Math.hypot(dx, dz); if (d < .08) { v.x = t[0]; v.z = t[1]; if (v.i + v.d < 0 || v.i + v.d >= v.w.length) { v.d = -v.d; v.wait = 1.6; v.r0 = v.r; } v.i += v.d; } else { const st = Math.min(d, 1.55 * dt); v.x += dx / d * st; v.z += dz / d * st; tr = Math.atan2(dx, dz); sp2 = 1.5; } }
      const da = Math.atan2(Math.sin(tr - v.r), Math.cos(tr - v.r)); v.r += clamp(da, -3.4 * dt, 3.4 * dt); v.ch.root.position.set(v.x, 0, v.z); v.ch.root.rotation.y = v.r; v.ch.play(sp2 ? 1 : 0); v.ch.update(dt, sp2); v.lamp.position.set(v.x + Math.sin(v.r) * .45, .62, v.z + Math.cos(v.r) * .45); fan(v);
      const dx = s.x - v.x, dz = s.z - v.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz) - v.r; const on = d < RNG && Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < HALF && los(v.x, v.z, s.x, s.z) || d < .85; v.cone.material.color.set(on ? '#ff5a3a' : v.look > 0 ? '#ffa040' : '#ffd45a'); if (on) see = Math.max(see, 1.1 + (RNG - d) * .42);
    }
    if (!s.caught) { s.al = clamp(s.al + (see && !C.auto ? see : -.9) * dt, 0, 1); if (s.al >= 1) { s.caught = 1.3; s.n++; C.kick = .4; flash(); A.SND.gong(.7); gs.forEach(v => { if (Math.hypot(v.x - s.x, v.z - s.z) < 8) v.ch.say('什麼人！', 1.2); }); me.emoji('💦'); if (o.onCaught) o.onCaught(s.n); } }
    q('[data-al]').style.opacity = s.al;
    for (const it of items) { if (it.done) continue; it.a.material.opacity = .6 + Math.sin(s.t * 4) * .3; if (Math.hypot(it.p[0] - s.x, it.p[1] - s.z) < 1) { it.done = 1; it.a.visible = false; s.got++; s.chk = [...it.p]; A.SND.coin(.8); A.SND.pluck(880, .1); me.emoji('✨'); q('[data-h]').textContent = `找到「${it.n}」`; hud(); if (s.got === 2) exit.a.visible = true; } }
    if (s.got === 2) { exit.a.material.opacity = .6 + Math.sin(s.t * 4) * .3; if (Math.hypot(E0[0] - s.x, E0[1] - s.z) < 1) { s.over = .6; flash(); } }
    cx += (s.x - cx) * Math.min(1, dt * 5); cz += (s.z - cz) * Math.min(1, dt * 5); const pt = A.camera.aspect < 1 ? 1.3 : 1, hw = 4.6 * A.camera.aspect, vx = hw > 15 ? 9.5 * CS : clamp(cx, hw - 1, 19 * CS - hw + 1), vz = Math.min(cz, 8.6 * CS); const sh = [SO.x + vx, SO.y + 19.5 * pt, SO.z + vz + 15 * pt, SO.x + vx, SO.y, SO.z + vz - .4]; G.shot = sh; if (A.camera.fov !== 27) { A.camera.fov = 27; A.camera.updateProjectionMatrix(); } // 望遠鏡頭：邊緣的人不會歪
  };
  window.__sneak = { s, gs, MAP, GUARDS, items }; C.stage(0); return new Promise(r => done = r);
}

// ================= 十手對決 =================
export function duel(enemy, o = {}) { // enemy、C.cast.me 已站好面對面
  const A = C.A, G = A.G, gh = playMode(true), m = mats(), me = G.me, pA = me.root.getWorldPosition(new THREE.Vector3()), pB = enemy.root.getWorldPosition(new THREE.Vector3()), mid = pA.clone().add(pB).multiplyScalar(.5), ax = Math.atan2(pB.x - pA.x, pB.z - pA.z); setMood('duel');
  const s = { hp: 5 + (o.easy || 0), ehp: 7, max: 7, ki: 0, st: 'rest', t: 1.2, dir: 0, fake: false, dur: 1.2, par: 0, n: 0, over: 0, cut: 0 }; let done;
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128); for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(255,255,255,${.03 + i * .022})`; x.lineWidth = 3; x.beginPath(); x.arc(0, 60 - i * .9, 118, -2.6 + i * .012, -.55); x.stroke(); } const arcT = new THREE.CanvasTexture(c);
  const arcs = [0, 1].map(i => { const a = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: arcT, color: i ? '#bfe0ff' : '#ff8a6a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: 2, depthWrite: false, depthTest: false, fog: false, toneMapped: false })); A.scene.add(a); return a; });
  const sp = Array.from({ length: 14 }, () => { const p = new THREE.Sprite(m.add('#ffd88a', 0)); p.scale.setScalar(.16); A.scene.add(p); p.v = new THREE.Vector3(); return p; });
  const slash = (i, dir) => { const a = arcs[i]; a.position.copy(mid); a.position.y += .85; a.material.opacity = 1; a.rotation.set(0, ax + Math.PI / 2 * (i ? 1 : -1), [0, 1.4, -1.4][dir] || 0); a.scale.setScalar(.8); }, spark = n => { for (let i = 0; i < n; i++) { const p = sp[i]; p.position.copy(mid); p.position.y += .95; p.v.set(R(-2, 2), R(.5, 3.4), R(-2, 2)); p.material.opacity = 1; } };
  const DIR = ['上', '左', '右'], KEY = { KeyW: 0, ArrowUp: 0, KeyA: 1, ArrowLeft: 1, KeyD: 2, ArrowRight: 2 };
  gh.innerHTML = `<div style="position:absolute;top:calc(16px + env(safe-area-inset-top));left:4vw;width:36vw"><b data-n1></b><div style="height:12px;background:rgba(14,10,9,.8);border:1px solid #8a6a3c;margin-top:5px"><i data-h1 style="display:block;height:100%;background:#5aa0d8;transition:width .25s"></i></div><div style="display:flex;gap:4px;margin-top:6px" data-ki></div></div><div style="position:absolute;top:calc(16px + env(safe-area-inset-top));right:4vw;width:36vw;text-align:right"><b>鬼頭</b><div style="height:12px;background:rgba(14,10,9,.8);border:1px solid #8a6a3c;margin-top:5px"><i data-h2 style="display:block;height:100%;background:#c8382a;transition:width .25s;margin-left:auto"></i></div></div>
    <div data-tg style="position:absolute;left:50%;top:38%;width:132px;height:132px;margin:-66px;display:none"><svg viewBox="-66 -66 132 132" style="overflow:visible"><circle r="38" fill="rgba(14,10,9,.78)" stroke="#f6ecd8" stroke-width="2"/><circle data-r r="66" fill="none" stroke="#ff6a4a" stroke-width="5"/><text data-k text-anchor="middle" y="15" font-size="42" font-family="Yuji Syuku,serif" fill="#fff"></text></svg></div>
    <div data-ct style="position:absolute;left:50%;top:62%;transform:translateX(-50%);width:min(420px,80vw);height:26px;border:1.5px solid #e8b24a;background:rgba(14,10,9,.8);display:none"><i style="position:absolute;left:41%;width:18%;top:0;bottom:0;background:#e8b24a"></i><i data-m style="position:absolute;width:5px;top:-6px;bottom:-6px;background:#fff"></i></div><div data-pop style="position:absolute;left:50%;top:22%;transform:translateX(-50%);font:400 46px 'Yuji Syuku',serif;text-shadow:0 2px 14px #000,0 0 5px #000;opacity:0;white-space:nowrap"></div>
    <div class="pill" data-h style="bottom:calc(${touch() ? 128 : 22}px + env(safe-area-inset-bottom));font-size:13px">紅圈縮到底時，朝同一個方向格擋。藍圈是虛招，別動手</div>${touch() ? '<button data-d="1" style="left:calc(50% - 139px);bottom:34px">左</button><button data-d="0" style="left:calc(50% - 39px);bottom:34px">上</button><button data-d="2" style="left:calc(50% + 61px);bottom:34px">右</button>' : ''}`;
  const q = z => gh.querySelector(z), pop = (t, col = '#fff6e0') => { const e = q('[data-pop]'); e.textContent = t; e.style.color = col; e.animate([{ opacity: 0, transform: 'translateX(-50%) scale(1.8)' }, { opacity: 1, transform: 'translateX(-50%)', offset: .2 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 800 }); }; q('[data-n1]').textContent = G.name;
  const hud = () => { q('[data-h1]').style.width = s.hp / (5 + (o.easy || 0)) * 100 + '%'; q('[data-h2]').style.width = s.ehp / s.max * 100 + '%'; q('[data-ki]').innerHTML = [0, 1, 2, 3].map(i => `<span style="width:16px;height:16px;border-radius:50%;border:1px solid #e8b24a;background:${i < s.ki ? '#e8b24a' : 'transparent'}"></span>`).join(''); }; hud();
  const rest = t => { s.st = s.ki >= 4 ? 'count' : 'rest'; s.t = s.st === 'count' ? 0 : t; q('[data-tg]').style.display = 'none'; q('[data-ct]').style.display = s.st === 'count' ? '' : 'none'; if (s.st === 'count') { pop('破綻！', '#ffd86a'); q('[data-h]').textContent = touch() ? '指針到金色時，點畫面反擊' : '指針到金色時，按空白鍵反擊'; } };
  const hurt = t => { s.hp--; s.ki = Math.max(0, s.ki - 1); slash(0, s.dir); C.kick = .35; A.SND.taiko(2); me.emoji('💦'); pop(t, '#ff8a6a'); hud(); if (s.hp <= 0) fin(false); else rest(1); };
  const parry = pf => { s.par++; s.ki = Math.min(4, s.ki + (pf ? 2 : 1)); slash(0, s.dir); slash(1, s.dir); spark(pf ? 14 : 8); C.kick = pf ? .2 : .1; A.SND.gong(pf ? .45 : .25); A.SND.taiko(3, 1); pop(pf ? '見切り！' : '格擋', pf ? '#ffd86a' : '#fff'); if (pf) s.cut = .25; hud(); rest(Math.max(.45, 1 - s.n * .03)); };
  const guard = d => { if (s.st !== 'atk' || s.over) return; const k = s.t / s.dur; if (s.fake) return hurt('虛招！'); if (d !== s.dir) return hurt('方向錯了'); if (k > .5) return hurt('太早'); parry(k < .24); };
  const counter = () => { if (s.st !== 'count' || s.over) return; const p = .5 + Math.sin(s.t * 3.4 - 1.57) * .5, pf = Math.abs(p - .5) < .095; s.ki = 0; s.ehp -= pf ? 3 : 1; slash(1, 1); slash(1, 2); spark(14); flash(); C.kick = pf ? .45 : .2; s.cut = pf ? .5 : .15; A.SND.taiko(2, 1.2); if (pf) A.SND.boom(.25); pop(pf ? '會心一擊！' : '擦過', pf ? '#ffd86a' : '#fff'); enemy.emoji('💢'); hud(); if (s.ehp <= 0) fin(true); else rest(1.1); };
  const fin = w => { s.over = 1.4; s.win = w; q('[data-tg]').style.display = q('[data-ct]').style.display = 'none'; pop(w ? '勝負あり' : '倒下了…'); if (w) enemy.play(18); };
  C.onKey = (k, e) => { if (e.repeat) return true; if (KEY[k] != null) { guard(KEY[k]); return true; } if (k === 'Space' || k === 'Enter') { counter(); return true; } return false; };
  gh.querySelectorAll('[data-d]').forEach(b => b.onpointerdown = e => { e.stopPropagation(); guard(+b.dataset.d); }); const tap = e => { if (!(e.target.closest && e.target.closest('button'))) counter(); }; addEventListener('pointerdown', tap, true);
  C.stage = real => {
    s.cut = Math.max(0, s.cut - real); const dt = real * (s.cut > 0 ? .25 : 1);
    if (C.auto || o.bot) { if (s.st === 'atk' && !s.fake && s.t / s.dur < .2) guard(s.dir); if (s.st === 'count' && Math.abs(Math.sin(s.t * 3.4 - 1.57)) < .12) counter(); }
    if (s.over) { s.over -= real; if (s.over <= 0 && done) { const d = done; done = null; removeEventListener('pointerdown', tap, true); C.stage = null; C.onKey = null; arcs.forEach(a => { A.scene.remove(a); a.geometry.dispose(); }); sp.forEach(p => A.scene.remove(p)); playMode(false); setMood(null); d({ win: s.win, parry: s.par }); return; } }
    else if (s.st === 'rest') { s.t -= dt; if (s.t <= 0) { s.n++; s.st = 'atk'; s.dir = Math.floor(Math.random() * 3); s.fake = s.n > 3 && Math.random() < .26; s.dur = s.t = Math.max(.72, 1.35 - s.n * .035) * (o.easy ? 1.15 : 1); q('[data-tg]').style.display = ''; q('[data-k]').textContent = DIR[s.dir]; q('[data-r]').setAttribute('stroke', s.fake ? '#5ab0ff' : '#ff6a4a'); A.sfx(s.fake ? 240 : 180, .12, 'triangle', .06); } }
    else if (s.st === 'atk') { s.t -= dt; q('[data-r]').setAttribute('r', 40 + 46 * Math.max(0, s.t / s.dur)); q('[data-r]').setAttribute('stroke-width', s.t / s.dur < .24 ? 10 : 5); if (s.t <= 0) { if (s.fake) { pop('看穿了'); s.ki = Math.min(4, s.ki + 1); hud(); rest(.6); } else hurt('中招！'); } }
    else if (s.st === 'count') { s.t += dt; q('[data-m]').style.left = (.5 + Math.sin(s.t * 3.4 - 1.57) * .5) * 100 + '%'; if (s.t > 7) { s.ki = 2; hud(); rest(.5); } }
    arcs.forEach(a => { a.material.opacity = Math.max(0, a.material.opacity - dt * 4.5); a.scale.multiplyScalar(1 + dt * 1.6); }); sp.forEach(p => { p.material.opacity = Math.max(0, p.material.opacity - dt * 1.9); p.v.y -= 9 * dt; p.position.addScaledVector(p.v, dt); });
    const lunge = s.st === 'atk' ? Math.max(0, .25 - s.t / s.dur) * 1.6 : 0, u = pA.clone().sub(pB).normalize(); enemy.root.position.copy(pB).addScaledVector(u, lunge);
    const an = ax + Math.PI / 2 + Math.sin(C.t * .22) * .32, d = (s.cut > 0 ? 2.7 : 3.7) * (A.camera.aspect < 1 ? 1.45 : 1); G.shot = [mid.x + Math.sin(an) * d, mid.y + (s.cut > 0 ? 1.1 : 2), mid.z + Math.cos(an) * d, mid.x, mid.y + .85, mid.z];
  };
  window.__duel = s; return new Promise(r => done = r);
}
export const __capers = { MAP, GUARDS, roofStage };
