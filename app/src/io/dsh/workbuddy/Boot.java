package io.dsh.workbuddy;

import android.content.Context;
import android.os.Build;
import android.util.Log;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

/** 负责：解压资源、启动 proot、拉起 WorkBuddy Code CLI 服务、写日志 */
public final class Boot {
    public static final String TAG = "WorkBuddyAPK";
    public static final int PORT = 18081;
    /** 每次改动解压/启动逻辑都要加一，用于判断是否需要重新解压 */
    private static final String BUILD = "1.0-workbuddy";

    private static volatile Process proc;
    private static Context appCtx;
    private static volatile boolean starting = false;
    private static volatile boolean watching = false;
    private static volatile long lastExit = 0;
    private static File base;
    private static File logFile;
    private static String cliVersion = "unknown";
    private static volatile String gatewayPassword = null;
    private static volatile String passwordSource = "未获取";
    private static volatile int restartCount = 0;
    private static volatile int lastExitCode = -1;

    private static final String[] LOG_TAIL = new String[8];
    private static int logTailPos = 0;
    private static final long LOG_MAX_BYTES = 1024 * 1024;
    private static BufferedWriter logWriter;
    private static volatile String state = "idle";

    /** 加载页用的细粒度启动阶段：不再只显示笼统的「服务就绪」。 */
    private static final int PHASE_TOTAL = 10;
    private static volatile int phaseStep = 0;
    private static volatile String phaseLabel = "等待启动";
    private static volatile long startedAt = 0;
    private static volatile String lastLogLine = "";
    private static File bootPhaseFile;

    public static int phaseStep() { return phaseStep; }
    public static int phaseTotal() { return PHASE_TOTAL; }
    public static String phaseLabel() { return phaseLabel; }
    public static long elapsedMs() {
        return startedAt == 0 ? 0 : System.currentTimeMillis() - startedAt;
    }
    public static String lastLog() { return lastLogLine; }

    /** 最近 n 条启动日志，按时间从旧到新；单条太长时由 UI 截断。 */
    public static synchronized String[] lastLogs(int n) {
        int count = Math.min(Math.min(logTailPos, LOG_TAIL.length), n);
        String[] out = new String[count];
        for (int i = 0; i < count; i++) {
            out[i] = LOG_TAIL[(logTailPos - count + i) % LOG_TAIL.length];
        }
        return out;
    }

    public static synchronized String diagnostics() {
        return "重启 " + restartCount + " 次 · 上次退出 code=" + lastExitCode
                + " · proot " + (proc == null ? "已退出" : "运行中")
                + " · 配置密码 " + passwordSource;
    }

    /** proot 内启动链自己写的阶段文件：Java 侧看不到 shell 内部进度，靠它回传。 */
    public static String externalPhase() {
        if (bootPhaseFile == null || !bootPhaseFile.isFile()) return "";
        try {
            String s = new String(java.nio.file.Files.readAllBytes(bootPhaseFile.toPath()),
                    StandardCharsets.UTF_8).trim();
            int nl = s.indexOf('\n');
            if (nl >= 0) s = s.substring(0, nl);
            return s.length() > 120 ? s.substring(0, 120) : s;
        } catch (Throwable t) {
            return "";
        }
    }

    private static void phase(int step, String label) {
        phaseStep = step;
        phaseLabel = label;
        log("[" + step + "/" + PHASE_TOTAL + "] " + label);
    }

    private static final String[] TAIL = new String[40];
    private static int tailPos = 0;

    /** 注入 index.html：在点击手势内同步复制，绕开 Android WebView 缺失的 clipboard-write 权限 */
    private static final String CLIPBOARD_PATCH =
            "<script data-workbuddy-clipboard=\"1\">\n"
            + "/* workbuddy-webview-clipboard */\n"
            + "(function () {\n"
            + "  var state = { bridge: 'no', textarea: '-', selection: '-' };\n"
            + "  function report(text) {\n"
            + "    try {\n"
            + "      var d = document.createElement('div');\n"
            + "      d.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;padding:10px;background:#111;color:#0f0;font:12px monospace;white-space:pre-wrap;pointer-events:none;border:1px solid #0f0';\n"
            + "      d.textContent = 'WB copy diag: ' + text;\n"
            + "      document.body.appendChild(d);\n"
            + "      setTimeout(function () { d.remove(); }, 10000);\n"
            + "    } catch (e) {}\n"
            + "  }\n"
            + "  function copyText(text, code) {\n"
            + "    if (window.WorkBuddyClipboard && window.WorkBuddyClipboard.copyText) {\n"
            + "      state.bridge = 'yes';\n"
            + "      try { if (window.WorkBuddyClipboard.copyText(text)) return true; } catch (e) {}\n"
            + "    }\n"
            + "    try {\n"
            + "      var t = document.createElement('textarea');\n"
            + "      t.value = text;\n"
            + "      t.setAttribute('readonly', '');\n"
            + "      t.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:.01;pointer-events:none;font-size:16px';\n"
            + "      document.body.appendChild(t);\n"
            + "      t.focus(); t.select(); t.setSelectionRange(0, text.length);\n"
            + "      var ok = document.execCommand('copy');\n"
            + "      document.body.removeChild(t);\n"
            + "      state.textarea = String(ok);\n"
            + "      if (ok) return true;\n"
            + "    } catch (e) { state.textarea = 'err:' + e; }\n"
            + "    // 部分 WebView 只对真实选区放行 execCommand('copy')\n"
            + "    try {\n"
            + "      var sel = window.getSelection();\n"
            + "      var range = document.createRange();\n"
            + "      range.selectNodeContents(code);\n"
            + "      sel.removeAllRanges(); sel.addRange(range);\n"
            + "      var ok2 = document.execCommand('copy');\n"
            + "      sel.removeAllRanges();\n"
            + "      state.selection = String(ok2);\n"
            + "      if (ok2) return true;\n"
            + "    } catch (e) { state.selection = 'err:' + e; }\n"
            + "    return false;\n"
            + "  }\n"
            + "  document.addEventListener('click', function (ev) {\n"
            + "    var el = ev.target;\n"
            + "    var btn = el && el.closest ? el.closest('.copy-affordance button') : null;\n"
            + "    if (!btn) return;\n"
            + "    var box = btn.closest('.markdown-code-block');\n"
            + "    if (!box || box.querySelector('.mermaid-toolbar')) return;\n"
            + "    var code = box.querySelector('pre') || box.querySelector('code');\n"
            + "    if (!code) return;\n"
            + "    var text = code.textContent || code.innerText || '';\n"
            + "    if (!text) return;\n"
            + "    if (copyText(text, code)) {\n"
            + "      ev.stopPropagation(); ev.preventDefault();\n"
            + "      btn.style.color = '#22c55e';\n"
            + "      setTimeout(function () { btn.style.color = ''; }, 1500);\n"
            + "    } else {\n"
            + "      report('secure=' + window.isSecureContext + ' clipboard=' + !!navigator.clipboard\n"
            + "        + ' bridge=' + state.bridge + ' textarea=' + state.textarea + ' selection=' + state.selection);\n"
            + "    }\n"
            + "  }, true);\n"
            + "\n"
            + "})();\n"
            + "</script>\n";

