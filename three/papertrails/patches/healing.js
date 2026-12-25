// 纸境漫游 · 治愈手记 —— WorkBuddy 适配层新增的「纸人对话 + 小差事」。
// 由 scripts/stage-papertrails.mjs 复制进上游 src/game/healing.js 后随 Vite 一起打包。
//
// 设计：没有失败、倒计时和数值奖励。走近纸人听一段心事，接一件顺路能办的小事，
// 办完回去说句话，纸人的心事就散了。差事状态按世界 seed 存 localStorage。
import * as THREE from 'three';
import { TILE_SIZE } from '../core/config.js';

const TALK_RADIUS = 1.8;   // 世界单位：走近才能说话
const MAX_NEAR = 3;        // 同时显示的纸签数量
const DENSITY = 16;        // 每 100 个格子里约 16 个有纸人
const SAVE_KEY = 'papertrails:healing:v1:';

// 差事都落在上游已有的进度系统上，不改动上游玩法。
const TASKS = {
  lantern:   { label: '点亮 1 盏路灯',  need: 1, count: (p) => p.lanternCount(),       hint: '走近路灯，灯自己就会亮' },
  leaf:      { label: '拾起 1 片压叶',  need: 1, count: (p) => p.scrapCount('leaf'),      hint: '草地上散着小小的纸片' },
  star:      { label: '拾起 1 颗纸星',  need: 1, count: (p) => p.scrapCount('star'),      hint: '夜里，纸星会浮出来（按 N 切到夜晚）' },
  petal:     { label: '拾起 1 片落花',  need: 1, count: (p) => p.scrapCount('petal'),     hint: '花树下的落花也是纸做的' },
  shell:     { label: '拾起 1 枚贝壳',  need: 1, count: (p) => p.scrapCount('shell'),     hint: '沙地上藏着化石贝壳' },
  feather:   { label: '拾起 1 根羽毛',  need: 1, count: (p) => p.scrapCount('feather'),   hint: '松林里落着猫头鹰的羽毛' },
  snowflake: { label: '拾起 1 片雪花',  need: 1, count: (p) => p.scrapCount('snowflake'), hint: '雪地上落着纸雪花' },
  walk:      { label: '走过 3 个新地方', need: 3, count: (p) => p.cellCount(),            hint: '不必赶路，慢慢走就好' },
};

