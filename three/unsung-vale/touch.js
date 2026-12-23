/* WorkBuddy 触摸适配：把上游 Input 的 `puppet` 脚本输入口当虚拟手柄用。
 *
 * 上游 src/game/input.js 的 update() 在 this.puppet 存在时直接读
 *   u.move / u.look / u.pressed / u.held，且不要求 pointer lock，
 * 因此无需修改打包后的游戏逻辑，也不用伪造 movementX / 鼠标锁定。
 * look 用 getter，Input 每帧读一次即消费掉累计的拖动量。
 */
(function () {
  'use strict';
  var pendX = 0, pendY = 0;
  var puppet = {
    pressed: new Set(),
    held: new Set(),
    move: { x: 0, y: 0 },
    look: {
      get x() { var v = pendX; pendX = 0; return v; },
      get y() { var v = pendY; pendY = 0; return v; },
    },
  };

  var root = document.createElement('div');
  root.id = 'uvTouch';
  root.style.cssText = 'position:fixed;inset:0;z-index:15;pointer-events:none;' +
    'touch-action:none;user-select:none;-webkit-user-select:none;font:12px system-ui,sans-serif;color:#e7e2d4';
  root.innerHTML =
    '<div id="uvMove" style="position:absolute;left:0;top:0;width:50%;height:100%;pointer-events:auto;touch-action:none"></div>' +
    '<div id="uvLook" style="position:absolute;right:0;top:0;width:50%;height:100%;pointer-events:auto;touch-action:none"></div>' +
    '<div id="uvKnob" style="position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;' +
      'border:1px solid #e7c27d88;border-radius:50%;background:#e7c27d22;display:none"></div>' +
    '<div id="uvBase" style="position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;' +
      'border:1px solid #e7c27d44;border-radius:50%;display:none"></div>' +
    '<div id="uvBtns" style="position:absolute;right:10px;bottom:10px;display:grid;' +
      'grid-template-columns:repeat(4,44px);gap:6px;pointer-events:auto"></div>';
  var mounted = false;
  function mount() { if (!mounted) { mounted = true; document.body.appendChild(root); } }
  document.addEventListener('DOMContentLoaded', mount);
  if (document.body) mount();

  var actions = [
    ['jump', '跳'], ['dodge', '闪'], ['attack', '攻'], ['heavy', '重'],
    ['interact', '交谈'], ['pulse', '共鸣'], ['heal', '回响'], ['sprint', '冲刺'],
    ['map', '地图'], ['journal', '日志'], ['pause', '暂停'], ['photo', '拍照'],
  ];

  function buildButtons() {
    var box = root.querySelector('#uvBtns');
    for (var i = 0; i < actions.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.a = actions[i][0];
      b.textContent = actions[i][1];
      b.style.cssText = 'width:44px;height:36px;padding:0;border:1px solid #e7c27d66;' +
        'border-radius:10px;background:#0b0d10aa;color:#e7e2d4;font:11px system-ui,sans-serif;touch-action:none';
      b.addEventListener('touchstart', function (e) {
        e.preventDefault(); e.stopPropagation();
        puppet.pressed.add(this.dataset.a);
      }, { passive: false });
      // 冲刺是持续状态，按住时进 held
      b.addEventListener('touchend', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (this.dataset.a === 'sprint') puppet.held.delete('sprint');
      }, { passive: false });
      if (actions[i][0] === 'sprint') {
        b.addEventListener('touchstart', function () { puppet.held.add('sprint'); });
      }
      box.appendChild(b);
    }
  }
  if (root.querySelector('#uvBtns')) buildButtons();

  var movePad = root.querySelector('#uvMove'), lookPad = root.querySelector('#uvLook');
  var knob = root.querySelector('#uvKnob'), baseEl = root.querySelector('#uvBase');
  var RAD = 46;

  function touchById(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].identifier === id) return list[i];
    return null;
  }
  function endMove() {
    puppet.move.x = 0; puppet.move.y = 0;
    puppet.held.delete('sprint');
    knob.style.display = 'none'; baseEl.style.display = 'none';
  }

  var moveId = null, ox = 0, oy = 0;
  movePad.addEventListener('touchstart', function (e) {
    if (moveId !== null) return;
    var t = e.changedTouches[0]; if (!t) return;
    e.preventDefault();
    moveId = t.identifier; ox = t.clientX; oy = t.clientY;
    baseEl.style.left = ox + 'px'; baseEl.style.top = oy + 'px'; baseEl.style.display = 'block';
    knob.style.left = ox + 'px'; knob.style.top = oy + 'px'; knob.style.display = 'block';
  }, { passive: false });
  movePad.addEventListener('touchmove', function (e) {
    var t = touchById(e.touches, moveId); if (!t) return;
    e.preventDefault();
    var dx = t.clientX - ox, dy = t.clientY - oy, l = Math.hypot(dx, dy);
    if (l > RAD) { dx *= RAD / l; dy *= RAD / l; l = RAD; }
    puppet.move.x = dx / RAD; puppet.move.y = -dy / RAD;
    if (l > RAD * 0.92) puppet.held.add('sprint'); else puppet.held.delete('sprint');
    knob.style.left = (ox + dx) + 'px'; knob.style.top = (oy + dy) + 'px';
  }, { passive: false });
  function moveEnd(e) {
    if (moveId === null || !e.changedTouches.length) return;
    if (!touchById(e.changedTouches, moveId)) return;
    e.preventDefault(); moveId = null; endMove();
  }
  movePad.addEventListener('touchend', moveEnd, { passive: false });
  movePad.addEventListener('touchcancel', moveEnd, { passive: false });

  var lookId = null, lx = 0, ly = 0;
  lookPad.addEventListener('touchstart', function (e) {
    if (lookId !== null) return;
    var t = e.changedTouches[0]; if (!t) return;
    e.preventDefault(); lookId = t.identifier; lx = t.clientX; ly = t.clientY;
  }, { passive: false });
  lookPad.addEventListener('touchmove', function (e) {
    var t = touchById(e.touches, lookId); if (!t) return;
    e.preventDefault();
    pendX += (t.clientX - lx) * 0.0022;
    pendY += (t.clientY - ly) * 0.0022;
    lx = t.clientX; ly = t.clientY;
  }, { passive: false });
  function lookEnd(e) {
    if (lookId === null || !touchById(e.changedTouches, lookId)) return;
    e.preventDefault(); lookId = null;
  }
  lookPad.addEventListener('touchend', lookEnd, { passive: false });
  lookPad.addEventListener('touchcancel', lookEnd, { passive: false });

  // 只在真正游玩时接管：标题/菜单/过场交给上游 UI 与 director，避免抢走点击。
  setInterval(function () {
    var game = window.__game;
    if (!game || !game.input) return;
    var playing = game.state === 'playing' && !game.cine;
    var want = playing ? puppet : null;
    if (game.input.puppet !== want) game.input.puppet = want;
    root.style.display = playing ? '' : 'none';
    if (!playing) { endMove(); puppet.pressed.clear(); puppet.held.clear(); pendX = pendY = 0; }
  }, 400);
})();
