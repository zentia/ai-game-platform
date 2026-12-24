/* WorkBuddy 触屏适配：上游 Teralite 是 Godot 3.6 键鼠俯视动作游戏，
 * 只认 Input 的 move_* / dash / primary_action 与鼠标位置；Godot 3 的 Web 导出
 * 把触摸转成 InputEventScreenTouch，游戏本身并不消费。这里在 Godot 引擎 JS
 * 监听的 canvas 上派发合成 KeyboardEvent / MouseEvent，驱动原有输入逻辑。 */
(function () {
  'use strict';
  var canvas = document.getElementById('canvas');
  if (!canvas) return;

  function key(code, k, down) {
    canvas.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup',
      { code: code, key: k, bubbles: true, cancelable: true }));
  }
  function mouse(type, x, y, button) {
    canvas.dispatchEvent(new MouseEvent(type, {
      clientX: x, clientY: y, button: button || 0,
      buttons: type === 'mouseup' ? 0 : 1, bubbles: true, cancelable: true
    }));
  }
  function report(d) {
    d.p = location.pathname;
    fetch('/__diag?d=' + encodeURIComponent(JSON.stringify(d)), { cache: 'no-store' }).catch(function () {});
  }
  addEventListener('error', function (e) { report({ js: e.message, src: e.filename, line: e.lineno }); });
  addEventListener('unhandledrejection', function (e) {
    report({ rejection: String((e.reason && e.reason.message) || e.reason) });
  });

  var css = document.createElement('style');
  css.textContent = '#wbTouch{position:fixed;inset:0;pointer-events:none;z-index:20;touch-action:none}' +
    '#wbTouch .wb{position:absolute;pointer-events:auto;touch-action:none;user-select:none;' +
    'display:flex;align-items:center;justify-content:center;border-radius:50%;' +
    'color:#fff;font:600 15px system-ui,sans-serif;box-sizing:border-box}' +
    '#wbJoy{left:5%;bottom:8%;width:130px;height:130px;border:2px solid #7f9bd855;background:#7f9bd812}' +
    '#wbKnob{position:absolute;width:56px;height:56px;border-radius:50%;background:#7f9bd866;' +
    'left:37px;top:37px;pointer-events:none}' +
    '#wbAtk{right:6%;bottom:9%;width:96px;height:96px;background:#e0525266;border:2px solid #e05252}' +
    '#wbDash{right:16%;bottom:26%;width:74px;height:74px;background:#3f8fdc55;border:2px solid #3f8fdc}' +
    '#wbUse{right:23%;bottom:8%;width:68px;height:68px;background:#54b88155;border:2px solid #54b881}' +
    '#wbPause{right:3%;top:7%;width:56px;height:56px;background:#ffffff22;border:2px solid #ffffff55}' +
    '#wbPrev{left:22%;bottom:4%;width:60px;height:60px;background:#ffffff18;border:2px solid #ffffff44}' +
    '#wbNext{left:31%;bottom:4%;width:60px;height:60px;background:#ffffff18;border:2px solid #ffffff44}';
  document.head.appendChild(css);

  var ui = document.createElement('div');
  ui.id = 'wbTouch';
  ui.innerHTML = '<div class="wb" id="wbJoy"><div id="wbKnob"></div></div>' +
    '<div class="wb" id="wbAtk">ATK</div><div class="wb" id="wbDash">DASH</div>' +
    '<div class="wb" id="wbUse">USE</div><div class="wb" id="wbPause">II</div>' +
    '<div class="wb" id="wbPrev">&lt;</div><div class="wb" id="wbNext">&gt;</div>';
  document.body.appendChild(ui);
  var joy = document.getElementById('wbJoy'), knob = document.getElementById('wbKnob');
  var R = 55, aim = { x: innerWidth * 0.7, y: innerHeight * 0.5 };
  var held = {}, joyId = null, atkId = null, base = { x: 0, y: 0 };

  function setMove(dx, dy) {
    var want = {
      KeyW: dy < -R * 0.3, KeyS: dy > R * 0.3,
      KeyA: dx < -R * 0.3, KeyD: dx > R * 0.3
    };
    var names = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd' };
    Object.keys(want).forEach(function (c) {
      if (want[c] !== !!held[c]) { key(c, names[c], want[c]); held[c] = want[c]; }
    });
    knob.style.transform = 'translate(' + Math.max(-R, Math.min(R, dx)) * 0.6 + 'px,' +
      Math.max(-R, Math.min(R, dy)) * 0.6 + 'px)';
  }
  function tapKey(id, code, k) {
    var el = document.getElementById(id);
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault(); el.setPointerCapture(e.pointerId); key(code, k, true);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
      el.addEventListener(t, function (e) { e.preventDefault(); key(code, k, false); });
    });
  }
  tapKey('wbDash', 'Space', ' ');
  tapKey('wbUse', 'KeyE', 'e');
  tapKey('wbPause', 'Escape', 'Escape');
  tapKey('wbPrev', 'KeyA', 'a');
  tapKey('wbNext', 'KeyD', 'd');

  joy.addEventListener('pointerdown', function (e) {
    e.preventDefault(); joyId = e.pointerId; joy.setPointerCapture(e.pointerId);
    var r = joy.getBoundingClientRect(); base = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setMove(e.clientX - base.x, e.clientY - base.y);
  });
  joy.addEventListener('pointermove', function (e) {
    if (e.pointerId !== joyId) return;
    e.preventDefault(); setMove(e.clientX - base.x, e.clientY - base.y);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
    joy.addEventListener(t, function (e) {
      if (e.pointerId !== joyId) return;
      joyId = null; setMove(0, 0);
    });
  });

  var atk = document.getElementById('wbAtk');
  atk.addEventListener('pointerdown', function (e) {
    e.preventDefault(); atkId = e.pointerId; atk.setPointerCapture(e.pointerId);
    mouse('mousemove', aim.x, aim.y); mouse('mousedown', aim.x, aim.y, 0);
  });
  atk.addEventListener('pointermove', function (e) {
    if (e.pointerId !== atkId) return;
    e.preventDefault(); aim = { x: e.clientX, y: e.clientY };
    mouse('mousemove', aim.x, aim.y);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
    atk.addEventListener(t, function (e) {
      if (e.pointerId !== atkId) return;
      mouse('mouseup', aim.x, aim.y, 0); atkId = null;
    });
  });
  // 右半屏拖动视角 = 鼠标瞄准位置；不拦截左半屏（摇杆自己处理）。
  canvas.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'touch' || e.clientX < innerWidth * 0.45) return;
    aim = { x: e.clientX, y: e.clientY };
    mouse('mousemove', aim.x, aim.y);
  }, { passive: true });
  // 菜单是 Godot Control 按钮（focus + mouse click），触摸穿透到 canvas 时补一次
  // 合成点击；Godot 3 自己只会把触摸转成 InputEventScreenTouch，UI 不消费。
  canvas.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch') return;
    aim = { x: e.clientX, y: e.clientY };
    mouse('mousemove', aim.x, aim.y);
    mouse('mousedown', aim.x, aim.y, 0);
  }, { passive: true });
  canvas.addEventListener('pointerup', function (e) {
    if (e.pointerType !== 'touch') return;
    mouse('mouseup', e.clientX, e.clientY, 0);
  }, { passive: true });
})();
