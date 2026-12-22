![COGITO_banner](docs/Cogito_capsule_202402_jpg.jpg)
# COGITO
[![GodotEngine](https://img.shields.io/badge/Godot_4.3_stable-blue?logo=godotengine&logoColor=white)](https://godotengine.org/) [![COGITO](https://img.shields.io/badge/version_1.0-35A1D7?label=COGITO&labelColor=0E887A)](https://github.com/Phazorknight/Cogito)

## What is it?
COGITO is a first Person Immersive Sim Template Project for Godot Engine 4.
In comparison to other first person assets out there, which focus mostly on shooter mechanics, COGITO focuses on
providing a framework for creating interactable objects and items.

COGITO is made by [Philip Drobar](https://www.philipdrobar.com) with help from [these contributors](https://github.com/Phazorknight/Cogito/graphs/contributors).

## Principles of this template
The structure of this template always tries to adhere to the following principles:
- **Complete**: When you download COGITO and press play, you get a functioning project out of the box. Game menu, save slot select, options and a playable level are all included.
- **Versatile**: Whether your game is set in the future, the past or the present, use melee, projectile or no weapons at all, have low poly, stylized or realistic graphics, the template will have features for you.
- **Modular**: Do not want to use a feature? You will be able to hide it, ignore it or strip it out without breaking COGITO. At the same time, COGITO is designed to be extendable with your own custom features or other add-ons.
- **Approachable**: While there will always be a learning curve, we strive to make COGTIO approachable and intuitive to use, so it doesn't get in your way of making your game.

## Current Features
- First person player controller with:
  - Sprinting, jumping, crouching, sliding, stairs handling, ladder handling
  - Fully customizable attributes like Health, Stamina, Visibility (for stealth) - Component-based, so easy to add your own.
  - Lots of exposed properties to tweak to your liking (speeds, headbob, fall damage, bunnyhop, etc.)
  - Easy-to-use dynamic footstep sound system
- Inventory System
  - Flexible resource-based inventories
  - Inventory UI separate from inventory logic
  - Examples for multiple item types (consumables, keys, ammo, weapons, combinable Items)
  - Base class to easily add your custom item types
- Interaction System
  - Component-based interactions makes it easy to turn your own objects interactive quickly and customize existing ones
  - Examples for interactive objects like doors, drawers, carryables, turn-wheels, elevators, readable objects, keypads
- Basic Enemy
  - NavigationAgent based enemy with a simple state machine
  - Simple player detection system that uses detection areas + basic line-of-sight checks
- Full gamepad support!
- Systemic Properties (very WIP)
  - Give objects properties like "FLAMMABLE" or "WET" and they will interact with each other depending on their state and properties.
  - For example FLAMMABLE objects can be ignited by objects that are actively on fire. Can be extinguished by objects that are WET.
  - Straight forward system to add your own properties and behaviours, all handled in one script. Also easy to just ignore.
- Quest System
- Save and Load System as well as scene persistency

- Fully featured Demo Scene
  - Set up like a game level including a variety of objects, weapons and quests
  - In-game helper documents that explain how objects in the scene were set up

> [!IMPORTANT]  
> COGITO v1.0 is not 100% bug-free. While most features are set, be aware that this is hobbyist open source software. Use at your own risk and check Issues and Discussion pages for more information.

## [Full documentation here!](https://cogito.readthedocs.io/en/latest/index.html)

[Credits, Contributors and License](https://cogito.readthedocs.io/en/latest/about.html)

## 移植说明（本仓库）

来源：[Phazorknight/Cogito](https://codeberg.org/Phazorknight/Cogito) 的 `v1.0` 标签（[Godot Asset Store 页面](https://store.godotengine.org/asset/philip-drobar/cogito/)），选它是因为正好要求 Godot 4.3 且为 MIT（许可全文见同目录 `LICENSE`，Copyright (c) 2023 Phazorknight）；当前商店版 v1.2.0 要求 4.6.3，与设备侧 4.3 arm64 编辑器不兼容。只保留 `addons/` + `project.godot` + `LICENSE` + `Readme.md`（约 41 MB），跳过 docs/ 与 .github/。

为接入本仓库的手机 WebView 平台做了以下改动：

- `project.godot`：`config/features` 改为 `4.3` + `GL Compatibility`，`renderer/rendering_method` 改 `gl_compatibility`（Web 只支持 Compatibility），`window/stretch/aspect="keep"`，`max_fps=60`，`pointing/emulate_mouse_from_touch=true`。
- 新增 `touch_control.gd` 并注册为 autoload：左半屏拖动映射 `forward/back/left/right`，右半屏拖动注入 `InputEventMouseMotion` 转视角；UI 点按由鼠标模拟处理。键鼠/手柄输入保留。
- 新增 `export_presets.cfg`（Web preset，与其它工程一致）。

局限：模板 Demo 场景较大，Web 首屏加载比 Pong/Universe 慢；跳跃、冲刺、交互等键位没有虚拟按键，触屏只能做基本移动与转视角。
