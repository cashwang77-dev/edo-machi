// 町火消し：全町一起救火。舀水（天水桶）→ 跑過大街 → 潑水；揮「纏」可以替全街的人打氣。
// 進度由伺服器累計（js/fire.js 兩邊共用）；單人模式或舊伺服器時在本機用同一套計算。
import * as THREE from 'three';
import { phase, FireRun, needOf, SITES, WARN, LEN, AFTER } from './fire.js?v=202612260116';

export const FIRE = { on: 0, site: null };
export const RANKS = [[0, '見習い'], [3, '平人'], [8, '纏持ち'], [20, '組頭'], [50, '頭取']];
const rankI = n => RANKS.reduce((a, r, i) => n >= r[0] ? i : a, 0);
let A, V = null, sim = new FireRun(), st = null, srv = false, soff = 0, water = 0, my = 0, pend = 0, sendT = 0, tossCd = 0, bellT = 0, bellN = 0, curK = null, finT = 0, paidK = null, hud, hudT = 0, lastT = 0, crew = [], prevU = [], sayT = 3, heat = 0, cooled = 0;
const TEST = new URLSearchParams(location.search).has('test');
const clock = () => (Date.now() + soff) / 1000 + (window.__fireOff || 0);
const active = () => !TEST || window.__fireOff !== undefined; // 自動測試時不自己開場，免得蓋掉其他互動
const cap = () => 3 + Math.min(2, rankI(count()));
const count = () => (A.P.prog() && A.P.prog().stats.fireWin) || 0;
const online = () => srv && A.net.ok && window.__fireOff === undefined; // 測試撥時鐘時走本機計算

export function initHikeshi(api) {
  A = api;
  A.P.addDexCat('fire', '🚒 火消し', SITES.map(s => ({ k: s.k, n: s.n, zh: s.zh })));
  A.P.addQuest({ id: 'fire', ev: 'fire', n: [1], t: () => '聽到半鐘就去大街，和大家一起滅火一次（每 12 分鐘）', rew: [60, 35] });
  hud = document.createElement('div'); hud.id = 'fireHud'; hud.className = 'hide';
  hud.innerHTML = '<div class="fr"><b class="ft"></b><span class="fs"></span></div><div class="fb"><i></i></div><div class="fr"><span class="fw"></span><button type="button">🏃 趕過去</button></div>';
  document.querySelector('#hud').appendChild(hud);
  hud.querySelector('button').onclick = () => { const s = FIRE.site; if (s) A.goto({ x: s.wx, z: s.wz + s.s * 1.7, name: '火災現場' }); };
  A.net.on('fire', m => apply(m));
  A.net.on('fclock', m => { soff = m.now - Date.now(); });
}
export function onWelcome(m) { srv = typeof m.now === 'number'; soff = srv ? m.now - Date.now() : 0; pend = 0; if (srv) { st = null; if (m.fire) apply(m.fire); } }
export const fireMark = () => FIRE.on ? FIRE.site : null;

// ---------- 場景 ----------
const cvT = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const flameTex = () => cvT(128, 192, g => { // Q 版火焰：外橘、中黃、內白三層水滴
  const drop = (cx, by, w, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx + w * .12, by - h); g.bezierCurveTo(cx + w * .1, by - h * .72, cx + w * .62, by - h * .55, cx + w * .5, by - h * .22); g.bezierCurveTo(cx + w * .42, by + 2, cx - w * .42, by + 2, cx - w * .5, by - h * .22); g.bezierCurveTo(cx - w * .56, by - h * .5, cx - w * .12, by - h * .55, cx + w * .12, by - h); g.fill(); };
  g.shadowColor = 'rgba(255,90,20,.8)'; g.shadowBlur = 12; drop(64, 184, 104, 172, '#ff5a1e'); g.shadowBlur = 0; drop(62, 182, 78, 124, '#ff9a22'); drop(64, 180, 52, 80, '#ffd84a'); drop(64, 178, 26, 42, '#fff6c8'); });
