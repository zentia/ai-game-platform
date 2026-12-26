package io.dsh.workbuddy;

import android.content.Context;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.webkit.WebView;

/** 横屏时禁止输入法进入全屏 extract 模式。
 *  默认的 EditText/WebView 在横屏 + 小输入框时，IME 会把整个 App 画面替换成「提取界面」，
 *  叠在原生游戏上的 WorkBuddy 浮窗和大厅就全被盖住。加上 NO_FULLSCREEN / NO_EXTRACT_UI
 *  后键盘以贴底的浮层出现，浮窗仍在上方可见、还能拖动避开键盘。 */
public class FloatingImeWebView extends WebView {
    public FloatingImeWebView(Context context) {
        super(context);
    }

    @Override
    public InputConnection onCreateInputConnection(EditorInfo outAttrs) {
        InputConnection ic = super.onCreateInputConnection(outAttrs);
        if (outAttrs != null) {
            outAttrs.imeOptions |= EditorInfo.IME_FLAG_NO_FULLSCREEN;
            // 与 NO_FULLSCREEN 一起给，覆盖各厂商/各版本 IME 对提取界面的判断差异。
            outAttrs.imeOptions |= EditorInfo.IME_FLAG_NO_EXTRACT_UI;
        }
        return ic;
    }
}
