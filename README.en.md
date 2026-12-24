# AI Mini-Game Platform (Android)

[中文](README.md) | English

> An **AI mini-game platform** on your phone: a portrait game lobby with 18 playable titles, plus the WorkBuddy Code CLI for AI sessions, an integrated terminal and the automation loop. See [doc/AI_GAME_ENGINE_LOOP.md](doc/AI_GAME_ENGINE_LOOP.md) for the orchestration details.

**WorkBuddy Code CLI**, Node.js, a minimal Linux rootfs, a built-in git runtime and this repository's working tree are packed into an Android APK. Install it on a tablet or phone to play three.js / Godot Web games and use the WorkBuddy Web UI — no PC or Termux required. The product layer is now branded "AI 小游戏平台" (app name, icon, notifications), but **the CLI is still the foundation**: `127.0.0.1:18081` is its Web UI and the CLI's `SessionStart` hook starts the platform service.

> Unofficial project: the build scripts download the CLI from the official npm package; this repository ships build scripts only, no binaries.

## Platform

- **Game lobby**: `http://127.0.0.1:18082/`, cards generated from the deploy directory, `/__games` for the list. The floating ☰ panel pins "Lobby / AI assistant / Sync / Refresh" and a red ✕ close at the top while the game list scrolls independently. The overlay can be dragged, resized, minimized, and has a prominent red close button.
- **18 titles**: 4 Godot projects (`godot/afpc`, `cogito`, `pong`, `roguelite`) plus 14 static bypass titles (`three/<id>/`). `meta.json` declares orientation; artifacts live in `godot-web/<id>/`.
- **Auto loop**: the service fetches + ff-only merges `main` every 5 minutes (or via the panel's "Sync latest"); the guard discovers new games and starts a watcher for each — Godot projects export headlessly, static bypass titles are synced directly with an auto-reload snippet injected, and pages poll `__build` to reload. Removing `three/<id>/` or `godot/<id>/` cleans up the deployed directory automatically.
- **Direction**: new titles go through the `three/<id>/` static bypass. The Godot mainline is frozen at the existing 4 projects; the 4.3 engine and Web export templates are maintained on demand (`/__upgrade`), and the guard skips local export watchers when templates are missing instead of spamming errors. CI export (`afpc`) and cloud orchestration stay but do not expand.
- **Notifications**: the mandatory foreground-service notification is lowered to `IMPORTANCE_MIN` ("后台服务运行中 · 点击打开游戏大厅"); when a CLI task finishes, a `Stop` hook pushes an "AI 任务完成" notification through 18082's `/__notify` queue.

## Disclaimer

- This is an **unofficial** project, not affiliated with, authorized, sponsored or endorsed by Microsoft Corporation.
- The repository contains **no Microsoft binaries or source code**. `scripts/fetch-assets.sh` only lets *you* download components from official endpoints.
- The APK attached to a Release is the author's **personal build**, intended for running on hardware the author owns, and is not offered for redistribution. Build it yourself with `bash build.sh`.
- **proot** is distributed with the APK and comes from Termux under **GPLv2**; source: <https://github.com/termux/proot>.
- Game licenses and credits live in each title's `CREDITS.md`; upstream assets keep their own licenses.
- Any compliance responsibility arising from use of this project rests with the user.

## What it can do

- **AI mini-game platform**: portrait lobby, 18 titles, auto sync + auto build, page auto-reload, orientation from `meta.json`
- **AI assistant**: a highlighted orange button pinned at the top of the floating ☰ panel; opens a draggable/resizable CLI window over the game page (red ✕ close, gray — minimize)
- **WorkBuddy Web UI**: the `codebuddy --serve` interface, rendered full-screen in a WebView (`127.0.0.1:18081`)
- **Integrated terminal**: ships Ubuntu 24.04 + bash, Node.js 22 and a built-in git runtime
- **Persistent sessions, memory and sign-in**: stored under `persist/`, surviving app upgrades
- **Edit files on your phone**: `/sdcard` is mounted into the Linux side
- **Works offline**: both the CLI and the platform service run locally
- **Stays alive in background**: a foreground service keeps everything running
- **Local authentication**: the CLI's `--auth password` generates a random password; the app signs in automatically on first launch and keeps the 30-day session; passwords are masked in logs
- **File upload / download**: pick local files from the Web UI; downloads go through DownloadManager into `Download`

## How it fits together

```
APK (assets)
├── rootfs.tar.gz        Ubuntu 24.04 base (aarch64)
├── cli.tar.gz           WorkBuddy Code CLI (npm @tencent-ai/codebuddy-code)
├── node.tar.gz          Node.js 22 LTS (arm64)
├── git.tar.gz / git-meta.tar.gz   built-in git runtime and repo metadata
├── repo.tar.gz          this repository's working tree (tracked files)
├── proot + loader       proot from Termux
└── ca-certificates.crt  root certs (CLI HTTPS)
        │ unpacked into app-private storage on first launch
        ▼
proot -0 -r rootfs …  /opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve --port 18081
        └─ CLI SessionStart hook → scripts/ensure-universe.mjs → 18082 service + per-game watchers
        ▼
full-screen WebView → lobby 18082 / WorkBuddy page 18081
```

Directories under `persist/` are bind-mounted into the container:

| Host | Inside | Contents |
| --- | --- | --- |
| `persist/.codebuddy` | `/root/.codebuddy` | sessions, memory, sign-in state and settings (incl. `Stop` hook) |
| `persist/.copilot` | `/root/.copilot` | Copilot-related config |
| `persist/workspace` | `/root/workspace` | workspace (with `workbuddy-godot/` repo and `godot-web/` artifacts) |

`/sdcard` is also mounted at the same path inside the container. On first launch, if `/sdcard/Download/codebuddy-backup.tar.gz` exists, its `.codebuddy` and `.copilot` data is imported automatically.

## Requirements

| Item | Requirement |
| --- | --- |
| OS | **Android 8.0 (API 26)+**, `targetSdkVersion=28` |
| CPU | **arm64-v8a (aarch64) only** |
| RAM | **4GB+** recommended, 8GB is comfortable |
| Storage | APK ~**290MB**, **~500MB+** after first-launch extraction |
| Root | **Not required** (proot is a userspace container) |
| WebView | system Android System WebView (Chromium, WebGL2 needed) |
| Network | not needed for first launch; needed for sign-in, model calls and repo sync |

Not supported: x86/x86_64 emulators, Windows Subsystem for Android, 32-bit ARM devices, Android 7 and below.

## Build

Requires an **aarch64 Linux** host (the aapt2 we use is an ARM build), **JDK 17** and **Node.js 18+**.

```bash
bash scripts/fetch-assets.sh      # downloads CLI, Node.js, Ubuntu rootfs, proot, arm64 aapt2; runs pack-bootstrap.sh at the end
bash build.sh                     # produces build/workbuddy.apk
adb install -r build/workbuddy.apk
```

`fetch-assets.sh` resolves the latest CLI version from npm by itself, so bumping the version needs no code change. The launcher icon lives in `app/res/mipmap-*/ic_launcher.png` (5 densities) — replace those directly, or edit `icon-src.webp` and run `npm run icon`.

## First launch

- Install the APK directly (allow "unknown sources")
- About 500MB is extracted into app-private storage on first launch, ~1–2 minutes; seconds afterwards
- A "built for an older Android" warning is normal
- Sign-in and model calls need network; platform content (games, scripts) syncs `main` automatically

## Known limitations

- **arm64** devices only
- First launch is slow (extraction), with progress shown on screen
- `targetSdkVersion=28` is needed to execute Linux binaries from app-private storage
- Platform content auto-syncs, but upgrading the App / CLI itself still requires reinstalling the APK
- Adapting external Godot repos is costly (engine version fragmentation, export templates, GDExtension, native input), so new titles use the static bypass

## CI

Pushing a `v*` tag builds the APK on `ubuntu-24.04-arm` and attaches it to the GitHub Release (`.github/workflows/release.yml`); `build_godot_web.yml` is an optional cloud Godot Web export.

## License

Code is MIT licensed, see [LICENSE](LICENSE).

Unofficial project, not affiliated with Microsoft; the repository ships build scripts only and components are downloaded from official endpoints by the user. Games and their assets follow their respective upstream licenses, see the `CREDITS.md` in each directory.