const puffTex = () => cvT(64, 64, g => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(.55, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const rainTex = () => cvT(512, 256, g => { ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'].forEach((c, i) => { g.strokeStyle = c; g.globalAlpha = .75; g.lineWidth = 9; g.beginPath(); g.arc(256, 256, 240 - i * 9, Math.PI, 0); g.stroke(); }); });

function build() {
  const g = new THREE.Group(); A.scene.add(g); g.visible = false;
  const std = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const M = { wood: std('#8a6238'), dark: std('#4a3324'), straw: std('#d9b75c'), coal: std('#3a3532'), red: std('#b8382c'), paper: std('#efe4c8'), hoop: std('#c9a868'), water: new THREE.MeshStandardMaterial({ color: '#6fb8d8', roughness: .2 }) };
  const add = (p, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); p.add(o); return o; };
  const cyl = (r, h, n = 14, r2 = r) => new THREE.CylinderGeometry(r2, r, h, n), box = (a, b, c) => new THREE.BoxGeometry(a, b, c), H = Math.PI / 2;
  // 六種著火的東西
  const props = {}; for (const s of SITES) { const p = props[s.k] = new THREE.Group(); p.visible = false; g.add(p); }
  { const p = props.wara; add(p, box(2.6, .14, 1.4), M.wood, 0, .72, 0); for (const z of [-.8, .8]) { add(p, new THREE.TorusGeometry(.55, .08, 6, 18), M.dark, 0, .58, z); add(p, box(1, .07, .06), M.wood, 0, .58, z); add(p, box(.07, 1, .06), M.wood, 0, .58, z); add(p, box(1.6, .08, .08), M.wood, 2, .74, z * .7); }
    for (const [x, y, z, r] of [[-.7, 1.1, 0, .62], [.6, 1.1, .1, .6], [0, 1.55, 0, .6]]) { const o = add(p, new THREE.SphereGeometry(r, 12, 8), M.straw, x, y, z); o.scale.set(1.15, .8, 1.05); } }
  { const p = props.tawara, b = (x, y, z) => { add(p, cyl(.36, 1.15), M.straw, x, y, z, 0, 0, H); for (const d of [-.36, 0, .36]) add(p, cyl(.375, .06), M.dark, x + d, y, z, 0, 0, H); }; for (const z of [-.75, 0, .75]) { b(-.62, .36, z); b(.62, .36, z); } for (const z of [-.38, .38]) b(0, .98, z); b(0, 1.58, 0); }
  { const p = props.zaimoku; for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) add(p, box(3, .26, .3), (i + r) % 2 ? M.wood : M.hoop, (r % 2) * .15, .16 + r * .3, (i - (4 - r) / 2) * .36); for (const x of [-1.2, 1.2]) for (const z of [-1, 1]) add(p, box(.12, 1.5, .12), M.dark, x, .75, z); }
  { const p = props.sumi; for (const [x, y, z] of [[-.75, .42, -.4], [.05, .42, -.4], [.85, .42, -.4], [-.4, .42, .45], [.45, .42, .45], [-.3, 1.2, 0], [.5, 1.2, 0]]) { add(p, cyl(.38, .8), M.straw, x, y, z); add(p, cyl(.31, .1, 10, .2), M.coal, x, y + .44, z); add(p, cyl(.395, .06), M.dark, x, y + .1, z); } }
  { const p = props.dougu; add(p, box(1.3, 1.1, .7), M.wood, -.6, .55, -.2); for (let i = 0; i < 3; i++) { add(p, box(1.2, .28, .03), M.dark, -.6, .22 + i * .33, .16); add(p, new THREE.SphereGeometry(.04, 6, 5), M.hoop, -.6, .22 + i * .33, .2); } add(p, box(.9, .6, .8), M.red, .7, .3, .1, 0, .3); add(p, box(.95, .05, 1.5), M.paper, .6, 1, -.4, 1.15, .1); add(p, cyl(.28, .6, 12, .36), M.hoop, .7, .9, .1); add(p, box(1, .5, .6), M.dark, -.5, 1.36, -.2, 0, .2); }
  { const p = props.hanabi; for (const [x, y, z, a] of [[-.65, .4, 0, 0], [.4, .4, .1, .15], [-.1, 1.15, 0, -.2]]) { add(p, box(.95, .75, .9), M.wood, x, y, z, 0, a); add(p, box(.98, .16, .93), M.red, x, y, z, 0, a); } for (const [x, z, c] of [[-.3, 0, M.red], [.1, .1, M.paper], [1.15, .3, M.coal]]) add(p, new THREE.SphereGeometry(.24, 12, 9), c, x, x > 1 ? .24 : 1.72, z); }
  // 天水桶：大木桶＋上面疊的手桶
  const oke = new THREE.Group(); g.add(oke); add(oke, cyl(.72, 1, 18, .82), M.wood, 0, .5, 0); for (const y of [.2, .8]) add(oke, cyl(.76 + y * .1, .07, 18), M.hoop, 0, y, 0); add(oke, cyl(.74, .04, 18), M.water, 0, .97, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = s * (1.25 + (i % 2) * .42), y = i < 2 ? .17 : .5; add(oke, cyl(.17, .32, 12, .2), M.wood, i < 2 ? x : s * 1.46, y, 0); add(oke, cyl(.196, .04, 12), M.red, i < 2 ? x : s * 1.46, y, 0); }
  { const t = cvT(256, 128, c => { c.fillStyle = '#7a5230'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#fff3d8'; c.font = '700 78px "Yuji Syuku",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('天水桶', 128, 68); }); for (const s of [-1, 1]) add(oke, new THREE.PlaneGeometry(1.2, .5), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), 0, 1.75, s * .04, 0, s < 0 ? Math.PI : 0); for (const s of [-1, 1]) add(oke, cyl(.04, 1.9, 6), M.dark, s * .56, .97, 0); }
  // 纏（まとい）：白底黑紋的頭飾＋垂下的馬簾
  const mkMatoi = () => { const m = new THREE.Group(); add(m, cyl(.035, 2.3, 8), M.dark, 0, 1.15, 0); add(m, new THREE.SphereGeometry(.24, 12, 9), M.paper, 0, 2.5, 0); add(m, box(.5, .5, .5), M.paper, 0, 2.28, 0, 0, Math.PI / 4); add(m, box(.52, .12, .52), M.coal, 0, 2.28, 0, 0, Math.PI / 4);
    m.userData.fr = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, f = add(m, box(.07, .85, .015), i % 3 ? M.paper : M.coal, Math.sin(a) * .3, 1.62, Math.cos(a) * .3, 0, a, 0); m.userData.fr.push(f); } return m; };
  const matoi = mkMatoi(); g.add(matoi);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(4.6, 28), new THREE.MeshBasicMaterial({ map: puffTex(), color: '#ff8a30', transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); glow.rotation.x = -H; glow.position.y = .06; g.add(glow);
  // 火焰、煙、蒸氣（Sprite）；火星、水滴（Points）
  const ft = flameTex(), pt = puffTex(), sp = (map, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: col, transparent: true, opacity: op, depthWrite: false, toneMapped: false })); g.add(s); return s; };
  const flames = [[0, 1.2, 0, 2.6], [-.9, .9, .35, 2], [.9, .9, .3, 2.1], [-.45, 1.1, -.4, 2.2], [.5, 1.15, -.35, 2.3], [-1.35, .4, 0, 1.4], [1.35, .4, .1, 1.5], [.1, .5, .8, 1.5]].map(([x, y, z, h], i) => ({ s: sp(ft, '#ffffff', .95), x, y, z, h, p: i * 1.7 }));
  const smoke = Array.from({ length: 10 }, (_, i) => ({ s: sp(pt, '#5a5450', 0), t: i / 10, x: Math.random() - .5, w: 1 + Math.random() * .6 }));
  const steam = Array.from({ length: 12 }, () => ({ s: sp(pt, '#ffffff', 0), t: 9, x: 0, y: 0, z: 0 }));
  const pts = (n, col, size, add2) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3).fill(-50), 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, map: pt, size, transparent: true, opacity: .95, depthWrite: false, blending: add2 ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); p.frustumCulled = false; g.add(p); return p; };
  const N = 40, ember = pts(N, '#ffb040', .2, true), eP = Array.from({ length: N }, () => ({ t: Math.random() * 2, x: 0, z: 0, v: 1.6 + Math.random() * 1.6 })), W = 220, drops = pts(W, '#a8dcff', .3, false), dP = Array.from({ length: W }, () => null);
  const rain = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), new THREE.MeshBasicMaterial({ map: rainTex(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })); g.add(rain);
  V = { g, props, oke, matoi, mkMatoi, M, flames, smoke, steam, ember, eP, drops, dP, di: 0, si: 0, glow, rain, bk: new THREE.CylinderGeometry(.15, .12, .24, 12) };
  // 町火消し 6 人：4 人接力潑水、1 人揮纏、1 人指揮
  crew = [0, 1, 2, 3, 4, 5].map(i => { const ch = A.makeNPC({ k: [9, 0, 9, 3, 9, 0][i], p: 0, o: 1, h: i % 3 === 2 ? 2 : 0, s: 1, hat: 3, y: 3, yc: i % 3, fc: 1 }); ch.root.visible = false; A.scene.add(ch.root); ch.setName(['い組の辰', 'ろ組の源', 'は組の吉', 'に組の松', '纏持ちの鉄', '頭の勘助'][i], true); return ch; });
  const m2 = mkMatoi(); crew[4].root.add(m2); m2.position.set(.35, .25, .1); crew[4].mt = m2; crew.slice(0, 4).forEach(c => bucket(c, true)); prevU = [0, 0, 0, 0];
}
function bucket(ch, on) { // 手上的水桶（掛在人物根節點，不影響手持食物）
  if (!!ch.bkt === on) return; if (!on) { ch.root.remove(ch.bkt); ch.bkt = null; return; }
  const b = new THREE.Group(), o = new THREE.Mesh(V.bk, V.M.wood); b.add(o); const w = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .02, 12), V.M.water); w.position.y = .12; b.add(w); b.position.set(.2, .62, .24); ch.root.add(b); ch.bkt = b;
}
function toss(from, big) { // 一道水弧，落點冒蒸氣
  const s = FIRE.site; if (!s || !V) return; const T = .55, n = big ? 26 : 14;
  for (let i = 0; i < n; i++) { const x0 = from.x, y0 = (from.y || 0) + 1, z0 = from.z, x1 = s.x + (Math.random() - .5) * 1.6, y1 = .8 + Math.random() * .9, z1 = s.z + (Math.random() - .5) * 1.2, t = T + (Math.random() - .5) * .16; V.dP[V.di = (V.di + 1) % V.dP.length] = { t: -Math.random() * .14, x: x0, y: y0, z: z0, vx: (x1 - x0) / t, vz: (z1 - z0) / t, vy: (y1 - y0) / t + 4.9 * t, T: t }; }
  for (let i = 0; i < (big ? 2 : 1); i++) { const q = V.steam[V.si = (V.si + 1) % V.steam.length]; q.t = -T; q.x = s.x + (Math.random() - .5) * 1.4; q.y = 1.2; q.z = s.z + (Math.random() - .5); }
  const d = dist(); if (d < 26 && A.SND.splash) setTimeout(() => A.SND.splash((big ? .5 : .22) * (1 - d / 30)), 380);
}
const dist = () => FIRE.site ? Math.hypot(A.G.pos.x - FIRE.site.x, A.G.pos.z - FIRE.site.z) : 999;

