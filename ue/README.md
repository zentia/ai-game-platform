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

- 环境已补齐：Windows SDK `10.0.26100.7705`（winget）、VS2022 17.14（MSVC 14.44）、
  Visual Studio 生成工具 2026 Insiders（MSVC 14.50.35717 / 14.52.37025），满足 UE6 的
  `MinimumVisualCppVersion=14.50.35723` 与 SDK 要求。
- **UBT 编译已通过**：`Result: Succeeded`（约 59 秒）。期间修过两处真实编译错误：
  `MegastructureGameMode.cpp` 的 `Character/...` include 路径（Build.cs 加
  `PublicIncludePaths.Add(ModuleDirectory)`）和 UE6 已不存在的
  `UHierarchicalInstancedStaticMeshComponent::bUseAsyncBuildingTree`。
- 6 个纪元的 AI 场景资产已全部生成：`build/era/{immersive,concrete,tiunque,starsea,
  dreamcore,honghuang}.glb`（各约 1.2MB，3000 混元3D v3.6，每个 4.5 点）。
- 仍未出包、未真机验收。

## 尚未完成

- `Content/Maps/Main.umap`、材质、AnimBP、UMG Widget BP、角色/坐骑/NPC SkeletalMesh 都必须由
  UnrealEditor 生成（`.uasset` 是二进制，不能手写）；当前 `Config` 里引用的 `/Game/Maps/Main`
  尚不存在，Editor 首次启动需创建。
- Android 打包还需 UE6 的 Android SDK/NDK 工具链（定制引擎 `AndroidPlayer` 那套不适用）。
- 热重载语义：UE pak/DataAsset 可热更资源，C++ 逻辑仍需发版。

## B 站投稿 → 场景（6 个纪元）

来源：B 站「巨构AI」`https://space.bilibili.com/273460306/upload/video`
（投稿 169：视频 163、图文 6、音频 0；粉丝 94.5 万；合集和系列 6）。
未登录时 B 站 space API 会 `-799/-352/-403/HTTP 412` 风控，视频列表拿不到；
主页/合集页能渲染出 6 个合集卡片，因此按用户选择先做这 6 个主题
（合计 160 个视频，3 个不属于任何合集）。

- `Config/SceneCatalog.json`：6 个纪元的合集名、视频数、封面 URL、代表视频、
  UE 关卡名、配色（用作程序化巨构参数变体）与 AI 产物文件名：
  `immersive`(2)、`concrete` 砼核纪元(102)、`tiunque` 天阙纪元(21)、
  `starsea` 星海纪元(16)、`dreamcore` 梦核档案(15)、`honghuang` 洪荒纪元(4)。
- `scripts/stage-bili-eras.py`：读 catalog → 下载封面到 `build/era/` →
  用 3000 混元3D v3.6 单图生几何产出 `build/era/<id>.glb`，已有产物会跳过。
  ```bash
  python scripts/stage-bili-eras.py                 # 全部 6 个
  python scripts/stage-bili-eras.py --only=concrete # 只做砼核纪元
  ```
  实测每个消耗 4.5 算力点、约 2 分钟、产出约 1MB 白模 glb（150 点足够）。

产物是 `Geometry` 白模（无 PBR 贴图），UE6 侧需在 Editor 里把 glb/fbx 导入为
StaticMesh，再按 `SceneCatalog.json` 的 `level`/`palette` 生成对应关卡；
`MegastructureWorldActor` 的 HISM 程序化巨构参数可直接按 palette 变体切换。

## 渲染管线（按项目约束落地）

UE 官方移动端功能矩阵确认：移动渲染器（Forward/Deferred）**不支持** Nanite、
虚拟阴影贴图、Lumen GI；Lumen 仅在「桌面渲染器 + Android Vulkan SM5」上作为
实验性功能提供给高端机，官方不建议用于发布项目。因此：

- `Config/DefaultEngine.ini`：默认关闭 `r.Nanite` / `r.Lumen` / `r.Shadow.Virtual`，
  走 `r.Mobile.ShadingPath=0`（移动前向 + 预计算光照，对应巨构静态混凝土 +
  世界空间烘焙光照图）；开 `r.AllowOcclusionQueries`、纹理流送/虚拟纹理、
  2 级 CSM、手动曝光；Android 打开 Vulkan。
- `Config/DefaultDeviceProfiles.ini`：`Android_Megastructure_Low`（ES3.2 低档，
  r.ScreenPercentage=70、sg.*=1）、`Android_Megastructure_High`
  （BaseProfileName=Android_Vulkan_SM5，sg.*=2）、`Megastructure_Desktop`
  （桌面/编辑器轨才开 Nanite + Lumen + VSM）。
- `World/MegastructureWorldActor`：HISM 按 XZ 100m 分块；主体分块设
  `bUseAsOccluder=true` 参与硬件遮挡查询；草 `GrassCullDistance=12000cm`、
  细节分块（窗格/竖肋/横带，按分块平均体积识别）`DetailCullDistance=25000cm`，
  主体与无限墙只靠视锥/遮挡剔除。
- `ApplyEra(EraId)`：读 `Config/SceneCatalog.json` 取该纪元 `palette`，
  销毁旧 HISM 后按新配色重建；实例色写进 `PerInstanceCustomData`，
  6 个纪元只换参数不换材质，避免 shader permutation 膨胀。
  关卡级流式加载（World Partition / Data Layers / Level Streaming）与
  预计算可视性体积、HLOD 仍需 UnrealEditor 里配置。
