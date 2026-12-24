# 毛线星球 · Yarn Planet — 适配说明

上游：<https://github.com/makerjackie/yarn-planet>，commit `9ba74bf`，MIT（见 `LICENSE`）。
第三方依赖许可见 `THIRD_PARTY_NOTICES.md`，Vite 产物内另附 `bundle/licenses.md`。

上游所有模型、角色、动画、着色器与音效均由代码生成，没有导入美术/音频素材；
`bundle/og.jpg` 与 `bundle/chapter2/og.jpg` 是上游仓库自带的社交分享预览图。

## 本仓库做的改动

- PC 侧 `scripts/stage-yarn-planet.mjs` 下载上游 tarball、`npm ci`，用
  `vite build --base=./` 产出相对路径静态包，提交到 `bundle/`；设备侧不跑 npm/vite。
- `src/net/online.ts` 的 `apiOrigin()` 强制返回 `null`：旁路部署没有 Cloudflare
  Worker / Durable Object，避免 WebSocket 无限重连与 `/api/threads` 404。
  离线状态下标题页不显示其他玩家留下的线，其余玩法（含存档）不受影响。
- `src/chapter-select.ts` 的 `chapterPath()` 改为按 `location.pathname` 推导部署根，
  使 `/yarn-planet/` 与 `/yarn-planet/chapter2/` 之间切换不用写死站点根路径。
- 两个 `index.html` 补 `user-scalable=no`、JS 错误/未处理拒绝上报到 `/__diag`，
  以及把 `#world canvas` 标成 `id="canvas"`（供 three-watch 的诊断片段读真实尺寸）。
- `build.mjs` 把 bundle 增量复制到 three-watch 的部署目录；`meta.json` 提供大厅卡片与横屏声明。

上游自带的移动端摇杆 / 跳跃 / 交互 / 收线按钮、`pointer: coarse` 画质预算、
`canvas{touch-action:none}` 与 `overscroll-behavior:none` 均原样保留，无需额外触摸适配层。