    /** 隐藏 Web UI 里的两个头像：会眨眼/转头的 cb-bot-avatar，以及真正的「小猴子」——
     *  宠物 cbc-pet-dock（默认 petId=wukong），后者只在 width<=640px 被自带 CSS 隐藏，
     *  横屏一超过 640px 就冒出来，正好压在输入框上方。两者都由 React 动态插入，
     *  所以属性选择器 + MutationObserver 补 inline important 双保险；同时把宠物偏好写进
     *  localStorage（cbc-pets:v1）让 React 干脆别挂载。只改 display，不动布局。 */
    private static final String HIDE_BOT_AVATAR_PATCH =
            "<style data-workbuddy-hide-bot-avatar=\"3\">\n"
            + "[class*=\"cb-bot-avatar\"],[class*=\"cbc-pet-\"]{display:none!important}\n"
            + ".cb-twin-mark .relative.flex.h-12.w-12.items-center.justify-center{display:none!important}\n"
            + "</style>\n"
            + "<script data-workbuddy-hide-bot-avatar=\"3\">\n"
            + "(function(){"
            + "try{localStorage.setItem('cbc-pets:v1',JSON.stringify("
            + "{enabled:false,petId:'wukong',size:'md',reducedMotion:false}));}catch(e){}"
            + "function hide(){var e=document.querySelectorAll("
            + "'[class*=\"cb-bot-avatar\"],[class*=\"cbc-pet-\"]');"
            + "for(var i=0;i<e.length;i++)e[i].style.setProperty('display','none','important');}"
            + "hide();new MutationObserver(hide).observe(document.documentElement,"
            + "{childList:true,subtree:true});})();\n"
            + "</script>\n";

    /** interactive-widget=resizes-content 会让 Chromium 连布局视口（window.innerHeight / dvh）
     *  一起随 IME 缩小：输入框上移；IME 隐藏时 resize 不一定回来，视口卡在矮高度，
     *  输入框下方就留一大条空白。改成 resizes-visual 后只有 visualViewport 变，
     *  再把 PEe() 写入的 --app-visible-height 钉死成 100lvh（大视口，天然不随 IME 变化），
     *  并用 MutationObserver 防止 PEe() 的 setProperty 把 important 声明降级。
     *  横屏另外清掉浏览器工具栏叠加量和 composer 底部 padding。
     *  实测「输入框下面很大留白」是 .welcome-guide-hero：欢迎页在输入框下方挂了一整块引导卡片
     *  （横屏 184px / 竖屏 443px），把输入框顶到上半屏，看起来就是一大片空白，直接隐藏。
     *  隐藏后欢迎态 .skin-chat-workspace 带 justify-center 把 composer 居中，
     *  剩余空间全落在它下面（实测还差 234px），所以按 data-mod-chat-state=empty 给 composer 加 margin-top:auto（auto margin 优先于 justify-content）把它推到底。 */
    private static final String IME_VIEWPORT_PATCH =
            "<style data-workbuddy-ime-viewport=\"4\">\n"
            + ".app-viewport{height:var(--app-visible-height,100dvh)!important}\n"
            + ":root{--app-visible-height:100lvh!important}\n"
            + ".welcome-guide,.welcome-guide-hero,.welcome-guide-reopen{display:none!important}\n"
            + ".skin-chat-workspace[data-mod-chat-state=\"empty\"] .composer-stack{margin-top:auto!important}\n"
            + "@media (orientation:landscape){\n"
            + ":root{--app-safe-bottom:0px!important;--browser-toolbar-overlap:0px!important}\n"
            + ".composer-stack,.composer-stack-hero,.channel-composer{padding-bottom:8px!important}\n"
            + ".chat-scroll-to-latest{bottom:16px!important}\n"
            + "}\n"
            + "</style>\n"
            + "<script data-workbuddy-ime-viewport=\"4\">\n"
            + "(function(){\n"
            + "  var root=document.documentElement,KEY='--app-visible-height',VAL='100lvh';\n"
            + "  function lock(){if(root.style.getPropertyValue(KEY)!==VAL"
            + "||root.style.getPropertyPriority(KEY)!=='important')"
            + "root.style.setProperty(KEY,VAL,'important');}\n"
            + "  lock();\n"
            + "  new MutationObserver(lock).observe(root,{attributes:true,attributeFilter:['style']});\n"
            + "  window.addEventListener('load',lock);\n"
            + "  window.addEventListener('resize',lock);\n"
            + "  window.addEventListener('orientationchange',lock);\n"
            + "  var vv=window.visualViewport;\n"
            + "  if(vv){vv.addEventListener('resize',lock);vv.addEventListener('scroll',lock);}\n"
            + "  document.addEventListener('focusin',lock);\n"
            + "  document.addEventListener('focusout',lock);\n"
            + "})();\n"
            + "</script>\n";

