# Megastructure (UE6)

按用户决定从 Unity 改到 **UE6 源码引擎** `E:\Engine\UnrealEngine`
（`Engine/Build/Build.version`: 6.0.0 / BranchName `UE6`）。
独立全量工程，不复用 `app/`、proot、18081/18082、Godot `--main-pack` 或 `unity/` 工程。

## 工程形态

- `Megastructure.uproject`（FileVersion 3，Runtime 模块 `Megastructure`）
- `Source/Megastructure.Target.cs` / `MegastructureEditor.Target.cs`：`BuildSettingsVersion.V9`、
  `EngineIncludeOrderVersion.Unreal6_0`（照 UE6 `Templates/TP_Blank` 约定）
- `Source/Megastructure/Megastructure.Build.cs`：Core/CoreUObject/Engine/InputCore/EnhancedInput/UMG/Slate/Json/HTTP
- `Config/DefaultEngine.ini`：Nanite、Lumen、Virtual Shadow Maps、Android arm64 / API 23-32、
  DefaultGameMode、启动地图 `/Game/Maps/Main`
- `Config/DefaultInput.ini`：Enhanced Input + Jump 映射

## 迁移映射

| Godot 版 | UE6 版 |
| --- | --- |
| `_megastructure()/_arc()/_wall()/_ground()`、窗格/肋/横带/裙房扶壁 | `World/MegastructureWorldActor.cpp` 的 `Emit*` |
| `_emit()` MultiMesh（全场一个 AABB，无逐实例剔除） | **`UHierarchicalInstancedStaticMeshComponent` 按 XZ 分块**：自带 cluster tree、视锥/遮挡剔除与自动 LOD（换 UE 的核心收益） |
| `_emit_grass_instances()` 8000 株 | `EmitGrass()` + HISM `SetCullDistances` |
| CONCRETE_GLSL / 顶点色 | 材质需 `PerInstanceCustomData` 节点读 HISM 的 3 个 custom float（RGB） |
| POST_GLSL 光晕/暗角/颗粒/色差 | PostProcessVolume + 材质（Content 由 Editor 生成） |
| 模板 `Player.gd` + `Running.gd` | `Character/MegastructureCharacter`（ACharacter + CharacterMovementComponent） |
| `Player.tscn` AnimationTree / Mecanim | `Systems/MegastructureAnimInstance`（AnimBP 状态机消费 Speed/bGrounded） |
| `_camera_and_hud()`、CLI/3000 按钮、虚拟摇杆 | `UI/MegastructureHudWidget`（UMG Widget BP 绑定） |
| `_tpc_colliders()` 248 个细粒度碰撞盒 | HISM 实例自带碰撞；`bBuildFineGrainedCollision` 保留同一高度带筛选意图 |
| 坐骑 / NPC / 距离剔除 | Chaos 物理 + `ASpawnedActor` 的 `SetCullDistances`（待 Content prefab） |
| `boot.gd` + three-watch 热重载 | pak / DataAsset 热更 + Live Coding（Editor）；**运行时脚本热更不可用** |

## 构建

```bat
:: Editor 目标（需要 Windows SDK 10.0.26100.0，见下方阻塞）
E:\Engine\UnrealEngine\Engine\Build\BatchFiles\Build.bat MegastructureEditor Win64 Development ^
  -Project=D:\workbuddy-godot\ue\Megastructure.uproject -WaitMutex -FromMsBuild

:: Android 出包（补齐 SDK/NDK 与 Content 后）
E:\Engine\UnrealEngine\Engine\Build\BatchFiles\RunUAT.bat BuildCookRun ^
  -project=D:\workbuddy-godot\ue\Megastructure.uproject -platform=Android -cook ^
  -allmaps -stage -package -pak -build -clientconfig=Development
```

## 当前状态（已实测）

- 用 UBT 编译 `MegastructureEditor Win64 Development`：
  `Platform Win64 is not a valid platform to build. SDK validation failed:
  Sdk: found version 10.0.22621.0, required version 10.0.26100.0.`
  即 **UE6 要求 Windows 10 SDK 10.0.26100.0，本机只有 10.0.22621.0**；UBT 在 SDK 校验阶段就退出，
  还没编译到工程 C++，因此**未编译通过、未出包、未真机验收**。
- 解决：装 Windows SDK `10.0.26100.0`（Visual Studio Installer → 单个组件 → Windows 11 SDK
  10.0.26100.x，或独立 SDK 安装包），再重跑上面的 Build.bat。

## 尚未完成

- `Content/Maps/Main.umap`、材质、AnimBP、UMG Widget BP、角色/坐骑/NPC SkeletalMesh 都必须由
  UnrealEditor 生成（`.uasset` 是二进制，不能手写）；当前 `Config` 里引用的 `/Game/Maps/Main`
  尚不存在，Editor 首次启动需创建。
- Android 打包还需 UE6 的 Android SDK/NDK 工具链（定制引擎 `AndroidPlayer` 那套不适用）。
- 热重载语义：UE pak/DataAsset 可热更资源，C++ 逻辑仍需发版。
