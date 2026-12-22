package io.dsh.workbuddy;

import android.Manifest;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.view.ActionMode;
import android.view.Gravity;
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
import android.webkit.WebResourceError;
import android.webkit.WebResourceResponse;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;

public class MainActivity extends Activity {
    private FrameLayout root;
    private WebView web;
    private WebView godotWeb;
    private LinearLayout tabBar;
    private TextView[] tabItems;
    private View splash;
    private TextView godotHint;
    private TextView status;
    private ScrollView logView;
    private TextView logText;
    private final Handler h = new Handler(Looper.getMainLooper());
    private volatile boolean loaded = false;
    private boolean godotLoaded = false;
    private int currentTab = 0; // 0=WorkBuddy, 1=Godot
    private boolean wasPaused = false;
    private boolean recreating = false;
    private boolean actionModeActive = false;
    private ValueCallback<Uri[]> filePathCallback;
    private static final int REQ_FILE_CHOOSER = 1001;
    private static final String GODOT_URL = "http://127.0.0.1:18082/";

    /** Web UI 里的「复制公钥 / 下载公钥」是 CLI 自带页面，仓库里没有源码，只能在页面侧摘掉。 */
    private static final String HIDE_KEY_BUTTONS =
            "(function(){if(window.__wbHideKey)return;window.__wbHideKey=true;"
            + "var labels=['复制公钥','下载公钥'];"
            + "function strip(){var e=document.querySelectorAll('button,[role=button],a');"
            + "for(var i=0;i<e.length;i++){var t=(e[i].textContent||'').trim();"
            + "if(labels.indexOf(t)>=0)e[i].remove();}}"
            + "var pending=false;"
            + "function schedule(){if(pending)return;pending=true;"
            + "requestAnimationFrame(function(){pending=false;strip();});}"
            + "strip();new MutationObserver(schedule).observe(document.documentElement,"
            + "{childList:true,subtree:true});})()";