// 纸人：心事 → 差事 → 被听见 → 治愈。biomes 决定他会出现在哪种纸片地貌。
const FOLK = [
  {
    name: '阿禾', title: '提灯的人', biomes: null, task: 'lantern',
    hello: ['这盏灯，我点了很久也没亮。', '天一黑，话就都堵在嗓子里了。'],
    ask: '你能替我点亮一盏路灯吗？不急，我等你。',
    accept: ['好。那我就在这儿，慢慢等光。'],
    ready: ['你带来的光，我看见啦。', '原来夜，也可以这么软。'],
    healed: '阿禾把灯提起来，说：慢一点走，也没关系。',
  },
  {
    name: '小满', title: '拾叶的孩子', biomes: ['heartland'], task: 'leaf',
    hello: ['我攒了一整个秋天的叶子，今天却弄丢了一片。', '找不回来的东西，是不是就不算我的了？'],
    ask: '要是路上看见一片压叶，替我带回来好吗？',
    accept: ['嗯！我不走远，就在这儿数云。'],
    ready: ['就是它，边角还卷着呢。', '原来丢掉的东西，也会被好好送回来。'],
    healed: '小满把叶子夹进书里，忽然觉得秋天还很长。',
  },
  {
    name: '阿雪', title: '数星星的人', biomes: null, task: 'star',
    hello: ['白天我总在数，晚上反而数不清了。', '听说纸做的星星，只在夜里浮起来。'],
    ask: '如果捡到一颗纸星，能让我看一眼吗？',
    accept: ['那我就等一个没有云的晚上。'],
    ready: ['它真的会发光……', '我一直以为，亮的东西都离我很远。'],
    healed: '阿雪把星星放在掌心，说：原来愿望可以这么轻。',
  },
  {
    name: '老邮差', title: '迷路的人', biomes: null, task: 'walk',
    hello: ['信送完了，我却忘了回去的路。', '这些年，我总在替别人赶路。'],
    ask: '替我往前走几步看看，好吗？我在这儿歇一会儿。',
    accept: ['好。风往哪边吹，你就往哪边走。'],
    ready: ['你走过的地方，我都听你说了一遍。', '路原来不是用来赶的。'],
    healed: '老邮差放下空邮包，第一次为自己散了会儿步。',
  },
  {
    name: '阿棠', title: '等花的人', biomes: ['blossom'], task: 'petal',
    hello: ['花开了整整一树，我却不敢走近。', '怕看清楚了，就该谢了。'],
    ask: '替我捡一片落花吧，就一片。',
    accept: ['我在这儿等着，不着急的。'],
    ready: ['它还香着呢。', '原来落下来的，也还是花。'],
    healed: '阿棠把花瓣别在衣襟上，往花树下走了一步。',
  },
  {
    name: '老舟', title: '听海的人', biomes: ['desert'], task: 'shell',
    hello: ['这片沙地以前是海，我一直没敢告诉别人。', '怕说出来，连这点声音也没了。'],
    ask: '捡一枚贝壳给我吧，我想再听一次。',
    accept: ['好，我闭上眼睛等着。'],
    ready: ['……你听，里面还有风。', '这么多年，海原来没走远。'],
    healed: '老舟把贝壳贴在耳边，笑了很久。',
  },
  {
    name: '松先生', title: '守林的人', biomes: ['pinewood'], task: 'feather',
    hello: ['林子太静了，静得我常以为自己也不在了。', '猫头鹰倒是每晚都来。'],
    ask: '要是看见它落下的羽毛，替我收着好吗？',
    accept: ['嗯，我继续守着，等你的消息。'],
    ready: ['轻得像没来过，可它确实来过。', '我也一样吧。'],
    healed: '松先生把羽毛插在帽檐上，林子忽然有了声音。',
  },
  {
    name: '冬婆婆', title: '怕冷的人', biomes: ['snow'], task: 'snowflake',
    hello: ['雪下得越厚，我越不敢出门。', '手一冷，就想把话也收回去了。'],
    ask: '替我捡一片纸雪花吧，我想看看它是不是也怕冷。',
    accept: ['慢些走，路滑。'],
    ready: ['它一点也不冷呢。', '是纸，也是有人替我接住的冬天。'],
    healed: '冬婆婆把雪花摆在窗台上，屋子里亮了一点。',
  },
];

