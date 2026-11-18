// 2026-11-18 劇情審查後的修正契約。不得修改本檔來遷就實作。
// 跑法：node test/audit_contract_test.js（全綠才算完成，失敗會以非 0 結束）
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
global.window = global;
function load(rel) { eval(fs.readFileSync(path.join(root, rel), 'utf8')); }
['js/core.js', 'js/data/lore.js', 'js/data/characters.js', 'js/data/items.js', 'js/data/phenomena.js',
  'js/data/planets.js', 'js/data/endings.js',
  'js/data/story/s0.js', 'js/data/story/s1.js', 'js/data/story/s2.js', 'js/data/story/s3.js',
  'js/data/story/s4.js', 'js/data/story/s5.js', 'js/data/story/s6.js', 'js/data/story/s7.js',
  'js/data/story/s7b.js', 'js/data/story/s8.js',
  'js/engine_a.js', 'js/engine_b.js', 'js/engine_c.js'
].forEach(load);

const N = UM.Nodes, E = UM.Engine;
let fails = 0;
function ok(name, cond, detail) {
  console.log((cond ? 'OK   ' : 'FAIL ') + name + (cond || !detail ? '' : ' — ' + detail));
  if (!cond) fails++;
}
function eachChoice(fn) {
  for (const id in N) {
    const n = N[id];
    (n.choices || []).forEach((c, i) => fn(c, id, i, n));
    if (n.bonus) fn(n.bonus, id, 'bonus', n);
    if (n.auto) fn(n.auto, id, 'auto', n);
  }
}

// ── C1 道具：任何被要求（req／cost）的道具，都至少有一個取得來源 ──
const granted = new Set(UM.DATA.BGS.map(b => b.item));
const addGrant = fx => { if (fx && fx.items) for (const k in fx.items) if (fx.items[k] > 0) granted.add(k); };
for (const id in N) addGrant(N[id].fx);
eachChoice(c => addGrant(c.fx));
const needed = new Map();
eachChoice((c, id, i) => {
  for (const src of [c.req && c.req.items, c.cost && c.cost.items]) if (src) for (const k in src) needed.set(k, id + '[' + i + ']');
  if (c.req && c.req.anyItems) c.req.anyItems.flat().forEach(k => needed.set(k, id + '[' + i + ']'));
});
const noSource = [...needed.keys()].filter(k => !granted.has(k));
ok('C1 被要求的道具都有取得來源', noSource.length === 0, noSource.map(k => k + '（' + needed.get(k) + '）').join('、'));
ok('C1b drone 在序章就拿得到（p03c 跟高志遠那段）', (N.p03c.choices || []).some(c => c.fx && c.fx.items && c.fx.items.drone > 0) || (N.p03c.fx && N.p03c.fx.items && N.p03c.fx.items.drone > 0));

// ── C2 可達性：從 p01（加上系統節點）沿 goto 走得到每個節點；arr_red 是已知的舊節點，允許孤立 ──
const evIds = UM.DATA.EVENTS.map(e => e.id);
const resolve = g => g && g.startsWith('TRAVEL:') ? [UM.DATA.TRAVELS[g.slice(7)].arr] : g === '@next' ? evIds : (N[g] ? [g] : []);
const outs = n => [...(n.choices || []), n.auto, n.bonus].filter(c => c && c.goto).map(c => c.goto);
const seen = new Set();
const stack = ['p01', ...Object.keys(N).filter(k => k.startsWith('sys_'))];
while (stack.length) { const id = stack.pop(); if (seen.has(id) || !N[id]) continue; seen.add(id); for (const g of outs(N[id])) stack.push(...resolve(g)); }
const orphans = Object.keys(N).filter(k => !seen.has(k) && k !== 'arr_red');
ok('C2 除了 arr_red 沒有孤立節點', orphans.length === 0, orphans.join(' '));
ok('C2b bh_singers 的樂譜只發一次（bh_gift 的選項不再直接給 singers_score）', !(N.bh_gift.choices || []).some(c => c.goto !== 'bh_singers' && c.fx && c.fx.items && c.fx.items.singers_score));