    /** 黑屏时（状态栏已隐藏）也要能唤出日志，所以挂在 root / WebView / status 三处 */
    private final View.OnLongClickListener showLog = new View.OnLongClickListener() {
        @Override public boolean onLongClick(View v) {
            logText.setText("（点按日志重新加载页面）\n\n" + Boot.readLog(60000));
            logView.setVisibility(logView.getVisibility() == View.GONE ? View.VISIBLE : View.GONE);
            if (logView.getVisibility() == View.VISIBLE) logView.bringToFront();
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

        // 真全屏：不为已隐藏的系统栏 / 刘海留白，内容铺满整屏。
        // root 只按键盘高度收窄底部（键盘弹出时 WebView 整体上移）；
        // systemBars / displayCutout 原样传给 WebView，由 CSS env(safe-area-inset-*) 自己避让刘海，
        // 仅把已处理的 ime 归零，避免视觉视口重复留白（官方 "The Zeroing approach"）。
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                v.setPadding(0, 0, 0, imeBottom(insets));
                if (Build.VERSION.SDK_INT >= 30) {
                    return new WindowInsets.Builder(insets)
                            .setInsets(WindowInsets.Type.ime(), android.graphics.Insets.NONE)
                            .build();
                }
                return insets;
            }
        });

        splash = createSplash(); // 内部创建 status（启动进度文字）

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

        godotHint = new TextView(this);
        godotHint.setTextColor(0xFFCCCCCC);
        godotHint.setTextSize(15);
        godotHint.setPadding(48, 200, 48, 48);
        godotHint.setText("Godot 预览服务（18082）没起来。\n"
                + "在内置终端运行 node scripts/godot_web_deploy.mjs --serve\n"
                + "（或 node scripts/godot_web_serve.mjs）后点此重试");
        godotHint.setVisibility(View.GONE);
        godotHint.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                if (godotWeb == null) return;
                godotLoaded = true;
                godotHint.setVisibility(View.GONE);
                godotWeb.loadUrl(GODOT_URL);
            }
        });
        root.addView(godotHint, new FrameLayout.LayoutParams(-1, -2));

        tabBar = createTabBar();
        // 必须给确定高度：wrap_content 会被 FrameLayout/LinearLayout 连同 spacer 撑满整屏，
        // 半透明深色背景就变成盖住整个页面的遮罩。40dp 正好是挖孔/状态栏那条安全区。
        int tabH = (int) (40 * getResources().getDisplayMetrics().density);
        root.addView(tabBar, new FrameLayout.LayoutParams(-1, tabH, Gravity.TOP));
        updateTabColors();

        // 启动页盖在最上层，服务就绪后隐藏
        root.addView(splash, new FrameLayout.LayoutParams(-1, -1));
        splash.setOnLongClickListener(showLog);

        setContentView(root);
        // getInsetsController() 依赖已安装的 DecorView，必须等 setContentView 之后再隐藏系统栏
        hideSystemBars();

        root.setOnLongClickListener(showLog);
        status.setOnLongClickListener(showLog);

        Intent svc = new Intent(this, ServerService.class);
        if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc); else startService(svc);

        waitForServer();
    }

    /** 启动页：渐变背景 + 图标 + 名称 + 版本徽标 + 进度，替代原来的控制台风格纯文本。 */
    private View createSplash() {
        float d = getResources().getDisplayMetrics().density;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[] { 0xFF172B4D, 0xFF0E1728, 0xFF080B14 }));

        LinearLayout inner = new LinearLayout(this);
        inner.setOrientation(LinearLayout.VERTICAL);
        inner.setGravity(Gravity.CENTER);
        box.addView(inner, new LinearLayout.LayoutParams(-1, 0, 1));

        ImageView icon = new ImageView(this);
        try { icon.setImageDrawable(getApplicationInfo().loadIcon(getPackageManager())); }
        catch (Throwable ignored) {}
        int iconSize = (int) (84 * d);
        LinearLayout.LayoutParams ip = new LinearLayout.LayoutParams(iconSize, iconSize);
        ip.bottomMargin = (int) (26 * d);
        inner.addView(icon, ip);

        TextView title = new TextView(this);
        title.setText("WorkBuddy");
        title.setTextColor(Color.WHITE);
        title.setTextSize(28);
        title.setTypeface(Typeface.DEFAULT_BOLD);
        inner.addView(title, new LinearLayout.LayoutParams(-2, -2));

        TextView sub = new TextView(this);
        sub.setText("WorkBuddy + Godot · AI 游戏引擎");
        sub.setTextColor(0xFF8FA5C0);
        sub.setTextSize(13);
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(-2, -2);
        sp.topMargin = (int) (8 * d);
        inner.addView(sub, sp);

        TextView ver = new TextView(this);
        ver.setText(versionLabel());
        ver.setTextColor(0xFFA9CCFF);
        ver.setTextSize(12);
        GradientDrawable pill = new GradientDrawable();
        pill.setColor(0x224C8DFF);
        pill.setCornerRadius(18 * d);
        ver.setBackground(pill);
        ver.setPadding((int) (18 * d), (int) (6 * d), (int) (18 * d), (int) (6 * d));
        LinearLayout.LayoutParams vp = new LinearLayout.LayoutParams(-2, -2);
        vp.topMargin = (int) (20 * d);
        inner.addView(ver, vp);

        ProgressBar progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setIndeterminate(true);
        progress.setIndeterminateTintList(ColorStateList.valueOf(0xFF4C8DFF));
        LinearLayout.LayoutParams pp = new LinearLayout.LayoutParams((int) (220 * d), (int) (3 * d));
        pp.topMargin = (int) (36 * d);
        inner.addView(progress, pp);

        status = new TextView(this);
        status.setTextColor(0xFFA9BBD4);
        status.setTextSize(13);
        status.setGravity(Gravity.CENTER_HORIZONTAL);
        status.setText("正在启动本地服务…\n首次启动需解压约 500MB");
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-2, -2);
        tp.topMargin = (int) (24 * d);
        inner.addView(status, tp);
        return box;
    }

    private String versionLabel() {
        try {
            return "v" + getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Throwable t) {
            return "v?";
        }
    }

    private void hideSplash() {
        if (splash != null) splash.setVisibility(View.GONE);
    }

    private String friendlyState(String s) {
        if ("idle".equals(s)) return "准备中";
        if ("starting".equals(s)) return "启动本地服务";
        if ("running".equals(s)) return "服务就绪";
        if ("failed".equals(s)) return "启动失败";
        return s;
    }

    /** 顶部页签条：正好落在挖孔/状态栏那条安全区，中间留空给刘海。 */
    private LinearLayout createTabBar() {
        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setBackgroundColor(0xEE101010);
        tabItems = new TextView[2];
        String[] names = { "WorkBuddy", "Godot" };
        for (int i = 0; i < 2; i++) {
            TextView t = new TextView(this);
            t.setText(names[i]);
            t.setTextSize(14);
            t.setGravity(Gravity.CENTER);
            t.setPadding(0, 36, 0, 24);
            final int tab = i;
            t.setOnClickListener(new View.OnClickListener() {
                @Override public void onClick(View v) { switchTab(tab); }
            });
            tabItems[i] = t;
            bar.addView(t, new LinearLayout.LayoutParams(0, -2, 1));
        }
        bar.addView(new View(this), 1, new LinearLayout.LayoutParams(0, -2, 1));
        return bar;
    }

    private void updateTabColors() {
        if (tabItems == null) return;
        for (int i = 0; i < tabItems.length; i++) {
            boolean on = i == currentTab;
            tabItems[i].setTextColor(on ? 0xFF79B8FF : 0xFF999999);
            tabItems[i].setBackgroundColor(on ? 0x333080FF : Color.TRANSPARENT);
        }
    }

    private synchronized void switchTab(int tab) {
        if (tab == currentTab) return;
        currentTab = tab;
        updateTabColors();
        web.setVisibility(tab == 0 ? View.VISIBLE : View.GONE);
        godotHint.setVisibility(View.GONE);
        if (tab == 1 && godotWeb == null) {
            godotWeb = createWebView();
            root.addView(godotWeb, 0, new FrameLayout.LayoutParams(-1, -1));
        }
        if (godotWeb != null) godotWeb.setVisibility(tab == 1 ? View.VISIBLE : View.GONE);
        if (tab == 1 && !godotLoaded) {
            godotLoaded = true;
            godotWeb.loadUrl(GODOT_URL);
        }
        if (tab == 0 && loaded) restoreIfNeeded();
    }

    private WebView currentWebView() {
        return currentTab == 1 && godotWeb != null ? godotWeb : web;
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
                    @Override public void run() {
                        if (w == godotWeb) recreateGodotWebView(); else recreateWebView();
                    }
                });
                return true;
            }
            @Override public void onPageFinished(WebView v, String url) {
                if (url != null && url.startsWith("http://127.0.0.1:" + Boot.PORT + "/")) {
                    v.evaluateJavascript(HIDE_KEY_BUTTONS, null);
                }
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame() && v == godotWeb && currentTab == 1) {
                    godotLoaded = false;
                    godotHint.setVisibility(View.VISIBLE);
                }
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

    /** 只需处理键盘：低版本的 getSystemWindowInsetBottom() 已包含软键盘高度。 */
    private int imeBottom(WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= 30) {
            return insets.getInsets(WindowInsets.Type.ime()).bottom;
        }
        return insets.getSystemWindowInsetBottom();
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
            web.setVisibility(currentTab == 0 ? View.VISIBLE : View.GONE);
            logView.setVisibility(View.GONE);
            status.setText("页面被系统回收，正在重新加载…\n长按任意处查看日志");
            splash.setVisibility(View.VISIBLE);
            waitForServer();
        } finally {
            recreating = false;
        }
    }

    private synchronized void recreateGodotWebView() {
        if (recreating || isFinishing()) return;
        recreating = true;
        try {
            if (godotWeb != null) {
                root.removeView(godotWeb);
                godotWeb.destroy();
            }
            godotLoaded = false;
            godotWeb = createWebView();
            root.addView(godotWeb, 0, new FrameLayout.LayoutParams(-1, -1));
            godotWeb.setVisibility(currentTab == 1 ? View.VISIBLE : View.GONE);
            if (currentTab == 1) {
                godotLoaded = true;
                godotWeb.loadUrl(GODOT_URL);
            }
        } finally {
            recreating = false;
        }
    }

    /** 回前台时探一次页面是否还活着：渲染进程被回收时探针不会有正常回调 */
    private void restoreIfNeeded() {
        final WebView current = currentWebView();
        if (current == null || (currentTab == 0 && !loaded)) return;
        final boolean[] alive = { false };
        current.evaluateJavascript("document.readyState", new ValueCallback<String>() {
            @Override public void onReceiveValue(String value) {
                alive[0] = value != null && !"null".equals(value) && !value.isEmpty();
                if (!alive[0] && current == currentWebView()) {
                    if (current == godotWeb) recreateGodotWebView(); else recreateWebView();
                }
            }
        });
        h.postDelayed(new Runnable() {
            @Override public void run() {
                if (!alive[0] && current == currentWebView()) {
                    if (current == godotWeb) recreateGodotWebView(); else recreateWebView();
                }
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
                                web.setVisibility(currentTab == 0 ? View.VISIBLE : View.GONE);
                                h.postDelayed(new Runnable() {
                                    @Override public void run() { hideSplash(); }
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
                    final String msg = friendlyState(Boot.state()) + "…\n剩余约 "
                            + Math.max(left, 0) + "s · 首次启动需解压约 500MB";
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
        } else {
            WebView cur = currentWebView();
            if (cur != null && cur.canGoBack()) cur.goBack();
            else moveTaskToBack(true);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        if (godotWeb != null) godotWeb.onResume();
        if (wasPaused) {
            wasPaused = false;
            if (loaded) restoreIfNeeded();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
        if (godotWeb != null) godotWeb.onPause();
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
