package io.dsh.workbuddy;

import android.content.Context;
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
    private static final long LOG_MAX_BYTES = 1024 * 1024;
    private static BufferedWriter logWriter;
    private static volatile String state = "idle";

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
                    prepare(appCtx);
                    // 应用进程被杀后 proot 子进程可能成孤儿继续占着端口：
                    // 已有可用服务端时直接复用，避免重复拉起撞上 18081
                    if (isUp()) {
                        state = "running";
                        log("检测到已有服务端在监听 " + PORT + "，复用现有进程");
                        watchExisting();
                        return;
                    }
                    state = "starting";
                    spawn();
                    state = "running";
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
            log("首次启动：解压 rootfs（105MB）…");
            deleteTree(rootfs);
            File tar = new File(base, "rootfs.tar.gz");
            copyAsset(ctx, "rootfs.tar.gz", tar);
            new TarX(LOG).extract(tar, rootfs);
            tar.delete();

            log("解压 WorkBuddy Code CLI（约 300MB）…");
            File ctar = new File(base, "cli.tar.gz");
            copyAsset(ctx, "cli.tar.gz", ctar);
            new TarX(LOG, 1).extract(ctar, new File(rootfs, "opt/workbuddy-cli"));
            ctar.delete();

            log("解压 Node.js（约 100MB）…");
            File ntar = new File(base, "node.tar.gz");
            copyAsset(ctx, "node.tar.gz", ntar);
            new TarX(LOG).extract(ntar, new File(rootfs, "opt"));
            ntar.delete();
            chmod(new File(rootfs, "opt/node/bin/node"), 0755);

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

            // rootfs 是最小 Ubuntu base，不带 git；内置一份供 git pull / clone 用
            log("安装内置 git…");
            File gtar = new File(base, "git.tar.gz");
            copyAsset(ctx, "git.tar.gz", gtar);
            new TarX(LOG).extract(gtar, rootfs);
            gtar.delete();
            chmod(new File(rootfs, "usr/bin/git"), 0755);

            writeText(stamp, want);
            log("解压完成");
        }

        // 新装/清数据后 /root/workspace 是空的；没有仓库就没有服务脚本，
        // SessionStart hook 也找不到 ensure-universe.mjs。离线内置恢复一份。
        File repo = new File(hostWorkspace, "workbuddy-godot");
        if (!new File(repo, "scripts/ensure-universe.mjs").isFile()) {
            log("首次启动：恢复内置仓库…");
            File rtar = new File(base, "repo.tar.gz");
            copyAsset(ctx, "repo.tar.gz", rtar);
            new TarX(LOG).extract(rtar, hostWorkspace);
            rtar.delete();
            // 浅 git 元数据，origin 指向 HTTPS，git pull 与 /__sync 才可用
            File mtar = new File(base, "git-meta.tar.gz");
            copyAsset(ctx, "git-meta.tar.gz", mtar);
            new TarX(LOG).extract(mtar, hostWorkspace);
            mtar.delete();
            log("内置仓库恢复完成");
        }

        // 每次启动都跑一遍，幂等，不依赖 installed.stamp / CLI 版本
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
            String s = new String(java.nio.file.Files.readAllBytes(index.toPath()), StandardCharsets.UTF_8);
            if (!s.contains("workbuddy-webview-clipboard")) {
                if (!s.contains("</head>")) return;
                java.nio.file.Files.write(index.toPath(),
                        s.replace("</head>", CLIPBOARD_PATCH + "</head>").getBytes(StandardCharsets.UTF_8));
                log("Web UI: 注入剪贴板桥接脚本");
            }
        } catch (Throwable t) { log("Web UI 剪贴板补丁失败: " + t); }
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
                "/bin/sh", "-c",
                // App 启动时自拉取一次 main：让设备侧脚本/服务自动升级到最新版，
                // 之后 18082 服务每 5 分钟自动同步、watch 自动重导，手机上无需敲命令。
                // 无 git / 无网络 / 本地有改动时都允许失败，不能影响 CLI 启动。
                "(git -C /root/workspace/workbuddy-godot stash push -q -m boot-autosync"
                        + " && git -C /root/workspace/workbuddy-godot pull --ff-only origin main)"
                        + " >/root/workspace/.boot-pull.log 2>&1 || true; "
                        // 幂等 guard：拉起 18082 服务、每个工程的自动出包 watch、Xvfb。
                        // 直接跑 universe-serve.mjs 只会起服务，没有仓库产物时游戏仍是空的。
                        + "/opt/node/bin/node /root/workspace/workbuddy-godot/scripts/ensure-universe.mjs"
                        + " >>/root/workspace/.universe-guard.log 2>&1; "
                        + "exec /opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve"
                        + " --host 127.0.0.1 --port " + PORT + " --auth password"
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
                try { int code = p.waitFor(); log("服务端进程退出 code=" + code); } catch (Exception ignored) {}
                synchronized (Boot.class) {
                    if (proc == p) proc = null;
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

    /** 首页带 ?password= 自动登录并下发 Cookie；API 端点仍需 Cookie/Bearer */
    public static String webUiUrl() {
        String pw = gatewayPassword;
        return "http://127.0.0.1:" + PORT + "/" + (pw == null ? "" : "?password=" + pw);
    }

    public static boolean passwordReady() {
        return gatewayPassword != null;
    }

    /** CLI 启动时会打印随机密码；抓下来给 WebView 首次登录用，同时把日志里的密码脱敏 */
    private static String capturePassword(String line) {
        String pw = null;
        int i = line.indexOf("password=");
        if (i >= 0) {
            String s = line.substring(i + "password=".length());
            int end = 0;
            while (end < s.length() && (Character.isLetterOrDigit(s.charAt(end))
                    || s.charAt(end) == '-' || s.charAt(end) == '_')) end++;
            if (end > 0) pw = s.substring(0, end);
        }
        if (pw == null && line.trim().startsWith("Password")) {
            String[] parts = line.trim().split("\\s+");
            if (parts.length >= 2) pw = parts[parts.length - 1];
        }
        if (pw == null || pw.isEmpty()) return line;
        gatewayPassword = pw;
        log("已获取 Web UI 密码");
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
}
