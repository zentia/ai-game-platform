# WorkBuddy for Android

[中文](README.md) | English

> Goal: turn this repo into a **WorkBuddy + Godot** mobile AI game engine; see [doc/AI_GAME_ENGINE_LOOP.md](doc/AI_GAME_ENGINE_LOOP.md) for the orchestration loop.

**WorkBuddy Code CLI**, Node.js and a minimal Linux rootfs packed into an Android APK. Install it on a tablet or phone and use the WorkBuddy Web UI — no PC or Termux required.

> Unofficial project: the build scripts download the CLI from the official npm package; this repository ships build scripts only, no binaries.

## Disclaimer

- This is an **unofficial** project, not affiliated with, authorized, sponsored or endorsed by Microsoft Corporation.
- The repository contains **no Microsoft binaries or source code**. `scripts/fetch-assets.sh` only lets *you* download components from official endpoints.
- The APK attached to a Release is the author's **personal build**, intended for running on hardware the author owns, and is not offered for redistribution. Build it yourself with `bash build.sh`.
- The launcher icon uses the WorkBuddy icon for personal builds only and does not imply endorsement.
- **proot** is distributed with the APK and comes from Termux under **GPLv2**; source: <https://github.com/termux/proot>.
- Any compliance responsibility arising from use of this project rests with the user.

## What it can do

- **WorkBuddy Web UI**: the `codebuddy --serve` interface, rendered full-screen in a WebView
- **Integrated terminal**: ships Ubuntu 24.04 + bash and Node.js 22
- **Persistent sessions, memory and sign-in**: stored under `persist/`, surviving app upgrades
- **Edit files on your phone**: `/sdcard` is mounted into the Linux side
- **Works offline**: the server runs locally on the device (`127.0.0.1:18081`)
- **Stays alive in background**: a foreground service keeps the server running
- **Local authentication**: the CLI's `--auth password` generates a random password; the app signs in automatically on first launch and keeps the 30-day session; passwords are masked in logs
- **File upload / download**: pick local files from the Web UI; downloads go through DownloadManager into `Download`
- **Logs on demand**: long-press anywhere to read `workbuddy-apk.log`; tap the log to reload the page

## How it fits together

```
APK (assets)
├── rootfs.tar.gz        Ubuntu 24.04 base (aarch64)
├── cli.tar.gz           WorkBuddy Code CLI (npm @tencent-ai/codebuddy-code)
├── node.tar.gz          Node.js 22 LTS (arm64)
├── proot + loader       proot from Termux
└── ca-certificates.crt  root certs (CLI HTTPS)
        │ unpacked into app-private storage on first launch
        ▼
proot -0 -r rootfs …  /opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve --port 18081
        ▼
full-screen WebView → http://127.0.0.1:18081/
```

Directories under `persist/` are bind-mounted into the container:

| Host | Inside | Contents |
| --- | --- | --- |
| `persist/.codebuddy` | `/root/.codebuddy` | sessions, memory, sign-in state and settings |
| `persist/.copilot` | `/root/.copilot` | Copilot-related config |
| `persist/workspace` | `/root/workspace` | workspace (CLI default working dir) |

`/sdcard` is also mounted at the same path inside the container. On first launch, if `/sdcard/Download/codebuddy-backup.tar.gz` exists, its `.codebuddy` and `.copilot` data is imported automatically.

## Requirements

| Item | Requirement |
| --- | --- |
| OS | **Android 8.0 (API 26)+**, `targetSdkVersion=28` |
| CPU | **arm64-v8a (aarch64) only** |
| RAM | **4GB+** recommended, 8GB is comfortable |
| Storage | APK ~166MB, **~500MB** after first-launch extraction |
| Root | **Not required** (proot is a userspace container) |
| WebView | system Android System WebView (Chromium) |
| Network | not needed for first launch; needed for sign-in and model calls |

Not supported: x86/x86_64 emulators, Windows Subsystem for Android, 32-bit ARM devices, Android 7 and below.

## Build

Requires an **aarch64 Linux** host (the aapt2 we use is an ARM build), **JDK 17** and **Node.js 18+**.

```bash
bash scripts/fetch-assets.sh      # downloads WorkBuddy Code CLI, Node.js, Ubuntu rootfs, proot, arm64 aapt2
bash build.sh                     # produces build/workbuddy.apk
adb install -r build/workbuddy.apk
```

`fetch-assets.sh` resolves the latest CLI version from npm by itself, so bumping the version needs no code change.

- Change the icon: replace `icon-src.webp`, then `node make-icon.js`

## First launch

- Install the APK directly (allow "unknown sources")
- About 500MB is extracted into app-private storage on first launch, ~1–2 minutes; seconds afterwards
- A "built for an older Android" warning is normal
- Sign-in and model calls need network

## Known limitations

- **arm64** devices only
- First launch is slow (extraction), with progress shown on screen
- `targetSdkVersion=28` is needed to execute Linux binaries from app-private storage
- No auto-update; upgrading the CLI version requires rebuilding and reinstalling the APK (the new CLI is unpacked automatically)

## CI

Pushing a `v*` tag builds the APK on `ubuntu-24.04-arm` and attaches it to the GitHub Release (`.github/workflows/release.yml`).

## License

Code is MIT licensed, see [LICENSE](LICENSE).

Unofficial project, not affiliated with Microsoft; the repository ships build scripts only and components are downloaded from official endpoints by the user. The launcher icon uses the WorkBuddy icon and is intended for personal builds.
