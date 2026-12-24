# Roguelite · 余烬地牢 — 适配说明

灵感与素材来源：[vorlac/godot-roguelite](https://github.com/vorlac/godot-roguelite)，commit `c4d191a`。
上游代码 MIT-0、美术/音频 CC0（Kenney，见其 `project/assets/art/license`）。

**上游本身无法直接接入本平台**：它是 Godot 4.5 + Forward Plus 的 GDExtension C++ 原型，
主场景根节点 `Main` 由 C++ 注册，`project/bin/` 无编译库、`.gdextension` 只有 Win/Linux/macOS 条目、
没有 `export_presets.cfg`，也没有任何 `.wasm` / `.pck` 产物；设备侧出包链是 4.3 GL Compatibility。
因此这里只用其 **Kenney CC0 俯视精灵**（`art/` 下 5 张、共 7 KB），玩法用 GDScript 重写为一个可玩的垂直切片。

## 实现

- `main.gd` + `main.tscn`：单 Node2D，实体（敌人/子弹/经验球/粒子）用数组保存，`_draw()` 每帧统一绘制；
  固定 1280×720 虚拟坐标系按 `get_viewport_rect()` 等比缩放，自适应手机横竖屏与 WebView 尺寸。
- **输入**：`InputEventScreenTouch/Drag` 左手摇杆、右下「攻击」（按住自动瞄准最近敌人）与「闪避」
  （短暂无敌 + 冷却），桌面鼠标事件与 WASD / J / 空格同样可用；`emulate_mouse_from_touch=false`。
- **玩法**：波次生成（每波 `4 + wave*2`，每 5 波一个精英）、接触伤害、击杀掉经验球、拾取升级
  （攻速/伤害/多重射击/最大生命）、死亡点击重开；HUD 显示血量/波次/击杀/等级/经验与摇杆按钮。
- `export_presets.cfg` 复用 `godot/pong` 的 Web 预设（`canvas_resize_policy=2`、`touch-action:none`、
  head_include 注入样式），`project.godot` 用 4.3 GL Compatibility + `stretch=disabled`。
  `godot-watch.mjs` 自动发现 `project.godot` 并导出、注入自动刷新片段、写 `__build`。
- `meta.json` 声明横屏。