function hash(a, b, c) {
  let h = Math.imul(a | 0, 0x9e3779b1) ^ Math.imul(b | 0, 0x85ebca6b) ^ Math.imul(c | 0, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return (h ^ (h >>> 16)) >>> 0;
}
const keyOf = (cx, cz) => cx + ',' + cz;

const CSS = `
#heal-ui{position:fixed;inset:0;z-index:30;pointer-events:none;color:#3b2a1c;
  font:400 16px/1.65 Georgia,"Songti SC","Noto Serif CJK SC",serif;
  -webkit-user-select:none;user-select:none}
#heal-ui button{font:inherit;cursor:pointer;touch-action:manipulation}
.heal-btn{border:1px solid #7a5c3e80;background:#fff4df;color:#4a3320;border-radius:999px;
  padding:9px 18px;box-shadow:0 3px 0 #7a5c3e33,0 8px 20px #1c130d33}
.heal-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #7a5c3e33}
#heal-journal{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;
  pointer-events:auto;padding:9px 16px;background:#fff4dfee;border:1px solid #7a5c3e80;
  border-radius:999px;box-shadow:0 4px 16px #1c130d40;min-height:44px}
#heal-journal b{color:#a0522d;font-weight:600}
#heal-mark{position:absolute;pointer-events:none;width:100%;height:100%}
.heal-tag{position:absolute;pointer-events:auto;transform:translate(-50%,-100%);
  display:flex;flex-direction:column;align-items:center;gap:3px;
  background:none;border:0;padding:0;color:#3b2a1c;min-width:56px}
.heal-tag .paper{background:#fff4df;border:1px solid #7a5c3e99;border-radius:6px 6px 3px 3px;
  padding:6px 10px;box-shadow:0 3px 0 #7a5c3e33,0 8px 18px #1c130d55;
  font-size:15px;white-space:nowrap;letter-spacing:.03em}
.heal-tag .paper small{display:block;font-size:11px;opacity:.68;letter-spacing:.06em}
.heal-tag .pin{width:6px;height:14px;background:#7a5c3e88;border-radius:0 0 3px 3px}
.heal-tag.near .paper{background:#fff9ec;border-color:#a0522d;box-shadow:0 3px 0 #a0522d33,0 0 22px #ffd9a0aa}
.heal-tag.ready .paper{animation:heal-pulse 1.8s ease-in-out infinite}
.heal-tag.done .paper{background:#f5e7c8;opacity:.75}
@keyframes heal-pulse{0%,100%{box-shadow:0 3px 0 #a0522d33,0 0 12px #ffcf8a88}50%{box-shadow:0 3px 0 #a0522d33,0 0 30px #ffcf8aee}}
#heal-box{position:absolute;left:50%;bottom:max(18px,env(safe-area-inset-bottom));
  transform:translateX(-50%);width:min(660px,calc(100vw - 28px));pointer-events:auto;
  background:#fff4df;border:1px solid #7a5c3e99;border-radius:14px;
  box-shadow:0 6px 0 #7a5c3e33,0 18px 44px #1c130d88;padding:16px 18px 14px;display:none}
#heal-box.on{display:block}
#heal-name{font-size:13px;letter-spacing:.14em;color:#a0522d;margin-bottom:8px}
#heal-line{font-size:17px;min-height:3.3em;white-space:pre-wrap}
#heal-actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:10px}
#heal-actions .heal-btn{font-size:15px}
#heal-journal-panel{position:absolute;top:max(64px,calc(env(safe-area-inset-top) + 58px));right:14px;
  width:min(340px,calc(100vw - 28px));max-height:60vh;overflow:auto;pointer-events:auto;
  background:#fff4df;border:1px solid #7a5c3e99;border-radius:14px;
  box-shadow:0 6px 0 #7a5c3e33,0 18px 44px #1c130d88;padding:14px 16px;display:none}
#heal-journal-panel.on{display:block}
#heal-journal-panel h2{font-size:16px;font-weight:600;margin:0 0 4px;letter-spacing:.08em}
#heal-journal-panel .sum{font-size:13px;color:#8a6b4c;margin-bottom:10px}
.heal-item{border-top:1px dashed #7a5c3e55;padding:9px 0 7px;font-size:14px}
.heal-item b{color:#a0522d;font-weight:600}
.heal-item .q{font-size:13px;color:#6b533c;margin-top:2px}
.heal-item .st{font-size:12px;color:#9a7a58;margin-top:2px}
#heal-toast{position:absolute;left:50%;top:max(72px,calc(env(safe-area-inset-top) + 64px));
  transform:translateX(-50%);background:#fff4dfee;border:1px solid #7a5c3e80;
  border-radius:999px;padding:8px 16px;font-size:14px;box-shadow:0 8px 22px #1c130d55;
  opacity:0;transition:opacity .5s;white-space:nowrap;max-width:calc(100vw - 28px);overflow:hidden;text-overflow:ellipsis}
#heal-toast.on{opacity:1}
`;

export function createHealing(ctx) {
  const { world, traveller, follow, controls, progress, seed } = ctx;
  const SAVE = SAVE_KEY + seed;
  let save = { accepted: {}, done: {} };
  try {
    const raw = localStorage.getItem(SAVE);
    if (raw) {
      const o = JSON.parse(raw);
      if (o && typeof o === 'object') {
        if (o.accepted && typeof o.accepted === 'object') save.accepted = o.accepted;
        if (o.done && typeof o.done === 'object') save.done = o.done;
      }
    }
  } catch { /* 存储被禁用时仍可玩，只是不留存档 */ }
  function persist() {
    try { localStorage.setItem(SAVE, JSON.stringify(save)); } catch { /* quota / private mode */ }
  }

  // ---- DOM ----------------------------------------------------------------------------------------
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const ui = document.createElement('div');
  ui.id = 'heal-ui';
  ui.innerHTML = '<div id="heal-mark"></div>'
    + '<button id="heal-journal">✎ 手记 <b>0</b></button>'
    + '<div id="heal-journal-panel"></div>'
    + '<div id="heal-box"><div id="heal-name"></div><div id="heal-line"></div><div id="heal-actions"></div></div>'
    + '<div id="heal-toast"></div>';
  document.body.appendChild(ui);
  const markLayer = ui.querySelector('#heal-mark');
  const journalBtn = ui.querySelector('#heal-journal');
  const journal = ui.querySelector('#heal-journal-panel');
  const box = ui.querySelector('#heal-box');
  const nameEl = ui.querySelector('#heal-name');
  const lineEl = ui.querySelector('#heal-line');
  const actions = ui.querySelector('#heal-actions');
  const toastEl = ui.querySelector('#heal-toast');
  let toastAt = -1e9;

  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('on');
    toastAt = performance.now();
  }
  function button(label, fn, primary) {
    const b = document.createElement('button');
    b.className = 'heal-btn' + (primary ? ' primary' : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    if (primary) b.style.cssText = 'background:#a0522d;color:#fff4df;border-color:#a0522d';
    return b;
  }

  // ---- 纸人的确定性分布 ---------------------------------------------------------------------------
  const near = [];          // 当前显示的纸签 { key, folk, x, z, el }
  const tags = new Map();   // key -> DOM
  const v = new THREE.Vector3();

  function folkAt(cx, cz) {
    const h = hash(seed, cx, cz);
    // 起点固定住一位「老邮差」：第一眼就能对话，第一件差事是随便走走，谁都办得到。
    if (cx === 0 && cz === 0) return FOLK[3];
    if (h % 100 >= DENSITY) return null;
    const biome = world.biomeAt(cx * TILE_SIZE, cz * TILE_SIZE);
    const pool = FOLK.filter((f) => !f.biomes || f.biomes.includes(biome));
    return pool.length ? pool[h % pool.length] : null;
  }
  function spotAt(cx, cz, h) {
    // 纸人站在格子中心附近的空地上；被房子/树占了就退到格子中心。
    const ox = ((h >>> 8) % 100 / 100 - 0.5) * TILE_SIZE * 0.5;
    const oz = ((h >>> 16) % 100 / 100 - 0.5) * TILE_SIZE * 0.5;
    const bx = cx * TILE_SIZE, bz = cz * TILE_SIZE;
    for (const [x, z] of [[bx + ox, bz + oz], [bx, bz], [bx + 0.3, bz], [bx, bz + 0.3]]) {
      if (world.isWalkable(x, z)) return { x, y: world.heightAt(x, z) + 0.55, z };
    }
    return null;
  }
  function collectNear() {
    near.length = 0;
    const p = traveller.position;
    const cells = new Set();
    for (const t of world.activeTiles()) {
      if (!t.shown) continue;
      cells.add(keyOf(t.cx, t.cz));
    }
    // 也考虑脚下这一格与起点：起点的瓦片可能还没被标记为 shown。
    cells.add(keyOf(Math.round(p.x / TILE_SIZE), Math.round(p.z / TILE_SIZE)));
    cells.add('0,0');
    const list = [];
    for (const k of cells) {
      const i = k.indexOf(',');
      const cx = +k.slice(0, i), cz = +k.slice(i + 1);
      const h = hash(seed, cx, cz);
      const folk = folkAt(cx, cz);
      if (!folk) continue;
      const spot = spotAt(cx, cz, h);
      if (!spot) continue;
      list.push({ key: k, folk, ...spot, d: Math.hypot(spot.x - p.x, spot.z - p.z) });
    }
    list.sort((a, b) => a.d - b.d);
    for (const n of list) {
      if (near.length >= MAX_NEAR) break;
      if (n.d > TILE_SIZE * 3.2) break;
      near.push(n);
    }
  }

  let refresh = 0;
  function updateMarks(dt) {
    refresh -= dt;
    if (refresh <= 0) { refresh = 0.35; collectNear(); }
    const seen = new Set();
    for (const n of near) {
      seen.add(n.key);
      v.set(n.x, n.y, n.z).project(follow.camera);
      let el = tags.get(n.key);
      if (!el) {
        el = document.createElement('button');
        el.className = 'heal-tag';
        el.innerHTML = '<span class="paper"></span><span class="pin"></span>';
        el.addEventListener('click', () => tapFolk(n.key));
        markLayer.appendChild(el);
        tags.set(n.key, el);
      }
      const paper = el.firstChild;
      const done = !!save.done[n.key];
      const acc = save.accepted[n.key];
      const ready = !!acc && acc.ready;
      const d = Math.hypot(n.x - traveller.position.x, n.z - traveller.position.z);
      const label = done ? '✓ ' + n.folk.name : (ready ? '♡ ' + n.folk.name : n.folk.name);
      if (paper.dataset.label !== label) {
        paper.dataset.label = label;
        paper.textContent = label;
        const small = document.createElement('small');
        small.textContent = n.folk.title;
        paper.appendChild(small);
      }
      el.className = 'heal-tag' + (d <= TALK_RADIUS ? ' near' : '') + (ready ? ' ready' : '') + (done ? ' done' : '');
      if (v.z > 1 || v.z < -1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) {
        el.style.display = 'none';
      } else {
        el.style.display = '';
        el.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
        el.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight) + 'px';
      }
    }
    for (const [k, el] of tags) {
      if (!seen.has(k)) { el.remove(); tags.delete(k); }
    }
  }

  // ---- 差事状态 -----------------------------------------------------------------------------------
  function taskOf(folk) { return TASKS[folk.task]; }
  function checkQuests() {
    let changed = false;
    for (const k in save.accepted) {
      const a = save.accepted[k];
      if (a.ready) continue;
      const folk = FOLK[a.folk];
      if (!folk) continue;
      const t = taskOf(folk);
      if (t.count(progress) - a.start >= t.need) {
        a.ready = true;
        changed = true;
        toast('差事办好了 · 回去找' + folk.name + '吧');
      }
    }
    if (changed) { persist(); renderJournal(); }
  }

  // ---- 对话 ---------------------------------------------------------------------------------------
  let talk = null; // { key, folk, lines, i, after }
  function closeTalk() { talk = null; box.classList.remove('on'); actions.replaceChildren(); }
  function showLine() {
    nameEl.textContent = talk.folk.name + ' · ' + talk.folk.title;
    lineEl.textContent = talk.lines[talk.i] || '';
    actions.replaceChildren();
    if (talk.i < talk.lines.length - 1) {
      actions.appendChild(button('继续', () => { talk.i++; showLine(); }, true));
    } else if (talk.after) {
      talk.after();
    } else {
      actions.appendChild(button('合上', closeTalk));
    }
  }
  function openTalk(lines, folk, key, after) {
    talk = { lines, folk, key, i: 0, after };
    box.classList.add('on');
    showLine();
  }
  function acceptQuest(key, folk) {
    save.accepted[key] = { folk: FOLK.indexOf(folk), start: taskOf(folk).count(progress), ready: false };
    persist();
    renderJournal();
    openTalk(folk.accept, folk, key, () => {
      actions.appendChild(button('我去走走', closeTalk));
    });
    toast('接下了 ' + folk.name + ' 的小差事 · ' + taskOf(folk).label);
  }
  function heal(key, folk) {
    save.done[key] = { folk: FOLK.indexOf(folk) };
    delete save.accepted[key];
    persist();
    renderJournal();
    openTalk(folk.ready, folk, key, () => {
      openTalk([folk.healed, '「谢谢你，肯为我停一停。」'], folk, key, () => {
        actions.appendChild(button('继续漫游', closeTalk));
      });
      toast('✿ ' + folk.name + '被暖到了 · 已治愈 ' + Object.keys(save.done).length + ' 位纸人');
    });
  }
  function tapFolk(key) {
    const n = near.find((q) => q.key === key);
    if (!n) return;
    const d = Math.hypot(n.x - traveller.position.x, n.z - traveller.position.z);
    if (d > TALK_RADIUS) {
      if (controls.setTarget) controls.setTarget(n.x, n.z);
      toast('正在走向' + n.folk.name + '…');
      return;
    }
    const done = save.done[key];
    const acc = save.accepted[key];
    if (done) {
      openTalk(['「今天也慢慢走呀。」', n.folk.healed], n.folk, key, null);
    } else if (acc && acc.ready) {
      heal(key, n.folk);
    } else if (acc) {
      const t = taskOf(n.folk);
      const got = Math.max(0, t.count(progress) - acc.start);
      openTalk(['「' + t.label + '，不急的。」', t.hint + '（' + Math.min(got, t.need) + '/' + t.need + '）'],
        n.folk, key, () => actions.appendChild(button('我去走走', closeTalk)));
    } else {
      openTalk(n.folk.hello.concat([n.folk.ask]), n.folk, key, () => {
        actions.appendChild(button('再逛逛', closeTalk));
        actions.appendChild(button('接下这件小事', () => acceptQuest(key, n.folk), true));
      });
    }
  }

  // ---- 手记 ---------------------------------------------------------------------------------------
  function renderJournal() {
    const doneN = Object.keys(save.done).length;
    journalBtn.innerHTML = '✎ 手记 <b>' + doneN + '</b>';
    const parts = ['<h2>治愈手记</h2>',
      '<div class="sum">已治愈 ' + doneN + ' 位纸人 · 走近纸签就能说话</div>'];
    const active = Object.keys(save.accepted);
    if (!active.length && !doneN) parts.push('<div class="q">还没遇见谁。慢慢走，路会自己出现。</div>');
    for (const k of active) {
      const a = save.accepted[k];
      const f = FOLK[a.folk];
      if (!f) continue;
      const t = taskOf(f);
      const got = Math.max(0, Math.min(t.need, t.count(progress) - a.start));
      parts.push('<div class="heal-item"><b>' + f.name + '</b> · ' + f.title
        + '<div class="q">' + t.label + '</div><div class="st">'
        + (a.ready ? '办好了，回去说一声吧' : got + '/' + t.need + ' · ' + t.hint) + '</div></div>');
    }
    for (const k in save.done) {
      const f = FOLK[save.done[k].folk];
      if (f) parts.push('<div class="heal-item"><b>✓ ' + f.name + '</b>'
        + '<div class="q">' + f.healed + '</div></div>');
    }
    journal.innerHTML = parts.join('');
  }
  journalBtn.addEventListener('click', () => journal.classList.toggle('on'));

  renderJournal();
  setTimeout(() => toast('纸境漫游 · 走近纸签，听他们说说心事'), 2200);

  return {
    get open() { return box.classList.contains('on') || journal.classList.contains('on'); },
    update(dt) { checkQuests(); updateMarks(dt); if (toastAt > 0 && performance.now() - toastAt > 3200) { toastEl.classList.remove('on'); toastAt = -1e9; } },
    settle() {},
    dispose() { ui.remove(); style.remove(); },
  };
}
