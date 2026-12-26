package io.dsh.workbuddy;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.MediaRecorder;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.File;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.Locale;

/** 语音对话桥：录音交给 CLI 的 AudioTranscribe 工具做云端 ASR（中文/方言，比系统听写准），
 *  转写结果由 agent 直接作答，助手回复再用 TTS 朗读，全程不弹软键盘。
 *  系统 SpeechRecognizer 只作为云端链路不可用时的备用入口。 */
public final class VoiceInput {
    private static final int REQ_MIC = 77;
    private static final long MAX_RECORD_MS = 60000L;
    private static final long KEEP_MS = 3600000L;
    private static final long REPLY_WATCH_MS = 120000L;

    /** 观察助手消息 DOM：交给原生 TTS 朗读，并从中识别云端转写失败以便自动回退。 */
    private static final String READOUT_JS =
            "(function(){if(window.__wbVoiceHooks)return;window.__wbVoiceHooks=true;"
            + "var last='';"
            + "function check(){var e=document.querySelectorAll('.assistant-message-content');"
            + "if(!e.length)return;var t=(e[e.length-1].innerText||'').trim();"
            + "if(t&&t!==last){last=t;"
            + "try{window.WorkBuddyVoice.note(t.slice(0,3000));}catch(x){}"
            + "try{window.WorkBuddyVoice.speak(t.slice(0,3000));}catch(x){}}}"
            + "new MutationObserver(check).observe(document.documentElement,"
            + "{childList:true,subtree:true,characterData:true});check();})()";

    private final Activity act;
    private final Handler h = new Handler(Looper.getMainLooper());
    private SpeechRecognizer sr;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean readout = false;

    private MediaRecorder rec;
    private String recPath;
    private WebView recTarget;
    private WebView replyWatchTarget;
    private TextView voiceButton;
    private final Runnable recTimeout = new Runnable() {
        @Override public void run() { finishRecording(true); }
    };
    private final Runnable replyTimeout = new Runnable() {
        @Override public void run() { replyWatchTarget = null; }
    };

    public VoiceInput(Activity act) {
        this.act = act;
    }

    /** 面板按钮自己改文字：录音中变成「结束录音并发送」。 */
    public void bindButton(TextView b) {
        voiceButton = b;
        updateButton();
    }

    public boolean isRecording() { return rec != null; }

    private void updateButton() {
        if (voiceButton != null) {
            voiceButton.setText(rec != null ? "结束录音" : "云端语音");
        }
    }

    /** WebView 创建后调用：装 JS 桥，之后 onPageFinished 再注入观察脚本。 */
    public void attach(WebView w) {
        if (w == null) return;
        w.addJavascriptInterface(new Bridge(), "WorkBuddyVoice");
    }

    /** 页面加载完就注入：朗读由 speak() 内部按 readout 开关决定，
     *  但 note() 的失败检测需要一直在线，所以不受朗读开关限制。 */
    public void injectReadout(WebView w) {
        if (w != null) w.evaluateJavascript(READOUT_JS, null);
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
        public void speak(final String text) {
            if (!readout || text == null || text.isEmpty()) return;
            // JS 桥线程不是主线程，TTS 调用放回 UI 线程。
            h.post(new Runnable() {
                @Override public void run() {
                    ensureTts();
                    if (tts != null && ttsReady) {
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "wb-reply");
                    }
                }
            });
        }

