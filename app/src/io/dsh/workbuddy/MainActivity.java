package io.dsh.workbuddy;

import android.Manifest;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.view.ActionMode;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.net.Uri;
import android.os.Message;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceResponse;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ScrollView;
import android.widget.TextView;

public class MainActivity extends Activity {
    private FrameLayout root;
    private WebView web;
    private TextView status;
    private ScrollView logView;
    private TextView logText;
    private final Handler h = new Handler(Looper.getMainLooper());
    private volatile boolean loaded = false;
    private boolean wasPaused = false;
    private boolean recreating = false;
    private boolean actionModeActive = false;
    private ValueCallback<Uri[]> filePathCallback;
    private static final int REQ_FILE_CHOOSER = 1001;

    /** 黑屏时（状态栏已隐藏）也要能唤出日志，所以挂在 root / WebView / status 三处 */
    private final View.OnLongClickListener showLog = new View.OnLongClickListener() {
        @Override public boolean onLongClick(View v) {
            logText.setText("（点按日志重新加载页面）\n\n" + Boot.readLog(60000));
            logView.setVisibility(logView.getVisibility() == View.GONE ? View.VISIBLE : View.GONE);
            return true;
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        // 必须保留：没有 adjustResize，IME 的显示/隐藏不会作为 inset 变化下发
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        setupFullscreen();

        if (Build.VERSION.SDK_INT >= 23
                && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[] { Manifest.permission.WRITE_EXTERNAL_STORAGE }, 1);
        }

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);

        // 登录态依赖 cookie，必须持久化
        CookieManager cm = CookieManager.getInstance();
        cm.setAcceptCookie(true);

        web = createWebView();
        root.addView(web, 0, new FrameLayout.LayoutParams(-1, -1));