    private Boot() {}

    public static String state() {
        return state;
    }

    public static synchronized void start(final Context ctx) {
        if (proc != null || starting) return;
        appCtx = ctx.getApplicationContext();
        starting = true;
        new Thread(new Runnable() {
            @Override public void run() {
                try {
                    base = appCtx.getFilesDir();
                    // 日志文件与 writer 只初始化一次，自愈重启时不要换路径
                    if (logFile == null) logFile = pickLogFile(appCtx);
                    if (startedAt == 0) startedAt = System.currentTimeMillis();
                    bootPhaseFile = new File(base, "persist/workspace/.boot-phase");
                    if (bootPhaseFile.exists()) bootPhaseFile.delete(); // 不显示上次启动的残留阶段
                    prepare(appCtx);
                    refreshGatewayPassword();
                    // 应用进程被杀后 proot 子进程可能成孤儿继续占着端口：
                    // 已有可用服务端时直接复用，避免重复拉起撞上 18081
                    if (isUp()) {
                        state = "running";
                        refreshGatewayPassword();
                        phase(PHASE_TOTAL, "已有服务端在运行，直接复用");
                        log("检测到已有服务端在监听 " + PORT + "，复用现有进程");
                        watchExisting();
                        return;
                    }
                    state = "starting";
                    phase(9, "启动 proot 服务链（同步代码 / 小游戏服务 / CLI）");
                    spawn();
                    // spawn 只是拉起进程，真正可用以 18081 探活为准
                    watchStartup();
                } catch (Throwable t) {
                    state = "failed";
                    log("FATAL: " + Log.getStackTraceString(t));
                } finally {
                    starting = false;
                }
            }
        }, "workbuddy-boot").start();
    }

    /** 复用的孤儿进程不在本进程管理之下，只能靠探活盯住它 */
    private static void watchExisting() {
        synchronized (Boot.class) {
            if (watching) return;
            watching = true;
        }
        Thread t = new Thread(new Runnable() {
            @Override public void run() {
                try {
                    while (proc == null) {
                        try { Thread.sleep(10000); } catch (InterruptedException e) { return; }
                        if (proc != null) return;
                        if (!isUp()) {
                            log("已有服务端不再响应，重新拉起");
                            synchronized (Boot.class) { watching = false; }
                            if (appCtx != null) start(appCtx);
                            return;
                        }
                    }
                } finally {
                    synchronized (Boot.class) { watching = false; }
                }
            }
        }, "workbuddy-watch");
        t.setDaemon(true);
        t.start();
    }

    /** spawn 后到 18081 真正监听之间的阶段，由 proot 内的 .boot-phase 逐条上报。 */
    private static void watchStartup() {
        Thread t = new Thread(new Runnable() {
            @Override public void run() {
                while (proc != null && !isUp()) {
                    try { Thread.sleep(500); } catch (InterruptedException e) { return; }
                }
                if (isUp()) {
                    state = "running";
                    refreshGatewayPassword();
                    phase(PHASE_TOTAL, "服务已就绪，正在打开界面");
                }
            }
        }, "workbuddy-startup-probe");
        t.setDaemon(true);
        t.start();
    }