- 后期：移动轨用一个 PostProcessMaterial 合并标准 Bloom / 色差 / 暗角 /
  letterbox（移动端支持后期处理材质，但不支持卷积 Bloom、动态模糊、胶片颗粒）。

验收指标：30fps 上限、GPU frame time、draw call、`stat initviews` 的被遮挡/
视锥剔除实例数、`stat scenerendering` 三角形吞吐，以及电池温度与 Godot 版
（41°C / 33% CPU）对照。核心硬指标：视野内 HISM 提交实例数远小于生成总数
（约 3800 盒 + 8000 草），否则说明剔除链没生效。

## Android 出包与真机验收（已跑通）

环境：UE6 要求的 NDK `27.2.12479018`(r27c) 用 sdkmanager 装到
`%ANDROID_HOME%\ndk\27.2.12479018`；Gradle/AGP 要 Java 17，
装 `Microsoft.OpenJDK.17` 到 `C:\Program Files\Microsoft\jdk-17.0.21.103-hotspot`。

```bat
set JAVA_HOME=C:\Program Files\Microsoft\jdk-17.0.21.103-hotspot
set ANDROID_HOME=C:\Users\<user>\AppData\Local\Android\Sdk
set NDKROOT=%ANDROID_HOME%\ndk\27.2.12479018
E:\Engine\UnrealEngine\Engine\Build\BatchFiles\RunUAT.bat BuildCookRun ^
  -project=D:\workbuddy-godot\ue\Megastructure.uproject -noP4 -platform=Android ^
  -clientconfig=Development -cook -allmaps -stage -package -pak -build -unattended
```

产物 `ue/Binaries/Android/Megastructure-arm64.apk`（132MB）+
`main.1.io.dsh.workbuddy.obb`（48MB，`bPackageDataInsideApk=False`，
需推到 `/sdcard/Android/obb/io.dsh.workbuddy/`）。
包名与旧 Godot 版相同，签名不同：需 `adb uninstall io.dsh.workbuddy` 后再装。

真机验收（Adreno6xx Vulkan，`Android_Adreno6xx_Vulkan` 设备档）：
`LoadMap: /Game/Maps/Main`，
`[megastructure] world built: 3727 concrete, 8000 grass, 259 HISM chunks`，
关卡与程序化巨构在设备上正常生成。`Config/SceneCatalog.json` 不会被 cook，
因此 6 纪元 palette 改为 C++ 内置常量表（JSON 只作工具侧数据源）。

**注意**：`GameDefaultMap` 在 UE6 属于 `[/Script/EngineSettings.GameMapsSettings]`，
写成 UE4 的 `[/Script/Engine.Engine]` 会被忽略、加载 `/Engine/Maps/Templates/OpenWorld`。
~~当前材质只有 PerInstanceCustomData→BaseColor，画面是高对比度剪影~~
已补齐（见下）。

## 画面质量迭代（真机截图对比）

- `create_assets.py` 升级材质为世界空间程序化混凝土：
  `WorldPosition/800 -> Noise -> 0.96±0.12 明度`，再乘
  `PerInstanceCustomData` RGB（实例色 × 纪元 palette），Roughness 0.88。
  用世界坐标避免 430m 立面 UV 拉伸，移动端无需额外贴图采样。
- 关卡补 `SkyAtmosphere`、SkyLight（real-time capture）、Movable 光源、
  PostProcessVolume（Bloom 0.35，unbound）。
- 修过两个真实问题：材质缺 `Used with Instanced Static Meshes` usage
  （运行时 `missing usage flag` 会退回默认材质，正是黑白剪影的根因）；
  UE6 里 `PostProcessVolume` 的属性是 `unbound` 不是 `b_unbound`。
  光源改 Movable 后 `LIGHTING NEEDS TO BE REBUILT` 警告消失。
- 截图：`build/ue-device3.png`（初始黑白剪影）→ `build/ue-device6.png`
  （蓝色天空渐变、混凝土噪声、草/柱体实例色生效）。

仍有一条移动端提示：`On mobile the SkyAtmosphere component needs a mesh with
a material tagged as isSky and using the SkyAtmosphere nodes to visualize the
Atmosphere.` —— 需要补一个带 `isSky` 材质的天空球网格。
烘焙 GI、三平面贴图、AnimBP/UMG、6 纪元 glb 导入与关卡流式加载仍未完成。

## 真机性能验收（Adreno6xx Vulkan，Development 配置）

注入 stat 的方式：`UECommandLine.txt` 放 `/sdcard/UnrealGame/` 在 Android 11+
scoped storage 下读不到；改用 intent extra：

```bash
adb shell am start -n io.dsh.workbuddy/com.epicgames.unreal.GameActivity \
  --es cmdline '-project="../../../Megastructure/Megastructure.uproject" -ExecCmds="stat fps,stat unit,stat initviews,stat scenerendering"'
```

稳态截图 `build/ue-perf2.png` 的关键读数：

| 指标 | UE6 巨构 | 备注 |
| --- | --- | --- |
| FPS / Frame | **62.57 / 15.92 ms** | 接近移动端 60 帧上限 |
| Game / Draw / RHIT | 8.55 / 9.15 / 7.82 ms | |
| GPU Time | **12.64 ms** | `Total GPU rendering` 12.61 avg / 15.86 max |
| Draws / Prims | **184 / 8721** | 生成总数 3727 盒 + 8000 草，剔除链生效 |
| Mesh draw calls | 60.00 | `stat scenerendering` |
| InitViews / View visibility | 5.06 / 1.50 ms avg | max 12.70 / 7.91 ms |
| Mem / RenderRes | 679.62 MB / 100% (1616x720) | |

