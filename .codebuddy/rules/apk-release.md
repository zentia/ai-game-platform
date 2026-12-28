---
description: 改完 Android APK 相关代码后，出包、等 CI、下载并 adb 安装到真机的闭环流程
alwaysApply: true
enabled: true
---

# APK 出包与真机验收

本仓库是「单 APK + proot + 内嵌 Godot 原生巨构」形态。改动 `app/**`、
`.github/workflows/release.yml`、影响 APK 的 `scripts/**` 后，代码改完并不算完成：
在用户要求出包 / 安装 / 验收时，要主动跑完下面的闭环，而不是只报告「本机无法构建」。

## 流程

1. 静态自检：Java 语法（`javac` 只做语法解析，缺 Android SDK 的语义错误属环境正常）、
   `app/AndroidManifest.xml` 与 `.github/workflows/release.yml` 的格式解析。
2. 确认前置条件：`adb devices` 有在线设备；`GITHUB_TOKEN`（需 `actions: write`）
   或仓库根 `.github-token` 存在。缺凭据就直接说明缺什么，不要伪装成已触发 CI。
3. 执行 `node scripts/ship-apk.mjs`：触发 `release.yml` 的 `workflow_dispatch` →
   轮询 run 到 `completed/success` → 找本次更新的 `workbuddy.apk` release 资产 →
   分片下载 → `adb install -r` → `adb shell am start -n io.dsh.workbuddy/.MainActivity`。
   - CI 已由用户手动触发时：`node scripts/ship-apk.mjs --no-trigger`
   - 已有本地 APK 只需安装：`node scripts/ship-apk.mjs --install-only --out build/workbuddy.apk`
   - 只出包不装：`--no-install`
4. 验收：`adb shell pm path io.dsh.workbuddy` 确认包在；启动后确认**直达巨构（横屏）**、
   右上角常驻 `CLI` / `3000` 两个快捷按钮。失败如实报告退出码与错误行，不要声称已安装。

## 约束

- 不自动 `git tag` / `git push` / 创建 Release；默认是 `workflow_dispatch` 到 `ref=main`。
  需要干净版本 tag 时由用户自己打 `v*` tag，再用 `--no-trigger` 等它。
- token 只从环境变量或 `.github-token`（已 gitignore）读，绝不写入仓库、命令行参数或日志。
- 架构不变：proot / `ServerService` / `Boot` / 18081 CLI Web UI / 18082 静态服务 /
  `three-watch` + `boot.gd` 热重载链都要保留。
- `.codebuddy/` 是项目数据目录，不要删除。
