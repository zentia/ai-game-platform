package io.dsh.workbuddy;

import android.content.Context;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.webkit.WebView;

/** 横屏 WorkBuddy 浮窗的 WebView。
 *  系统 IME 在横屏下会进全屏 extract 模式盖住整个画面，而应用无法控制 IME 窗口大小/位置。
 *  所以浮动键盘模式下：自己保存真实的 InputConnection 给 FloatingKeyboard 用，对框架返回
 *  null，让系统 IME 不弹；需要中文输入时点键盘上的「系统」临时切回系统 IME。
 *  非浮动键盘模式（竖屏/全屏 WorkBuddy 页）走原生流程，并补 NO_FULLSCREEN 兜底。 */
public class FloatingImeWebView extends WebView {
    private InputConnection ic;
    private boolean floatingKeyboard;
    private Runnable onEditorFocus;

    public FloatingImeWebView(Context context) {
        super(context);
    }

    public void setFloatingKeyboard(boolean on) { floatingKeyboard = on; }
    public boolean isFloatingKeyboard() { return floatingKeyboard; }
    public void setOnEditorFocus(Runnable r) { onEditorFocus = r; }
    /** 真实输入连接：由 super 创建，浮动键盘直接向它提交文本。 */
    public InputConnection ic() { return ic; }

    @Override
    public InputConnection onCreateInputConnection(EditorInfo outAttrs) {
        ic = super.onCreateInputConnection(outAttrs);
        if (outAttrs != null) {
            outAttrs.imeOptions |= EditorInfo.IME_FLAG_NO_FULLSCREEN;
            // 与 NO_FULLSCREEN 一起给，覆盖各厂商/各版本 IME 对提取界面的判断差异。
            outAttrs.imeOptions |= EditorInfo.IME_FLAG_NO_EXTRACT_UI;
        }
        if (floatingKeyboard) {
            // 用户点到网页输入框：显示自绘浮层键盘，别让系统 IME 接管输入会话。
            if (onEditorFocus != null) post(onEditorFocus);
            return null;
        }
        return ic;
    }
}
