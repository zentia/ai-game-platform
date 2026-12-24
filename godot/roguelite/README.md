# Roguelite · 余烬地牢

Godot 4.3 / GL Compatibility 的俯视角 roguelite 垂直切片，受 [vorlac/godot-roguelite](https://github.com/vorlac/godot-roguelite)
启发并复用其 Kenney CC0 精灵。许可与适配说明见 `CREDITS.md`。

左手摇杆移动，右下「攻击」按住自动瞄准最近敌人射击，「闪避」短暂无敌；击杀掉落经验球，升级提升攻速/伤害/多重射击与最大生命，每 5 波出现精英。桌面可用 WASD + J/空格 + 鼠标。

在平台上由 `scripts/godot-watch.mjs` 自动 headless 导出到 `godot-web/roguelite/`，无需手工构建。