`dumpsys gfxinfo`：45 帧、Janky 1 帧(2.22%)、50/90/95 分位 6ms、99 分位 400ms（单帧异常）；
`dumpsys battery` 稳态 **42.0°C**（2 分钟不攀升），对照 Godot 版 41°C；
`dumpsys cpuinfo` 约 182%（多核累加口径，与 Godot 版 33% 单核口径不可直接比）。

注意 Development 配置带 `PROFILING WITH AI LOGGING ON!` / `GC VERIFY ON!` 红字开销，
正式发热/性能基线应出 Test 或 Shipping 配置再测。

## 第三人称模板接入（UE6 Templates/TP_ThirdPerson）

- 模板输入资源包 `Templates/TemplateResources/High/Input/Content/` 的 9 个资产复制到
  `Content/Input/`：`IA_Move/IA_Jump/IA_Look/IA_MouseLook`、`IMC_Default/IMC_MouseLook`、
  `Touch/UI_TouchSimple`(WidgetBP)、`Touch/BPI_TouchInterface`、`UI_Thumbstick`。
- `AMegastructureCharacter` 按模板加 `SpringArm`(700cm) + `FollowCamera`、
  EnhancedInput 的 Move/Look/Jump/MouseLook 绑定、`DoMove/DoLook`；速度仍用巨构的
  1000/1400 cm/s（10/14 m/s）。Input Actions 用 ConstructorHelpers 直接加载，不需要蓝图。
- 新增 `AMegastructurePlayerController`：本地玩家 `AddMappingContext(IMC_Default/IMC_MouseLook)`，
  Android 上生成模板 `UI_TouchSimple` 触屏摇杆；`MegastructureGameMode` 指定
  `PlayerControllerClass`。
- 两个真实坑：UE6 的 `UGameMapsSettings` 属性是 **`GlobalDefaultGameMode`**，
  写成 `DefaultGameMode` 会静默用默认 Pawn/Controller（输入、摇杆、相机全不生效）；
  `DefaultTouchInterface` 指向模板 BP 会报 `Failed to find object 'TouchInterface ...'`，
  摇杆应由 PlayerController 的 Widget 提供。
- 双摇杆重叠：UE Android 平台 `FAndroidMisc::GetUseVirtualJoysticks()` 默认 true，
  命令行 `-joystick` 可关掉原生 SVirtualJoystick。UAT 用 `-cmdline=-joystick`
  把它写进 APK 的 `UECommandLine.txt`（`Project.WriteStageCommandline`）。

标准出包命令现在带 `-cmdline=-joystick`：

```bat
RunUAT.bat BuildCookRun ... -cook -allmaps -stage -package -pak -build -unattended -cmdline=-joystick
```

真机验收：logcat `Game class is 'MegastructureGameMode'`、
`APK Commandline: -project=... -joystick`、无 EnhancedInput 报错；
`adb shell input touchscreen swipe 270 890 270 650 1200` 驱动左摇杆后
巨构立面/柱体位置明显变化（截图 `build/ue-tp4.png`），角色移动与相机跟随生效；
最终画面 `build/ue-tp-final.png` 只剩一套模板摇杆。

## 触屏摇杆与角色网格（用户实测反馈修复）

反馈："变是变了，但是没有模型，左右两个摇杆操作没有反应"。
根因：模板 `UI_TouchSimple` 的 Stick Input 通过 `BPI_TouchInterface`
蓝图接口转发（`K2Node_DynamicCast_AsBPI_Touch_Interface`），C++ 控制器没实现
该接口，摇杆只有外观、事件无人接。

- `AMegastructurePlayerController` 改为在 `PlayerTick` 里用
  `GetInputTouchState` 直接轮询 10 个触点：左半屏归移动、右半屏归视角，
  按下记原点、抬起释放，按 `StickRadius=160px` 归一化后调用
  `AMegastructureCharacter::ApplyMoveInput` / `DoLook`。
  Widget 设 `SelfHitTestInvisible` 只作外观，触摸穿透到轮询。
- 角色网格：用 `/Engine/EngineMeshes/SkeletalCube` 挂在 `GetMesh()` 作可见占位
  （缩放 0.9、下移 90cm）；模板的 Manny/Quinn 资产不在此源码引擎的模板目录里，
  后续可导入 Mannequin 或 6 纪元 AI glb 替换。
- 摇杆量节流日志 `[megastructure-touch] move=(x,y) look=(x,y) speed=...`。

真机验证（adb 模拟触摸）：
左摇杆 `move=(0.00,0.98) speed=962.5`（MaxWalkSpeed 1000），
右摇杆 `look=(0.48,-0.35)`，两者都生效；截图 `build/ue-touch-a/b/d.png`。

## ALS-Refactored 动画系统接入（跳跃 / 攀爬 / 8方向位移）

用户要的「Animation Sampler」对应两类资源：Epic 官方 **Game Animation Sample (GASP)**
（Fab 分发，含运动匹配/攀岩/跳跃，本机没有），以及开源 MIT 的
**ALS-Refactored** (`github.com/Sixze/ALS-Refactored`, v4.18, 声明 UE 5.8)。
本机选后者接入：`ue/Plugins/ALS/`，564 个资产（SKM_Als、AB_Als 动画蓝图、
CR_Als Control Rig、8方向 BlendSpace、Jump、Mantle 攀爬动画、IMC_Als_Default）。

UE6 兼容适配（第三方插件，改动集中在 3 处）：
- `ALS.uplugin` 的 `EngineVersion` 5.8.0 → 6.0.0，否则 Editor 弹
  "'ALS' is Incompatible" 并在 -unattended 下 `Skipping load of 'ALS'`。