        /** 云端额度/权限/工具失败时，agent 只会回一句说明原因；这时自动切到系统语音，
         *  让用户不用自己发现云端链路挂了。正常答复不触发（观察窗口到点自己过期）。 */
        @JavascriptInterface
        public void note(final String text) {
            if (text == null || text.isEmpty()) return;
            h.post(new Runnable() {
                @Override public void run() {
                    WebView target = replyWatchTarget;
                    if (target == null || !looksLikeAsrFailure(text)) return;
                    replyWatchTarget = null;
                    h.removeCallbacks(replyTimeout);
                    toast("云端转写暂不可用，已切到系统语音，请再说话");
                    startSystem(target);
                }
            });
        }
    }

    private static boolean looksLikeAsrFailure(String t) {
        String[] keys = { "额度", "quota", "429", "14019", "无可用Token",
                "转写失败", "转写工具不可用", "工具不可用", "工具失败", "工具报错",
                "Permission to use", "has been denied", "Authentication required",
                "Please login", "Base endpoint" };
        for (String k : keys) if (t.contains(k)) return true;
        return false;
    }

    // ------------------------------------------------------------ 云端录音 / 转写

    /** 面板「语音对话」入口：第一次点开始录音，再点（或 60s 超时）结束并发送。 */
    public void start(final WebView target) {
        if (rec != null) { finishRecording(true); return; }
        if (target == null) { toast("先打开 AI 助手再点语音"); return; }
        if (!hasMic()) {
            act.requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, REQ_MIC);
            toast("已申请麦克风权限，请再点一次语音");
            return;
        }
        recTarget = target;
        if (!beginRecording()) {
            recTarget = null;
            toast("录音启动失败，改用系统语音识别");
            startSystem(target);
        }
    }

    private boolean hasMic() {
        return Build.VERSION.SDK_INT < 23
                || act.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean beginRecording() {
        File dir = new File("/sdcard/Download");
        if (!dir.isDirectory() || !dir.canWrite()) dir = act.getExternalFilesDir(null);
        if (dir == null) return false;
        cleanupOld(dir);
        File f = new File(dir, "wb-voice-"
                + new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.US).format(new Date()) + ".m4a");
        MediaRecorder r = null;
        try {
            r = new MediaRecorder();
            r.setAudioSource(MediaRecorder.AudioSource.MIC);
            r.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            r.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            r.setAudioEncodingBitRate(64000);
            r.setAudioSamplingRate(16000);
            r.setOutputFile(f.getAbsolutePath());
            r.prepare();
            r.start();
            rec = r;
            recPath = f.getAbsolutePath();
            h.postDelayed(recTimeout, MAX_RECORD_MS);
            updateButton();
            toast("录音中…再点一次结束并发送（最长 60 秒）");
            return true;
        } catch (Throwable t) {
            if (r != null) { try { r.release(); } catch (Throwable ignored) {} }
            f.delete();
            return false;
        }
    }

    private void finishRecording(boolean send) {
        h.removeCallbacks(recTimeout);
        MediaRecorder r = rec;
        String path = recPath;
        WebView target = recTarget;
        rec = null; recPath = null; recTarget = null;
        if (r != null) {
            try { r.stop(); } catch (Throwable ignored) {}
            try { r.release(); } catch (Throwable ignored) {}
        }
        updateButton();
        if (path == null) return;
        File f = new File(path);
        if (!send || !f.isFile() || f.length() < 1024) {
            if (!send || f.isFile()) f.delete();
            if (send) toast("录音太短，再试一次");
            return;
        }
        if (target != null) {
            replyWatchTarget = target;
            h.removeCallbacks(replyTimeout);
            h.postDelayed(replyTimeout, REPLY_WATCH_MS);
            target.evaluateJavascript(fillAndSendJs(cloudPrompt(path)), null);
            toast("已发送录音，等待云端转写与回复");
        }
    }

    /** 让 agent 用 AudioTranscribe 转写，再直接回答说话人，别把工具细节念给用户听。 */
    private static String cloudPrompt(String path) {
        return "请用 AudioTranscribe 工具转写音频文件 " + path + "。\n"
                + "转写完成后直接按说话人所说的内容作答：用中文、口语化、简洁，"
                + "不要复述转写过程、工具名、文件路径或工具报错细节；"
                + "如果转写工具不可用或失败，只用一句话说明原因。";
    }

    private static void cleanupOld(File dir) {
        File[] fs = dir.listFiles();
        if (fs == null) return;
        long now = System.currentTimeMillis();
        for (File f : fs) {
            if (f.isFile() && f.getName().startsWith("wb-voice-")
                    && f.getName().endsWith(".m4a") && now - f.lastModified() > KEEP_MS) {
                f.delete();
            }
        }
    }

    // ------------------------------------------------------------ 系统识别备用

    /** 备用：系统 SpeechRecognizer 转文字后填入聊天框并发送，不弹输入法。 */
    public void startSystem(final WebView target) {
        if (target == null) { toast("先打开 AI 助手再点语音"); return; }
        if (!hasMic()) {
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

    /** React 受控 textarea 必须用原生 value setter + input 事件，直接赋值不会更新 state。
     *  发送优先点 .composer-send 按钮：移动端 Enter 可能被当成换行，合成 Enter 只作兜底。 */
    private static String fillAndSendJs(String text) {
        return "(function(){var ta=document.querySelector('textarea.composer-textarea')"
                + "||document.querySelector('textarea[data-keybinding-context=\"WebChat\"]');"
                + "if(!ta)return 'no-composer';"
                + "var s=Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value').set;"
                + "s.call(ta," + JSONObject.quote(text) + ");"
                + "ta.dispatchEvent(new Event('input',{bubbles:true}));"
                + "var n=0;(function go(){var b=document.querySelector('button.composer-send');"
                + "if(b&&!b.disabled){b.click();return;}"
                + "if(n++<6){setTimeout(go,100);return;}"
                + "ta.focus();ta.dispatchEvent(new KeyboardEvent('keydown',"
                + "{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));})();"
                + "return 'ok';})()";
    }

    /** 切后台时停掉录音/识别，别让麦克风挂在后台。 */
    public void stop() {
        finishRecording(false);
        replyWatchTarget = null;
        h.removeCallbacks(replyTimeout);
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
        stop();
        if (tts != null) { try { tts.shutdown(); } catch (Throwable ignored) {} tts = null; }
        voiceButton = null;
    }

    private void toast(String msg) {
        Toast.makeText(act, msg, Toast.LENGTH_SHORT).show();
    }
}
