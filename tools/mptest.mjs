// 多人伺服器測試：node tools/mptest.mjs ws://localhost:8787/ws
const URL = process.argv[2] || 'ws://localhost:8787/ws';
const sleep = ms => new Promise(r => setTimeout(r, ms));
function client(name, room = 'test' + Date.now() % 100000, key) {
  return new Promise(res => {
    const ws = new WebSocket(URL + '?room=' + room); const c = { ws, name, got: [], id: null };
    ws.onopen = () => ws.send(JSON.stringify({ t: 'hi', n: name, lk: { k: 1 }, x: 0, z: 0, k: key }));
    ws.onmessage = ev => { const m = JSON.parse(ev.data); c.got.push(m); if (m.t === 'welcome') { c.id = m.id; res(c); } if (m.t === 'full') { c.full = true; res(c); } };
    ws.onerror = () => res(c);
    c.send = o => ws.send(JSON.stringify(o));
    c.has = (t, f = () => true) => c.got.some(m => m.t === t && f(m));
    c.got.has = c.has;
  });
}
const results = []; const ok = (c, m) => { const l = (c ? 'PASS ' : 'FAIL ') + m; results.push(l); console.log(l); };
const room = 'r' + Date.now() % 100000;
const A = await client('店主阿花', room), B = await client('客人小明', room);
ok(A.id && B.id, '兩人連線 ' + A.id + ' ' + B.id);
await sleep(300);
ok(A.has('join', m => m.n === '客人小明'), 'A 收到 B 加入');
B.send({ t: 'p', x: 5, z: 1, y: 0, r: 1, a: 1 }); await sleep(500);
ok(A.has('s', m => m.p.some(p => p[0] === B.id && p[1] === 5)), '位置同步');
A.send({ t: 'claim', s: 'soba' }); await sleep(300);
ok(B.has('shops', m => m.shops.soba === A.id), '開店廣播');
B.send({ t: 'claim', s: 'soba' }); await sleep(300);
ok(B.has('claimfail'), '同店不能兩個老闆');
B.send({ t: 'order', s: 'soba', oid: 'o1', item: 'kake' }); await sleep(300);
ok(A.has('order', m => m.oid === 'o1' && m.from === B.id && m.n === '客人小明'), '店主收到訂單');
A.send({ t: 'serve', to: B.id, oid: 'o1', item: 'kake', q: 90, s: 'soba' }); await sleep(300);
ok(B.has('served', m => m.oid === 'o1' && m.q === 90), '客人收到餐點');
B.send({ t: 'chat', s: 'うまい！' }); await sleep(300);
ok(A.has('chat', m => m.s === 'うまい！') && B.has('chat', m => m.s === 'うまい！'), '聊天雙方都收到');
B.send({ t: 'emote', e: '😍' }); await sleep(300);
ok(A.has('emote', m => m.e === '😍'), '表情符號');
B.send({ t: 'order', s: 'chaya', oid: 'o2', item: 'sencha' }); await sleep(300);
ok(B.has('nobody', m => m.oid === 'o2'), '沒老闆的店回 nobody');
// 互動、過濾、GM
B.send({ t: 'chat', s: '幹你娘咧' }); await sleep(300);
ok(A.has('chat', m => m.s.includes('＊') && !m.s.includes('幹')), '髒話被過濾');
ok(B.has('sys', m => m.s.includes('警告 1/3')), '第一次警告');
B.send({ t: 'chat', s: '去死' }); B.send({ t: 'chat', s: 'fuck' }); await sleep(400);
ok(B.has('muted', m => m.auto), '累犯三次自動禁言');
B.send({ t: 'chat', s: '你好' }); await sleep(300);
ok(!A.has('chat', m => m.s === '你好'), '禁言中說話不會送出');
A.send({ t: 'act', to: B.id, k: 'gift', v: 10 }); await sleep(300);
ok(B.has('act', m => m.k === 'gift' && m.v === 10), '送錢');
A.send({ t: 'act', to: B.id, k: 'five' }); await sleep(300);
ok(B.has('actfx', m => m.k === 'five' && m.a === A.id), '擊掌廣播');
A.send({ t: 'w', to: B.id, s: '悄悄說' }); await sleep(300);
ok(B.has('w', m => m.s === '悄悄說') && !B.has('chat', m => m.s === '悄悄說'), '悄悄話');
const GMK = process.env.GMK || 'localtestkey123';
const bad = []; for (let i = 0; i < 5; i++) bad.push(await client('猜' + i, room, 'wrong' + i));
const G1 = await client('站長', room, GMK);
ok(G1.has('welcome', m => m.gm === false), '猜錯 5 次後即使密碼正確也鎖住');
bad.forEach(c => c.ws.close());
const room3 = 'g' + Date.now() % 100000;
const GM = await client('站長', room3, GMK), C = await client('路人', room3), D = await client('GM假冒', room3, 'nope');
ok(GM.has('welcome', m => m.gm === true) && C.has('welcome', m => m.gm === false), 'GM 通行證驗證');
ok(D.has('welcome', m => m.gm === false && m.n !== 'GM假冒'), '一般人不能取 GM 開頭的名字');
GM.send({ t: 'chat', s: '/公告 今晚有煙火大會' }); await sleep(300);
ok(C.has('announce', m => m.s === '今晚有煙火大會'), 'GM 公告');
GM.send({ t: 'chat', s: '/時間 0.9' }); await sleep(300);
ok(C.has('time', m => typeof m.off === 'number'), 'GM 改時間');
GM.send({ t: 'chat', s: '/給 路人 500' }); await sleep(300);
ok(C.has('gift', m => m.v === 500), 'GM 發錢');
GM.send({ t: 'chat', s: '/踢 路人' }); await sleep(500);
ok(C.has('kicked'), 'GM 踢人');
C.send({ t: 'chat', s: '/公告 我也想' }); await sleep(200);
GM.ws.close(); D.ws.close();
A.ws.close(); await sleep(500);
ok(B.has('leave', m => m.id === A.id) && B.got.filter(m => m.t === 'shops').pop().shops.soba === undefined, '店主離線→自動收店');
B.ws.close();
// 町火消し（wrangler dev 要加 --var FIRE_TEST:1）
if (process.env.FIRE) {
  const rf = 'f' + Date.now() % 100000, X = await client('阿火', rf), Y = await client('阿水', rf), w = X.got.find(m => m.t === 'welcome');
  const { phase, needOf } = await import('../js/fire.js'); const k = phase(w.now / 1000).k; ok(typeof w.now === 'number', '火消し：welcome 附時鐘'); await sleep(2600);
  X.send({ t: 'fire', k, n: 5 }); X.send({ t: 'fire', k, n: 5 }); Y.send({ t: 'fire', k: k + 1, n: 5 }); Y.send({ t: 'fire', k, n: 9999 }); await sleep(1300);
  const f = Y.got.filter(m => m.t === 'fire').pop(); ok(f && f.d >= 13 && f.d < 14, `火消し：連送、錯場次、灌水都被擋（進度 ${f && f.d}）`); ok(f && f.c === 2 && f.need === needOf(2) && f.who.length <= 2, '火消し：人數與目標');
  Y.send({ t: 'fire', k, c: 1 }); await sleep(300); ok(X.has('fire', m => m.b > 0 && m.bn === '阿水'), '火消し：纏的氣勢通知'); X.send({ t: 'fire', k, n: -5 }); X.send({ t: 'fire', k, n: 'x' });
  const Z = await client('阿晚', rf); ok(Z.has('welcome', m => m.fire && m.fire.d > 13), '火消し：晚進來的人收到進度');
  for (let i = 0; i < 6; i++) { X.send({ t: 'fire', k, n: 8 }); Y.send({ t: 'fire', k, n: 8 }); await sleep(800); } await sleep(1200);
  ok(X.has('fire', m => m.fin === 1) && Y.got.filter(m => m.t === 'fire' && m.fin === 1).length === 1, '火消し：滅火只宣布一次'); [X, Y, Z].forEach(c => c.ws.close());
}
// 80 人上限
const room2 = 'cap' + Date.now() % 100000; const many = [];
for (let i = 0; i < 82; i++) many.push(client('p' + i, room2));
const cs = await Promise.all(many);
const full = cs.filter(c => c.full).length, joined = cs.filter(c => c.id).length;
ok(joined === 80 && full === 2, `上限 80 人（進入 ${joined}、被擋 ${full}）`);
await sleep(800);
const last = cs.find(c => c.id); const sc = last.got.filter(m => m.t === 's').length;
cs.forEach(c => { try { c.ws.close(); } catch (e) {} });
console.log(results.join('\n'));
process.exit(results.some(r => r.startsWith('FAIL')) ? 1 : 0);