- `AlsRigUnit_ChainLength.cpp`：UE6 的 `FRigSingleParentElement` 用 `GetParent()`、
  `FRigMultiParentElement` 用 `GetParentConstraintsTopology()`、
  `FRigElementParentConstraintTopology::GetParent()`；`ParentElement` 变量改 const。
- `MegastructureGameMode::InitGame` 用 `TSoftClassPtr` 延迟加载
  `/ALS/ALS/Character/B_Als_Character_C` 作为 DefaultPawn（插件 Content 在 CDO
  构造之后才挂载，构造函数里的 FClassFinder 会失败）。
- `DefaultGame.ini` 加 `[/Script/UnrealEd.ProjectPackagingSettings]
  +DirectoriesToAlwaysCook=(Path="/ALS")`，否则软引用资产不进 OBB，
  设备上报 `Failed to find object '...B_Als_Character_C'`。

`MegastructurePlayerController`：加 `IMC_Als_Default`；触摸轮询改为驱动通用
`ACharacter`（`AddMovementInput` / `AddControllerYawInput`），ALS 的
`RefreshInput()` 会从 acceleration 推出 `InputDirection` 供 8方向 BlendSpace 使用。
Widget 可见性从 `SelfHitTestInvisible` 改为 `HitTestInvisible`，让右上跳跃按钮
区域的触摸也穿透；该区域短按调用 `AAlsCharacter::Jump()`。
ALS 的 `bAllowMantling` / `bAutoStartMantlingInAir` 默认 true，靠 `InAirTrace`
自动检测台阶/矮墙，巨构 HISM 盒体有 QueryAndPhysics 碰撞可作攀爬目标。

真机验证：`[megastructure] DefaultPawnClass = B_Als_Character_C`、
`[megastructure-jump] triggered at (1467,409)`；
截图 `build/ue-als-b.png`（紫色 ALS 人形）、`build/ue-als-move.png`（跑步动画）、
`build/ue-als-jump-final.png`（腾空跳跃动画）。攀爬动画未在真机单独触发验证。

## 镜头旋转修复（AddControllerYawInput 失效）

反馈"镜头无法旋转"：右摇杆日志有 `look=(0.48,-0.35)` 但相机不动。
ALS 的 `AAlsCharacter::GetViewRotation()` 返回 `ViewState.Rotation`，
`RefreshView()` 再读 `Super::GetViewRotation()`（即 Controller 的 ControlRotation），
`UAlsCameraComponent` 从 `Character->GetViewRotation()` 取朝向。
原实现 `AddControllerYawInput` 累积到 `RotationInput`，在 `PlayerTick` 的
`ProcessPlayerInput` 里可能被清掉，导致 ALS 读到的 ControlRotation 不变。
改为在 `PlayerTick` 里直接 `SetControlRotation` 累加 yaw/pitch
（`LookSpeed=180` 度/秒，Pitch 钳制 ±80°），ALS 的 `RefreshView` 随即生效。

真机验证：`look=(0.56,0.00)` 时巨构立面完全转出画面
（`build/ue-look-before.png` → `build/ue-look-after.png`），
左摇杆 `speed=210.9` 与 `[megastructure-jump] triggered` 回归正常。

### 环境插曲
一次编译突然报 `UnrealBuildTool requires at minimum the MSVC 14.50.35723
toolchain`：VS2026 BuildTools 的
`VC/Tools/MSVC/14.50.35717/bin` 被改名成 `bin.disabled_by_wineditor_fallback`
导致 UBT 找不到 `cl.exe`；把目录改回 `bin` 即恢复（cl.exe 版本 19.50.35741.0）。

## 镜头旋转改走 ALS 插件的输入链

用户反馈"镜头旋转是你自己写的吗？用的不舒服。插件没有提供这个功能吗"：
第一版确实是自己写的线性 `SetControlRotation` 累加，绕开了插件。
ALS 提供的是**资产与相机组件，不是开箱即用的输入绑定**：
- `IA_Als_Look`（`Axis2D`，自带 `InputModifierScaleByDeltaTime`，帧率无关）、
  `IA_Als_LookMouse`（Mouse2D）；`IMC_Als_Default` 把 `Gamepad_Right2D` 映射到 `IA_Als_Look`。
- `UAlsCameraComponent`（肩位切换、pivot lag、遮挡 trace、FOV 曲线）从
  `AAlsCharacter::GetViewRotation()` 取朝向，`RefreshView()` 再读 ControlRotation。
- 插件 C++ 里没有 `SetupPlayerInputComponent`/`BindAction`，`B_Als_Character`
  只引用这些资产，绑定在示例项目侧。

现在 `MegastructurePlayerController` 加载 `IA_Als_Look`，在 `SetupInputComponent`
里 `BindAction(Triggered -> OnAlsLook)`；右摇杆的 Axis2D 用
`UEnhancedInputLocalPlayerSubsystem::InjectInputForAction` 注入，让插件的
`InputModifierScaleByDeltaTime` 先跑一遍，`OnAlsLook` 再加
`LookDeadZone=0.08` 死区与 `Pow(Mag,1.4)` 非线性响应，最后写 ControlRotation
（ALS 的 RefreshView 需要它）。`LookSpeed=180` 可在编辑器里调。
IA 加载失败时回退到原来的直接累加。

真机验证：`look=(0.51,0.00)` 时巨构立面转出画面
（`build/ue-alslook-before.png` → `build/ue-alslook-after.png`），
UBT `Result: Succeeded`、UAT `ExitCode=0`。

