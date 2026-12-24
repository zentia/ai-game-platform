package io.dsh.workbuddy;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.os.Build;
import android.os.IBinder;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class ServerService extends Service {
    /** 常驻前台服务通知：Android 强制要求，降到 IMPORTANCE_MIN 尽量不打扰。 */
    private static final String CH = "ai-game-platform";
    /** 任务完成通知：CLI Stop hook -> 18082 的 /__notify 队列 -> 这里轮询后发出。 */
    private static final String CH_DONE = "ai-task-done";
    private static final String NOTIFY_URL = "http://127.0.0.1:18082/__notify";
    private static Thread poller;

    @Override
    public void onCreate() {
        super.onCreate();
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) {
                nm.createNotificationChannel(new NotificationChannel(CH, "AI 小游戏平台",
                        NotificationManager.IMPORTANCE_MIN));
                nm.createNotificationChannel(new NotificationChannel(CH_DONE, "任务完成",
                        NotificationManager.IMPORTANCE_DEFAULT));
            }
        }
    }

    private PendingIntent openApp() {
        Intent open = new Intent(this, MainActivity.class);
        return PendingIntent.getActivity(this, 0, open,
                Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
    }

    private void notifyDone(String title, String text) {
        NotificationManager nm = getSystemService(NotificationManager.class);
        if (nm == null) return;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) b = new Notification.Builder(this, CH_DONE);
        else b = new Notification.Builder(this);
        b.setContentTitle(title == null || title.isEmpty() ? "AI 任务完成" : title)
                .setContentText(text == null ? "" : text)
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentIntent(openApp())
                .setAutoCancel(true);
        nm.notify(2, b.build());
    }

    /** 轮询 18082 的通知队列；服务常驻，比放在 Activity 里可靠。 */
    private void startPoller() {
        if (poller != null && poller.isAlive()) return;
        poller = new Thread(new Runnable() {
            @Override public void run() {
                while (!Thread.currentThread().isInterrupted()) {
                    try { Thread.sleep(10000); } catch (InterruptedException e) { return; }
                    HttpURLConnection c = null;
                    try {
                        c = (HttpURLConnection) new URL(NOTIFY_URL).openConnection();
                        c.setConnectTimeout(2000);
                        c.setReadTimeout(5000);
                        if (c.getResponseCode() != 200) continue;
                        InputStream in = c.getInputStream();
                        ByteArrayOutputStream out = new ByteArrayOutputStream();
                        byte[] buf = new byte[2048];
                        int n;
                        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                        JSONObject j = new JSONObject(new String(out.toByteArray(), "UTF-8"));
                        JSONArray items = j.optJSONArray("items");
                        if (items == null) continue;
                        for (int i = 0; i < items.length(); i++) {
                            JSONObject it = items.optJSONObject(i);
                            if (it != null) notifyDone(it.optString("title"), it.optString("text"));
                        }
                    } catch (Throwable ignored) {
                        // 服务尚未起来 / 端口重启：下一轮再试
                    } finally {
                        if (c != null) c.disconnect();
                    }
                }
            }
        }, "ai-notify-poll");
        poller.setDaemon(true);
        poller.start();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) b = new Notification.Builder(this, CH);
        else b = new Notification.Builder(this);
        b.setContentTitle("AI 小游戏平台")
                .setContentText("后台服务运行中 · 点击打开游戏大厅")
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentIntent(openApp())
                .setOngoing(true);
        startForeground(1, b.build());
        startPoller();
        // 传 applicationContext：Boot 自愈重启时用的 Context 不能绑在 Service 生命周期上
        Boot.start(getApplicationContext());
        return START_STICKY;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
