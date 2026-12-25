// 江戶捕物帳「夜狐」：六章主線＋番屋（每日小案、重玩屋頂追逐與潛入、回顧章節）
import * as THREE from 'three';
import { C, initCine, updCine, open, close, say, choose, present, gotClue, chapter, credits, shot, face, two, fade, flash, wait, setMood, addActor, removeActor, walkTo, look, lookAt, playMode, WHO } from './cine.js?v=202612260116';
import { foxRun, chase, sneak, duel } from './capers.js?v=202612260116';

let A = null, S, el, beam, pts = [], runId = 0, cardT = 0;
const SVG = s => `<svg viewBox="0 0 60 60" fill="none" stroke="#2a1d12" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
// ---------- 人物 ----------
const L = (ai, k, h, o = {}) => ({ k, p: 0, o: 1, h, s: 0, y: 0, yc: 0, ai, aiH: h, ...o });
Object.assign(WHO, {
  ginji: { n: '銀次', t: '岡引', f: 196, lk: L(5, 3, 1, { o: 4, y: 1, yc: 1, w: 1 }) },
  rin: { n: '阿凜', t: '瓦版畫師', f: 392, lk: L(2, 8, 3, { p: 3, o: 4, hs: 1 }) },
  fox: { n: '夜狐', t: '', f: 349, lk: L(2, 3, 3, { p: 0, o: 0, m: 1, mf: 1 }) },
  foxOpen: { n: '阿凜', t: '夜狐', f: 392, lk: L(2, 3, 3, { p: 0, o: 0 }) },
  kuroda: { n: '黑田屋重右衛門', t: '放貸商人', f: 147, lk: L(4, 7, 0, { y: 2, yc: 1, p: 5, o: 4, w: 1 }) },
  akiyama: { n: '秋山', t: '同心', f: 220, lk: L(13, 9, 2, { y: 1, yc: 3, w: 3 }) },
  bugyo: { n: '町奉行', t: '', f: 165, lk: L(4, 0, 2, { y: 2, p: 2, o: 4, w: 3 }) },
  yohei: { n: '與兵衛', t: '丸屋掌櫃', f: 233, lk: L(6, 6, 4, { o: 2, y: 3, yc: 0 }) },
  sakichi: { n: '佐吉', t: '丸屋夥計', f: 262, lk: L(7, 2, 5, { o: 0 }) },
  tokomatsu: { n: '床松', t: '髮結師傅', f: 247, lk: L(4, 4, 6, { p: 4, hs: 2 }) },
  ohana: { n: '阿花', t: '花見茶屋', f: 440, lk: L(0, 5, 1, { p: 1, o: 0, hs: 1 }) },
  genta: { n: '源太', t: '夜賣蕎麥麵', f: 208, lk: L(4, 8, 0, { hat: 7, y: 3, yc: 2 }) },
  jikai: { n: '慈海和尚', t: '東光寺', f: 156, lk: L(6, 6, 7, { o: 3 }) },
  onito: { n: '鬼頭', t: '黑田屋的打手', f: 131, lk: L(7, 3, 0, { o: 1, w: 3, p: 8 }) },
  thug: { n: '守衛', t: '', f: 175, lk: L(5, 3, 2, { hat: 3, c: 6 }) },
});
// ---------- 線索 ----------
const CL = {
  tile: { n: '底下乾的瓦片', d: '瓦片落在丸屋牆角。掀開來，底下的土是乾的，所以它在下雨之前就掉了。', svg: SVG('<path d="M8 38Q30 18 52 38L46 46Q30 32 14 46Z" fill="#7a86a8"/><path d="M12 52h8M26 53h8M40 52h8" stroke="#6a8ac0"/>') },
  fuda: { n: '白狐札', d: '夜狐留下的紙札。用的是畫師才買的奉書紙，狐狸一筆畫成，線條很老練。', svg: SVG('<path d="M18 6h24v48H18z" fill="#fff"/><path d="M23 18l4 8h6l4-8v14l-7 8-7-8z" fill="#f6ecd8" stroke="#b8302a"/><path d="M26 31h1M33 31h1"/>') },
  list: { n: '失物清單', d: '錢箱原封不動。被偷的只有一張借據，債主是黑田屋。另外兩家失竊的店也一樣。', svg: SVG('<path d="M12 8h36v44H12z" fill="#fff8e4"/><path d="M40 14v30M33 14v24M26 14v30M19 14v18"/><path d="M15 46l6-6" stroke="#b8302a" stroke-width="4"/>') },
  rain: { n: '阿花的證詞', d: '那晚子時起烏雲密布，看不見月亮。丑時下起大雨，到天亮才停。', svg: SVG('<path d="M14 30a9 9 0 014-17 13 13 0 0124 3 8 8 0 012 15z" fill="#a8b4c8"/><path d="M18 38l-4 10M30 38l-4 10M42 38l-4 10" stroke="#4a6cae"/>') },
  bell: { n: '沾青的鈴鐺', d: '源太在小巷撿到的銅鈴，縫裡卡著群青。這種藍色顏料很貴，只有畫師會用。', svg: SVG('<circle cx="30" cy="32" r="16" fill="#e0b04a"/><path d="M14 34h32M30 34v10M26 16a4 4 0 018 0"/><path d="M36 24l6 4" stroke="#2a50b8" stroke-width="5"/>') },
  bribe: { n: '床松的自白', d: '床松收了黑田屋三兩金子，謊稱在月光下看見佐吉翻牆。', svg: SVG('<ellipse cx="22" cy="36" rx="12" ry="7" fill="#e8c050"/><ellipse cx="34" cy="28" rx="12" ry="7" fill="#e8c050"/><path d="M18 36h8M30 28h8"/>') },
  book: { n: '二重帳簿', d: '黑田屋的兩本帳。對外寫借三兩還四兩，藏起來的這本寫著「改成三十兩」。', svg: SVG('<path d="M10 14h26v36H10z" fill="#4a6cae"/><path d="M24 8h26v36H24z" fill="#3a3040"/><path d="M30 14h10v22H30z" fill="#fff8e4"/>') },
  seal: { n: '假印章', d: '刻著別人名字的木印，一共十二枚。「松雲」那枚的右下角缺了一小塊。', svg: SVG('<path d="M22 8h16v26H22z" fill="#a87844"/><path d="M16 34h28v14H40l-4 4H16z" fill="#b8302a"/>') },
  deeds: { n: '三張借據', d: '夜狐從三家店偷走的借據。三個人、三個年份，印章的右下角卻都缺同一塊。', svg: SVG('<path d="M8 12h20v30H8z" fill="#fff8e4"/><path d="M20 16h20v30H20z" fill="#fff8e4"/><path d="M32 20h20v30H32z" fill="#fff8e4"/><path d="M42 38h6v4l-2 3h-4z" fill="#b8302a"/>') },
};
const has = id => S.clues.includes(id);
async function clue(id) { if (has(id)) return; S.clues.push(id); save(); await gotClue(CL[id]); }
const bag = () => S.clues.map(id => ({ id, ...CL[id] }));
const save = () => A.store.set('torimono', S);

// ---------- 場景小工具 ----------
const shop = id => A.W.shops.find(s => s.def.id === id);
const by = (id, dx, dz = 0) => { const s = shop(id), k = Math.sign(s.front.z) || 1; return free(s.front.x + dx, s.front.z - k * (1.7 + dz)); };
function free(x, z) { if (A.okAt(x, z)) return [x, z]; for (let r = .5; r < 12; r += .5) for (let a = 0; a < 6.28; a += .6) { const X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (A.okAt(X, Z)) return [X, Z]; } return [x, z]; }
function stand(x, z, ry) { A.G.pos.set(x, A.heightAt(x, z), z); if (ry != null) A.G.ry = ry; A.G.me.root.position.copy(A.G.pos); A.G.me.root.rotation.y = A.G.ry; }
function meet(id, d = 2) { // 主角走到人物面前站好
  const p = C.cast[id].root.position, g = A.G.pos; let a = Math.atan2(g.x - p.x, g.z - p.z); for (let i = 0; i < 12; i++) { const b = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .5, x = p.x + Math.sin(b) * d, z = p.z + Math.cos(b) * d; if (A.okAt(x, z)) { stand(x, z, b + Math.PI); break; } } lookAt(id, 'me');
}
const beside = (id, who, dx, dz) => { const p = C.cast[who].root.position, q = free(p.x + dx, p.z + dz); return addActor(id, WHO[id].lk, q[0], q[1]); };
const night = (t = .94) => { A.G.storyT = t; };
const est = (x, z, o = {}) => { const y = A.heightAt(x, z), a = o.a || 0, d = o.d || 12, h = o.h || 6; shot([x + Math.sin(a) * d, y + h, z + Math.cos(a) * d, x, y + 1.4, z], [x + Math.sin(a + .35) * d * .72, y + h * .62, z + Math.cos(a + .35) * d * .72, x, y + 1.2, z], o.dur || 6); };
function prop(kind, [x, z]) { // 近拍證物：主角站在旁邊看
  const k = Math.sign(z), g = new THREE.Group(), mb = c => new THREE.MeshLambertMaterial({ color: c, side: 2 }), y = A.heightAt(x, z); let ly = .25;
  if (kind === 'tile') { const t = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .62, 14, 1, true, -1.1, 2.2), mb('#7484a8')); t.rotation.set(-Math.PI / 2, .18, .6); t.position.y = -.08; const d = new THREE.Mesh(new THREE.CircleGeometry(.46, 9), new THREE.MeshLambertMaterial({ color: '#5c4630', transparent: true, opacity: .55 })); d.rotation.x = -Math.PI / 2; d.position.y = .015; g.add(d, t); }
  else { const c = document.createElement('canvas'); c.width = 128; c.height = 224; const q = c.getContext('2d'); q.fillStyle = '#fffdf4'; q.fillRect(0, 0, 128, 224); q.strokeStyle = '#b8302a'; q.lineWidth = 7; q.lineJoin = q.lineCap = 'round'; q.stroke(new Path2D('M28 50L44 84H84L100 50V118L64 164L28 118Z')); q.fillStyle = '#2a1d12'; for (const s of [44, 72]) q.fillRect(s, 108, 12, 5); q.fillStyle = '#b8302a'; q.fillRect(58, 150, 12, 8); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const post = new THREE.Mesh(new THREE.BoxGeometry(.2, 2.4, .2), mb('#6a4628')), f = new THREE.Mesh(new THREE.PlaneGeometry(.17, .3), new THREE.MeshBasicMaterial({ map: t, side: 2 })); post.position.y = 1.2; f.position.set(0, 1.15, -k * .105); if (k > 0) f.rotation.y = Math.PI; g.add(post, f); ly = 1.12; }
  g.position.set(x, y, z); A.scene.add(g); stand(x + .95, z - k * .1, -Math.PI / 2); C.autoCam = false; shot([x - .8, y + ly + .85, z - k * 2, x + .15, y + ly - .12, z], [x - .35, y + ly + .55, z - k * 1.35, x + .08, y + ly - .1, z], 7);
  return () => { A.scene.remove(g); C.autoCam = true; };
}
async function quiz(q, opts, right, hint) { for (;;) { const i = await choose(q, opts, { auto: right }); if (i === right) { A.SND.chime && A.SND.chime(); return; } await say(hint[0], hint[1]); } }
async function demand(q, want, wrong) { for (;;) { const id = await present(q, bag(), { auto: want }); if (id === want) { flash(); C.kick = .25; A.SND.taiko(1, 1.1); return; } await say(wrong[0], wrong[1]); } }

// ---------- 劇本 ----------
const CH = ['狐狸的名片', '三個證人', '屋頂之夜', '黑倉', '狐狸的臉', '御白洲'];
const NO = ['第一章', '第二章', '第三章', '第四章', '第五章', '終章'];
async function prologue() {
  await fade(1, .3); night(); const R = foxRun(WHO.fox.lk), O = [0, 60, 900]; let t = 0; C.autoCam = false;
  C.stage = dt => { t += dt; R.upd(dt); const x = R.fx, w = innerWidth < innerHeight ? 1.5 : 1; A.G.shot = t < 7 ? [O[0] + x - 9 * w, O[1] + 2.4 + t * .12, O[2] + 5.5 * w, O[0] + x + 8, O[1] + .6, O[2] - 1] : [O[0] + x + 5 * w, O[1] + 1.5, O[2] + 2.6, O[0] + x, O[1] + 1, O[2]]; };
  C.stage(0); setMood('tense'); await fade(0, 1.2);
  await say(null, '江戶的屋頂上，最近住了一隻狐狸。'); await say(null, '牠半夜進門，不碰錢箱，只帶走一張紙。\n臨走留下一張畫著白狐的札。'); await say(null, '瓦版管牠叫「夜狐」。'); await wait(1);
  await fade(1, .7); C.stage = null; R.end(); A.G.storyT = null; C.autoCam = true; setMood('calm'); await chapter(NO[0], CH[0]); await fade(0);
}
const STEPS = [
  { ch: 0, t: '丸屋出事了', h: '岡引銀次在丸屋門口找人幫忙', cast: () => ({ ginji: by('gofuku', 4.5) }), pts: [{ id: 'g', on: 'ginji', label: '❗ 問銀次出了什麼事', run: async () => {
    await prologue(); meet('ginji'); est(C.cast.ginji.root.position.x, C.cast.ginji.root.position.z, { a: A.G.ry }); await wait(2);
    await say('ginji', '別踩那邊！……喔，是你啊。來得正好，我正缺一雙眼睛。', { act: 7 });
    await say('me', '丸屋被偷了？');
    await say('ginji', '昨晚的事，第三家了。又是夜狐。');
    await say('ginji', '上頭說三天內抓不到人，我這根十手就得交回去。我家那口子會先把我打死。', { emo: '💦' });
    if (await choose('要幫銀次嗎？', ['「交給我吧。」', '「有酬勞嗎？」'])) await say('ginji', '……一碗蕎麥麵，外加炸蝦。不能再多了。'); else await say('ginji', '好傢伙！破了案，我請你吃加炸蝦的蕎麥麵。', { act: 9 });
    await say('ginji', '先看現場。牆角、柱子，還有掌櫃與兵衛，三處都別漏。');
  } }] },
  { ch: 0, t: '查看丸屋', h: '找出現場的三條線索', cast: () => ({ ginji: by('gofuku', 4.5), yohei: by('gofuku', -3.2) }), pts: [
    { id: 'tile', at: () => by('gofuku', 7.4), label: '🔍 查看牆角', run: async () => { const end = prop('tile', by('gofuku', 7.4)); await say('me', '一塊瓦片，從屋頂掉下來的。', { keep: 1 }); await say('me', '昨晚下過大雨，地上全是濕的。可是瓦片底下……是乾的。', { keep: 1, think: 1 }); await clue('tile'); end(); } },
    { id: 'fuda', at: () => by('gofuku', 1), label: '🔍 查看柱上的紙札', run: async () => { const end = prop('fuda', by('gofuku', 1)); await say('me', '畫著狐狸的紙札。一筆畫到底，中間沒有停過。', { keep: 1 }); await say('me', '紙很厚，摸起來像布。小偷會用這麼好的紙嗎？', { keep: 1, think: 1 }); await clue('fuda'); end(); } },
    { id: 'yohei', on: 'yohei', label: '💬 問掌櫃與兵衛', run: async () => { meet('yohei'); await say('yohei', '錢箱裡有四十兩，一文都沒少。綢緞也好好的。', { act: 6 }); await say('me', '那丟了什麼？'); await say('yohei', '一張借據。三年前老闆跟黑田屋借錢，留在店裡的那一份。'); await say('yohei', '說來奇怪，我記得只借了五兩。黑田屋上個月來討，開口就是五十兩。', { emo: '💢' }); await clue('list'); } }],
    after: async () => {
      meet('ginji'); beside('rin', 'ginji', -1.8, .4); lookAt('rin', 'ginji'); two(C.cast.ginji, A.G.me, { d: 4.4 });
      await say('ginji', '看完了？那你說說，狐狸是什麼時候來的？');
      await quiz('夜狐是何時踩落瓦片的？', ['天亮以後', '下大雨的時候', '丑時下雨之前'], 2, ['ginji', '想想那塊瓦片。地是濕的，瓦片底下呢？']);
      await say('me', '丑時開始下雨，瓦片底下卻是乾的。牠在下雨之前就走了。');
      await say('rin', '哇，好厲害！這段可以讓我寫進瓦版嗎？', { act: 10 });
      await say('ginji', '阿凜，妳什麼時候站在這裡的？'); await say('rin', '從「別踩那邊」開始。', { act: 9 });
      await say('rin', '我是阿凜，替瓦版畫插圖。哪裡出事，我就去哪裡畫。', { act: 6 });
      await say('me', '妳的手指是藍的。'); await say('rin', '啊，顏料啦。洗不掉，我娘看了都嘆氣。', { emo: '💦' });
      await say('ginji', '閒聊到此為止。去問問附近的人，昨晚有誰看見了什麼。');
    } },
  { ch: 1, title: 1, t: '三個證人', h: '問阿花、床松和賣麵的源太', cast: () => ({ ohana: by('chaya', 2.6), tokomatsu: by('kamiyui', 2.4), genta: by('soba', -3.4) }), pts: [
    { id: 'ohana', on: 'ohana', label: '💬 問茶屋的阿花', run: async () => { meet('ohana'); await say('ohana', '昨晚呀？我最清楚了，我一整晚都在收晾在外面的布巾。', { act: 7 }); await say('ohana', '子時起就全是烏雲，黑得連自己的手都看不到。丑時嘩一聲，雨就倒下來了。'); await say('me', '沒有月亮？'); await say('ohana', '要是有月亮，我會被自家水桶絆倒三次嗎？', { emo: '💢' }); await clue('rain'); } },
    { id: 'genta', on: 'genta', label: '💬 問賣蕎麥麵的源太', run: async () => { meet('genta'); await say('genta', '我每晚推著擔子在巷子裡賣麵。昨天有個影子從我頭頂飛過去，叮鈴一聲。'); await say('genta', '我以為是哪家的貓。低頭一看，麵湯裡多了一顆鈴鐺。', { act: 14 }); await say('me', '……那碗麵呢？'); await say('genta', '客人吃得很乾淨，還說有股特別的味道。'); await say('me', '鈴鐺縫裡有藍色的粉。', { think: 1 }); await clue('bell'); } },
    { id: 'toko', on: 'tokomatsu', label: '💬 問髮結床的床松', run: async () => {
      meet('tokomatsu'); if (!S.f.toko) { S.f.toko = 1; await say('tokomatsu', '我看見了！就是丸屋的夥計佐吉！', { act: 7 }); await say('tokomatsu', '丑時，我就著月光磨剃刀，看得一清二楚。他翻牆出來，懷裡揣著一張紙。'); await say('me', '就著月光？'); await say('tokomatsu', '是啊，好大的月亮。'); }
      else await say('tokomatsu', '又來了？我說過了，月光底下，是佐吉沒錯。');
      if (!has('rain')) { await say('me', '說得真順。先去問問別人那晚的天氣。', { think: 1 }); return false; }
      await demand('哪一條線索能拆穿床松？', 'rain', ['tokomatsu', '那個跟我看見佐吉有什麼關係？']);
      setMood('tense'); face(C.cast.tokomatsu, { d: 2, push: .6 }); await say('me', '那晚從子時起就全是烏雲。請問你的月亮是哪裡來的？', { keep: 1 }); await say('tokomatsu', '呃……那個……也許是燈籠？', { emo: '💦' });
      await say('me', '丑時還下著大雨。你在雨裡磨剃刀？'); await say('tokomatsu', '對不起！是黑田屋給了我三兩，叫我這樣說的！', { act: 17 }); await say('tokomatsu', '他說只要佐吉被抓，就沒人會再去翻那些借據。'); await clue('bribe'); } }],
    after: async () => {
      setMood('calm'); const p = free(A.G.pos.x + 2, A.G.pos.z); addActor('ginji', WHO.ginji.lk, p[0], p[1]); lookAt('ginji', 'me'); stand(A.G.pos.x, A.G.pos.z, Math.PI / 2); beside('rin', 'ginji', .4, 1.7); lookAt('rin', 'me');
      await say('ginji', '黑田屋？那個放貸的重右衛門？他可是連同心大人都要讓三分的人。', { emo: '💦' });
      await say('me', '三家失竊的店，丟的都是黑田屋的借據。夜狐在找什麼東西。'); await say('rin', '……那你們還要抓牠嗎？'); await say('ginji', '抓！抓到了才能問話。'); await say('ginji', '第四家欠黑田屋錢的，就剩日本橋邊的米店。牠今晚一定會去。晚上在橋頭會合。'); } },
  { ch: 2, title: 2, t: '橋頭埋伏', h: '到日本橋西側找銀次，準備追狐狸', cast: () => ({ ginji: free(90, 2) }), pts: [{ id: 'roof', on: 'ginji', label: '🌙 開始埋伏', run: async () => {
    await fade(1); night(); meet('ginji'); est(90, 2, { a: -1.2, d: 14, h: 5 }); setMood('tense'); await fade(0);
    await say('ginji', '（小聲）你嘴裡在嚼什麼？'); await say('me', '（小聲）糰子。'); await say('ginji', '（小聲）……分我一串。');
    const g = C.cast.ginji.root.position; shot([g.x - 3, 1.6, g.z + 2, g.x + 4, 5, g.z - 8], [g.x - 3, 1.8, g.z + 2, g.x + 4, 8, g.z - 8], 3); A.SND.bell && A.SND.bell(); await wait(1.4);
    await say('ginji', '屋頂上！狐狸！', { act: 11, keep: 1 }); await say('ginji', '我腰不好，你上！', { emo: '💦' }); await fade(1, .3); fade(0, .5);
    await chaseLoop(); night();
    const R = foxRun(WHO.fox.lk), sc = A.scene; C.stage = null; const b = R.roofs[0], bx = 900; R.tend(6, true); R.fox.root.position.set(8, R.autoY(8) + .06, 0); R.fox.root.rotation.y = -Math.PI / 2; R.fox.play(0);
    const me = A.makeActor({ ...A.G.look, f: '' }); me.root.position.set(5.6, R.autoY(5.6) + .06, 0); me.root.rotation.y = Math.PI / 2; R.g.add(me.root); C.stage = dt => { R.fox.update(dt, 0); me.update(dt, 0); }; const Y = 60 + R.autoY(8); C.autoCam = false;
    const w = innerWidth < innerHeight ? 1.5 : 1; shot([6.8 - 4 * w, Y + 1.5, bx + 3.2 * w, 7.5, Y + 1.1, bx], [6.8 - 3 * w, Y + 1.4, bx + 3 * w, 7.5, Y + 1.1, bx], 10); setMood('sad'); await wait(1.2);
    await say('me', '跑不掉了。把面具拿下來吧。'); shot([5.9, Y + 1.1, bx + .9, 8, Y + .95, bx], [6.3, Y + 1.05, bx + .7, 8, Y + .95, bx], 9); await say('fox', '你追得真緊。'); await say('fox', '我問你，你抓的是小偷，還是說真話的人？'); await say('fox', '河岸邊有一座黑倉。進去看一眼，再決定要不要抓我。');
    flash(); A.SND.boom(.3); R.fox.root.visible = false; shot([2, Y + 2.2, bx + 4, 8, Y + 2, bx], [0, Y + 3, bx + 5, 8, Y + 3, bx], 5); await wait(1.5); await say('me', '……消失了。袖子上留下一個藍色的指印。', { think: 1 });
    await fade(1); C.stage = null; R.end(); C.autoCam = true; A.G.storyT = null; setMood('calm'); meet('ginji'); await fade(0); await say('ginji', '跑了？沒關係，活著回來就好。'); await say('me', '牠要我們去看河岸邊的黑倉。'); await say('ginji', '那是黑田屋的倉庫！沒有搜查令，我不能進去。'); await say('ginji', '……不過你又不是官差。我什麼都沒說喔。', { act: 9 });
  } }] },
  { ch: 3, title: 3, t: '潛入黑倉', h: '到隅田川河岸，找黑田屋的倉庫', cast: () => ({ ginji: free(101, -60) }), pts: [{ id: 'kura', on: 'ginji', label: '🌙 潛入黑倉', run: async () => {
    await fade(1); night(.97); meet('ginji'); est(101, -60, { a: 2.4, d: 13 }); setMood('tense'); await fade(0); await say('ginji', '四個守衛，都提著燈。被照到就完了。'); await say('ginji', '這些石子給你。往別的地方丟，他們就會過去看。'); await say('me', '你以前是不是做過這種事？'); await say('ginji', '……人都有年輕的時候。', { act: 14 }); await fade(1, .4); fade(0, .5);
    const r = await sneak(WHO.thug.lk); S.best.sneak = Math.min(S.best.sneak || 1e9, r.time); if (!r.caught) S.f.ghost = 1; await fade(1, .3); await fade(0); meet('ginji');
    await say('ginji', '出來了！有沒有受傷？', { act: 11 }); await say('me', '帳簿有兩本。一本給人看，一本藏在米俵後面。'); await clue('book'); await say('me', '還有這個。十二枚印章，刻的全是別人的名字。'); await clue('seal');
    await say('ginji', '「松雲」……這名字我聽過。幾年前很有名的畫師，突然就沒消息了。'); await say('ginji', '聽說葬在東光寺。慈海和尚應該知道。'); } }] },
  { ch: 4, title: 4, t: '畫師松雲', h: '到東光寺問慈海和尚', cast: () => ({ jikai: free(178, -38) }), pts: [{ id: 'tera', on: 'jikai', label: '💬 打聽畫師松雲', run: async () => {
    meet('jikai'); setMood('sad'); est(178, -42, { a: .2, d: 16, h: 7 }); await wait(1.5); await say('jikai', '松雲先生啊。他畫的狐狸，看起來像會從紙上跑下來。', { act: 6 }); await say('jikai', '他跟黑田屋借了三兩買顏料。第二年，借據上寫的是三十兩。'); await say('jikai', '房子沒了，畫也沒了。他一直說「我沒有蓋過那個印」，沒有人信他。'); await say('me', '後來呢？'); await say('jikai', '那年冬天病倒，就沒有再起來。留下一個女兒，每個月都來掃墓，供的是一碟群青。');
    await say('me', '畫師的紙。畫師的顏料。狐狸的畫法。', { think: 1 }); await quiz('夜狐是誰？', ['髮結師傅床松', '丸屋的夥計佐吉', '賣麵的源太', '瓦版畫師阿凜'], 3, ['jikai', '供在墓前的，是藍色的顏料。施主可曾見過手指發藍的人？']);
    S.f.knew = 1; await say('me', '……阿凜。'); await say('jikai', '她今晚應該在千本鳥居。那是她爹最後畫的地方。', { act: 6 }); } }] },
  { ch: 4, t: '千本鳥居', h: '去見阿凜', cast: () => ({ rin: free(-125, -24) }), hide: 1, pts: [{ id: 'torii', on: 'rin', label: '🌙 走近鳥居下的人影', run: async () => {
    await fade(1); night(); const r = C.cast.rin.root.position, rx = r.x, rz = r.z; removeActor('rin'); addActor('fox', WHO.fox.lk, rx, rz, 0); meet('fox', 2.4); lookAt('fox', 'me'); est(rx, rz, { a: A.G.ry + 2.6, d: 11, h: 4.5, dur: 9 }); setMood('sad'); await fade(0); await wait(1.5);
    await say('fox', '你來了。一個人？'); await say('me', '一個人。把面具拿下來吧，阿凜。'); await wait(.6); { const p = C.cast.fox.root.position; addActor('foxOpen', WHO.foxOpen.lk, p.x, p.z); removeActor('fox'); lookAt('foxOpen', 'me'); } face(C.cast.foxOpen, { d: 2.1, push: .5, dur: 9 });
    await say('foxOpen', '……什麼時候知道的？', { keep: 1 }); await demand('讓阿凜看哪一樣東西？', 'bell', ['foxOpen', '那個跟我沒有關係吧？']); await say('me', '妳的鈴鐺。上面有群青，跟妳手指上的一樣。');
    await say('foxOpen', '那是我爹的鈴鐺。他畫畫時繫在筆上，怕我偷拿。'); await say('foxOpen', '我沒有偷錢。我只拿借據，我要證明我爹沒有說謊。'); await say('foxOpen', '你看。三個人、三個年份的印，缺的都是同一個角。世上哪有這麼巧的事。'); await clue('deeds');
    setMood('tense'); C.kick = .2; A.SND.gong(.6); const m = A.G.pos, q = free(m.x + Math.sin(A.G.ry + Math.PI) * 2.6, m.z + Math.cos(A.G.ry + Math.PI) * 2.6); addActor('onito', WHO.onito.lk, q[0], q[1]); lookAt('onito', 'me'); look('me', q[0], q[1]);
    await say('onito', '找到了。狐狸，跟愛管閒事的。', { act: 14 }); await say('onito', '黑田屋老爺說，把紙燒了。人嘛，留口氣就好。'); await say('foxOpen', '快跑！他是鬼頭，沒有人打得贏他！', { emo: '💦' }); await say('me', '妳站到我後面。');
    for (let e = 0; ; e++) { const d = await duel(C.cast.onito, { easy: e }); if (d.win) { S.f.parry = d.parry; break; } C.skip = false; if (await choose('被打倒了。還站得起來嗎？', ['站起來，再打一次（對手變慢）', '讓阿凜幫忙，直接分出勝負'])) { await say('foxOpen', '看我的！顏料粉！', { act: 11 }); flash(); break; } }
    setMood('sad'); C.cast.onito.play(18); await say('onito', '……這、這跟說好的價錢不一樣啊……', { emo: '💦' }); { const p = C.cast.onito.root.position, d = free(p.x + 9, p.z + 9); walkTo('onito', d[0], d[1], 4.4).then(() => removeActor('onito')); } await wait(1.4); lookAt('me', 'foxOpen'); lookAt('foxOpen', 'me');
    await say('foxOpen', '你救了我。可是我是小偷，這件事也是真的。'); await say('foxOpen', '你打算怎麼做？');
    S.f.rin = ['witness', 'free', 'bind'][await choose('阿凜在等你的回答', ['「到御白洲來，親口說出妳爹的事。」', '「借據給我。今晚我沒有看見狐狸。」', '「跟我去番屋。真相我會替妳說。」'], { auto: A.QS.has('rin') ? +A.QS.get('rin') : 0 })]; save();
    if (S.f.rin === 'witness') { await say('foxOpen', '在那麼多人面前……我會發抖的。'); await say('me', '那就發著抖說。'); await say('foxOpen', '……嗯。', { act: 6 }); }
    else if (S.f.rin === 'free') { await say('foxOpen', '你會被罵的。'); await say('me', '我常常被罵。'); await say('foxOpen', '謝謝你。我爹要是還在，一定會畫你。', { act: 6 }); }
    else { await say('foxOpen', '……也好。跑了這麼久，我也累了。'); await say('me', '鈴鐺妳留著。'); await say('foxOpen', '嗯。', { act: 6 }); }
  } }] },
  { ch: 5, title: 5, t: '御白洲', h: '到江戶城前，出席黑田屋的審判', cast: () => ({ akiyama: free(-206, 92) }), pts: [{ id: 'court', on: 'akiyama', label: '⚖️ 進入御白洲', run: court }] },
];
async function chaseLoop() {
  for (let e = 0; ; e++) { const r = await chase(WHO.fox.lk, { easy: e * 2, gap: Math.max(14, 25 - e * 5) }); if (r.win) { S.best.chase = Math.min(S.best.chase || 1e9, r.time); save(); return; } C.skip = false; est(A.G.pos.x, A.G.pos.z, { a: A.G.ry + 2.8, d: 9, h: 3.4, dur: 12 }); if (await choose('狐狸跑遠了', ['抄近路再追（起點更近、障礙更少）', '讓銀次從前面包抄，直接堵住牠'])) return; }
}

// ---------- 御白洲 ----------
function courtSet() {
  const g = new THREE.Group(), O = [-600, 60, 900]; g.position.set(...O); const mb = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o }), geo = [];
  const bx = (m, x, y, z, w, h, d) => { const q = new THREE.BoxGeometry(w, h, d); geo.push(q); const o = new THREE.Mesh(q, m); o.position.set(x, y, z); g.add(o); return o; };
  const gt = A.TX.gravel().clone(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(16, 12); gt.needsUpdate = true; bx(mb('#f4efe2', { map: gt }), 0, -.1, 4, 44, .2, 34);
  const wood = mb('#8a6242'), dark = mb('#4a3226'), mat = mb('#c9c08a'), edge = mb('#3a4a34'), wall = mb('#e9e0cc'), gold = mb('#d8b25a');
  bx(wood, 0, .42, -5, 20, .84, 6); bx(mat, 0, .86, -5, 19.4, .06, 5.4); for (let i = -4; i <= 4; i++) bx(edge, i * 2.1, .9, -5, .1, .02, 5.4); for (let i = 0; i < 3; i++) bx(wood, 0, .14 + i * .24, -1.4 - i * .3, 3.4, .24, .4);
  for (let i = -3; i <= 3; i++) bx(dark, i * 3.3, 2.6, -2.1, .26, 4.2, .26); bx(dark, 0, 4.6, -2.1, 21, .4, .4); const rf = bx(mb('#59607a', { map: A.TX.roof() }), 0, 5.6, -4, 23, .3, 7); rf.rotation.x = .28; bx(wall, 0, 2.7, -8, 20, 4.4, .2);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const q = c.getContext('2d'); q.fillStyle = '#e3cf98'; q.fillRect(0, 0, 1024, 256); const gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(190,140,50,.35)'); gr.addColorStop(1, 'rgba(255,240,190,.2)'); q.fillStyle = gr; q.fillRect(0, 0, 1024, 256);
  q.strokeStyle = '#4a3420'; q.lineWidth = 13; q.lineCap = 'round'; q.beginPath(); q.moveTo(90, 256); q.bezierCurveTo(150, 170, 110, 120, 230, 96); q.bezierCurveTo(330, 80, 360, 120, 470, 70); q.stroke(); for (const [x, y, r] of [[190, 92, 62], [290, 70, 56], [400, 66, 60], [120, 140, 44], [480, 70, 36]]) { q.fillStyle = '#3d5a3e'; q.beginPath(); q.ellipse(x, y, r, r * .42, 0, 0, 7); q.fill(); q.fillStyle = 'rgba(120,150,90,.5)'; q.beginPath(); q.ellipse(x - 6, y - 8, r * .7, r * .2, 0, 0, 7); q.fill(); } q.fillStyle = '#c8402e'; q.beginPath(); q.arc(820, 88, 46, 0, 7); q.fill(); q.strokeStyle = 'rgba(70,50,30,.45)'; q.lineWidth = 3; for (let i = 1; i < 6; i++) { q.beginPath(); q.moveTo(i * 171, 0); q.lineTo(i * 171, 256); q.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; bx(mb('#fff', { map: t }), 0, 2.25, -7.7, 11, 2.7, .1); bx(gold, 0, 3.66, -7.66, 11.2, .12, .14);
  for (const s of [-1, 1]) { bx(wall, s * 21, 2, 4, .4, 4, 34); bx(dark, s * 21, 4.1, 4, .9, .3, 34); for (let i = 0; i < 4; i++) bx(dark, s * 20.7, 2, -8 + i * 8, .3, 4, .3); } bx(wall, 0, 2, 20.5, 42, 4, .4); bx(dark, 0, 4.1, 20.5, 42, .3, .9);
  bx(mb('#b99a5c'), 0, .02, 3, 2.4, .05, 1.7); bx(mb('#b99a5c'), 4.2, .02, 3, 2.2, .05, 1.7); A.scene.add(g);
  return { O, end() { A.scene.remove(g); geo.forEach(x => x.dispose()); } };
}
async function court() {
  meet('akiyama'); await say('akiyama', '來了嗎。黑田屋說你闖進他的倉庫，要告你。', { act: 6 }); await say('me', '剛好。我也要告他。'); await say('akiyama', '……有意思。進來吧，奉行大人在等。');
  await fade(1); A.G.storyT = .46; const T = courtSet(), [X, Y, Z] = T.O; removeActor('akiyama'); delete C.cast.me;
  const put = (id, x, z, ry, y = 0, lk) => { const c = addActor(id, lk || WHO[id].lk, X + x, Z + z, ry, Y + y); c.stageY = true; return c; };
  put('bugyo', 0, -4.6, 0, .9); put('akiyama', -3.2, -3.4, .4, .9); put('kuroda', 0, 3, Math.PI); put('me', 4.2, 3, Math.PI, 0, { ...A.G.look, f: '' }); put('ginji', 6, 4, Math.PI); put('sakichi', -4.2, 4.4, 2.6); put('yohei', -5.4, 4, 2.4); put('tokomatsu', -6.6, 4.4, 2.4); if (A.G.me.gm) { C.cast.me.gm = true; C.cast.me.setLook(A.G.look); }
  const wide = () => shot([X + 9, Y + 5, Z + 13, X, Y + 1.2, Z - 1], [X + 4, Y + 3.6, Z + 11, X, Y + 1.2, Z - 1], 9); wide(); setMood('calm'); await fade(0); A.SND.taiko(1); await wait(2);
  await say(null, '鼓聲響了三下，白砂上沒有人說話。'); await say('bugyo', '開審。黑田屋重右衛門，你說你是受害的一方。'); await say('kuroda', '是啊，大人。小的做的是正經生意，卻被小偷盯上，倉庫還遭人闖入。', { act: 17 });
  let heart = 5; const hud = playMode(false), bar = () => { hud.innerHTML = `<div class="pill" style="top:calc(12px + env(safe-area-inset-top))">奉行的心證　${'●'.repeat(heart)}${'○'.repeat(5 - heart)}</div>`; }; bar();
  const round = async (claim, ask, want, hit) => {
    for (let asked = false; ;) {
      C.skip = false; face(C.cast.kuroda, { d: 2.9, push: .5 }); await say('kuroda', claim, { keep: 1, act: 14 }); C.skip = false;
      const i = C.auto ? 1 : await choose('「' + claim + '」', [asked ? '再追問一次' : '追問', '拿出證據反駁']);
      if (i === 0) { asked = true; for (const [w, t] of ask) await say(w, t); continue; }
      const id = await present('哪一樣證據和這句話對不上？', bag(), { auto: want, back: '再想一想' }); if (!id) continue;
      if (id === want) { flash(); C.kick = .35; A.SND.taiko(1, 1.2); A.SND.boom(.2); setMood('tense'); face(C.cast.me, { d: 2, push: .6 }); for (const [w, t, o] of hit) await say(w, t, o); return; }
      heart--; bar(); A.SND.gong(.4); await say('bugyo', '這和剛才的話有什麼關係？'); if (heart <= 0) { await say('akiyama', '大人，請再給他一次機會。證據都在他手上，只是順序亂了。', { act: 17 }); await say('bugyo', '……好。冷靜下來再說。'); heart = 3; S.f.warned = 1; bar(); }
    } };
  await round('偷東西的是丸屋的佐吉。有人在月光下看得清清楚楚！', [['me', '是誰看見的？'], ['kuroda', '髮結床的床松。丑時，月亮又大又圓。'], ['me', '丑時的月亮啊……', { think: 1 }]], 'rain', [['me', '那晚子時起滿天烏雲，丑時下著大雨。沒有月亮。'], ['tokomatsu', '對不起！是黑田屋給我三兩，叫我這樣說的！', { act: 17 }], ['sakichi', '我、我就說我在睡覺嘛……', { emo: '💦' }], ['kuroda', '哼，一個剃頭的記錯罷了。']]);
  await round('我的帳乾乾淨淨。借三兩還四兩，一文也沒有多收！', [['me', '你只有這一本帳？'], ['kuroda', '當然只有一本。做生意的，哪有人記兩本？'], ['ginji', '（小聲）喂，他自己說的喔。']], 'book', [['me', '這是藏在你倉裡的第二本。「松雲，三兩，改成三十兩」。'], ['yohei', '我們家那筆也在上面！五兩改成五十兩！', { emo: '💢' }], ['kuroda', '那、那是手下的人亂寫的！', { emo: '💦' }]]);
  await round('借據上有本人的印！蓋了印就得認，這是規矩！', [['me', '印都是本人蓋的？'], ['kuroda', '每一枚都是他們親手蓋的。我店裡怎麼會有別人的印章。']], 'seal', [['me', '那這十二枚是誰的？全是從你倉裡找到的。'], ['bugyo', '……「丸屋」「松雲」「越後屋」。重右衛門，這是什麼？'], ['kuroda', '栽贓！是小偷放進去的！', { emo: '💢' }]]);
  await round('那些印是昨晚才被人塞進來的，跟我的借據沒有關係！', [['me', '你的借據是什麼時候寫的？'], ['kuroda', '三年前、五年前、八年前都有。那時候可還沒有什麼夜狐！'], ['me', '也就是說，只要印章和舊借據對得上……', { think: 1 }]], 'deeds', [['me', '三張借據，三年前、五年前、八年前。印的右下角都缺同一塊。'], ['me', '你倉裡這枚印，缺的也是這一塊。'], ['bugyo', '同一枚印，換個名字用了八年。昨晚的小偷可做不到這件事。']]);
  face(C.cast.kuroda, { d: 2.2, push: .7 }); await say('kuroda', '……可、可是，那些借據是偷來的！小偷的東西怎麼能當證據！', { emo: '💦', keep: 1 }); await say('bugyo', '說得也是。帶來這些借據的人，是誰？'); C.skip = false;
  setMood('sad'); const R = S.f.rin || ['witness', 'free', 'bind'][+A.QS.get('rin') || 0];
  if (R === 'witness') { put('foxOpen', 2.2, 12, Math.PI); C.cast.foxOpen.setLook(WHO.rin.lk); wide(); walkTo('foxOpen', X + 2.2, Z + 3.4, 1.9); await wait(4.8); face(C.cast.foxOpen, { d: 2.4, push: .5, dur: 10 }); await say('foxOpen', '是我。我是畫師松雲的女兒，阿凜。'); await say('foxOpen', '我爹說他沒有蓋過那個印，沒有人相信他。所以我……把能證明的紙都拿走了。'); await say('foxOpen', '偷東西是我不對，要怎麼罰都可以。可是請大人說一句，我爹沒有說謊。', { act: 17 }); }
  else if (R === 'free') { await say('me', '是我撿到的。屋頂上，風很大。'); await say('akiyama', '……屋頂上？'); await say('me', '旁邊還有這個。'); await say(null, '你拿出一張白狐札。背面多了一行小字：「松雲沒有說謊」。'); await say('ginji', '大人，小的作證！那天晚上風真的很大！', { act: 11 }); }
  else { await say('me', '夜狐已經在番屋了。她是松雲的女兒。'); await say('me', '她偷了三張紙，沒有碰過一文錢。這三張紙救了十二戶人家。'); await say('ginji', '小的看守她一整晚，她把欠條都畫成了狐狸。……不是，我是說，她很安分。', { emo: '💦' }); }
  await wait(.8); face(C.cast.bugyo, { d: 2.6, push: .7, dur: 10, h: 1.3 }); await say('bugyo', '判決。', { keep: 1 }); A.SND.taiko(1, 1.2); await say('bugyo', '黑田屋重右衛門，偽造印信，陷害無辜。家產充公，逐出江戶。多收的錢，一文不少還給十二戶人家。', { keep: 1 });
  await say('kuroda', '怎、怎麼會……', { act: 18, emo: '💦' }); await say('bugyo', '畫師松雲，沒有說謊。此事寫進奉行所的記錄，永不塗改。');
  if (R === 'witness') { await say('bugyo', '至於阿凜。罰妳把這樁案子從頭到尾畫下來，貼在日本橋，讓全江戶的人都看見。'); await say('foxOpen', '……是！', { act: 10 }); } else if (R === 'bind') { await say('bugyo', '阿凜偷竊是事實，罰她到寺裡抄經一年。紙和顏料，准許帶進去。'); await say('me', '……謝大人。', { act: 17 }); } else await say('bugyo', '夜狐的事，風吹走了就算了。……下次風大的時候，記得關窗。');
  await fade(1, 1); hud.innerHTML = ''; for (const k of Object.keys(C.cast)) removeActor(k); T.end(); C.cast.me = A.G.me; await epilogue(R, heart);
}
const END = { witness: ['晴天的狐狸', '日本橋的告示前，擠滿了看畫的人。\n畫的角落有一隻小小的白狐，正在笑。'], free: ['月下的狐狸', '那之後，江戶再也沒有丟過借據。\n只是每年冬天，松雲的墓前都會多一碟群青。'], bind: ['等春天的狐狸', '寺裡的紙門，一扇一扇多了狐狸。\n慈海和尚說，還有三個月，她就能下山了。'] };
async function epilogue(R, heart) {
  const p = by('soba', 2.4); stand(p[0], p[1], 0); const g = beside('ginji', 'me', 1.9, 0); lookAt('ginji', 'me'); lookAt('me', 'ginji'); A.G.storyT = R === 'free' ? .93 : .7; setMood('calm'); two(A.G.me, g, { d: 4 }); await fade(0, 1);
  await say('ginji', '來，說好的。蕎麥麵，加炸蝦。', { act: 9 }); await say('ginji', '十手保住了，我家那口子今天還對我笑了。有點可怕。');
  if (R === 'witness') { beside('rin', 'me', -1.6, .7); lookAt('rin', 'me'); await say('rin', '我也要一碗！畫了一整天，手都藍到手腕了。', { act: 10 }); await say('rin', '……我爹的名字，今天有好多人念出來。謝謝你。', { act: 6 }); }
  else if (R === 'free') { await say('ginji', '對了，我家門柱上今早多了這個。'); await say(null, '是一張白狐札。狐狸的脖子上，繫著一顆鈴鐺。'); await say('ginji', '你說，牠會不會再來啊？'); await say('me', '風大的時候吧。', { act: 9 }); }
  else { await say('ginji', '阿凜托人帶話，說寺裡的素麵很難吃。'); await say('me', '下次帶一碗過去吧。'); await say('ginji', '加炸蝦？'); await say('me', '……那是寺廟。'); }
  await say(null, END[R][1]); est(0, 3, { a: 1.5, d: 34, h: 16, dur: 28 }); C.skip = false; setMood('sad');
  await credits(`<b>江戶捕物帳　夜狐</b>\n\n結局「${END[R][0]}」\n\n\n岡引　銀次\n瓦版畫師　阿凜\n黑田屋　重右衛門\n打手　鬼頭\n同心　秋山\n丸屋　與兵衛・佐吉\n花見茶屋　阿花\n髮結床　床松\n賣蕎麥麵的　源太\n東光寺　慈海\n\n\n追上狐狸　${S.best.chase ? S.best.chase.toFixed(1) + ' 秒' : '銀次包抄'}\n黑倉　${S.f.ghost ? '沒有被任何人發現' : '被追得有點喘'}\n御白洲　${S.f.warned ? '奉行大人很有耐心' : heart === 5 ? '一句都沒說錯' : '有驚無險'}\n\n\n<b>${A.G.name}</b>\n謝謝你，捕頭。\n\n\n番屋每天都有新的小案子`);
  await fade(1); S.ends = [...new Set([...(S.ends || []), R])];
}

// ---------- 番屋：每日小案 ----------
const TR = { k: ['藍', '紅', '嫩綠', '黑', '黃', '粉', '茶', '紫'].map((n, i) => ({ t: n + '色的衣服', i })), hat: [{ t: '戴著斗笠', v: 1 }, { t: '綁著手巾', v: 7 }, { t: '頭上沒有戴東西', v: 0 }], c: [{ t: '手上拿著扇子', v: 1 }, { t: '提著燈籠', v: 6 }, { t: '兩手空空', v: 0 }] };
const CASES = [['偷吃糰子的人', '吃了六串，只付一串的錢。'], ['拿走暖簾的人', '說要當被子蓋，老闆氣得跳腳。'], ['亂敲時鐘的人', '害半條街的人提早起床。'], ['騙貓的人', '拿著空碗到處騙貓，貓很難過。'], ['裝鬼的人', '半夜躲在井邊哭，其實是在練唱。'], ['塗改菜單的人', '把鰻魚飯改成了三文錢。']];
const ri = n => Math.floor(Math.random() * n), pickN = a => a[ri(a.length)];
let hunt = null;
async function startCase() {
  const c = pickN(CASES), T = { k: ri(8), hat: ri(3), c: ri(3) }, list = [T]; while (list.length < 7) { const o = { ...T }; const m = list.length < 4 ? ['k', 'hat', 'c'][list.length - 1] : null; if (m) o[m] = (o[m] + 1 + ri(m === 'k' ? 7 : 2)) % (m === 'k' ? 8 : 3); else { o.k = ri(8); o.hat = ri(3); o.c = ri(3); } if (!list.some(q => q.k === o.k && q.hat === o.hat && q.c === o.c)) list.push(o); }
  const tip = `${TR.k[T.k].t}、${TR.hat[T.hat].t}、${TR.c[T.c].t}`;
  await say('ginji', `今天的案子是「${c[0]}」。${c[1]}`); await say('ginji', `證人說，那人穿${tip}。`); await say('ginji', '人還在大街上。認錯人要賠禮，看準了再抓。最多只能認錯一次喔。');
  endHunt(); hunt = { tip, miss: 0, ids: [], name: c[0] }; list.sort(() => Math.random() - .5).forEach((t, i) => { const id = 'sus' + i, x = -62 + i * 19 + ri(6), p = free(x, (i % 2 ? 1 : -1) * 2.6), a = ri(12), lk = L(a, t.k, ri(6), { o: ri(6), hat: TR.hat[t.hat].v, c: TR.c[t.c].v }); lk.aiH = lk.h; const ch = addActor(id, lk, p[0], p[1], Math.PI / 2); ch.home = p; ch.guilty = t === T; hunt.ids.push(id); });
}
function endHunt() { if (!hunt) return; hunt.ids.forEach(removeActor); hunt = null; }
async function accuse(id) {
  const c = C.cast[id]; WHO[id] = { n: '可疑的人', t: '', f: 260, lk: c.lk }; c.to = null; meet(id); await say('me', '等一下，我有話要問你。'); await say(id, pickN(['什、什麼事？我很忙的。', '我只是路過而已啊。', '官差大人？不、不是我喔。']), { emo: '💦' });
  if (await choose(`證人說的是：${hunt.tip}`, ['「就是你！跟我去番屋。」', '「沒事，打擾了。」'], { auto: c.guilty ? 0 : 1 })) return;
  if (c.guilty) { flash(); C.kick = .3; A.SND.taiko(1, 1.1); await say(id, '……被你看出來了。我去道歉就是了。', { act: 17 }); endHunt(); S.case = today(); S.solved = (S.solved || 0) + 1; save(); A.addMoney(60, '破案賞金'); A.P.addXp(25, '破案'); A.toast(`🏮 破案！這是你解決的第 ${S.solved} 件案子`, 4000); }
  else { hunt.miss++; await say(id, '你認錯人了吧！我在這裡站了一整天！', { emo: '💢' }); if (hunt.miss > 1) { await say('me', '對不起！', { act: 17 }); endHunt(); A.toast('認錯兩次，犯人趁機溜走了。回番屋再問一次吧', 4000); } else await say('me', '對不起！……再看清楚一點。', { act: 17 }); }
}
const today = () => new Date().toDateString();
async function banya() {
  meet('ginji'); await say('ginji', pickN(['喔，捕頭來啦。茶是涼的，將就一下。', '今天腰還好。昨天不好。', '那碗麵的帳，你不會再提了吧？']), { act: 7 }); if (C.auto) return;
  const b = S.best, i = await choose('番屋', [hunt ? '放棄現在的案子，換一件' : S.case === today() ? '再辦一件小案（今天的賞金已領，仍有賞）' : '辦今天的小案　賞 60 文', `再追一次夜狐　${b.chase ? `最快 ${b.chase.toFixed(1)} 秒` : '尚無紀錄'}`, `再闖一次黑倉　${b.sneak ? `最快 ${b.sneak.toFixed(1)} 秒` : '尚無紀錄'}`, '從頭重溫「夜狐」', '沒事，路過']);
  if (i === 0) await startCase();
  if (i === 1 || i === 2) { await fade(1, .4); night(); fade(0); const k = i === 1 ? 'chase' : 'sneak', r = i === 1 ? await chase(WHO.fox.lk) : await sneak(WHO.thug.lk); A.G.storyT = null; meet('ginji'); if (r.win) { const nb = !b[k] || r.time < b[k]; if (nb) b[k] = r.time; save(); await say('ginji', nb ? `${r.time.toFixed(1)} 秒！新紀錄啊！` : `${r.time.toFixed(1)} 秒。還不錯，最快是 ${b[k].toFixed(1)} 秒。`, { act: nb ? 10 : 9 }); if (S.f[k + 'D'] !== today()) { S.f[k + 'D'] = today(); save(); A.addMoney(30, '身手獎金'); } } else await say('ginji', '跑掉啦。改天再來。'); }
  if (i === 3) { S.step = 0; S.got = []; S.clues = []; S.f = { ...S.f, toko: 0, warned: 0, ghost: 0, rin: null }; save(); endHunt(); reload = true; }
}
let reload = false;

// ---------- 進度 ----------
function setup() { // 依目前步驟擺人、擺互動點
  for (const k of Object.keys(C.cast)) if (!k.startsWith('sus')) removeActor(k); A.W.spots = A.W.spots.filter(s => s.type !== 'story'); pts = [];
  const st = STEPS[S.step], cast = st ? st.cast() : { ginji: by('gofuku', 4.5) }; for (const k in cast) { const [x, z] = cast[k]; addActor(k, WHO[k].lk, x, z, Math.atan2(-Math.sign(x) * .01, z > 0 ? -1 : 1)); }
  for (const p of st ? st.pts : [{ id: 'banya', on: 'ginji', label: '🏮 番屋（找銀次）', run: banya }]) { if (st && S.got.includes(p.id)) continue; const [x, z] = p.on ? cast[p.on] : p.at(); const s = { type: 'story', x, z, label: p.label, p }; A.W.spots.push(s); pts.push(s); }
  card();
}
const cardOn = () => A.G.mode === 'walk' && !A.guiding() && !S.off && (S.step < STEPS.length || hunt);
function card() {
  if (!el) return; const on = cardOn(); el.classList.toggle('hide', !on); if (!on) return; const st = STEPS[S.step];
  el.innerHTML = st ? `<div class="sh"><b>🏮 捕物帳・${NO[st.ch]}</b><button class="sn" title="看線索">線索 ${S.clues.length}</button><button class="sx" title="收起">－</button></div><div class="st">${st.t}</div><div class="ss">${st.h}${st.pts.length > 1 ? `（${S.got.length}/${st.pts.length}）` : ''}</div><button class="go">🚶 帶我去</button>` : `<div class="sh"><b>🏮 番屋小案</b><button class="sx" title="收起">－</button></div><div class="st">${hunt.name}</div><div class="ss">在大街上找：${hunt.tip}</div>`;
  el.querySelector('.sx').onclick = () => { S.off = 1; save(); card(); A.toast('捕物帳已收起。找丸屋門口的銀次說話，就會再打開', 4000); }; const g = el.querySelector('.go'), n = el.querySelector('.sn'); if (g) g.onclick = () => { const p = nearest(); if (p) A.startGoto({ x: p.x, z: p.z, name: st.t }); }; if (n) n.onclick = notebook;
}
const nearest = () => pts.slice().sort((a, b) => Math.hypot(a.x - A.G.pos.x, a.z - A.G.pos.z) - Math.hypot(b.x - A.G.pos.x, b.z - A.G.pos.z))[0];
async function notebook() { if (C.on || !S.clues.length) return S.clues.length || A.toast('還沒有線索'); open(); face(A.G.me, { d: 3 }); const id = await present('捕物帳', bag(), { back: '闔上' }); if (id) await say('me', CL[id].d, { think: 1 }); close(); card(); }
export async function storySpot(s) {
  if (C.on || S.got.includes(s.p.id)) return; const p = s.p, my = ++runId, st = STEPS[S.step]; S.off = 0; open(); let ok;
  try { if (st && st.title && !S.got.length && !S.f['t' + S.step]) { S.f['t' + S.step] = 1; await fade(1, .4); await chapter(NO[st.ch], CH[st.ch]); await fade(0); } ok = await p.run(); if (my !== runId) return;
    if (st && ok !== false) { S.got.push(p.id); save(); if (S.got.length >= st.pts.length) { if (st.after) await st.after(); await next(); } } } catch (e) { console.error('story', e); }
  if (reload) reload = false; close(); setup();
}
async function next() {
  S.step++; S.got = []; save(); const st = STEPS[S.step]; A.P.addXp(20, '捕物帳');
  if (S.step >= STEPS.length) { const first = !S.done; S.done = 1; save(); if (first) { A.prizeAcc('kitsune', '🦊 得到「狐面」！戴上它，你就是下一個傳說'); A.addMoney(300, '捕物帳破案'); A.P.addXp(150, '捕物帳破案'); } else A.addMoney(60, '捕物帳重溫'); }
  else if (STEPS[S.step - 1].ch !== st.ch) { A.addMoney(40, '捕物帳・' + CH[st.ch - 1]); }
}

export function initStory(api) {
  A = api; initCine(api); S = { step: 0, got: [], clues: [], f: {}, best: {}, ...A.store.get('torimono', {}) }; if (A.QS.has('story')) { S.step = +A.QS.get('story'); S.got = []; S.off = 0; S.clues = S.step > 6 ? Object.keys(CL) : S.step > 5 ? Object.keys(CL).filter(k => k !== 'deeds') : S.clues; }
  const css = document.createElement('style'); css.textContent = `#sto{position:absolute;top:calc(142px + var(--st,0px));right:10px;width:min(270px,60vw);box-sizing:border-box;background:rgba(32,23,20,.93);color:#f3ead6;border:1.5px solid #8a6a3c;border-radius:8px;padding:9px 11px;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:13px}