## 主体静态化 + headless 烘焙 GI（阴影修正）

用户反馈"建筑物的阴影不对，是没有烘焙GI吗"。结论：**不只是没烘焙 GI**，
而是四个叠加原因：光源 Movable、主体几何运行时生成、移动端配置关了 Lumen/VSM、
CSM 2 级 + 材质无 Normal。按用户确认的范围做"先只做主体静态化+烘焙"。

- 配置：`r.AllowStaticLighting=True`、启用 GPULightmass 插件、
  `create_assets.py` 光源改 `STATIONARY`（SkyLight 关 `real_time_capture`）。
- `MegastructureWorldActor` 加 `bGenerateBodyAtRuntime`；`ClearChunks()` 跳过
  带 `MegastructureStaticBody` tag 的落盘组件；`BuildWorld()` 主体分块按开关跳过。
- `static_body.py`：复制 `/Engine/BasicShapes/Cube` 到 `/Game/Meshes/SM_MegaCube`
  并用 `StaticMeshEditorSubsystem.set_generate_lightmap_uv` 生成 lightmap UV；
  调 `build_world()` 生成 259 个 HISM 分块，只保留 28 个主体（`use_as_occluder`），
  换成 Cube 副本、设 `mobility=STATIC`、打 tag、把关卡的
  `generate_body_at_runtime` 设 False 后保存。细节/草仍运行时生成。
- **headless 烘焙入口**（用户问"没有 headless 的方式吗"）：UE6 的
  `ResavePackages` commandlet 带 `-buildlighting -AllowCommandletRendering`
  （`ContentCommandlets.cpp:2434-2457` 调 `GEditor->BuildLighting`）。
  缺的 CPU Lightmass 程序用 `Build.bat UnrealLightmass Win64 Development` 补上。
  用 PowerShell 调用（Git Bash 会把 `/Game/...` 转成 `C:/Program Files/Git/...`）：

```powershell
& UnrealEditor-Cmd.exe <uproject> -run=ResavePackages -buildlighting `
  -AllowCommandletRendering -PACKAGE=/Game/Maps/Main -Quality=Preview `
  -unattended -nop4 -nosplash
```

环境修复：GPULightmass 插件 DLL 的 BuildId 与当前引擎不符，用 UBT
`-Module=GPULightmass -Module=GPULightmassEditor` 重编译，并把
`UnrealEditor.modules` 的 BuildId 对齐当前引擎。

**结果**：`Main_BuiltData.uasset` 22K → 1.1MB，生成 28 张 HQ/LQ lightmap 纹理，
shader 出现 `TBasePassPSTDistanceFieldShadowsAndLightMapPolicyHQ` 与
`TBasePassPSFPrecomputedVolumetricLightmapLightingPolicy`。
真机 `build/ue-baked-final.png`：地面出现柔和明暗/接触阴影细节、
立面出现窗格与竖肋阴影条纹，死黑暗面得到改善，细节度确实更高。
烘焙仍提示 `No importance volume found and the scene is so large...`，
后续可加 `LightmassImportanceVolume` 优化质量与构建时间。

## 墙面死黑修正：补天光/环境光

烘焙 GI 后地面改善但垂直墙面仍死黑。只读排查结论：
- SkyLight `SLS_CAPTURED_SCENE` + `cubemap=None` + `real_time_capture=False`
  + `lower_hemisphere_color=(0,0,0)`；场景缺 isSky 天空网格（移动端红字），
  烘焙时捕获的天空基本是黑的，垂直面收不到天光。
- Lightmass `environment_color=(0,0,0)`、`use_ambient_occlusion=False`，
  没有全局环境底色；`num_indirect_lighting_bounces=3` 但反弹源只有太阳直射。
- DirectionalLight 实际旋转 `pitch=-40, yaw=0, roll=-28`，只照一侧。
- 无 `LightmassImportanceVolume`，`volumetric_lightmap_detail_cell_size=200`，
  900m 场景 GI 采样稀，反弹光主要落到朝上的地面。

`fix_ambient.py`（只改 SkyLight 与 WorldSettings）：SkyLight 改
`SLS_SPECIFIED_CUBEMAP` 并指向 ALS 插件自带的
`/ALS/ALSExtras/Environment/Textures/TC_Als_WhiteLight_HDRI`，
`lower_hemisphere_color` 设淡蓝灰、intensity 1.5；Lightmass
`environment_color` 设非零、`environment_intensity=2.0`。
重跑 headless 烘焙后 `Main_BuiltData` 1.1MB → 2.4MB（56 张 lightmap 纹理）。

真机 `build/ue-ambient-device.png`：左侧主体墙面由纯黑变为中灰，
能看清立面结构与竖肋/窗格层次，地面变亮且保留柔和明暗纹理。
仍待做：`LightmassImportanceVolume`、SkyAtmosphere 的 isSky 天空网格。

## 接入 Mover + Foothold-Core（开源 Traversal）

用户要求换现成库覆盖 移动/攀爬/游泳/飞行，允许不用 ALS。调研结论：
没有单一库全覆盖，但引擎自带 CMC `MOVE_Swimming`/`MOVE_Flying` 或 Mover
`USwimmingMode`/`UFlyingMode` 已提供游泳与飞行，缺的只是 Traversal。
选定 **引擎 Mover + Foothold-Core (MIT)** 开源组合（免费、立即可得）：
mantle / ledge hang / ladders 作为 Mover movement mode，带预测/回滚/复制。

