#!/usr/bin/env node
/** CLI Stop hook 入口：AI 任务结束时由 /root/.codebuddy/settings.json 调用，
 *  把一条「任务完成」投到 18082 的 /__notify 队列，App 的前台服务轮询后发通知。
 *  hook 的 stdin 是 CLI 给的 JSON（session_id / transcript_path 等），这里只取摘要，
 *  失败也不阻塞 CLI：hook 命令必须快速退出且不能让会话报错。
 */
import fs from 'node:fs';

let body = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => body += c);
process.stdin.on('end', async () => {
    let text = '点击打开 WorkBuddy 查看结果';
    try {
        const j = JSON.parse(body);
        if (j && j.session_id) text = '会话 ' + String(j.session_id).slice(0, 12) + ' · 点击查看结果';
        else if (j && j.cwd) text = String(j.cwd).split('/').pop() + ' · 点击查看结果';
        if (j && j.last_assistant_message) {
            text = String(j.last_assistant_message).replace(/\s+/g, ' ').slice(0, 120);
        }
        if (j && j.transcript_path) {
            try {
                const lines = fs.readFileSync(j.transcript_path, 'utf8').trim().split('\n').slice(-8);
                for (const line of lines.reverse()) {
                    const e = JSON.parse(line);
                    const c = e.message && e.message.content;
                    if (e.type === 'assistant' && Array.isArray(c)) {
                        const t = c.filter((x) => x && x.type === 'text').map((x) => x.text).join(' ').trim();
                        if (t) { text = t.replace(/\s+/g, ' ').slice(0, 120); break; }
                    }
                }
            } catch {}
        }
    } catch {}
    try {
        await fetch('http://127.0.0.1:18082/__notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'AI 任务完成', text }),
            signal: AbortSignal.timeout(3000),
        });
    } catch {}
    process.exit(0);
});