#sto .sh{display:flex;align-items:center;gap:6px;color:#e8b24a}#sto .sh b{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#sto .sh button{background:none;border:1px solid rgba(232,178,74,.5);color:#e8b24a;font-size:12px;padding:2px 7px;border-radius:6px;white-space:nowrap}#sto .st{font:400 19px "Yuji Syuku",serif;margin:4px 0 1px}#sto .ss{color:#cdbfa4;font-size:12.5px;line-height:1.45}#sto .go{margin-top:7px;background:#b8302a;color:#fff6e0;border:1px solid #7a1f1a;font-size:13px;padding:4px 11px;border-radius:6px}
@media (max-width:700px){#sto{top:calc(96px + var(--st,0px));font-size:12px;padding:7px 9px;width:min(228px,56vw)}#sto .st{font-size:16px}}`; document.head.appendChild(css);
  el = document.createElement('div'); el.id = 'sto'; el.className = 'hide'; document.querySelector('#hud').appendChild(el);
  const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(255,90,50,.75)'); g.fillStyle = gr; g.fillRect(0, 0, 4, 64);
  beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 14, 16, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, side: 2, depthWrite: false, fog: false })); beam.visible = false; A.scene.add(beam); setup();
}
export function updStory(dt, time) {
  if (!A) return; updCine(dt); if (A.G.mode === 'title') { beam.visible = false; return; } const me = A.G.pos;
  if (!C.on) { // 平常：遠的藏起來、看向走近的玩家、嫌犯走動
    for (const k in C.cast) { const c = C.cast[k], p = c.root.position, d = Math.hypot(p.x - me.x, p.z - me.z); c.root.visible = d < 75; if (k.startsWith('sus')) { if (d < 3.2) { if (c.to) { c.to.res(); c.to = null; c.play(0); } c.root.rotation.y = Math.atan2(me.x - p.x, me.z - p.z); } else if (!c.to && Math.random() < dt * .4) { const x = c.home[0] + (Math.random() - .5) * 14, z = c.home[1] + (Math.random() - .5) * 2; if (A.okAt(x, z)) walkTo(k, x, z, 1.2); } } else if (d < 5) c.root.rotation.y = Math.atan2(me.x - p.x, me.z - p.z); }
    if (hunt) { A.W.spots = A.W.spots.filter(s => !s.sus); for (const id of hunt.ids) { const p = C.cast[id].root.position; if (Math.hypot(p.x - me.x, p.z - me.z) < 4) A.W.spots.push({ type: 'story', sus: 1, x: p.x, z: p.z, label: '❓ 盤問這個人', p: { id, run: () => accuse(id) } }); } } else if (A.W.spots.some(s => s.sus)) A.W.spots = A.W.spots.filter(s => !s.sus);
  } else for (const k in C.cast) C.cast[k].root.visible = true;
  cardT -= dt; if (cardT < 0) { cardT = .5; if (el.classList.contains('hide') === cardOn() || (hunt && !C.on)) card(); }
  const t = !C.on && S.step < STEPS.length && !S.off && !A.guiding() && nearest(); beam.visible = !!t && Math.hypot(t.x - me.x, t.z - me.z) > 3; if (t) { beam.position.set(t.x, A.heightAt(t.x, t.z) + 7, t.z); beam.material.opacity = .6 + Math.sin(time * 3) * .2; }
}
export const __story = { get S() { return S; }, STEPS, get pts() { return pts; }, setup, storySpot, C, WHO, set(s) { S.step = s; S.got = []; setup(); }, startCase, get hunt() { return hunt; } };
