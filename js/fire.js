// 町火消し（全町救火）的共用計算：瀏覽器與伺服器用同一份，兩邊才不會算出不同結果。這裡不可以用到 DOM 或 three。
export const CYC = 720, OFF = 390, WARN = 45, LEN = 150, AFTER = 16; // 秒：每 12 分鐘一場，與夏祭り（每輪前 240 秒）錯開
export const BOOST = 8, BOOST_CD = 20;                                // 纏的氣勢：8 秒內水量 1.5 倍；全街每 20 秒一次
export const SITES = [
  { k: 'wara', n: '藁車', zh: '稻草車', x: -45, s: 1 },
  { k: 'tawara', n: '米俵の山', zh: '米袋堆', x: 9, s: -1 },
  { k: 'zaimoku', n: '材木置き場', zh: '木材堆', x: 63, s: 1 },
  { k: 'sumi', n: '炭俵の荷', zh: '木炭堆', x: -27, s: -1 },
  { k: 'dougu', n: '古道具の山', zh: '舊家具堆', x: 45, s: 1 },
  { k: 'hanabi', n: '花火屋の荷', zh: '煙火店的貨箱', x: -67, s: -1 },
].map(s => ({ ...s, z: s.s * 4.3, wx: s.x, wz: -s.s * 4.9, mx: s.x + 5.5, mz: s.s * 4.4 })); // z 火點、w 天水桶（隔著大街對面）、m 纏

// t＝秒。on：0 平時、1 預告（冒煙）、2 救火中
export function phase(t) {
  const u = t - OFF, k = Math.floor(u / CYC), s = u - k * CYC, on = s < WARN ? 1 : s < WARN + LEN ? 2 : 0;
  return { k, s, on, left: on === 1 ? WARN - s : on === 2 ? WARN + LEN - s : CYC - s, site: SITES[(((k * 5 + 2) % SITES.length) + SITES.length) % SITES.length] };
}
export const needOf = c => 22 + 14 * Math.max(1, c);

export class FireRun {
  constructor() { this.k = null; this.fin = 1; this.reset(null); }
  reset(k) { this.k = k; this.done = 0; this.who = new Map(); this.cnt = 0; this.boostT = 0; this.boostN = ''; this.cdT = 0; this.fin = k == null ? 1 : 0; this.last = 0; this.dirty = false; this.recent = new Set(); this.outT = 0; }
  _sync(t) { const p = phase(t); if (p.on === 2 && this.k !== p.k) this.reset(p.k); return p; }
  _p(id, name) { let p = this.who.get(id); if (!p) this.who.set(id, p = { n: 0, t: -9, name, c: false }); return p; }
  // 潑水：回傳實際採計的量
  splash(id, name, n, k, t) {
    const ph = this._sync(t); if (ph.on !== 2 || this.fin || k !== this.k) return 0;
    const p = this._p(id, name); n = Math.min(8, 120 - p.n, Math.floor(+n || 0)); if (n < 1 || t - p.t < .7) return 0;
    p.t = t; p.n += n; this.done += n * (t < this.boostT ? 1.5 : 1); this.recent.add(id); this.dirty = true;
    if (!p.c && p.n >= 3 && ph.s < WARN + LEN * .6) { p.c = true; this.cnt++; } // 認真幫忙的人才算進人數；後段加入不再提高目標
    return n;
  }
  cheer(id, name, k, t) {
    const ph = this._sync(t); if (ph.on !== 2 || this.fin || k !== this.k || t < this.cdT) return false;
    this._p(id, name); this.boostT = t + BOOST; this.cdT = t + BOOST_CD; this.boostN = name; this.dirty = true; return true;
  }
  // 定時呼叫：需要通知大家時回傳 true
  tick(t) {
    const ph = this._sync(t), dt = Math.min(1, Math.max(0, t - (this.last || t))); this.last = t;
    if (this.k == null || this.fin) return false;
    if (ph.on !== 2 || ph.k !== this.k) { this.fin = 2; return this.who.size > 0; }
    if (this.who.size) this.done += dt * .12; // 町火消し（NPC）幫忙
    if (this.done >= needOf(this.cnt)) { this.done = needOf(this.cnt); this.fin = 1; return true; }
    if (this.who.size && t - this.outT >= (this.dirty ? .9 : 2)) { this.outT = t; return true; }
    return false;
  }
  state(t) {
    const r = { t: 'fire', k: this.k, d: Math.round(this.done * 10) / 10, need: needOf(this.cnt), c: this.who.size, b: Math.max(0, Math.round((this.boostT - t) * 10) / 10), cd: Math.max(0, Math.round((this.cdT - t) * 10) / 10), bn: this.boostN, fin: this.fin,
      top: [...this.who.values()].filter(p => p.n).sort((a, b) => b.n - a.n).slice(0, 3).map(p => [p.name, p.n]), who: [...this.recent].slice(0, 20) };
    this.recent.clear(); this.dirty = false; return r;
  }
}