        // 由原生容器统一处理安全区、刘海和键盘（root 加 padding 后 WebView 整体上移），
        // 再把已处理的 inset 类型归零传给子 View，避免 WebView 的 CSS env() /
        // 视觉视口重复留白（官方文档 "The Zeroing approach"）。
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                int[] pad = fullscreenPadding(insets);
                v.setPadding(pad[0], pad[1], pad[2], pad[3]);
                if (Build.VERSION.SDK_INT >= 30) {
                    return new WindowInsets.Builder(insets)
                            .setInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout(),
                                    android.graphics.Insets.NONE)
                            .setInsets(WindowInsets.Type.ime(), android.graphics.Insets.NONE)
                            .build();
                }
                return insets;
            }
        });

        status = new TextView(this);
        status.setTextColor(0xFFCCCCCC);
        status.setText("正在启动 WorkBuddy…\n首次启动需要解压约 500MB，请稍候");
        status.setTextSize(16);
        status.setPadding(48, 120, 48, 48);
        root.addView(status, new FrameLayout.LayoutParams(-1, -2));

        logView = new ScrollView(this);
        logText = new TextView(this);
        logText.setTextColor(0xFFFFAAAA);
        logText.setTextSize(10);
        logText.setTypeface(android.graphics.Typeface.MONOSPACE);
        // 日志也要能长按选择 / 复制，排查问题时可以直接摘取错误信息
        logText.setTextIsSelectable(true);
        logText.setPadding(24, 24, 24, 24);
        logText.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                logView.setVisibility(View.GONE);
                recreateWebView();
            }
        });
        logView.addView(logText);
        logView.setVisibility(View.GONE);
        root.addView(logView, new FrameLayout.LayoutParams(-1, -1));

        setContentView(root);
        // getInsetsController() 依赖已安装的 DecorView，必须等 setContentView 之后再隐藏系统栏
        hideSystemBars();

        root.setOnLongClickListener(showLog);
        status.setOnLongClickListener(showLog);

        Intent svc = new Intent(this, ServerService.class);
        if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc); else startService(svc);

        waitForServer();
    }

    private WebView createWebView() {
        WebView w = new WebView(this);
        w.setFocusable(true);
        w.setFocusableInTouchMode(true);
        w.requestFocus();
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportMultipleWindows(true);
        s.setJavaScriptCanOpenWindowsAutomatically(true);

        // 站外链接（登录授权等）交给系统浏览器：不要让 WebView 离开本应用，
        // 否则页面被销毁，登录轮询就断了。
        w.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                return routeUrl(url);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                return routeUrl(req.getUrl().toString());
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
                // 后台内存紧张时系统会回收渲染进程；返回 true 自己处理，否则整个 App 会被杀掉
                Boot.log("WebView 渲染进程被回收，重建页面");
                h.post(new Runnable() {
                    @Override public void run() { recreateWebView(); }
                });
                return true;
            }
        });

        w.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                // window.open / target=_blank：同样甩给系统浏览器
                final WebView probe = new WebView(MainActivity.this);
                probe.setWebViewClient(new WebViewClient() {
                    @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                        routeUrl(url);
                        return true;
                    }
                    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                        routeUrl(req.getUrl().toString());
                        return true;
                    }
                });
                WebView.WebViewTransport t = (WebView.WebViewTransport) resultMsg.obj;
                t.setWebView(probe);
                resultMsg.sendToTarget();
                return true;
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback,
                                                       WebChromeClient.FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                try {
                    startActivityForResult(params.createIntent(), REQ_FILE_CHOOSER);
                    return true;
                } catch (Throwable t) {
                    Boot.log("打开文件选择器失败: " + t);
                    filePathCallback = null;
                    callback.onReceiveValue(null);
                    return false;
                }
            }
        });
        w.setDownloadListener(new DownloadListener() {
            @Override public void onDownloadStart(String url, String userAgent, String contentDisposition,
                                                  String mimeType, long contentLength) {
                try {
                    startDownload(url, contentDisposition, mimeType);
                } catch (Throwable t) {
                    Boot.log("下载失败: " + t);
                    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
                    catch (Throwable ignored) {}
                }
            }
        });
        w.setBackgroundColor(Color.BLACK);
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);
        w.clearCache(true);
        // Android WebView 没有 clipboard-write 权限，navigator.clipboard.writeText 会失败；
        // 由原生 ClipboardManager 兜底，Web UI 在点击手势内同步调用它。
        w.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public boolean copyText(String text) {
                if (text == null) return false;
                try {
                    ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                    cm.setPrimaryClip(ClipData.newPlainText("WorkBuddy", text));
                    return true;
                } catch (Throwable t) {
                    return false;
                }
            }
        }, "WorkBuddyClipboard");
        // 长按不能消费：否则 WebView 的原生文本选择/复制菜单不会出现。
        // 空白处长按（600ms 内没有进入 ActionMode）仍然唤出日志。
        w.setOnLongClickListener(new View.OnLongClickListener() {
            @Override public boolean onLongClick(final View v) {
                h.postDelayed(new Runnable() {
                    @Override public void run() {
                        if (!actionModeActive) showLog.onLongClick(v);
                    }
                }, 600);
                return false;
            }
        });
        return w;
    }

    private void startDownload(String url, String contentDisposition, String mimeType) {
        String name = URLUtil.guessFileName(url, contentDisposition, mimeType);
        DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
        DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
        String cookie = CookieManager.getInstance().getCookie(url);
        if (cookie != null) req.addRequestHeader("Cookie", cookie);
        if (mimeType != null) req.setMimeType(mimeType);
        req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
        req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
        try {
            dm.enqueue(req);
            Boot.log("下载到 Download 目录: " + name);
        } catch (Throwable t) {
            // Android 10+ 上应用没有写公共目录权限时，降级到应用私有目录
            req.setDestinationInExternalFilesDir(this, Environment.DIRECTORY_DOWNLOADS, name);
            dm.enqueue(req);
            Boot.log("下载到应用目录: " + name);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE_CHOOSER) {
            if (filePathCallback == null) return;
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                String s = data.getDataString();
                if (s != null) {
                    results = new Uri[] { Uri.parse(s) };
                } else if (data.getClipData() != null) {
                    ClipData clip = data.getClipData();
                    results = new Uri[clip.getItemCount()];
                    for (int i = 0; i < clip.getItemCount(); i++) results[i] = clip.getItemAt(i).getUri();
                }
            }
            // 取消也必须回调，否则 WebView 之后不再触发文件选择
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /** 真全屏：隐藏状态栏 / 导航栏，窗口仍铺到刘海背后（由 root 的 padding 避让）。 */
    private void setupFullscreen() {
        android.view.Window win = getWindow();
        win.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        win.setStatusBarColor(Color.TRANSPARENT);
        win.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) win.setNavigationBarContrastEnforced(false);

        if (Build.VERSION.SDK_INT >= 30) {
            win.setDecorFitsSystemWindows(false);
            // 隐藏系统栏放到 setContentView 之后（此时 DecorView 才安装好）
        } else {
            applyLegacyImmersive();
        }
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = win.getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            win.setAttributes(lp);
        }
    }

    private void hideSystemBars() {
        // PhoneWindow.getInsetsController() 在 DecorView 未安装时会直接解引用 mDecor 抛 NPE
        if (Build.VERSION.SDK_INT < 30 || getWindow().peekDecorView() == null) return;
        android.view.WindowInsetsController c = getWindow().getInsetsController();
        if (c == null) return;
        c.setSystemBarsBehavior(
                android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(android.view.WindowInsets.Type.systemBars());
    }

    private void applyLegacyImmersive() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    /** root 的 padding：安全区（系统栏 / 刘海）+ 键盘高度，键盘弹出时整页上移。 */
    private int[] fullscreenPadding(WindowInsets insets) {
        int l, t, r, b;
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Insets i = insets.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            l = i.left; t = i.top; r = i.right; b = i.bottom;
            b = Math.max(b, insets.getInsets(WindowInsets.Type.ime()).bottom);
        } else {
            l = insets.getSystemWindowInsetLeft();
            t = insets.getSystemWindowInsetTop();
            r = insets.getSystemWindowInsetRight();
            // 低版本上 getSystemWindowInsetBottom() 已包含软键盘高度
            b = insets.getSystemWindowInsetBottom();
            if (Build.VERSION.SDK_INT >= 28) {
                DisplayCutout cutout = insets.getDisplayCutout();
                if (cutout != null) {
                    l = Math.max(l, cutout.getSafeInsetLeft());
                    t = Math.max(t, cutout.getSafeInsetTop());
                    r = Math.max(r, cutout.getSafeInsetRight());
                    b = Math.max(b, cutout.getSafeInsetBottom());
                }
            }
        }
        return new int[] { l, t, r, b };
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (!hasFocus) return;
        if (Build.VERSION.SDK_INT >= 30) hideSystemBars(); else applyLegacyImmersive();
    }

    /** 渲染进程消失后 WebView 实例不可再用，必须整个换掉并重新走一遍等待/加载 */
    private synchronized void recreateWebView() {
        if (recreating || isFinishing()) return;
        recreating = true;
        try {
            if (web != null) {
                root.removeView(web);
                web.destroy();
            }
            loaded = false;
            web = createWebView();
            root.addView(web, 0, new FrameLayout.LayoutParams(-1, -1));
            logView.setVisibility(View.GONE);
            status.setText("页面被系统回收，正在重新加载…\n长按任意处查看日志");
            status.setVisibility(View.VISIBLE);
            waitForServer();
        } finally {
            recreating = false;
        }
    }

    /** 回前台时探一次页面是否还活着：渲染进程被回收时探针不会有正常回调 */
    private void restoreIfNeeded() {
        final WebView current = web;
        if (current == null || !loaded) return;
        final boolean[] alive = { false };
        current.evaluateJavascript("document.readyState", new ValueCallback<String>() {
            @Override public void onReceiveValue(String value) {
                alive[0] = value != null && !"null".equals(value) && !value.isEmpty();
                if (!alive[0] && current == web) recreateWebView();
            }
        });
        h.postDelayed(new Runnable() {
            @Override public void run() {
                if (!alive[0] && current == web && loaded) recreateWebView();
            }
        }, 3000);
    }

    /** 本机地址留在 WebView 内，其它统统跳系统浏览器 */
    private boolean routeUrl(String url) {
        if (url == null) return false;
        Uri u;
        try { u = Uri.parse(url); } catch (Throwable t) { return false; }
        String host = u.getHost();
        if (host == null) return false;
        if (host.equals("127.0.0.1") || host.equals("localhost") || host.equals("::1")) return false;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, u);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Throwable t) {
            Boot.log("打开外部链接失败: " + url);
        }
        return true;
    }

    private void waitForServer() {
        final long deadline = System.currentTimeMillis() + 20 * 60 * 1000L;
        new Thread(new Runnable() {
            @Override public void run() {
                while (!isFinishing() && !loaded) {
                    if (Boot.isUp()) {
                        // CLI 启动后才会打印密码，最多等 5s，避免只加载到登录页
                        for (int i = 0; i < 10 && !Boot.passwordReady(); i++) {
                            try { Thread.sleep(500); } catch (InterruptedException e) { return; }
                        }
                        h.post(new Runnable() {
                            @Override public void run() {
                                if (loaded) return;
                                loaded = true;
                                web.loadUrl(Boot.webUiUrl());
                                web.setVisibility(View.VISIBLE);
                                h.postDelayed(new Runnable() {
                                    @Override public void run() { status.setVisibility(View.GONE); }
                                }, 2000);
                            }
                        });
                        return;
                    }
                    if ("failed".equals(Boot.state())) {
                        h.post(new Runnable() {
                            @Override public void run() { status.setText("启动失败，长按这里查看日志"); }
                        });
                        return;
                    }
                    long left = (deadline - System.currentTimeMillis()) / 1000;
                    final String msg = "正在启动 WorkBuddy…\n状态：" + Boot.state()
                            + "，剩余 " + Math.max(left, 0) + "s\n首次启动需解压约 500MB";
                    h.post(new Runnable() {
                        @Override public void run() { if (!loaded) status.setText(msg); }
                    });
                    if (System.currentTimeMillis() > deadline) {
                        h.post(new Runnable() {
                            @Override public void run() { status.setText("启动超时，长按这里查看日志"); }
                        });
                        return;
                    }
                    try { Thread.sleep(1200); } catch (InterruptedException e) { return; }
                }
            }
        }, "wait-server").start();
    }

    @Override
    public void onActionModeStarted(ActionMode mode) {
        actionModeActive = true;
        super.onActionModeStarted(mode);
    }

    @Override
    public void onActionModeFinished(ActionMode mode) {
        actionModeActive = false;
        super.onActionModeFinished(mode);
    }

    @Override
    public void onBackPressed() {
        if (logView.getVisibility() == View.VISIBLE) {
            logView.setVisibility(View.GONE);
        } else if (web.canGoBack()) {
            web.goBack();
        } else {
            moveTaskToBack(true);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        if (wasPaused) {
            wasPaused = false;
            if (loaded) restoreIfNeeded();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
        wasPaused = true;
        CookieManager.getInstance().flush();
    }

    @Override
    protected void onStop() {
        super.onStop();
        CookieManager.getInstance().flush();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
    }
}