// ── C3 支線閉環：樞紐上帶 req.noflags:[F] 的入口，走回同一個樞紐的每一條路都要設好 F ──
const leaks = [];
eachChoice((c, hub, i) => {
  if (i === 'auto' || i === 'bonus' || !c.req || !c.req.noflags) return;
  const start = typeof c.goto === 'string' && c.goto.startsWith('TRAVEL:') ? UM.DATA.TRAVELS[c.goto.slice(7)].arr : c.goto;
  if (!N[start]) return;
  for (const F of c.req.noflags) {
    const setsF = fx => !!(fx && fx.flags && fx.flags[F]);
    const dfs = (id, has, depth, trail) => {
      if (depth > 14) return;
      const n = N[id];
      has = has || setsF(n.fx);
      for (const o of [...(n.choices || []), n.auto, n.bonus]) {
        if (!o || !o.goto) continue;
        const h2 = has || setsF(o.fx);
        if (o.goto === hub) { if (!h2) leaks.push(hub + '[' + i + '] 旗標 ' + F + ' 漏在 ' + trail.concat(id).join('→')); continue; }
        if (N[o.goto] && !trail.includes(o.goto)) dfs(o.goto, h2, depth + 1, trail.concat(id));
      }
    };
    dfs(start, setsF(c.fx), 0, []);
  }
});
ok('C3 可重複入口的每條回程都設完成旗標', leaks.length === 0, '\n      ' + [...new Set(leaks)].join('\n      '));

// ── C4 背景特性：newGame 要把 bg.perk 寫進 flags ──
const badPerk = UM.DATA.BGS.map((b, i) => { E.newGame({ bgIdx: i, gender: 'm', name: 't', job: 'x' }, null); return b.perk && !UM.state.flags[b.perk] ? b.perk : null; }).filter(Boolean);
ok('C4 五個背景的 perk 都進了 flags', badPerk.length === 0, badPerk.join(' '));

// ── C5 燃料：cost.res 要「扣」，不是「加」 ──
E.newGame({ bgIdx: 0, gender: 'm', name: 't', job: 'x' }, null);
UM.state.flags.tech_ntp = 1; UM.state.res.fuel = 50; UM.state.node = 'h_moon';
const hm = N.h_moon.choices.findIndex(c => c.cost && c.cost.res && c.cost.res.fuel === 25);
E.choose(hm);
ok('C5 核熱快航扣 25 燃料（50→25）', UM.state.res.fuel === 25, '實際 ' + UM.state.res.fuel);
E.newGame({ bgIdx: 0, gender: 'm', name: 't', job: 'x' }, null);
UM.state.res.fuel = 3; UM.state.node = 'h_moon';
ok('C5b 燃料不夠時那個選項是灰的', !E.currentChoices().find(o => o.idx === hm).enabled);

// ── C6 寫「消耗燃料 N」的選項，cost.res.fuel 要等於 N，而且 req.res.fuel ≥ N ──
const lies = [];
eachChoice((c, id, i) => {
  const m = ((c.sub || '') + (c.t || '')).match(/消耗燃料\s*(\d+)/);
  if (!m) return;
  const n = +m[1];
  if (!(c.cost && c.cost.res && c.cost.res.fuel === n && c.req && c.req.res && c.req.res.fuel >= n)) lies.push(id + '[' + i + ']');
});
ok('C6 標示消耗燃料的選項都真的要燃料、真的扣', lies.length === 0, lies.join(' '));

// ── C7 time_loop 一週目要拿得到：墨淵直覺門檻不得高於 Lv4 ──
ok('C7 bh_beacon 直覺選項 minLevel ≤ 4', !N.bh_beacon.bonus.minLevel || N.bh_beacon.bonus.minLevel <= 4);

// ── C8 engine_test：任何 FAIL 要以非 0 結束，而且一週目覆蓋全部 15 個結局 ──
let out = '', code = 0;
try { out = execFileSync('node', [path.join(root, 'test/engine_test.js')], { encoding: 'utf8' }); }
catch (e) { out = (e.stdout || '') + (e.stderr || ''); code = e.status; }
const keys = UM.DATA.ENDINGS.map(e => e.key);
const okKeys = new Set([...out.matchAll(/^OK\s+(\S+)/gm)].map(m => m[1]));
const missing = keys.filter(k => !okKeys.has(k));
ok('C8 engine_test 全綠（結束碼 0、沒有 FAIL）', code === 0 && !/FAIL/.test(out), '結束碼 ' + code);
ok('C8b engine_test 驗到全部 ' + keys.length + ' 個結局', missing.length === 0, '缺 ' + missing.join(' '));
const et = fs.readFileSync(path.join(root, 'test/engine_test.js'), 'utf8');
ok('C8c engine_test 只跑一週目（每個 newGame 的 carry 都是 null）', (et.match(/newGame\(/g) || []).length === (et.match(/newGame\(\{[^}]*\},\s*null\)/g) || []).length);

console.log(fails ? `\n${fails} 項失敗` : '\n契約全部通過');
process.exit(fails ? 1 : 0);