// ---------- 互動 ----------
export function fireNear(p) {
  if (FIRE.on !== 2 || !FIRE.site || (st && st.fin)) return null; const s = FIRE.site, d = (x, z) => Math.hypot(p.x - x, p.z - z);
  if (water > 0 && d(s.x, s.z) < 3.8) return { type: 'fire', act: 'toss', spot: { label: `💦 潑水！（剩 ${water} 杓）` } };
  if (water < cap() && d(s.wx, s.wz) < 2.8) return { type: 'fire', act: 'scoop', spot: { label: '🪣 舀水（天水桶）' } };
  if (d(s.mx, s.mz) < 1.8 && !(st && st.cdAt > clock())) return { type: 'fire', act: 'matoi', spot: { label: '🎌 揮動纏，替大家打氣' } };
  return null;
}
export function fireAct(n) {
  const G = A.G, s = FIRE.site, t = clock(); if (!s || FIRE.on !== 2 || tossCd > 0) return;
  const face = (x, z) => { G.ry = Math.atan2(x - G.pos.x, z - G.pos.z); };
  if (n.act === 'scoop') { water = cap(); tossCd = .5; face(s.wx, s.wz); A.emote(17, .5); bucket(G.me, true); A.SND.splash && A.SND.splash(.35); }
  else if (n.act === 'toss' && water > 0) { water--; my++; pend++; tossCd = .5; face(s.x, s.z); A.emote(11, .45); toss(G.pos, true); if (!water) bucket(G.me, false); }
  else if (n.act === 'matoi') { tossCd = 1.2; A.emote(10, 3); G.me.emoji('🎌'); if (online()) A.net.send({ t: 'fire', k: curK, c: 1 }); else if (sim.cheer('me', G.name || '旅人', curK, t)) apply(sim.state(t)); }
  hudT = 0; A.refresh();
}

