# Megastructure (Unity 2022.3.5f1 / OSGame 定制引擎)

把 `three/megastructure/native/megastructure.gd` 的程序化巨构迁到 Unity 的**独立全量 APK** 工程。
本工程不复用 `app/`、proot、18081 CLI Web UI 与 Godot 的 `--main-pack` 链。

## 版本与依赖

- Unity **`2022.3.5f1.git.osgame/osgame_unity_dev.7412507`**（OSGame 定制引擎，
  `G:\OSGame\Client_proj\UnityEngine\WindowsEditor\x64\Release\Unity.exe`）
- `Packages/manifest.json`：Input System 1.7.0、Addressables 1.21.21、TextMeshPro 3.0.6、uGUI 1.0.0 + 内置模块
- **渲染管线：内置管线**（该定制引擎的引用程序集删了 `GraphicsSettings.useScriptableRenderPipelineBatching`，
  官方 URP 14.0.8 编译不过；OSGame 自己用 YARP + 本地 core）。shader 用 CGPROGRAM/UnityCG.cginc，
  后期走 `PostFxSettings.OnRenderImage()` + `Graphics.Blit`
- Android / IL2CPP / arm64 / 最低 API 23

## 构建

```bash
# 需要本机或 CI 安装 Unity 6 Editor（含 Android Build Support + IL2CPP）
Unity -batchmode -quit -projectPath unity \
  -executeMethod Megastructure.Editor.BuildAndroid.Build \
  -buildTarget Android -out build/megastructure-unity.apk
```

Editor 内也可走菜单 `Megastructure/Create Main Scene` 与 `Megastructure/Build Android APK`。
场景由 `Editor/CreateMainScene.cs` 生成，避免手写 `.unity` YAML。

## 迁移映射

| Godot 版 | Unity 版 |
| --- | --- |
| `megastructure.gd` 常量 / `_item()` / `_emit()` MultiMesh | `Core/MegastructureConstants.cs`、`Core/InstanceBatch.cs`、`Core/MegastructureWorld.cs` |
| `_megastructure() / _arc() / _wall() / _ground()` | `MegastructureWorld.EmitMegastructure/EmitArc/EmitWall/EmitGround` |
| CONCRETE_GLSL 三平面 + 世界空间光照图 | `Shaders/ConcreteTriplanar.shader` |
| `_emit_grass_instances()` 8000 株 | `EmitGrass()` + `Shaders/GrassInstanced.shader` |
| POST_GLSL（光晕/暗角/颗粒/色差/fade/letterbox） | `Shaders/PostProcess.shader`（挂 URP Full Screen Pass Renderer Feature） |
| 模板 `Player.gd` + `Running.gd` | `Player/ThirdPersonController.cs` |
| `ControllableCamera.gd` 双云台 | `Player/OrbitCamera.cs` |
| `VirtualThumbStick.gd` / `MobileControls.gd` | `UI/VirtualJoystick.cs` |
| `_camera_and_hud()` / CLI+3000 按钮 | `UI/HudController.cs` |
| `Player.tscn` AnimationTree + `states/*.gd` | `Systems/CharacterAnimation.cs`（Mecanim Animator / Humanoid） |
| `_mount()` / `_step_mount()` | `Systems/MountSystem.cs` |
| `_spawn_npcs()` / `_step_npcs()` | `Systems/NpcSystem.cs` |
| `_tpc_colliders()` 248 个实例级碰撞盒 | `MegastructureWorld.BuildColliders()`（按同一高度带筛 `BoxCollider`） |
| `boot.gd` + `three-watch` 改 `.gd` 换画面 | `Systems/HotReloadService.cs`（JSON 配置轮询 + Addressables 远程 catalog） |

## 相比 Godot 版解决的结构性问题

1. **逐实例剔除**：Godot 的 MultiMesh 是全场一个 AABB、官方明确不支持逐实例视锥剔除；
   `InstanceBatch` 按 XZ 100m 分块，每块自带 Bounds 参与 `GeometryUtility.TestPlanesAABB`
   与距离剔除，再分批 `Graphics.DrawMeshInstanced`（每批 ≤1023）。
2. **角色/绑定/动画**：不再自己做权重迁移或跨套状态机，交给 Unity 的 Humanoid 导入管线
   与 Mecanim；角色 prefab 从 Addressables 加载。
3. **碰撞**：`BoxCollider` 直接由生成实例的 `p/s/q` 建，仍是同一批细粒度数据。

## 当前验证状态（已用 OSGame 定制 Unity 实机跑过）

- `-batchmode -quit` 导入：**C# 全部编译通过**（`Exiting batchmode successfully now!`）。
- `-executeMethod Megastructure.Editor.CreateMainScene.Create`：**成功生成 `Assets/Scenes/Main.unity`**（397KB）与全部 `.meta`、Resources 下的网格/材质。
- `-executeMethod ...BuildAndroid.Build -buildTarget Android`：JDK/SDK 检测已通过（外部 Kona JDK 11 +
  本机 Android SDK + Command-line Tools 8512546），**卡在 Android NDK 缺失**（该定制引擎把 Android
  支持拆到 `UnityEngine/AndroidPlayer`，本机未附 `NDK`/`OpenJDK`/`SDK`）。补齐 NDK
  （Unity 2022.3 对应 r23b）后即可继续出包；IL2CPP/Gradle 阶段尚未验证。

## 尚未完成

- 未出过 APK、未真机性能/发热验收。
- 角色 prefab、Animator Controller、坐骑/NPC prefab、Addressables 远程 catalog 需要导入。
- `_Facade`/`_Lightmap`
  贴图需要从 Godot 版烘焙结果导出。
- 热重载语义变化：IL2CPP/AOT **不能热更脚本**，只有配置与资产可热更，新逻辑仍需发版。