- `ue/Plugins/FootholdCore/`（来自 `github.com/gregorik/Foothold-Core`，v0.1.1），
  `FootholdCore.uplugin` 的 `EngineVersion` 5.8.0 → 6.0.0（否则 Editor 判不兼容跳过）。
- `Megastructure.uproject` 启用 `Mover`（引擎 Experimental）与 `FootholdCore`。
- **UE6 API 适配（一次编译通过）**：UE6 的 `FSimulationTickParams` 不再有
  `MovingComps`，改由 `UMovementUtils::GetMovingComponentSet(Params.SimContext)` 返回
  `FMovingComponentSet`。把 13 处 `Params.MovingComps` 机械替换并补齐
  `MoveLibrary/MovementUtils.h` include；连锁的 `CommitHold` C2660 随之消失。
  引擎自身 `AsyncFallingMode.cpp` 也是这个写法。
- 验证：UBT `Result: Succeeded`；Editor 日志 `Mounting Project plugin
  FootholdCore` + 加载 `UnrealEditor-Foothold.dll`；Python 可见
  `FootholdMoverComponent` / `FootholdComponent` / `FootholdCharacter`。

按 README 的 Quick start，真正启用能力还需给 Pawn 换上
`UFootholdMoverComponent` + `UFootholdComponent`（替换当前 ALS 的 CMC 角色），
并用 `Foothold.SpawnDemo` 生成练习场；动画姿态需从
`UFootholdComponent::GetAnimData()` 自己接（Core 不含动画资产）。
这一步属于架构变更，待与用户确认后执行。

## 启用 Foothold-Core Pawn

按用户确认执行"启用"：不自己造输入资产，接 `AFootholdCharacter` 自带的
`SetScriptedMove(FVector)` / `PressJump()`（BlueprintCallable）现成接口。

- `Megastructure.Build.cs` 加 `Foothold` 依赖。
- `MegastructureGameMode::InitGame`：`DefaultPawnClass = AFootholdCharacter::StaticClass()`
  （替换 ALS 的 `B_Als_Character_C` 软引用）。该 Pawn 是 `APawn` +
  `IMoverInputProducerInterface`，自带 `UFootholdMoverComponent`（mantle/ledge hang/
  ladders）、`UFootholdComponent`、胶囊、Mesh、SpringArm、Camera。
- `MegastructurePlayerController::PlayerTick`：改用 `APawn*`，左摇杆对
  `AFootholdCharacter` 调 `SetScriptedMove`（按 ControlRotation Yaw 换算的世界方向），
  跳跃区短按调 `PressJump`；非 Foothold Pawn 仍走原来的 `ACharacter` 分支。
- 验证：UBT `Result: Succeeded`、UAT `ExitCode=0`、真机正常启动（巨构/天空/烘焙光照/摇杆在）；
  `-ExecCmds="Foothold.SpawnDemo"` 在真机生成了 `FOOTHOLD CORE DEMO` 练习场
  （`build/ue-fh-demo.png`），确证 Pawn 与 Mover/Foothold 模式在移动端跑起来。

**待办（未继续调试）**：`AFootholdCharacter` 的 `USkeletalMeshComponent` 没设
SkeletalMesh / AnimClass，角色当前不可见；README 建议建 BP 子类并设 Mesh、Anim Class、
IMC 与 Move/Look/Jump Actions，动画姿态从 `UFootholdComponent::GetAnimData()` 接
（`EFootholdKind`、手脚 IK 目标、MantleProgress 等）。另外左摇杆 `SetScriptedMove`
的一次真机滑动未见明显画面位移，尚未确证输入生效。

## Foothold Pawn 可见性与输入链排查

- 建 `AFootholdCharacter` 的 BP 子类 `/Game/Characters/BP_MegaFoothold`
  （`setup_foothold_bp.py`）：Mesh 用 `/ALS/ALS/Character/SKM_Als`，
  `DefaultMappingContext=/Game/Input/IMC_Default`，
  `Move/Look/JumpAction` 用模板 `IA_Move/IA_Look/IA_Jump`。
  `MegastructureGameMode::InitGame` 软引用加载 `BP_MegaFoothold_C`。
- 角色一开始仍不可见：BP 资产与 CDO 属性都正确，根因是**软引用的 BP 类没被 cook**；
  `DefaultGame.ini` 加 `+DirectoriesToAlwaysCook=(Path="/Game/Characters")` 后，
  `build/ue-fhbp-final.png` 里紫色 Mannequin 正常显示。
- 左摇杆改走库自带 EnhancedInput 链：`InjectInputForAction(IA_Move, Axis2D)`
  让 `AFootholdCharacter::OnMove` 接 `PlayerMoveInput`（与 `IA_Als_Look` 注入同套路），
  `SetScriptedMove` 保留为 IA 缺失时的回退。
- **仍未确证移动生效**：注入后真机滑动的画面差异极小（0.43% 像素）；
  `GEngine->AddOnScreenDebugMessage` 屏显在这台设备上不出现，
  `adb logcat` 也抓不到任何 UE 日志，现有可观测手段失效。
  已确认 `UMoverComponent` 会自动把实现 `IMoverInputProducerInterface` 的 Actor
  加入 `InputProducers`（`MoverComponent.cpp:466-487`），输入接线本身无误。
- 另记：`UCharacterMoverComponent` 默认只含 Walking/Falling/Flying，
  `StartingMovementMode=Falling`，**Swimming 需手动加 `USwimmingMode`**；
  `AFootholdCharacter` 的 BP 未设 AnimClass，角色当前是静态参考姿势。

## 触摸输入失效根因与修复（在 Mover+Foothold 方案内）

