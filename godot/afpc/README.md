An advanced and complete state machine first person controller asset, made in Godot 4.

![Asset logo](https://raw.githubusercontent.com/Jeh3no/Godot-Advanced-State-Machine-First-Person-Controller/refs/heads/main/addons/JehenoAdvancedFirstPersonController/Arts/StoreImages/logo.png)


# General

This asset provides a fully commented, finite state machine based first-person controller with a modular camera system and a debug properties HUD. It is 100% written in GDScript and follows GDScript conventions. My main goal with this project is to provide an easy + complete way to manage and modify a controller for first person games.

A test map is included to demonstrate the controller's capabilities, featuring interactive structures such as slopes, spheres, jump pads (vertical and directional), gravity zones, conveyor zones, and slippery zones.

The controller uses a finite state machine architecture where each state has its own script, making it straightforward to add, remove, or modify behaviors. All movement parameters, camera settings, and keybindings are exposed as export variables in the inspector for easy customization.


# Compatibility

- **Godot 4.4 - 4.7**: Fully supported.
- **Godot 4.0 - 4.3**: Should work, but you will need to delete the `.uid` files.


# Features

**Movement**
- Finite state machine based controller
- Smooth acceleration and deceleration
- Slope and hill traversal
- Walking
- Crouching (continuous hold or toggle)
- Running (continuous hold or toggle)
- Jumping (configurable multi-jump)
- Jump buffering
- Coyote time
- Air control (customizable via curves)
- Bunny hopping (with optional auto bunny hop)
- Dashing (configurable multi-dash with cooldown)
- Sliding (on flat surfaces and slopes)
- Flying
- Wall running
- Wall jumping

**Camera**
- Per-state FOV transitions
- Forward and side tilt
- Head bob
- Zoom
- Configurable mouse sensitivity

**UI**
- Crosshair/reticle
- Debug properties HUD
- Input action checker

## Showcase videos

- The video showcasing the latest update: https://www.youtube.com/watch?v=MHr0td5G64M
- The video showcasing the previous major update: https://www.youtube.com/watch?v=4PkR2Z1oxG8


# Installation / Quickstart

## Step 1: Add the asset to your project

Download or clone this repository and copy the `addons/` folder into your Godot project's root directory.

## Step 2(optional): Set up input actions

The controller requires **12 input actions** to be defined in your project's Input Map. If they are not binded, the default keybindings will be used. Go to **Project > Project Settings > Input Map** and create each of the following actions, then bind them to your preferred keys/buttons.

By default, the key actions are defined as "play_char_{action_name}_action". Do not change this name unless you have configured your own key bindings.

| Input Action Name | Purpose | Default key |
|---|---|---|
| `play_char_move_forward` | Move forward | W, Up |
| `play_char_move_backward` | Move backward | S, Down |
| `play_char_move_left` | Strafe left | A, Left |
| `play_char_move_right` | Strafe right | D, Right |
| `play_char_run` | Run / sprint | Shift |
| `play_char_crouch` | Crouch | C |
| `play_char_jump` | Jump | Space |
| `play_char_slide` | Slide | C |
| `play_char_dash` | Dash | CTRL |
| `play_char_fly` | Toggle fly mode | F |
| `play_char_zoom` | Camera zoom | Z |
| `play_char_mouse_mode` | Toggle mouse capture | Esc |

## Step 3(optional): Set up collisions

Collisions masks and layers are already set up in the scenes, but for more clarity you can name them in the "3D Physics" section of your Godot projet settings window, as following :
- 1 : world
- 2 : player_character


# State machine overview

The controller uses 10 states, each in its own script:

| State | Description |
|---|---|
| **Idle** | No movement input. Handles jump buffering and coyote time transitions. |
| **Walk** | Standard movement at base walk speed. |
| **Run** | Faster movement. Supports continuous hold or toggle mode. |
| **Jump** | Active jump with air control. Detects walls for wall run transitions. |
| **InAir** | Airborne without jumping (e.g., walked off an edge). Manages coyote time, jump buffering, and double jumps. |
| **Crouch** | Reduced height and speed. Checks ceiling clearance before standing. |
| **Slide** | Momentum-based slide with a configurable duration. Works on flat ground and slopes. |
| **Dash** | Fast directional burst with limited uses and cooldown. |
| **Fly** | Free movement in all directions. Boost mode available via the run input. |
| **Wallrun** | Run along vertical walls with reduced gravity. Supports wall jumping. |


# Customization

All movement, camera, and state parameters are exposed as export variables in the inspector. Select the `PlayerCharacter` node to find these groups:

- **Movement variables** - Base speed, acceleration, deceleration
- **Crouch variables** - Speed, height, continuous vs. toggle
- **Walk variables** - Speed, acceleration, deceleration
- **Run variables** - Speed, acceleration, deceleration, continuous vs. toggle
- **Jump variables** - Height, time-to-peak, time-to-fall, max jumps, cooldown, coyote time, bunny hop settings
- **Slide variables** - Speed, duration, max slope angle, continuous vs. toggle
- **Dash variables** - Speed, duration, max uses, cooldown, reload time
- **Wallrun variables** - Speed, duration, gravity multiplier, infinite wallrun toggle
- **Walljump variables** - Height, sideways force, forward force
- **Fly variables** - Speed, acceleration, deceleration, boost multiplier
- **Gravity variables** - Calculated automatically from jump parameters

Select the `CameraHolder` node for camera settings:

- **Sensitivity** - X and Y axis mouse sensitivity
- **FOV** - Default and per-state field of view
- **Tilt** - Forward and side camera tilt amounts and speeds
- **Bob** - Head bob pitch, roll, frequency, and height
- **Zoom** - Zoom FOV and transition speed


# Movement modifier zones

The test map includes four interactive zone types that can be reused in your own levels:

| Zone | Description | Key Properties |
|---|---|---|
| **Conveyor Zone** | Pushes the player in a direction | `belt_direction`, `belt_speed` |
| **Jump Pad** | Launches the player upward or in a custom direction | `bounce_force`, `override_velocity`, `overrided_direction` |
| **Slippery Zone** | Reduces friction and acceleration | `friction_multiplier`, `acceleration_multiplier` |
| **Gravity Zone** | Modifies jump and fall gravity | `gravity_multiplier` |


# Visual layers

The camera can only see visual layer 1, and the player character model is under visual layer 2, to avoid clipping issues, especially when crouching


# Issues and contributions

- **Bug reports**: Open an issue in the [Issues](../../issues) section.
- **Feature requests**: Post in the [Discussions](../../discussions) section.
- **Pull requests**: Submit improvements in the [Pull Requests](../../pulls) section.


# Credits

- Godot Theme Prototype Textures by PiCode: https://godotengine.org/asset-library/asset/2480
- psychowolf960 (GitHub) - Typo fixes and the following movement modifier zones: vertical jump pad, conveyor area, slippery area, gravity area
- 1000nettles (Github) - Readme file overhaul
- henkehedstrom (Github) - Default keybindings addition


# Donations

If you like my assets, and want to support my work : https://ko-fi.com/jeheno

## 移植说明（本仓库）

来源：[Jeh3no/Godot-Advanced-State-Machine-First-Person-Controller](https://github.com/Jeh3no/Godot-Advanced-State-Machine-First-Person-Controller) 的 `main` 分支（[Godot Asset Store 页面](https://store.godotengine.org/asset/jeheno/advanced-first-person-controller/)），MIT（许可全文见同目录 `LICENSE`）。商店标注 4.4–4.7 完整支持、4.0–4.3 需删 `.uid`，设备侧是 Godot 4.3 arm64，故按说明删除了 20 个 `.uid` 文件。

上游只是 **addon**（无 `project.godot`），且场景里的 `ext_resource path` 硬编码了 `res://Godot-Advanced-State-Machine-First-Person-Controller/`。为接入本仓库的手机 WebView 平台：

- 重写 20 个文件里的路径前缀为 `res://`，主场景设为 `Map/template_map_scene.tscn`（自带玩家、坡道、跳跃板、重力/传送/湿滑区域的测试地图）。
- 新增 `project.godot`（GL Compatibility、横屏物理视口 2712×1218、`stretch disabled`、**关闭** `emulate_mouse_from_touch`）、`export_presets.cfg`（Web、`canvas_resize_policy=1`）。
- 新增 `touch_control.gd` autoload：复用 COGITO 已验证的「关掉 Web stretch + 把 Window/WebGL 视口对齐 canvas 实测尺寸 + 0.5s 看门狗」方案；左半屏拖动映射 `play_char_move_*_action` 的力度，右半屏拖动直接旋转 `CameraObject` 与其 `Camera3D`；两部分按触点所在半屏硬约束互斥。Web 端还在 `camera_script._unhandled_input` 禁用了原生 `InputEventMouseMotion` 视角控制（WebView/Godot Web 仍会产生该事件，否则左半屏会既移动又转视角），桌面端保留鼠标控制。资产的 12 个输入动作由它自己的 `input_actions_check()` 在运行时按默认键位注册，无需在 Input Map 里重复定义。

局限：触屏只覆盖基本移动与转视角，跑/蹲/跳/冲刺/滑铲/飞行等仍是键鼠动作，没有虚拟按键；Web 导出下 3D 渲染走 GL Compatibility。
