package io.dsh.workbuddy;

import android.content.Context;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

/** 横屏时用的应用内浮动小键盘。
 *  Android 不给应用控制系统 IME 窗口的大小/位置，所以横屏下想要「可拖动的浮动小键盘」
 *  只能自己画一个：直接把文本提交给 WebView 的 InputConnection（等价于真实键盘输入，
 *  Monaco 的隐藏 textarea 能正常收到）。FloatingImeWebView 在浮动键盘模式下对框架返回
 *  null 输入连接，系统 IME 就不会弹出占满整屏的键盘；游戏画面和 WorkBuddy 浮窗都不动。
 *  点「系统」可临时切回系统输入法（中文等复杂输入），关闭浮窗后恢复默认。 */
public class FloatingKeyboard extends FrameLayout {
    private final FloatingImeWebView target;
    private final float d;
    private final int barH;
    private LinearLayout keys;
    private boolean shift;
    private boolean numeric;
    private int x, y, w, h;
    private float rawX, rawY;
    private int startX, startY;

    private static final String[][] ABC = {
        { "q", "w", "e", "r", "t", "y", "u", "i", "o", "p" },
        { "a", "s", "d", "f", "g", "h", "j", "k", "l" },
        { "⇧", "z", "x", "c", "v", "b", "n", "m", "⌫" },
        { "123", ",", ".", "/", "space", "⏎" },
    };
    private static final String[][] NUM = {
        { "1", "2", "3", "4", "5", "6", "7", "8", "9", "0" },
        { "-", "/", ":", ";", "(", ")", "$", "&", "@", "\"" },
        { "#", ".", ",", "?", "!", "'", "_", "+", "⌫" },
        { "ABC", "space", "⏎" },
    };

    public FloatingKeyboard(Context context, FloatingImeWebView web) {
        super(context);
        this.target = web;
        d = context.getResources().getDisplayMetrics().density;
        barH = (int) (28 * d);
        w = (int) (460 * d);
        h = (int) (196 * d);
        int mw = context.getResources().getDisplayMetrics().widthPixels;
        int mh = context.getResources().getDisplayMetrics().heightPixels;
        x = Math.max(0, (mw - w) / 2);
        y = Math.max(0, mh - h - (int) (24 * d));

        GradientDrawable bg = new GradientDrawable();
        bg.setColor(0xF2121C2E);
        bg.setCornerRadius(12 * d);
        bg.setStroke(Math.max(1, (int) d), 0xFF4C8DFF);
        setBackground(bg);

        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);
        addView(root, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout bar = new LinearLayout(context);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setBackgroundColor(0xFF243252);
        root.addView(bar, new LinearLayout.LayoutParams(-1, barH));
        TextView title = new TextView(context);
        title.setText("⌨ 键盘");
        title.setTextColor(Color.WHITE);
        title.setTextSize(12);
        title.setGravity(Gravity.CENTER_VERTICAL);
        title.setPadding((int) (12 * d), 0, 0, 0);
        bar.addView(title, new LinearLayout.LayoutParams(0, -1, 1));
        bar.addView(barButton("系统", new Runnable() {
            @Override public void run() { useSystemIme(); }
        }));
        bar.addView(barButton("✕", new Runnable() {
            @Override public void run() { hide(); }
        }));
        bar.setOnTouchListener(new OnTouchListener() {
            @Override public boolean onTouch(View v, MotionEvent e) {
                return drag(e);
            }
        });

        keys = new LinearLayout(context);
        keys.setOrientation(LinearLayout.VERTICAL);
        keys.setPadding((int) (4 * d), (int) (4 * d), (int) (4 * d), (int) (4 * d));
        root.addView(keys, new LinearLayout.LayoutParams(-1, -1));
        buildKeys();
    }

    private void buildKeys() {
        keys.removeAllViews();
        String[][] page = numeric ? NUM : ABC;
        for (String[] row : page) {
            LinearLayout line = new LinearLayout(getContext());
            line.setOrientation(LinearLayout.HORIZONTAL);
            keys.addView(line, new LinearLayout.LayoutParams(-1, 0, 1));
            for (final String k : row) {
                String label = k;
                if (!numeric && shift && k.length() == 1 && Character.isLowerCase(k.charAt(0))) {
                    label = k.toUpperCase();
                }
                if (k.equals("space")) label = "空格";
                TextView b = new TextView(getContext());
                b.setText(label);
                b.setTextColor(Color.WHITE);
                b.setTextSize(15);
                b.setGravity(Gravity.CENTER);
                GradientDrawable kb = new GradientDrawable();
                kb.setColor(0xFF2C3C60);
                kb.setCornerRadius(5 * d);
                b.setBackground(kb);
                LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(0, -1, 1);
                int gap = (int) (2 * d);
                p.setMargins(gap, gap, gap, gap);
                b.setOnClickListener(new OnClickListener() {
                    @Override public void onClick(View v) { onKey(k); }
                });
                line.addView(b, p);
            }
        }
    }