// ---------- 進度 ----------
function apply(m) {
  const t = clock(), ph = phase(t); if (m.k !== ph.k) return; const b0 = st && st.boostAt || 0, f0 = st ? st.fin : 0;
  st = { k: m.k, d: m.d, need: m.need, c: m.c, fin: m.fin || f0, top: m.top || [], boostAt: t + (m.b || 0), cdAt: t + (m.cd || 0), bn: m.bn };
  if (m.b > 0 && b0 < t && FIRE.on) { if (dist() < 60) A.toast(`🎌 「${m.bn}」揮起了纏！大家的水量 1.5 倍`, 2600); for (let i = 0; i < 4; i++) setTimeout(() => A.SND.taiko(i % 2 ? 1 : 2, .7), i * 190); }
  for (const id of m.who || []) { const R = A.G.remotes.get(id); if (R && V && FIRE.on) { R.ov = 11; R.ovT = .8; toss(R.ch.root.position, true); bucket(R.ch, true); R.fbT = t + 6; } }
  if (st.fin && !f0) finish(st);
}
function finish(s) {
  finT = clock(); const G = A.G, S = A.P.prog(), near = dist() < 70, mine = my, site = FIRE.site || phase(finT).site; water = 0; bucket(G.me, false);
  if (s.fin === 1) {
    if (near || mine) { A.SND.taiko(2, 1); A.SND.fue(); if (A.night() > .4 || site.k === 'hanabi') A.fireworks(4); crew.forEach((c, i) => setTimeout(() => { if (FIRE.site) { c.emoji('🎉'); if (i % 2) c.say('消えたぞー！火滅了！', 3); } }, i * 220)); }
    if (mine || near) A.announce(`大火撲滅！${s.top.length ? '出力最多：' + s.top.map(p => `${p[0]}（${p[1]} 杓）`).join('、') : ''}`, '町火消し');
  }
  if (!mine || paidK === s.k || (S && S.fireK === s.k)) return; paidK = s.k; if (S) S.fireK = s.k;
  if (s.fin === 1) {
    const r0 = rankI(count()); if (S) S.stats.fireWin = (S.stats.fireWin || 0) + 1; const r1 = rankI(count());
    A.addMoney(50 + Math.min(40, mine), '救火謝禮'); A.P.ev('fire', { dex: 'fire', k: site.k }); G.me.emoji('🎉'); A.emote(11, 3);
    if (r1 > r0) setTimeout(() => { A.announce(`升為火消し「${RANKS[r1][1]}」！${r1 <= 2 ? `一次可以舀 ${cap()} 杓水` : '全町的人都認得你了'}`, '町火消し'); if (r1 === 1) A.prizeAcc('hachimaki', '🎗️ 頭領送你一條「鉢巻」！已收進 🎒 持ち物'); }, 6000);
    else { const nx = RANKS[r1 + 1]; setTimeout(() => A.toast(`🚒 火消し「${RANKS[r1][1]}」${nx ? `，再滅火 ${nx[0] - count()} 次升「${nx[1]}」` : ''}`, 4000), 5000); }
  } else { A.addMoney(15, '辛苦了'); A.toast('🚒 這次時間不夠，町火消し接手把火滅了。下次多找幾個人一起來！', 4500); A.P.save(); }
}