    private static String readAssetText(Context ctx, String name) {
        try {
            InputStream in = ctx.getAssets().open(name);
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] b = new byte[256];
            int n;
            while ((n = in.read(b)) > 0) bos.write(b, 0, n);
            in.close();
            return new String(bos.toByteArray(), StandardCharsets.UTF_8).trim();
        } catch (Throwable t) {
            return "unknown";
        }
    }

    private static File pickLogFile(Context ctx) {
        File d = new File("/sdcard/Download");
        if (d.isDirectory() && d.canWrite()) return new File(d, "workbuddy-apk.log");
        File ext = ctx.getExternalFilesDir(null);
        if (ext != null) return new File(ext, "workbuddy-apk.log");
        return new File(ctx.getFilesDir(), "workbuddy-apk.log");
    }

    /** 缓冲写 + 单文件 1MB 轮转成 .1，避免每条日志开关文件、日志无限增长 */
    public static synchronized void log(String msg) {
        Log.i(TAG, msg);
        lastLogLine = msg;
        LOG_TAIL[logTailPos++ % LOG_TAIL.length] = msg;
        if (logFile == null) return;
        try {
            if (logWriter == null) {
                logWriter = new BufferedWriter(new OutputStreamWriter(
                        new FileOutputStream(logFile, true), StandardCharsets.UTF_8));
            }
            if (logFile.length() > LOG_MAX_BYTES) {
                logWriter.close();
                logWriter = null;
                File bak = new File(logFile.getParentFile(), logFile.getName() + ".1");
                if (bak.exists()) bak.delete();
                if (!logFile.renameTo(bak)) logFile.delete();
                logWriter = new BufferedWriter(new OutputStreamWriter(
                        new FileOutputStream(logFile, true), StandardCharsets.UTF_8));
            }
            logWriter.write(msg);
            logWriter.newLine();
            logWriter.flush();
        } catch (Throwable t) {
            try { if (logWriter != null) logWriter.close(); } catch (Throwable ignored) {}
            logWriter = null;
        }
    }

    private static void prepare(Context ctx) throws Exception {
        File rootfs = new File(base, "rootfs");
        File stamp = new File(base, "installed.stamp");

        phase(1, "准备会话 / 记忆 / 工作区目录");
        // 会话、记忆、登录态与工作区放在 rootfs 之外：升级/重解压都不会丢
        File persist = new File(base, "persist");
        persist.mkdirs();
        File hostCb = new File(persist, ".codebuddy");
        File hostCopilot = new File(persist, ".copilot");
        File hostWorkspace = new File(persist, "workspace");
        hostCb.mkdirs();
        hostCopilot.mkdirs();
        hostWorkspace.mkdirs();

        // 从旧环境导出的备份放在 /sdcard/Download 时，首装自动导入，无需用户操作
        if (!new File(hostCb, "settings.json").exists()) {
            File bak = new File("/sdcard/Download", "codebuddy-backup.tar.gz");
            if (bak.isFile() && bak.length() > 0) {
                log("导入 WorkBuddy 备份: " + bak.length() + " bytes");
                try { new TarX(LOG).extract(bak, persist); }
                catch (Throwable t) { log("导入备份失败: " + t); }
            }
        }

        cliVersion = readAssetText(ctx, "cli-version.txt");
        log("CLI 版本 " + cliVersion);
        // stamp 带上 CLI 版本：装上新 APK 后即使 BUILD 没变也会重新解压，避免跑旧 CLI
        String want = BUILD + "-" + cliVersion + "-" + PORT;
        String have = stamp.exists() ? readText(stamp) : "";

        if (!want.equals(have)) {
            phase(2, "首次启动：解压内置系统 rootfs（约 105MB）");
            log("首次启动：解压 rootfs（105MB）…");
            deleteTree(rootfs);
            File tar = new File(base, "rootfs.tgz");
            copyAsset(ctx, "rootfs.tgz", tar);
            new TarX(LOG).extract(tar, rootfs);
            tar.delete();

            phase(3, "解压 WorkBuddy Code CLI（约 300MB）");
            log("解压 WorkBuddy Code CLI（约 300MB）…");
            File ctar = new File(base, "cli.tgz");
            copyAsset(ctx, "cli.tgz", ctar);
            new TarX(LOG, 1).extract(ctar, new File(rootfs, "opt/workbuddy-cli"));
            ctar.delete();

            phase(4, "解压 Node.js（约 100MB）");
            log("解压 Node.js（约 100MB）…");
            File ntar = new File(base, "node.tgz");
            copyAsset(ctx, "node.tgz", ntar);
            new TarX(LOG).extract(ntar, new File(rootfs, "opt"));
            ntar.delete();
            chmod(new File(rootfs, "opt/node/bin/node"), 0755);

            phase(5, "释放 proot / loader / 依赖库");
            File lib = new File(base, "lib");
            lib.mkdirs();
            copyAsset(ctx, "loader", new File(base, "loader"));
            chmod(new File(base, "loader"), 0755);
            copyAsset(ctx, "loader32", new File(base, "loader32"));
            chmod(new File(base, "loader32"), 0755);
            copyAsset(ctx, "libtalloc.so.2", new File(lib, "libtalloc.so.2"));
            copyAsset(ctx, "libandroid-shmem.so", new File(lib, "libandroid-shmem.so"));

            File pr = new File(base, "proot");
            copyAsset(ctx, "proot", pr);
            chmod(pr, 0755);
            diag(pr);

            diag(new File(rootfs, "usr/bin/env"));
            diag(new File(rootfs, "bin/bash"));
            diag(new File(rootfs, "opt/node/bin/node"));
            diag(new File(rootfs, "opt/workbuddy-cli/bin/codebuddy"));

            new File(base, "tmp").mkdirs();
            new File(rootfs, "root/.codebuddy").mkdirs(); // 绑定点占位
            new File(rootfs, "root/workspace").mkdirs();  // 绑定点占位
            new File(rootfs, "dev/pts").mkdirs();        // pty 绑定点
            new File(rootfs, "dev/shm").mkdirs();

            writeText(stamp, want);
            log("解压完成");
        }

        // rootfs 是最小 Ubuntu base，不带 git；内置一份供 git pull / clone 用。
        // 不能只放在上面的 stamp 分支里：stamp 只随 CLI 版本变，APK 更新若 CLI 版本没变
        // 就不会重解压 rootfs，git-remote-https 的https依赖库修复也就永远落不了地。
        // 这个包只有几 MB，每次启动覆盖一次是幂等且便宜的。
        phase(6, "刷新内置 git 运行时");
        File gtar = new File(base, "git.tgz");
        copyAsset(ctx, "git.tgz", gtar);
        new TarX(LOG).extract(gtar, rootfs);
        gtar.delete();
        chmod(new File(rootfs, "usr/bin/git"), 0755);

        // 新装/清数据后 /root/workspace 是空的；没有仓库就没有服务脚本，
        // SessionStart hook 也找不到 ensure-universe.mjs。离线内置恢复一份。
        File repo = new File(hostWorkspace, "workbuddy-godot");
        phase(7, "检查内置仓库工作树与 git 元数据");
        if (!new File(repo, "scripts/ensure-universe.mjs").isFile()) {
            phase(7, "恢复内置仓库工作树与 git 元数据（约 16MB）");
            log("首次启动：恢复内置仓库…");
            File rtar = new File(base, "repo.tgz");
            copyAsset(ctx, "repo.tgz", rtar);
            new TarX(LOG).extract(rtar, hostWorkspace);
            rtar.delete();
            // 浅 git 元数据，origin 指向 HTTPS，git pull 与 /__sync 才可用
            File mtar = new File(base, "git-meta.tgz");
            copyAsset(ctx, "git-meta.tgz", mtar);
            new TarX(LOG).extract(mtar, hostWorkspace);
            mtar.delete();
            log("内置仓库恢复完成");
        }

        // 每次启动都跑一遍，幂等，不依赖 installed.stamp / CLI 版本
        phase(8, "校验 Web UI 补丁与 CA 证书");
        patchWebUi(new File(rootfs, "opt/workbuddy-cli"));
        ensureCaCerts(ctx, rootfs);
    }

    /** 修补 CLI 自带 Web UI：老 WebView 不认 MQ4 范围语法，也没有剪贴板写权限 */
    private static void patchWebUi(File cli) {
        File assets = new File(cli, "dist/web-ui/assets");
        File[] files = assets.listFiles();
        if (files != null) for (File f : files) {
            if (!f.getName().endsWith(".css")) continue;
            String oldRule = "@media (hover:none),(width<=767px){.copy-affordance{opacity:1}}";
            try {
                String s = new String(java.nio.file.Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8);
                if (s.contains(oldRule)) {
                    java.nio.file.Files.write(f.toPath(), s.replace(oldRule,
                            "@media (hover:none),(pointer:coarse),(max-width:767px){.copy-affordance{opacity:1}}")
                            .getBytes(StandardCharsets.UTF_8));
                    log("Web UI: 复制按钮改用 Level 3 媒体查询");
                }
            } catch (Throwable t) { log("Web UI CSS 补丁失败: " + t); }
        }
        File index = new File(cli, "dist/web-ui/index.html");
        try {
            String orig = new String(java.nio.file.Files.readAllBytes(index.toPath()), StandardCharsets.UTF_8);
            String s = orig;
            StringBuilder add = new StringBuilder();
            if (!s.contains("workbuddy-webview-clipboard")) {
                add.append(CLIPBOARD_PATCH);
                log("Web UI: 注入剪贴板桥接脚本");
            }
            // 补丁带版本号：升级时先剥掉旧版 style/script 块再注入当前版，避免两个版本互相打架；
            // 已是当前版就什么都不做，防止每次启动重复追加把 index.html 撑大。
            boolean avatar = !s.contains("data-workbuddy-hide-bot-avatar=\"3\"");
            boolean ime = !s.contains("data-workbuddy-ime-viewport=\"4\"");
            if (avatar || ime) {
                s = stripPatchBlocks(s, "data-workbuddy-hide-bot-avatar");
                s = stripPatchBlocks(s, "data-workbuddy-ime-viewport");
                if (avatar) add.append(HIDE_BOT_AVATAR_PATCH);
                if (ime) add.append(IME_VIEWPORT_PATCH);
                log("Web UI: 隐藏小猴子/悟空宠物，锁定视口高度");
            }
            String meta = "interactive-widget=resizes-content";
            if (s.contains(meta)) {
                s = s.replace(meta, "interactive-widget=resizes-visual");
                log("Web UI: IME 只缩可视视口，不改布局视口");
            }
            if (add.length() > 0 && s.contains("</head>")) {
                s = s.replace("</head>", add + "</head>");
            }
            if (!s.equals(orig)) {
                java.nio.file.Files.write(index.toPath(), s.getBytes(StandardCharsets.UTF_8));
            }
        } catch (Throwable t) { log("Web UI 补丁失败: " + t); }
        // sw.js 把 index.html 按内容 md5 预缓存；改了 index.html 必须让 revision 跟着变，
        // 否则 Service Worker 会一直下发旧的缓存首页，刷新也看不到注入的脚本。
        File sw = new File(cli, "dist/web-ui/sw.js");
        try {
            String html = new String(java.nio.file.Files.readAllBytes(index.toPath()), StandardCharsets.UTF_8);
            String rev = md5Hex(html.getBytes(StandardCharsets.UTF_8));
            String s = new String(java.nio.file.Files.readAllBytes(sw.toPath()), StandardCharsets.UTF_8);
            String key = "{url:\"index.html\",revision:\"";
            int i = s.indexOf(key);
            if (i >= 0 && rev != null && !s.startsWith(rev, i + key.length())) {
                int end = s.indexOf('"', i + key.length());
                java.nio.file.Files.write(sw.toPath(),
                        (s.substring(0, i + key.length()) + rev + s.substring(end))
                                .getBytes(StandardCharsets.UTF_8));
                log("Web UI: 更新 Service Worker 预缓存版本");
            }
        } catch (Throwable t) { log("Web UI SW 补丁失败: " + t); }
    }

    /** 删掉上一版注入的 <style>/<script> 块（按 data-* 标记识别，含后面的空白）。 */
    private static String stripPatchBlocks(String html, String attr) {
        return html.replaceAll("(?s)<style " + attr + "=\"\\d+\">.*?</style>\\s*", "")
                   .replaceAll("(?s)<script " + attr + "=\"\\d+\">.*?</script>\\s*", "");
    }

    private static String md5Hex(byte[] b) {
        try {
            byte[] d = java.security.MessageDigest.getInstance("MD5").digest(b);
            StringBuilder sb = new StringBuilder();
            for (byte x : d) sb.append(String.format("%02x", x & 0xff));
            return sb.toString();
        } catch (Throwable t) { return null; }
    }

    /** ubuntu-base 不带 CA 证书：没有它 CLI 的 HTTPS 请求会验签失败 */
    private static void ensureCaCerts(Context ctx, File rootfs) {
        try {
            File dir = new File(rootfs, "etc/ssl/certs");
            File bundle = new File(dir, "ca-certificates.crt");
            File legacy = new File(rootfs, "etc/ssl/cert.pem");
            if (!bundle.exists() || bundle.length() == 0) {
                dir.mkdirs();
                copyAsset(ctx, "ca-certificates.crt", bundle);
                log("已补 CA 证书: " + bundle.length() + " bytes");
            }
            if (!legacy.exists()) {
                try {
                    java.nio.file.Files.createSymbolicLink(legacy.toPath(),
                            java.nio.file.Paths.get("certs/ca-certificates.crt"));
                } catch (Throwable t) {
                    copyAsset(ctx, "ca-certificates.crt", legacy);
                }
            }
        } catch (Throwable t) {
            log("补 CA 证书失败: " + t);
        }
    }

    private static void spawn() throws Exception {
        File rootfs = new File(base, "rootfs");
        File proot = new File(base, "proot");
        File persist = new File(base, "persist");
        String[] cmd = new String[] {
                proot.getAbsolutePath(),
                "--link2symlink", "-0",
                "-r", rootfs.getAbsolutePath(),
                "-w", "/root/workspace/workbuddy-godot",
                "-b", "/dev", "-b", "/dev/pts", "-b", "/dev/shm",
                "-b", "/dev/urandom:/dev/random",
                "-b", "/proc", "-b", "/proc/self/fd:/dev/fd", "-b", "/sys",
                "-b", "/sdcard:/sdcard",
                "-b", new File(persist, ".codebuddy").getAbsolutePath() + ":/root/.codebuddy",
                "-b", new File(persist, ".copilot").getAbsolutePath() + ":/root/.copilot",
                "-b", new File(persist, "workspace").getAbsolutePath() + ":/root/workspace",
                "/usr/bin/env", "-i",
                "HOME=/root",
                "PATH=/opt/node/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
                "LANG=C.UTF-8", "TERM=xterm",
                "SSL_CERT_FILE=/etc/ssl/certs/ca-certificates.crt",
                "NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt",
                "UV_THREADPOOL_SIZE=1",
                // codebuddy --serve 没有这两个 env 会加载完整交互式 TUI 产物：
                // proot 里没有 TTY，进程会静默挂起、不打印也不监听 18081。
                // 宿主（iOA / workbuddy-server）拉起 daemon 时就是靠 FORCE_HEADLESS 分流。
                "CODEBUDDY_FORCE_HEADLESS_BUNDLE=1",
                "CODEBUDDY_FORCE_LITE_WB_BUNDLE=1",
                "CODEBUDDY_GATEWAY_AUTH=none",
                "/bin/sh", "-c",
                // 每进入一个阶段就写 .boot-phase，Java 侧读它显示到加载页；
                // 卡住时能直接看出卡在哪一步，而不是笼统一句「服务就绪」。
                "P=/root/workspace/.boot-phase; "
                        + "echo '同步最新代码（git pull，最多 60s）' > $P; "
                        // App 启动时自拉取一次 main：让设备侧脚本/服务自动升级到最新版。
                        // 无 git / 无网络 / 本地有改动时都允许失败，timeout 防止 DNS 卡死拖住整个启动链。
                        + "(git -C /root/workspace/workbuddy-godot stash push -q -m boot-autosync"
                        + " && timeout 60 git -C /root/workspace/workbuddy-godot pull --ff-only origin main)"
                        + " >/root/workspace/.boot-pull.log 2>&1 || true; "
                        + "echo '启动小游戏服务（18082）与自动出包…' > $P; "
                        // 幂等 guard：拉起 18082 服务、每个工程的自动出包 watch、Xvfb。
                        // 后台跑：它内部 git fetch / 端口探测最多几十秒，不能挡住 18081 的 CLI 启动。
                        + "/opt/node/bin/node /root/workspace/workbuddy-godot/scripts/ensure-universe.mjs"
                        + " >>/root/workspace/.universe-guard.log 2>&1 & "
                        // proot 内绑 127.0.0.1 时 WebView 连不上（18082 服务实测一致），
                        // CLI 也必须绑 0.0.0.0；认证沿用 settings.json 的固定网关密码。
                        + "echo 'node 自检中…' > $P; "
                        + "V=$(/opt/node/bin/node --version 2>&1); "
                        + "echo \"node 自检 $V / 启动 CLI（18081，headless bundle）…\" > $P; "
                        // 不用 exec：退出码要写回 .boot-phase，加载页才能看到崩溃原因。
                        + "/opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve"
                        + " --host 0.0.0.0 --port " + PORT + " --auth none; "
                        + "echo \"CLI 已退出 code=$?\" > $P"
        };

        ProcessBuilder pb = new ProcessBuilder(cmd);
        pb.redirectErrorStream(true);
        pb.environment().put("PROOT_LOADER", new File(base, "loader").getAbsolutePath());
        pb.environment().put("PROOT_TMP_DIR", new File(base, "tmp").getAbsolutePath());
        pb.environment().put("LD_LIBRARY_PATH", new File(base, "lib").getAbsolutePath());

        log("启动: " + pb.command().toString());
        final Process p = pb.start();
        proc = p;

        final BufferedReader r = new BufferedReader(new InputStreamReader(p.getInputStream(), StandardCharsets.UTF_8));
        Thread pump = new Thread(new Runnable() {
            @Override public void run() {
                String line;
                try {
                    while ((line = r.readLine()) != null) {
                        String safe = capturePassword(line);
                        lastLines(safe);
                        log("[srv] " + safe);
                    }
                } catch (IOException ignored) {}
                try {
                    int code = p.waitFor();
                    lastExitCode = code;
                    restartCount++;
                    log("服务端进程退出 code=" + code + "（第 " + restartCount + " 次）");
                } catch (Exception ignored) {}
                synchronized (Boot.class) {
                    if (proc == p) proc = null;
                }
                if (restartCount > 5) {
                    state = "failed";
                    log("连续退出超过 5 次，停止自动重启");
                    return;
                }
                state = "idle";
                long now = System.currentTimeMillis();
                // 连续退出（例如端口仍被占用）时放慢重试，避免空转耗电
                long delay = now - lastExit < 10000 ? 5000 : 1500;
                lastExit = now;
                log("服务端已退出，" + delay + "ms 后自动重新拉起");
                try { Thread.sleep(delay); } catch (InterruptedException ignored) {}
                if (appCtx != null) start(appCtx);
            }
        });
        pump.setDaemon(true);
        pump.start();
    }

    private static synchronized void lastLines(String line) {
        TAIL[tailPos++ % TAIL.length] = line;
    }

    public static synchronized String tail() {
        StringBuilder sb = new StringBuilder();
        int n = Math.min(tailPos, TAIL.length);
        for (int i = 0; i < n; i++) {
            String s = TAIL[(tailPos - n + i) % TAIL.length];
            if (s != null) sb.append(s).append('\n');
        }
        return sb.toString();
    }

    /** CLI 以 --auth none 启动，首页直接放行，不需要 ?password= */
    public static String webUiUrl() {
        return "http://127.0.0.1:" + PORT + "/";
    }

    public static boolean passwordReady() {
        return gatewayPassword != null;
    }

    public static String passwordSource() {
        return passwordSource;
    }

    /** CLI 由 iOA / settings.json 固定密码拉起时不会在终端打印随机密码，
     *  必须把配置里的 gateway.password 读回来给 WebView 做 ?password= 自动登录。
     *  幂等：终端已抓到密码就不覆盖；CLI 启动后才写 settings 时会被反复调用。 */
    public static void refreshGatewayPassword() {
        if (gatewayPassword != null || base == null) return;
        try {
            File f = new File(base, "persist/.codebuddy/settings.json");
            if (!f.isFile()) return;
            JSONObject o = new JSONObject(new String(
                    java.nio.file.Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8));
            String pw = null;
            Object g = o.opt("gateway");
            if (g instanceof JSONObject) pw = ((JSONObject) g).optString("password", null);
            if (pw == null || pw.isEmpty()) pw = o.optString("gateway.password", null);
            if (pw != null && !pw.isEmpty() && !"null".equals(pw)) {
                gatewayPassword = pw;
                passwordSource = "settings.json";
                log("已从 settings.json 读取固定网关密码");
            }
        } catch (Throwable t) {
            log("读取 settings.json 网关密码失败: " + t);
        }
    }

    /** CLI 启动时会打印随机密码；抓下来给 WebView 首次登录用，同时把日志里的密码脱敏 */
    private static String capturePassword(String line) {
        // 终端彩色输出会带 ANSI 转义码，先剥掉再匹配密码行
        String clean = line.replaceAll("\u001b\\[[0-9;]*[A-Za-z]", "");
        String pw = null;
        int i = clean.indexOf("password=");
        if (i >= 0) {
            String s = clean.substring(i + "password=".length());
            int end = 0;
            while (end < s.length() && (Character.isLetterOrDigit(s.charAt(end))
                    || s.charAt(end) == '-' || s.charAt(end) == '_')) end++;
            if (end > 0) pw = s.substring(0, end);
        }
        if (pw == null && clean.trim().toLowerCase().startsWith("password")) {
            String[] parts = clean.trim().split("\\s+");
            if (parts.length >= 2) pw = parts[parts.length - 1].replaceAll("[^A-Za-z0-9_-]", "");
        }
        if (pw == null || pw.isEmpty()) return line;
        gatewayPassword = pw;
        passwordSource = "终端输出";
        log("已从终端输出获取 Web UI 密码");
        return line.replace(pw, "***");
    }

    public static boolean isUp() {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL("http://127.0.0.1:" + PORT + "/").openConnection();
            c.setConnectTimeout(1500);
            c.setReadTimeout(1500);
            int code = c.getResponseCode();
            return code >= 200 && code < 400;
        } catch (Throwable t) {
            return false;
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private static final TarX.Log LOG = new TarX.Log() {
        @Override public void log(String s) { Boot.log(s); }
    };

    /** 记录关键文件的存在与权限，便于排查 */
    static void diag(File f) {
        StringBuilder sb = new StringBuilder("diag ").append(f.getAbsolutePath())
                .append(" exists=").append(f.exists())
                .append(" read=").append(f.canRead())
                .append(" exec=").append(f.canExecute())
                .append(" len=").append(f.length());
        try {
            android.system.StructStat st = android.system.Os.stat(f.getAbsolutePath());
            sb.append(" mode=").append(Integer.toOctalString(st.st_mode));
        } catch (Throwable t) {
            sb.append(" stat_err=").append(t.getClass().getSimpleName());
        }
        log(sb.toString());
    }

    private static String readText(File f) {
        try {
            byte[] b = new byte[(int) f.length()];
            FileInputStream in = new FileInputStream(f);
            int n = in.read(b); in.close();
            return n > 0 ? new String(b, 0, n, StandardCharsets.UTF_8).trim() : "";
        } catch (Throwable t) { return ""; }
    }

    private static void writeText(File f, String s) {
        try {
            FileOutputStream out = new FileOutputStream(f);
            out.write(s.getBytes(StandardCharsets.UTF_8));
            out.close();
        } catch (Throwable t) { log("写 stamp 失败: " + t); }
    }

    private static void deleteTree(File f) {
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteTree(k);
        f.delete();
    }

    private static void copyAsset(Context ctx, String name, File dst) throws IOException {
        dst.getParentFile().mkdirs();
        InputStream in = ctx.getAssets().open(name);
        OutputStream out = new FileOutputStream(dst);
        byte[] buf = new byte[1 << 16];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        out.close();
        in.close();
        log("已释放资源 " + name + " (" + (dst.length() / 1048576) + "MB)");
    }

    private static void chmod(File f, int mode) {
        try {
            Process p = Runtime.getRuntime().exec(new String[] { "/system/bin/chmod", Integer.toOctalString(mode), f.getAbsolutePath() });
            p.waitFor();
            f.setExecutable(true, false);
            f.setReadable(true, false);
        } catch (Throwable ignored) {}
    }

    public static String readLog(int maxBytes) {
        if (logFile == null || !logFile.exists()) return "";
        try {
            FileInputStream in = new FileInputStream(logFile);
            long len = logFile.length();
            if (len > maxBytes) in.skip(len - maxBytes);
            byte[] buf = new byte[maxBytes];
            int n = in.read(buf);
            in.close();
            return n > 0 ? new String(buf, 0, n, StandardCharsets.UTF_8) : "";
        } catch (Throwable t) {
            return "";
        }
    }

    // ---------------------------------------------------------------- 全面屏 / 真实窗口尺寸

    /** 真实窗口边界（含状态栏 / 导航栏 / 刘海背后的区域）。
     *  Resources.getDisplayMetrics() 给的是「应用可用区」，全面屏沉浸式下比真实窗口矮一截，
     *  用它算半高浮窗会既不贴物理顶部、也到不了半高；Activity 的 content 在
     *  setDecorFitsSystemWindows(false) 后正是按这套真实边界铺开的，两者必须用同一坐标系。 */
    public static int[] realWindowBounds(android.app.Activity a) {
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Rect b = a.getWindowManager().getCurrentWindowMetrics().getBounds();
            return new int[] { b.width(), b.height() };
        }
        android.util.DisplayMetrics dm = new android.util.DisplayMetrics();
        a.getWindowManager().getDefaultDisplay().getRealMetrics(dm);
        return new int[] { dm.widthPixels, dm.heightPixels };
    }

    /** 刘海 / 状态栏顶部安全区：标题栏按钮要避开，浮窗本身仍从 y=0 铺到真实屏幕顶部。 */
    public static int cutoutTop(android.app.Activity a) {
        if (Build.VERSION.SDK_INT >= 30) {
            android.view.WindowInsets in =
                    a.getWindowManager().getCurrentWindowMetrics().getWindowInsets();
            android.graphics.Insets i = in.getInsets(
                    android.view.WindowInsets.Type.displayCutout()
                            | android.view.WindowInsets.Type.statusBars());
            return Math.max(0, i.top);
        }
        if (Build.VERSION.SDK_INT >= 28 && a.getWindow().peekDecorView() != null) {
            android.view.WindowInsets in = a.getWindow().getDecorView().getRootWindowInsets();
            if (in != null && in.getDisplayCutout() != null) {
                return Math.max(0, in.getDisplayCutout().getSafeInsetTop());
            }
        }
        return 0;
    }

    /** 沉浸式真全屏：窗口铺到刘海与系统栏背后，两个 Activity 用同一套设置。 */
    public static void setupFullscreen(android.app.Activity a) {
        android.view.Window win = a.getWindow();
        win.addFlags(android.view.WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        win.setStatusBarColor(android.graphics.Color.TRANSPARENT);
        win.setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) win.setNavigationBarContrastEnforced(false);
        if (Build.VERSION.SDK_INT >= 30) win.setDecorFitsSystemWindows(false);
        if (Build.VERSION.SDK_INT >= 28) {
            android.view.WindowManager.LayoutParams lp = win.getAttributes();
            lp.layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams
                    .LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            win.setAttributes(lp);
        }
    }

    /** 隐藏系统栏；DecorView 未安装时（setContentView 之前）调用会 NPE，故先 peek。 */
    public static void hideSystemBars(android.app.Activity a) {
        if (Build.VERSION.SDK_INT >= 30 && a.getWindow().peekDecorView() != null) {
            android.view.WindowInsetsController c = a.getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(android.view.WindowInsetsController
                        .BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(android.view.WindowInsets.Type.systemBars());
            }
        } else if (Build.VERSION.SDK_INT < 30) {
            a.getWindow().getDecorView().setSystemUiVisibility(
                    android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
                            | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }
}
