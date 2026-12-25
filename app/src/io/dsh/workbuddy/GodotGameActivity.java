package io.dsh.workbuddy;

import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.godotengine.godot.GodotActivity;

import java.util.ArrayList;
import java.util.List;

/** 单 APK 内的 Godot 原生运行时入口。
 *  GodotHost.getCommandLine() 会被 Godot.kt 追加到 _cl_ 之后，
 *  这里按当前热更的 pck 指定 --main-pack，实现按游戏切换内容。
 *  原生 Activity 是全屏独立窗口，盖住了 MainActivity 的 ☰，因此自带悬浮按钮与快捷面板。 */
public class GodotGameActivity extends GodotActivity {
    private static final String FAB_PREFS = "wb_ui";
    private static final String FAB_X = "fab_x";
    private static final String FAB_Y = "fab_y";

    private TextView fab;
    private View panel;
    private float density;
    private float fabRawX, fabRawY;
    private int fabStartX, fabStartY;
    private boolean fabDragged;

    @Override
    public List<String> getCommandLine() {
        List<String> args = new ArrayList<String>();
        args.add("--main-pack");
        args.add(new java.io.File(getFilesDir(), "native.pck").getAbsolutePath());
        return args;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        installCrashLog();
        super.onCreate(savedInstanceState);
        addOverlay();
    }