排查路径：用 `Mover.LocalPlayer.ShowTrail`（画出短竖线，Mover 模拟在跑）、
`foothold.Debug 1`、`EnableAllScreenMessages` 等现成命令，并用键盘 W 做分流实验
（走 `IMC_Default` 原生映射，绕开触摸轮询）确认不是输入链或插件选型问题。
把 `BP_MegaFoothold` 的 Mover 组件 `StartingMovementMode` 从 `Falling` 改 `Walking`
也无效，排除了落地/模式切换。

**真正根因**：`MegastructurePlayerController::PlayerTick` 里残留
`if (!Char) return;`（`Char = Cast<ACharacter>(GetPawn())`），而
`AFootholdCharacter` 是 `APawn` 不是 `ACharacter`，所以整个触摸轮询、
`InjectInputForAction(IA_Move)`、视角注入、屏显都在开头直接返回。
摇杆圆点偏移只是 `UI_TouchSimple` 的 Slate 层自己在响应触摸。
改为 `if (!FootholdPawn && !Char) return;` 后：

- 真机左摇杆滑动画面差异 **15.5% 像素**（修复前 0.0015%），绿色台沿移出画面、
  巨构立面与地面透视明显变化，`build/ue-fix-after.png`，移动生效。
- `Mover.LocalPlayer.ShowTrail` 的蓝色竖线、`foothold.Debug 1` 与
  `Mover.LocalPlayer.ShowTrajectory/ShowCorrections` 是这套方案可用的现成可观测手段；
  `GEngine->AddOnScreenDebugMessage` 需 `EnableAllScreenMessages`（
  `bEnableOnScreenDebugMessages` 默认未开）。

**仍待查**：右摇杆镜头旋转回归未生效（3e-05 像素变化），
`IA_Als_Look` 注入链在 Foothold Pawn 下需再对一次；
跳跃区短按有 2.2% 画面变化但 BP 无 AnimClass，看不到跳跃姿态。
`UCharacterMoverComponent` 默认不含 `USwimmingMode`，游泳要手动加。

## 镜头旋转修复（注入值量级与死区不匹配）

用 `EnableAllScreenMessages` + 临时屏显定位到确凿证据：
`[LOOK] ia=Y move=(0.00,0.00) look=(0.28,0.00) yaw=0.0` ——
右摇杆轮询读到了 0.28，`AlsLookAction` 也加载了，但 ControlRotation.Yaw 恒为 0。

根因：`IA_Als_Look` 自带 `InputModifierScaleByDeltaTime`，注入后
`OnAlsLook` 收到的值约 `0.28 × Δt ≈ 0.0045`，被 `LookDeadZone=0.08`
直接过滤，`Pow(Mag,1.4)` 又会进一步压小响应，因此 `SetControlRotation`
从未执行。Mover 不回写 ControlRotation（全插件无 `SetControlRotation` 调用），
`AFootholdCharacter` 的 `CameraBoom->bUsePawnControlRotation=true` 会读它。

修复：`LookDeadZone=0.08` → `0.0005`（与缩放后量级一致）、
响应曲线 `Pow(Mag,1.4)` → `Pow(Mag,1.05)`，`LookSpeed=180` 保持可调。
真机右摇杆滑动画面差异 **35.4% 像素**（修复前 3e-05），巨构立面转出画面、
角色由背面变侧身，`build/ue-lookfix-after.png`，镜头旋转恢复。
若嫌快，直接调小 `LookSpeed`。

## 镜头手感简化与真机测试坐标坑

用户指出旋转手感是我自己实现的（死区、`Pow` 响应曲线、`LookSpeed`、
`SetControlRotation` 累加），难用。曾尝试改走库自带的
`AFootholdCharacter::OnLook`（BP 已绑 `IA_Look`，`AddControllerYawInput/PitchInput`），
但按用户确认最终**回到已验证的 `SetControlRotation` 链，去掉全部自创手感参数**：
`OnAlsLook` 现在只做 `Yaw += V.X * LookSpeed`、`Pitch` 钳制 ±80° 并写回，
只留一个可编辑的 `LookSpeed=180`；`LookDeadZone`、`Pow`、`LookScale` 全部删除。

**测试坐标坑（重要）**：这台设备的屏幕在 `1080x2400`（截图 2400×1080）与
`1220x2712`（截图 2712×1220）之间波动。adb `input touchscreen swipe` 用的是
物理坐标，若沿用上一次分辨率的摇杆坐标会落到画面外，表现为"功能没生效"。
曾据此误判"库自带 OnLook 链没复现成功"和"已验证链也失效"。
**每次真机操作前先 `adb shell wm size` 并换算**：
2400×1080 时右摇杆中心约 `(2210,895)`、左摇杆约 `(290,895)`；
2712×1220 时右摇杆约 `(2500,1010)`、左摇杆约 `(330,1010)`。
用 2400×1080 的正确坐标复验，镜头旋转画面差异 **31.4% 像素**
（`build/ue-correct-after.png`），功能正常。

## 在 MIT Core 内补 Climbing 模式（任何墙面可爬）

用户要求"任何地方都可以攀爬"，Core 只有 Mantle/LedgeHang/Ladder，
Climbing 模式属于 Pro。为不换插件、不付费，基于 MIT Core 现成契约补齐：
`FootholdModeNames::Climbing`、`EFootholdKind::Climb`、`Foothold_Climbing` tag、
`FFootholdInputs::bClimbTogglePressed`、`UFootholdComponent::RequestClimbToggle()`、
`ClimbCooldownUntilMs`、`UFootholdTraceLibrary::FindWall()/IsClimbable()`、
`ClimbHandHeight/ClimbFootDepth/StepLength` 动画参数，以及
`UFootholdLedgeHangMode.cpp:161-172` 已写好的 `ExitTo(Climbing)` 交接都在 Core 里。

