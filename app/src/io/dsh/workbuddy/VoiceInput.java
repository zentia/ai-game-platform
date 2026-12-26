package io.dsh.workbuddy;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;

/** 语音输入桥：用系统 SpeechRecognizer 直接把识别结果填进 WorkBuddy 聊天框并发送，
 *  完全不弹输入法键盘；可选把最新一条助手回复朗读出来，形成"你说我答"。
 *  这不是把音频送进模型（CLI 只收文本），只是把输入端的打字/输入法听写换掉。 */
public final class VoiceInput {
    private static final int REQ_MIC = 77;

    /** 观察助手消息 DOM，内容变化时交给原生 TTS 朗读。 */
    private static final String READOUT_JS =
            "(function(){if(window.__wbVoiceReadout)return;window.__wbVoiceReadout=true;"
            + "var last='';"
            + "function check(){var e=document.querySelectorAll('.assistant-message-content');"
            + "if(!e.length)return;var t=(e[e.length-1].innerText||'').trim();"
            + "if(t&&t!==last){last=t;try{window.WorkBuddyVoice.speak(t.slice(0,3000));}catch(x){}}}"
            + "new MutationObserver(check).observe(document.documentElement,"
            + "{childList:true,subtree:true,characterData:true});check();})()";

    private final Activity act;
    private SpeechRecognizer sr;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean readout = false;

    public VoiceInput(Activity act) {
        this.act = act;
    }

    /** WebView 创建后调用：装 JS 桥，之后 onPageFinished 再注入观察脚本。 */
    public void attach(WebView w) {
        if (w == null) return;
        w.addJavascriptInterface(new Bridge(), "WorkBuddyVoice");
    }

    public void injectReadout(WebView w) {
        if (w != null && readout) w.evaluateJavascript(READOUT_JS, null);
    }

    public boolean readoutEnabled() { return readout; }

    public void setReadout(boolean on) {
        readout = on;
        if (on) ensureTts();
        if (!on && tts != null) tts.stop();
    }

    private void ensureTts() {
        if (tts != null) return;
        try {
            tts = new TextToSpeech(act, new TextToSpeech.OnInitListener() {
                @Override public void onInit(int status) { ttsReady = status == TextToSpeech.SUCCESS; }
            });
        } catch (Throwable ignored) {}
    }

    private final class Bridge {
        @JavascriptInterface
        public void speak(String text) {
            if (!readout || text == null || text.isEmpty()) return;
            ensureTts();
            if (tts != null && ttsReady) {
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "wb-reply");
            }
        }
    }

    /** 面板按钮入口。权限没给就先申请，用户再点一次即可。 */
    public void start(final WebView target) {
        if (target == null) { toast("先打开 AI 助手再点语音"); return; }
        if (Build.VERSION.SDK_INT >= 23
                && act.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            act.requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, REQ_MIC);
            toast("已申请麦克风权限，请再点一次语音");
            return;
        }
        stopRecognizer();
        if (!SpeechRecognizer.isRecognitionAvailable(act)) { toast("设备没有可用的语音识别服务"); return; }
        sr = SpeechRecognizer.createSpeechRecognizer(act);
        sr.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) { toast("请说话…"); }
            @Override public void onBeginningOfSpeech() {}
            @Override public void onRmsChanged(float rmsdB) {}
            @Override public void onBufferReceived(byte[] buffer) {}
            @Override public void onEndOfSpeech() {}
            @Override public void onError(int error) { toast("语音识别失败（" + error + "），再试一次"); }
            @Override public void onResults(Bundle results) {
                ArrayList<String> list = results == null ? null
                        : results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                if (list == null || list.isEmpty() || list.get(0).trim().isEmpty()) {
                    toast("没听清，再试一次");
                    return;
                }
                final String text = list.get(0).trim();
                target.evaluateJavascript(fillAndSendJs(text), null);
                toast("已发送：" + text);
            }
            @Override public void onPartialResults(Bundle partialResults) {}
            @Override public void onEvent(int eventType, Bundle params) {}
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "zh-CN");
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        sr.startListening(i);
    }

    /** React 受控 textarea 必须用原生 value setter + input 事件，直接赋值不会更新 state。 */
    private static String fillAndSendJs(String text) {
        return "(function(){var ta=document.querySelector('textarea.composer-textarea')"
                + "||document.querySelector('textarea[data-keybinding-context=\"WebChat\"]');"
                + "if(!ta)return 'no-composer';"
                + "var s=Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value').set;"
                + "s.call(ta," + JSONObject.quote(text) + ");"
                + "ta.dispatchEvent(new Event('input',{bubbles:true}));"
                + "ta.focus();"
                + "ta.dispatchEvent(new KeyboardEvent('keydown',"
                + "{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));"
                + "return 'ok';})()";
    }

    /** 切后台时停掉正在听的识别，别让麦克风/识别服务挂在后台。 */
    public void stop() {
        stopRecognizer();
        if (tts != null) { try { tts.stop(); } catch (Throwable ignored) {} }
    }

    private void stopRecognizer() {
        if (sr != null) {
            try { sr.destroy(); } catch (Throwable ignored) {}
            sr = null;
        }
    }

    public void destroy() {
        stopRecognizer();
        if (tts != null) { try { tts.shutdown(); } catch (Throwable ignored) {} tts = null; }
    }

    private void toast(String msg) {
        Toast.makeText(act, msg, Toast.LENGTH_SHORT).show();
    }
}