    private void onKey(String k) {
        if (k.equals("⇧")) { shift = !shift; buildKeys(); return; }
        if (k.equals("123")) { numeric = true; buildKeys(); return; }
        if (k.equals("ABC")) { numeric = false; buildKeys(); return; }
        if (k.equals("⌫")) { delete(); return; }
        if (k.equals("⏎")) { enter(); return; }
        String s = k.equals("space") ? " " : k;
        if (!numeric && shift && s.length() == 1 && Character.isLowerCase(s.charAt(0))) {
            s = s.toUpperCase();
        }
        InputConnection ic = target == null ? null : target.ic();
        // commitText 返回 false 说明这个连接没被框架「服务」（我们自己返回了 null），
        // 此时用 JS insertText 兜底，Monaco 的隐藏 textarea 也能收到 input 事件。
        if (ic == null || !ic.commitText(s, 1)) jsInsert(s);
    }

    private void jsInsert(String s) {
        if (target == null) return;
        target.evaluateJavascript(
                "document.execCommand('insertText',false," + JSONObject.quote(s) + ")", null);
    }

    private void delete() {
        key(KeyEvent.KEYCODE_DEL);
    }

    private void enter() {
        // 真实 KeyEvent 直接派给 WebView，Chromium 会转成聚焦元素的 keydown（Monaco 认这个）。
        key(KeyEvent.KEYCODE_ENTER);
    }

    private void key(int code) {
        if (target == null) return;
        target.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, code));
        target.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, code));
    }

    /** 中文等复杂输入临时切回系统 IME：让 WebView 恢复向框架提供输入连接。 */
    private void useSystemIme() {
        if (target == null) return;
        target.setFloatingKeyboard(false);
        hide();
        InputMethodManager imm = (InputMethodManager) getContext()
                .getSystemService(Context.INPUT_METHOD_SERVICE);
        if (imm != null) {
            imm.restartInput(target);
            imm.showSoftInput(target, InputMethodManager.SHOW_IMPLICIT);
        }
    }

    private TextView barButton(String text, final Runnable action) {
        TextView b = new TextView(getContext());
        b.setText(text);
        b.setTextColor(Color.WHITE);
        b.setTextSize(12);
        b.setGravity(Gravity.CENTER);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(0x33FFFFFF);
        bg.setCornerRadius(5 * d);
        b.setBackground(bg);
        int side = (int) (44 * d);
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(side, -1);
        p.setMargins((int) (3 * d), (int) (3 * d), (int) (3 * d), (int) (3 * d));
        b.setLayoutParams(p);
        b.setOnClickListener(new OnClickListener() {
            @Override public void onClick(View v) { action.run(); }
        });
        return b;
    }

    private boolean drag(MotionEvent e) {
        int a = e.getActionMasked();
        if (a == MotionEvent.ACTION_DOWN) {
            rawX = e.getRawX(); rawY = e.getRawY();
            startX = x; startY = y;
            return true;
        }
        if (a == MotionEvent.ACTION_MOVE) {
            int mw = getResources().getDisplayMetrics().widthPixels;
            int mh = getResources().getDisplayMetrics().heightPixels;
            x = Math.max(0, Math.min(mw - w, (int) (startX + e.getRawX() - rawX)));
            y = Math.max(0, Math.min(mh - barH, (int) (startY + e.getRawY() - rawY)));
            FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) getLayoutParams();
            if (p != null) {
                p.leftMargin = x;
                p.topMargin = y;
                requestLayout();
            }
            return true;
        }
        return false;
    }

    /** 挂到浮窗所在的容器；重复调用只保证层级在最上。 */
    public void show(ViewGroup parent) {
        if (getParent() == null) {
            FrameLayout.LayoutParams p = new FrameLayout.LayoutParams(w, h, Gravity.TOP | Gravity.START);
            p.leftMargin = x;
            p.topMargin = y;
            parent.addView(this, p);
        }
        setVisibility(View.VISIBLE);
        bringToFront();
    }

    public void hide() {
        setVisibility(View.GONE);
    }

    public void destroy() {
        ViewGroup p = (ViewGroup) getParent();
        if (p != null) p.removeView(this);
    }
}