    /** 这台设备拿不到 logcat，把原生层的 Java 崩溃栈落到「下载」目录便于排查。 */
    private void installCrashLog() {
        final Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
            @Override public void uncaughtException(Thread t, Throwable e) {
                try {
                    java.io.PrintWriter w = new java.io.PrintWriter(
                            new java.io.FileOutputStream(
                                    new java.io.File("/sdcard/Download", "workbuddy-native-crash.log"), true), true);
                    w.println(new java.util.Date().toString() + " thread=" + t.getName());
                    e.printStackTrace(w);
                    w.close();
                } catch (Throwable ignored) {}
                if (prev != null) prev.uncaughtException(t, e);
            }
        });
    }

    /** GodotActivity 的 godot_app_layout 是纯 FrameLayout，VkSurfaceView 未调用
     *  setZOrderOnTop，所以追加到 android.R.id.content 的普通 View 会画在 Vulkan 画面之上。 */
    private void addOverlay() {
        density = getResources().getDisplayMetrics().density;
        float d = density;
        FrameLayout content = (FrameLayout) findViewById(android.R.id.content);
        final int size = (int) (52 * d);
        int mw = getResources().getDisplayMetrics().widthPixels;
        int mh = getResources().getDisplayMetrics().heightPixels;

        fab = new TextView(this);
        fab.setText("☰");
        fab.setTextColor(Color.WHITE);
        fab.setTextSize(18);
        fab.setGravity(Gravity.CENTER);
        GradientDrawable circle = new GradientDrawable();
        circle.setColor(0x884C8DFF);
        circle.setCornerRadius(26 * d);
        fab.setBackground(circle);
        // 与 MainActivity 淡出后的 ☰ 一致，常驻可见而不是淡到几乎找不到。
        fab.setAlpha(0.6f);
        int defX = mw - size - (int) (20 * d);
        int defY = (int) (100 * d);
        android.content.SharedPreferences prefs = getSharedPreferences(FAB_PREFS, MODE_PRIVATE);
        FrameLayout.LayoutParams fp = new FrameLayout.LayoutParams(size, size, Gravity.TOP | Gravity.START);
        fp.leftMargin = Math.max(0, Math.min(mw - size, prefs.getInt(FAB_X, defX)));
        fp.topMargin = Math.max(0, Math.min(mh - size, prefs.getInt(FAB_Y, defY)));
        content.addView(fab, fp);
        fab.setOnTouchListener(new View.OnTouchListener() {
            @Override public boolean onTouch(View v, android.view.MotionEvent e) {
                FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) v.getLayoutParams();
                int action = e.getActionMasked();
                if (action == android.view.MotionEvent.ACTION_DOWN) {
                    fabRawX = e.getRawX();
                    fabRawY = e.getRawY();
                    fabStartX = lp.leftMargin;
                    fabStartY = lp.topMargin;
                    fabDragged = false;
                    return true;
                }
                if (action == android.view.MotionEvent.ACTION_MOVE) {
                    float dx = e.getRawX() - fabRawX;
                    float dy = e.getRawY() - fabRawY;
                    if (!fabDragged && Math.abs(dx) + Math.abs(dy) < 12) return true;
                    fabDragged = true;
                    int maxX = getResources().getDisplayMetrics().widthPixels - v.getWidth();
                    int maxY = getResources().getDisplayMetrics().heightPixels - v.getHeight();
                    lp.leftMargin = Math.max(0, Math.min(maxX, (int) (fabStartX + dx)));
                    lp.topMargin = Math.max(0, Math.min(maxY, (int) (fabStartY + dy)));
                    v.requestLayout();
                    return true;
                }
                if (action == android.view.MotionEvent.ACTION_UP) {
                    if (fabDragged) {
                        getSharedPreferences(FAB_PREFS, MODE_PRIVATE).edit()
                                .putInt(FAB_X, lp.leftMargin).putInt(FAB_Y, lp.topMargin).apply();
                    } else {
                        togglePanel();
                    }
                    return true;
                }
                return false;
            }
        });

        panel = buildPanel();
        FrameLayout.LayoutParams pp = new FrameLayout.LayoutParams(
                (int) (220 * d), -2, Gravity.TOP | Gravity.START);
        content.addView(panel, pp);
        panel.setVisibility(View.GONE);
        // 面板在 fab 之上添加，把 fab 提回最上层，保证随时能点开/收起。
        fab.bringToFront();
    }

    private View buildPanel() {
        float d = density;
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable card = new GradientDrawable();
        card.setColor(0xF0152038);
        card.setCornerRadius(18 * d);
        box.setBackground(card);
        int pad = (int) (14 * d);
        box.setPadding(pad, pad, pad, pad);

        String id = getIntent().getStringExtra("game");
        TextView title = new TextView(this);
        title.setText("Godot 原生" + (id == null || id.isEmpty() ? "" : " · " + id));
        title.setTextColor(Color.WHITE);
        title.setTextSize(14);
        box.addView(title);

        box.addView(panelButton("换游戏 / 游戏大厅", new Runnable() {
            @Override public void run() { backToHall(true); }
        }));
        box.addView(panelButton("退出游戏", new Runnable() {
            @Override public void run() { backToHall(false); }
        }));
        return box;
    }

    /** 不能用 finish()/startActivity 回大厅：两者都会销毁 GodotGameActivity，
     *  触发 GodotFragment.onDestroy -> VkThread.requestExitAndWait -> GodotLib.ondestroy，
     *  Vulkan surface 仍在绘制时这条 teardown 会 native 崩溃（无 Java 栈、logcat 拿不到）。
     *  改用 Godot 自带的 ProcessPhoenix：由 :phoenix 进程重启到启动 Activity 并杀掉主进程，
     *  完全不走引擎销毁路径；open_panel_on_resume 让重启后的 MainActivity 直接展开面板。 */
    private void backToHall(boolean openPanel) {
        getSharedPreferences(FAB_PREFS, MODE_PRIVATE).edit()
                .putBoolean("open_panel_on_resume", openPanel).apply();
        org.godotengine.godot.utils.ProcessPhoenix.triggerRebirth(this);
    }

    private TextView panelButton(String label, final Runnable action) {
        float d = density;
        TextView t = new TextView(this);
        t.setText(label);
        t.setTextColor(Color.WHITE);
        t.setTextSize(14);
        t.setGravity(Gravity.CENTER);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(0xFF2A3A5C);
        bg.setCornerRadius(12 * d);
        t.setBackground(bg);
        int vpad = (int) (10 * d);
        t.setPadding(0, vpad, 0, vpad);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = (int) (8 * d);
        t.setLayoutParams(lp);
        t.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { action.run(); }
        });
        return t;
    }

    private void togglePanel() {
        if (panel.getVisibility() == View.VISIBLE) {
            panel.setVisibility(View.GONE);
            return;
        }
        FrameLayout.LayoutParams fp = (FrameLayout.LayoutParams) fab.getLayoutParams();
        FrameLayout.LayoutParams pp = (FrameLayout.LayoutParams) panel.getLayoutParams();
        int mw = getResources().getDisplayMetrics().widthPixels;
        int mh = getResources().getDisplayMetrics().heightPixels;
        pp.leftMargin = Math.max(0, Math.min(mw - pp.width, fp.leftMargin + fab.getWidth() - pp.width));
        pp.topMargin = Math.min(Math.max(0, mh - (int) (200 * density)),
                fp.topMargin + fab.getHeight() + (int) (8 * density));
        panel.setLayoutParams(pp);
        panel.setVisibility(View.VISIBLE);
        fab.bringToFront();
    }
}