// ---------- 每幀 ----------
export function hikeshiUpdate(dt) {
  if (!A || !A.W) return; const t = clock(), ph = phase(t); tossCd = Math.max(0, tossCd - dt);
  if (ph.k !== curK) { curK = ph.k; st = null; my = 0; pend = 0; water = 0; finT = 0; bellN = 0; heat = 0; cooled = 0; if (V) bucket(A.G.me, false); }
  const fin = st && st.fin, on = !active() ? 0 : ph.on === 1 ? 1 : ph.on === 2 || (finT && t - finT < AFTER) ? (fin && t - finT > AFTER ? 0 : 2) : 0;
  if (on !== FIRE.on) {
    if (on && !FIRE.on) { if (!V) build(); FIRE.site = ph.site; place(ph.site); if (!A.quiet()) A.announce(`🔔 大街${ph.site.x < -20 ? '西段' : ph.site.x > 40 ? '東段' : '中段'}的「${ph.site.n}（${ph.site.zh}）」冒煙了！大家一起來救火！`, '火の見櫓'); }
    if (on === 2 && dist() < 60) A.toast('🔥 燒起來了！到對面的天水桶舀水，再跑過來潑！', 3600);
    if (!on && V) { V.g.visible = false; crew.forEach(c => { c.root.visible = false; }); for (const R of A.G.remotes.values()) if (R.ch.bkt) bucket(R.ch, false); bucket(A.G.me, false); FIRE.site = null; hud.classList.add('hide'); document.body.classList.remove('firehud'); }
    FIRE.on = on;
  }
  if (!on) return;
  // 送出潑水量／本機計算
  if ((sendT -= dt) < 0 && pend && on === 2 && !fin) { sendT = .95; if (online()) A.net.send({ t: 'fire', k: curK, n: Math.min(8, pend) }); else sim.splash('me', A.G.name || '旅人', pend, curK, t); pend = 0; }
  if (!online() && sim.tick(t)) apply(sim.state(t));
  if (ph.on === 0 && my && !(st && st.fin)) { if (ph.s > WARN + LEN + 3) { st = Object.assign(st || { d: 0, need: needOf(1), c: 1, top: [] }, { k: curK, fin: 2 }); finish(st); } }
  // 半鐘
  if (on === 1 && bellN < 12 && !A.quiet() && (bellT -= dt) < 0) { bellT = bellN % 3 === 2 ? 1.1 : .42; bellN++; A.SND.hansho && A.SND.hansho(Math.max(.15, 1 - dist() / 160)); }
  draw(dt, t, ph);
  if ((hudT -= dt) < 0) { hudT = .25; drawHud(t, ph); }
}
function place(s) {
  V.g.visible = true; for (const k in V.props) { V.props[k].visible = k === s.k; V.props[k].position.set(s.x, 0, s.z); }
  V.oke.position.set(s.wx, 0, s.wz); V.matoi.position.set(s.mx, 0, s.mz); V.glow.position.set(s.x, .06, s.z); V.rain.position.set(s.x, 5.2, s.s * 6.4); V.rain.material.opacity = 0; V.steam.forEach(q => { q.t = 9; q.s.material.opacity = 0; }); V.dP.fill(null); V.drops.geometry.attributes.position.array.fill(-50); V.drops.geometry.attributes.position.needsUpdate = true;
}
function draw(dt, t, ph) {
  const s = FIRE.site, d = dist(), fin = st && st.fin; if (d > 130) { V.g.visible = false; crew.forEach(c => { c.root.visible = false; }); return; } V.g.visible = true;
  const goal = fin ? 0 : ph.on === 1 ? .1 + .35 * (ph.s / WARN) : ph.on === 0 ? 0 : st ? Math.max(.22, 1 - (st.d + pend) / st.need) : 1; heat += (goal - heat) * Math.min(1, dt * (fin ? 1.4 : 2.2)); if (fin) cooled += dt;
  for (const f of V.flames) { const k = heat * (.82 + .18 * Math.sin(t * 9 + f.p) + .1 * Math.sin(t * 17 + f.p * 3)), h = f.h * k * 1.25; f.s.visible = h > .12; f.s.position.set(s.x + f.x * (.5 + heat * .5) + Math.sin(t * 5 + f.p) * .06, f.y * (.4 + .6 * heat) + h * .42, s.z + f.z); f.s.scale.set(h * .66 * (1 + .08 * Math.sin(t * 11 + f.p)), h, 1); }
  V.glow.material.opacity = heat * (.45 + .08 * Math.sin(t * 8)); 
  for (const q of V.smoke) { q.t += dt * .24; if (q.t > 1) { q.t -= 1; q.x = Math.random() - .5; } const a = Math.min(1, q.t * 5) * (1 - q.t) * (.25 + heat * .5) * (fin ? Math.max(0, 1 - cooled / 9) : 1); q.s.material.opacity = a; q.s.position.set(s.x + q.x + q.t * 2.2, 1.6 + heat * 2 + q.t * 7, s.z + q.x * .5); q.s.scale.setScalar(q.w * (1.1 + q.t * 3.4)); }
  if (fin === 1 && cooled < 3.5 && Math.random() < dt * 9) { const q = V.steam[V.si = (V.si + 1) % V.steam.length]; q.t = 0; q.x = s.x + (Math.random() - .5) * 2.4; q.y = .9; q.z = s.z + (Math.random() - .5) * 1.4; }
  for (const q of V.steam) { q.t += dt; const k = q.t / 1.5; q.s.material.opacity = k > 0 && k < 1 ? (1 - k) * .85 : 0; if (k > 0 && k < 1) { q.s.position.set(q.x, q.y + k * 2.4, q.z); q.s.scale.setScalar(.8 + k * 1.8); } }
  { const p = V.ember.geometry.attributes.position; V.eP.forEach((e, i) => { e.t += dt; if (e.t > 1.8) { if (heat < .15) { p.setXYZ(i, 0, -50, 0); return; } e.t = Math.random() * .3; e.x = (Math.random() - .5) * 2; e.z = (Math.random() - .5) * 1.4; } p.setXYZ(i, s.x + e.x + Math.sin(e.t * 4 + i) * .25 + e.t * .4, 1 + e.t * e.v * (.6 + heat), s.z + e.z); }); p.needsUpdate = true; }
  { const p = V.drops.geometry.attributes.position; let any = false; V.dP.forEach((q, i) => { if (!q) return; any = true; q.t += dt; if (q.t > q.T) { V.dP[i] = null; p.setXYZ(i, 0, -50, 0); return; } if (q.t > 0) p.setXYZ(i, q.x + q.vx * q.t, q.y + q.vy * q.t - 4.9 * q.t * q.t, q.z + q.vz * q.t); }); if (any) p.needsUpdate = true; }
  V.rain.material.opacity = fin === 1 && A.night() < .5 ? Math.max(0, Math.min(1, (cooled - 1.5) / 2, (AFTER - 1 - cooled) / 3)) * .8 : 0; V.rain.visible = V.rain.material.opacity > .01;
  const boost = st && st.boostAt > t, sway = (m, a, sp) => { m.rotation.z = Math.sin(t * sp) * a; m.userData.fr.forEach((f, i) => { const an = i / 14 * Math.PI * 2, o = .22 + a * 1.6 * Math.abs(Math.sin(t * sp + i)); f.rotation.x = 0; f.position.set(Math.sin(an) * (.28 + o * .3), 1.62 + o * .12, Math.cos(an) * (.28 + o * .3)); }); };
  sway(V.matoi, boost ? .3 : .04, boost ? 9 : 2);
  // 火消し的動作：位置由共用時鐘算出，大家看到的一樣
  const run = ph.on === 2 && !fin;
  crew.forEach((c, i) => {
    c.root.visible = true; let x, z, sp = 0, an = 0, ry = 0;
    if (i < 4) {
      const lx = (i - 1.5) * 1.5, u = run ? (t * .2 + i * .25) % 1 : 0, za = s.wz + s.s * 1.3, zb = s.z - s.s * 2.3; let k = 0, dir = 1;
      if (run) { if (u < .14) an = 17; else if (u < .46) { k = (u - .14) / .32; sp = 4; } else if (u < .6) { k = 1; an = 11; if (prevU[i] < .46 || prevU[i] > u) toss({ x: s.x + lx, z: zb }); } else { k = 1 - (u - .6) / .4; sp = 3; dir = -1; } prevU[i] = u; } else { k = fin ? 1 : .1 + i * .1; an = fin === 1 ? 11 : 0; }
      x = s.x + lx * (fin ? 1.3 : 1); z = za + (zb - za) * k; ry = (dir * s.s > 0 ? 0 : Math.PI); if (fin && k === 1) ry += Math.PI;
    } else if (i === 4) { x = s.x - 4.6; z = s.z - s.s * 2; an = run || fin === 1 ? 11 : 0; ry = s.s > 0 ? Math.PI : 0; sway(c.mt, run || fin === 1 ? .22 : .04, run ? 7 : 2); } else { x = s.x + 3.4; z = s.z - s.s * 3.2; an = run ? 16 : fin === 1 ? 11 : 0; ry = s.s > 0 ? 0 : Math.PI; }
    c.root.position.set(x, 0, z); c.root.rotation.y = ry; c.play(an); c.fsp = sp; if (c.bkt) c.bkt.visible = !fin;
  });
  if ((sayT -= dt) < 0) { sayT = 2.6 + Math.random() * 2; if (!fin) { const L = ph.on === 1 ? ['火事だー！失火啦！', '桶を集めろ！快拿水桶！'] : ['水だ！水を回せ！', '快潑！快潑！', 'もう一杯！再一桶！', 'せーのっ！', '別讓火燒到店裡！']; crew[Math.floor(Math.random() * 6)].say(L[Math.floor(Math.random() * L.length)], 2.2); } }
  for (const R of A.G.remotes.values()) if (R.ch.bkt && !(R.fbT > t)) bucket(R.ch, false);
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function drawHud(t, ph) {
  const s = FIRE.site, d = dist(), fin = st && st.fin, G = A.G, q = e => hud.querySelector(e), see = !fin && G.mode === 'walk' && (my > 0 || water > 0 || (!A.quiet() && d < 75)); hud.classList.toggle('hide', !see); document.body.classList.toggle('firehud', see); if (!see) return;
  q('.ft').textContent = `${ph.on === 1 ? '🔔' : '🔥'} ${s.n}（${s.zh}）`; q('.fs').textContent = ph.on === 1 ? `${Math.ceil(ph.left)} 秒後燒起來` : `⏱ ${mmss(ph.left)}`;
  const k = ph.on === 1 ? 0 : st ? Math.min(1, (st.d + pend) / st.need) : 0; q('.fb i').style.width = (k * 100).toFixed(0) + '%'; hud.classList.toggle('boost', !!(st && st.boostAt > t));
  q('.fw').textContent = d > 18 ? `離現場 ${Math.round(d)} 步` : ph.on === 1 ? '對面的天水桶可以舀水' : `💧 ${water}/${cap()}　${water ? '去潑火！' : '去天水桶舀水'}　👥 ${st ? Math.max(1, st.c) : 0} 人`;
  hud.querySelector('button').style.display = d > 18 ? '' : 'none';
}
export const __fire = { get st() { return st; }, get water() { return water; }, get my() { return my; }, get crew() { return crew; }, get V() { return V; }, get heat() { return heat; }, clock, phase, sim: () => sim, online };
