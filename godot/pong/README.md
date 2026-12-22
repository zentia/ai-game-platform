# Pong with GDScript

A simple Pong game. This demo shows best practices
for game development in Godot, including
[signals](https://docs.godotengine.org/en/latest/getting_started/step_by_step/signals.html).

Language: GDScript

Renderer: Compatibility

Note: There is a C# version available [here](https://github.com/godotengine/godot-demo-projects/tree/master/mono/pong).

Check out this demo on the asset library: https://godotengine.org/asset-library/asset/2728

## How does it work?

The walls, paddle, and ball are all
[`Area2D`](https://docs.godotengine.org/en/latest/classes/class_area2d.html)
nodes. When the ball touches the walls or the paddles,
they emit signals and modify the ball.

## 移植说明

来源：[godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects) 的 `4.3` 分支 `2d/pong`，MIT 许可，许可全文见同目录 `LICENSE.md`（Copyright Godot Engine contributors / Juan Linietsky, Ariel Manzur）。

为适配本仓库的手机 WebView 闭环做了以下改动：

- `project.godot`：`config/features` 改为 `4.3` + `GL Compatibility`，关闭鼠标/触摸互相模拟，`window/stretch/aspect` 改为 `keep`（竖屏时保持 640×400 视口比例，避免 `expand` 把触控坐标撑偏）。
- 新增 `logic/touch.gd` 并挂到根节点：左半屏拖动控制左挡板、右半屏拖动控制右挡板，原键盘/手柄输入保留。
- 新增 `export_presets.cfg`：与 `godot/universe` 一致的 Web 导出预设（`canvas_resize_policy=2`、`touch-action:none`）。
