#!/usr/bin/env node
// 并行分片下载器（支持断点续传）：绕开 CDN 的单连接限速
// 用法: node pdl.js <url> <输出文件> [连接数]
const fs = require("fs");
const path = require("path");

const [url, out, connArg] = process.argv.slice(2);
if (!url || !out) {
  console.error("用法: node pdl.js <url> <输出文件> [连接数]");
  process.exit(1);
}
const CONN = parseInt(connArg || "16", 10);
const CHUNK = 2 * 1024 * 1024;
// 走 api.github.com 的 release asset 端点时需要鉴权 + 二进制 Accept；
// 用环境变量传，避免 token 出现在命令行参数里。
const HDR = {};
if (process.env.PDL_AUTH) HDR.Authorization = process.env.PDL_AUTH;
if (process.env.PDL_ACCEPT) HDR.Accept = process.env.PDL_ACCEPT;

async function headSize(u) {
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(u, { headers: { ...HDR, Range: "bytes=0-0" }, signal: AbortSignal.timeout(20000) });
      const cr = r.headers.get("content-range");
      if (cr && cr.includes("/")) return parseInt(cr.split("/")[1], 10);
      const cl = r.headers.get("content-length");
      if (cl) return parseInt(cl, 10);
    } catch (e) {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  throw new Error("拿不到文件大小");
}

async function fetchRange(u, start, end, dest, tries = 8) {
  const want = end - start + 1;
  for (let t = 1; t <= tries; t++) {
    try {
      const r = await fetch(u, {
        headers: { ...HDR, Range: `bytes=${start}-${end}` },
        signal: AbortSignal.timeout(120000),
      });
      if (r.status !== 206 && r.status !== 200) throw new Error("HTTP " + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length !== want) throw new Error(`长度不符 ${buf.length}/${want}`);
      fs.writeFileSync(dest + ".tmp", buf);
      fs.renameSync(dest + ".tmp", dest);
      return;
    } catch (e) {
      if (t === tries) throw e;
      await new Promise((res) => setTimeout(res, 1000 * t));
    }
  }
}

(async () => {
  const total = await headSize(url);
  const tmp = out + ".parts";
  fs.mkdirSync(tmp, { recursive: true });

  const ranges = [];
  for (let s = 0; s < total; s += CHUNK)
    ranges.push([s, Math.min(s + CHUNK - 1, total - 1)]);

  const partPath = (i) => path.join(tmp, String(i).padStart(6, "0"));
  const isPending = ([r, i]) => {
    try {
      return fs.statSync(partPath(i)).size !== r[1] - r[0] + 1;
    } catch {
      return true;
    }
  };
  const pairs = ranges.map((r, i) => [r, i]);

  console.log(`总 ${(total / 1048576).toFixed(1)} MB，${ranges.length} 片，待下 ${pairs.filter(isPending).length} 片，${CONN} 并发`);

  const t0 = Date.now();
  const timer = setInterval(() => {
    let got = 0;
    for (const f of fs.readdirSync(tmp)) {
      try { got += fs.statSync(path.join(tmp, f)).size; } catch {}
    }
    const sp = got / 1024 / ((Date.now() - t0) / 1000);
    process.stdout.write(`\r  ${(got / 1048576).toFixed(1)}/${(total / 1048576).toFixed(1)} MB  ${sp.toFixed(0)} KB/s   `);
  }, 3000);

  // CDN 偶发整体断流时 16 个并发会一起抛错；按已落盘分片自动重试，不必手动重跑命令。
  for (let round = 1; ; round++) {
    const pending = pairs.filter(isPending);
    if (pending.length === 0) break;
    let idx = 0;
    const results = await Promise.allSettled(
      [...Array(CONN)].map(async () => {
        while (idx < pending.length) {
          const [r, i] = pending[idx++];
          await fetchRange(url, r[0], r[1], partPath(i));
        }
      })
    );
    const bad = results.filter((x) => x.status === "rejected");
    if (bad.length === 0) break;
    if (round >= 6) throw bad[0].reason;
    console.log(`\n网络中断，${bad.length} 个并发退出；3s 后按已落盘分片续传（第 ${round} 轮）`);
    await new Promise((r) => setTimeout(r, 3000));
  }
  clearInterval(timer);

  // Android FUSE 会拒绝 open(existing, "w")，哪怕目录可写（旧 APK 由别的进程创建时）。
  // 先写同目录的临时文件，再 rename 覆盖；覆盖仍失败时保留临时文件而不是丢掉全部下载。
  const stage = out + ".assembling";
  const fd = fs.openSync(stage, "w");
  for (let i = 0; i < ranges.length; i++) fs.writeSync(fd, fs.readFileSync(partPath(i)));
  fs.closeSync(fd);

  let finalOut = stage;
  try {
    fs.renameSync(stage, out);
    finalOut = out;
  } catch (e) {
    console.log(`\n目标不可覆盖 (${e.code})，产物保留为 ${stage}`);
  }

  const size = fs.statSync(finalOut).size;
  if (size !== total) {
    console.error("大小校验失败");
    process.exit(1);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n完成: ${finalOut} (${(size / 1048576).toFixed(1)} MB) 用时 ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})().catch((e) => {
  console.error("\n失败:", e.message);
  process.exit(1);
});