- 新增 `Modes/FootholdClimbMode.h/.cpp`：贴墙（`WallGap`）、面朝墙、
  沿墙切向 + 朝墙输入转向上爬（`ClimbSpeed=120`）、到顶 `FindLedge` 翻出 Mantle、
  drop/jump/crouch 脱手 `ExitToAir`、墙面丢失自动脱离，状态写 `FFootholdSyncState`
  （AnchorLocation/SurfaceNormal/TravelDirection/TimeInMode），天然带 Mover 预测/回滚。
- 新增 `Transitions/FootholdClimbStartTransition.h/.cpp`：`AllowedFromModes` =
  Walking/Falling/LedgeHang，`FindWall` 判 `bClimbable`，入口用
  `bClimbTogglePressed` 或朝墙 `GetPlanarIntent` dot ≥0.5，带 ClimbCooldown。
- `FootholdDefaults.cpp` 注册（transition 放数组**末尾**，否则会挤掉 LadderStart）；
  `FootholdSharedSettings.h` 的 `ClimbPolicy` 默认改 `AnySteepSurface`。
- **BP 资产坑**：`BP_MegaFoothold` 序列化的 `Transitions` 数组长度固定 3，
  C++ 构造新增的第 4 个子对象会被覆盖丢弃。用 Editor Python
  `unreal.new_object(FootholdClimbStartTransition, outer=m)` 追加并
  `compile_blueprint` + `save_loaded_asset` 后，CDO 实查为
  7 模式（含 Climbing）+ 4 transitions（含 ClimbStart），
  `ClimbPolicy=ANY_STEEP_SURFACE`、`MinWallAngle=70`、`TraceChannel=ECC_Visibility`。

验证：UBT `Result: Succeeded`、UAT `ExitCode=0`；真机连续前进靠近巨构墙面后
角色明显离地抬高、Mover ShowTrail 出现垂直轨迹（`build/ue-climb-wall2.png`），
攀爬链路很可能已生效，但 BP 无 AnimClass 仍是 T-pose，且设备抓不到 UE 日志，
没有状态屏显级确证。动画表现（Fab 免费 Free Animation Library 或程序化姿态）
与 `ClimbToggleAction` 触摸入口仍是待办。

## 日志根因、攀爬真机确证与动画现状

**UE 日志抓不到的根因**：tag 就是 `UE`（`D UE : ...LogTemp: [megastructure-touch] ...`），
日志一直在写；main buffer 只有 8MiB，被 `ThermalHAL` 刷了 89 万行（最近 300 行全是它），
UE 日志被环形缓冲冲掉，`adb logcat -c` 后若不重启 app 也无新日志。
修法：`adb logcat -G 32M` 加大缓冲，重启 app 后用
`adb logcat -d -v threadtime -s UE:V` 精确抓；console 加
`Log LogMover Verbose,Log LogFoothold Verbose` 可看到模式切换。

**攀爬真机确证**（2400×1080，左摇杆 (290,895)→(290,635) 连续前进）：
`LogFoothold: Verbose: Walking -> Climbing`，随后 `Climbing -> Falling`、
`Falling -> Mantle`、`Mantle -> Walking`。修复两处后 Climbing 能持续约 64 帧
（frame 1197→1261，约 1 秒 / 120cm 爬升）：
1. `UFootholdClimbMode` 首帧用 `-Ctx.Forward` 朝角色背后探测，导致进入同帧就 `Leave`；
   改为 `Ctx.Forward`。
2. `TryMantleOffTop` 首帧就把脚上方 60cm 的边缘当墙顶翻出；加
   `State.TimeInMode >= 0.3f` 且 `Ledge.EdgePoint.Z >= 胶囊中心 + HandReach` 才算到顶。

**动画**：BP 的 Mesh 设了现成 `AB_Als_C`，但它是 `UAlsAnimationInstance`，
依赖 `AAlsCharacter` 的状态，挂在 `AFootholdCharacter` 上拿不到数据，
真机仍是 A-pose（`build/ue-anim-idle.png`）。要有动画表现需新建不依赖 ALS 的
AnimBP / `UAnimInstance`，读 `UFootholdComponent::GetAnimData()` 的
`EFootholdKind`、手脚 IK 目标并播现成动画序列；这一步待确认后实现。

## 右半区视角改为第三人称现成的增量规则

参考：模板 `IA_MouseLook` 映射 `Mouse2D`（`BaseInput.ini` 的
`Mouse2D Sensitivity=0.07`），Mouse2D 即每帧相对增量、停手为 0。
此前用 `FStick` 的"相对按下点偏移比例"当摇杆量，按住不动也会持续转，手感差。

- 右半区不再有摇杆原点/半径：任意位置按下即为视角滑动，按帧
  `FrameDelta = 当前触点 - 上一帧触点` 注入 `IA_Als_Look`（`LookPixelsPerUnit=8`），
  停手时 FrameDelta=0 立即停止；左半区移动摇杆逻辑不变。
- `[megastructure-touch]` 诊断日志加 `yaw` 便于验证。
- 真机日志确证：右半区按住不动 2.5s 期间连续 5 条
  `look=(0.00,0.00) yaw=144.5` 完全不变；随后滑动
  `look=(3.00,0.00) yaw=173.9`，滑动期间约 63°/s。
