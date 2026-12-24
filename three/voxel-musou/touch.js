/* WorkBuddy 触摸适配：上游 createInput() 只读 window 的 keydown/keyup/pointermove，
 * 没有触屏分支，且视角依赖 pointer lock（手机 WebView 拿不到）。
 * 这里全部用合成事件接到上游输入口：摇杆/动作 → KeyboardEvent，视角 → pointermove。
 * 只在战斗态（#hud 可见且 #menu 隐藏）接管，标题/选人/暂停菜单仍走原生 DOM 点击。
 */
(function () {
  'use strict';
  var canvas = document.getElementById('canvas');
  var MOVE = { KeyW: 1, KeyS: 1, KeyA: 1, KeyD: 1 };

  // input.js 的 locked() 判 document.pointerLockElement === canvas，只有为真才消费
  // pointermove 的 movementX/Y。在本实例上覆盖这个只读访问器，不去真的请求指针锁。
  var lockShadow = false;
  try {
    Object.defineProperty(document, 'pointerLockElement',
      { configurable: true, get: function () { return canvas; } });
    lockShadow = true;
  } catch (e) {}
  var pointerOk = false;
  try {
    var probe = new PointerEvent('pointermove', { movementX: 7, movementY: 3 });
    pointerOk = probe.movementX === 7 && probe.movementY === 3;
  } catch (e) {}

  function key(code, down) {
    dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code: code, bubbles: true }));
  }
  var held = {};
  function setMove(want) {
    for (var c in MOVE) if (want[c] && !held[c]) { held[c] = 1; key(c, true); }
    for (var h in held) if (!want[h]) { delete held[h]; key(h, false); }
  }
  function releaseAll() {
    setMove({});
    for (var a in actionHeld) key(a, false);
    actionHeld = {};
    setYaw('');
    knob.style.display = 'none'; baseEl.style.display = 'none';
  }
  var actionHeld = {}, yawCode = '';

  var root = document.createElement('div');
  root.id = 'vmTouch';
  root.style.cssText = 'position:fixed;inset:0;z-index:40;pointer-events:none;touch-action:none;' +
    'user-select:none;-webkit-user-select:none;font:12px system-ui,sans-serif;color:#f4ead8;display:none';
  root.innerHTML =
    '<button id="vmMove" type="button" style="position:absolute;left:0;top:0;width:50%;height:100%;' +
      'pointer-events:auto;touch-action:none;border:0;padding:0;background:transparent"></button>' +
    '<button id="vmLook" type="button" style="position:absolute;right:0;top:0;width:50%;height:100%;' +
      'pointer-events:auto;touch-action:none;border:0;padding:0;background:transparent"></button>' +
    '<div id="vmBase" style="position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;' +
      'border:2px solid #f2c14e66;border-radius:50%;background:#f2c14e12;display:none"></div>' +
    '<div id="vmKnob" style="position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;' +
      'border:2px solid #f2c14eaa;border-radius:50%;background:#f2c14e33;display:none"></div>' +
    '<div id="vmBtns" style="position:absolute;right:8px;bottom:8px;display:grid;' +
      'grid-template-columns:repeat(4,46px);gap:6px;pointer-events:auto"></div>';
  document.body.appendChild(root);
  var movePad = root.querySelector('#vmMove'), lookPad = root.querySelector('#vmLook');
  var knob = root.querySelector('#vmKnob'), baseEl = root.querySelector('#vmBase');

  var actions = [
    ['KeyJ', '攻'], ['KeyK', '蓄'], ['Space', '跳'], ['KeyL', '闪'],
    ['KeyI', '无双'], ['KeyR', '复位'], ['Escape', '暂停'], ['KeyH', '提示'],
  ];
  (function buildButtons() {
    var box = root.querySelector('#vmBtns');
    for (var i = 0; i < actions.length; i++) {
      (function (code, label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.style.cssText = 'width:46px;height:38px;padding:0;border:1px solid #f2c14e99;' +
          'border-radius:9px;background:#1a120dcc;color:#f4ead8;font:12px system-ui,sans-serif;touch-action:none';
        b.addEventListener('touchstart', function (e) {
          e.preventDefault(); e.stopPropagation();
          actionHeld[code] = true; key(code, true);
        }, { passive: false });
        var up = function (e) {
          e.preventDefault(); e.stopPropagation();
          if (actionHeld[code]) { delete actionHeld[code]; key(code, false); }
        };
        b.addEventListener('touchend', up, { passive: false });
        b.addEventListener('touchcancel', up, { passive: false });
        box.appendChild(b);
      })(actions[i][0], actions[i][1]);
    }
  })();

  function touchById(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].identifier === id) return list[i];
    return null;
  }
  var RAD = 48;
  var moveId = null, ox = 0, oy = 0;
  movePad.addEventListener('touchstart', function (e) {
    if (moveId !== null) return;
    var t = e.changedTouches[0]; if (!t) return;
    e.preventDefault();
    moveId = t.identifier; ox = t.clientX; oy = t.clientY;
    baseEl.style.left = knob.style.left = ox + 'px';
    baseEl.style.top = knob.style.top = oy + 'px';
    baseEl.style.display = knob.style.display = 'block';
  }, { passive: false });
  movePad.addEventListener('touchmove', function (e) {
    var t = touchById(e.touches, moveId); if (!t) return;
    e.preventDefault();
    var dx = t.clientX - ox, dy = t.clientY - oy, l = Math.hypot(dx, dy);
    if (l > RAD) { dx *= RAD / l; dy *= RAD / l; }
    var want = {}, dead = RAD * 0.24;
    if (dy < -dead) want.KeyW = 1; else if (dy > dead) want.KeyS = 1;
    if (dx > dead) want.KeyD = 1; else if (dx < -dead) want.KeyA = 1;
    setMove(want);
    knob.style.left = (ox + dx) + 'px'; knob.style.top = (oy + dy) + 'px';
  }, { passive: false });
  function moveEnd(e) {
    if (moveId === null || !touchById(e.changedTouches, moveId)) return;
    e.preventDefault(); moveId = null; setMove({});
    knob.style.display = baseEl.style.display = 'none';
  }
  movePad.addEventListener('touchend', moveEnd, { passive: false });
  movePad.addEventListener('touchcancel', moveEnd, { passive: false });

  var lookId = null, lx = 0, ly = 0;
  function setYaw(c) {
    if (yawCode === c) return;
    if (yawCode) key(yawCode, false);
    yawCode = c;
    if (c) key(c, true);
  }
  lookPad.addEventListener('touchstart', function (e) {
    if (lookId !== null) return;
    var t = e.changedTouches[0]; if (!t) return;
    e.preventDefault(); lookId = t.identifier; lx = t.clientX; ly = t.clientY;
  }, { passive: false });
  lookPad.addEventListener('touchmove', function (e) {
    var t = touchById(e.touches, lookId); if (!t) return;
    e.preventDefault();
    var dx = t.clientX - lx, dy = t.clientY - ly;
    lx = t.clientX; ly = t.clientY;
    if (lockShadow && pointerOk) {
      dispatchEvent(new PointerEvent('pointermove', {
        bubbles: true, movementX: Math.round(dx * 1.4), movementY: Math.round(dy * 1.4),
      }));
    } else {
      setYaw(dx > 2 ? 'KeyE' : dx < -2 ? 'KeyQ' : '');
    }
  }, { passive: false });
  function lookEnd(e) {
    if (lookId === null || !touchById(e.changedTouches, lookId)) return;
    e.preventDefault(); lookId = null; setYaw('');
  }
  lookPad.addEventListener('touchend', lookEnd, { passive: false });
  lookPad.addEventListener('touchcancel', lookEnd, { passive: false });

  // 战斗中才接管；暂停/标题/选人等界面交给上游原生 UI。
  setInterval(function () {
    var hud = document.getElementById('hud'), menu = document.getElementById('menu');
    var playing = !!(hud && !hud.hidden && menu && menu.hidden);
    root.style.display = playing ? '' : 'none';
    if (!playing) releaseAll();
  }, 300);
})();
