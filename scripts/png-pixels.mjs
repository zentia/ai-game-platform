#!/usr/bin/env node
/** 纯 Node 内置模块的 PNG 解码 + 画面指标，给 selfcheck 做「自己看画面」用。
 *
 *  只支持 --write-movie 产出的 8bit 非隔行 PNG（RGB/RGBA/灰度），不引入任何依赖。
 *    import { analyzeFrames } from './png-pixels.mjs';
 *    analyzeFrames('/root/workspace/shots/selfcheck-cogito', ['frame1.png', 'frame30.png']);
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

/** 返回 {width, height, channels, data}，data 是逐像素 RGB(A)/灰度的 Uint8Array。 */
export function decodePng(buf) {
    if (!buf.subarray(0, 8).equals(SIG)) throw new Error('不是 PNG');
    let off = 8, ihdr = null;
    const idat = [];
    while (off + 8 <= buf.length) {
        const len = buf.readUInt32BE(off);
        const type = buf.toString('ascii', off + 4, off + 8);
        const data = buf.subarray(off + 8, off + 8 + len);
        off += 12 + len;
        if (type === 'IHDR') ihdr = data;
        else if (type === 'IDAT') idat.push(data);
        else if (type === 'IEND') break;
    }
    if (!ihdr || idat.length === 0) throw new Error('PNG 缺 IHDR/IDAT');
    const width = ihdr.readUInt32BE(0), height = ihdr.readUInt32BE(4);
    const depth = ihdr[8], color = ihdr[9], interlace = ihdr[12];
    if (depth !== 8 || interlace !== 0) throw new Error(`不支持的 PNG: depth=${depth} interlace=${interlace}`);
    const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[color];
    if (!channels) throw new Error('不支持的 PNG colorType=' + color);
    const raw = zlib.inflateSync(Buffer.concat(idat));
    const stride = width * channels;
    const out = new Uint8Array(stride * height);
    let pos = 0;
    for (let y = 0; y < height; y++) {
        const filter = raw[pos++];
        const line = raw.subarray(pos, pos + stride);
        pos += stride;
        const cur = y * stride, prev = (y - 1) * stride;
        for (let x = 0; x < stride; x++) {
            const a = x >= channels ? out[cur + x - channels] : 0;
            const b = y > 0 ? out[prev + x] : 0;
            const c = y > 0 && x >= channels ? out[prev + x - channels] : 0;
            let v = line[x];
            if (filter === 1) v += a;
            else if (filter === 2) v += b;
            else if (filter === 3) v += (a + b) >> 1;
            else if (filter === 4) v += paeth(a, b, c);
            else if (filter !== 0) throw new Error('未知 PNG filter=' + filter);
            out[cur + x] = v & 255;
        }
    }
    return { width, height, channels, data: out };
}

function paeth(a, b, c) {
    const p = a + b - c;
    const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : (pb <= pc ? b : c);
}

const lum = (d, i) => (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;

/** 隔点采样出一张亮度网格，避免 1280x720 全量算指标。 */
function sampleGrid(img, step = 4) {
    const { width, height, channels, data } = img;
    const gw = Math.ceil(width / step), gh = Math.ceil(height / step);
    const g = new Uint8Array(gw * gh);
    for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
            const px = Math.min(gx * step, width - 1), py = Math.min(gy * step, height - 1);
            const i = (py * width + px) * channels;
            g[gy * gw + gx] = channels >= 3 ? lum(data, i) : data[i];
        }
    }
    return { gw, gh, g };
}

/** 单帧指标：非黑占比、亮度均值/方差、网格纯色块比例、量化颜色数。 */
export function frameMetrics(img) {
    const { gw, gh, g } = sampleGrid(img);
    let sum = 0, sum2 = 0, nonBlack = 0;
    const colors = new Set();
    const { width, channels, data } = img;
    for (let i = 0; i < g.length; i++) {
        const v = g[i];
        sum += v; sum2 += v * v;
        if (v > 12) nonBlack++;
    }
    // 颜色桶在 4 倍亮度网格的同位置取，量化到 4bit/通道
    for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
            const px = Math.min(gx * 4, width - 1), py = Math.min(gy * 4, img.height - 1);
            const i = (py * width + px) * channels;
            if (channels >= 3) {
                colors.add(((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4));
            } else {
                colors.add(data[i] >> 4);
            }
        }
    }
    const n = g.length, mean = sum / n;
    const std = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
    // 8x6 子块：块内亮度方差极小 => 纯色/空白块
    const bx = 8, by = 6, cellW = Math.floor(gw / bx), cellH = Math.floor(gh / by);
    let flat = 0, blocks = 0;
    for (let r = 0; r < by; r++) {
        for (let c = 0; c < bx; c++) {
            let s = 0, s2 = 0, m = 0;
            for (let y = r * cellH; y < (r + 1) * cellH; y++) {
                for (let x = c * cellW; x < (c + 1) * cellW; x++) {
                    const v = g[y * gw + x];
                    s += v; s2 += v * v; m++;
                }
            }
            if (!m) continue;
            blocks++;
            const v = s2 / m - (s / m) * (s / m);
            if (v < 9) flat++;                       // std < 3 视为纯色块
        }
    }
    return {
        width: img.width, height: img.height,
        meanLuma: +mean.toFixed(2),
        lumaStd: +std.toFixed(2),
        nonBlackRatio: +(nonBlack / n).toFixed(4),
        flatBlockRatio: blocks ? +(flat / blocks).toFixed(4) : 1,
        quantizedColors: colors.size,
    };
}

/** 两帧亮度网格的平均绝对差，用于判断画面是否卡死。 */
export function frameDiff(a, b, step = 4) {
    const ga = sampleGrid(a, step), gb = sampleGrid(b, step);
    if (ga.gw !== gb.gw || ga.gh !== gb.gh) return null;
    let s = 0;
    for (let i = 0; i < ga.g.length; i++) s += Math.abs(ga.g[i] - gb.g[i]);
    return +(s / ga.g.length).toFixed(3);
}

/** 对一次截图的帧序列做整体判定，返回结构化 JSON（不依赖任何视觉模型）。 */
export function analyzeFrames(dir, files) {
    const out = { frames: files.length, last: null, first: null, diff: null, verdict: 'ok', issues: [] };
    if (!files.length) { out.verdict = 'no_frames'; out.issues.push('没有帧可分析'); return out; }
    const load = (f) => decodePng(fs.readFileSync(path.join(dir, f)));
    try {
        const last = load(files[files.length - 1]);
        out.last = { file: files[files.length - 1], ...frameMetrics(last) };
        if (files.length > 1) {
            const first = load(files[0]);
            out.first = { file: files[0], ...frameMetrics(first) };
            out.diff = frameDiff(first, last);
        }
        const m = out.last;
        const hard = [], soft = [];
        if (m.nonBlackRatio < 0.02) hard.push('疑似黑屏：非黑像素 <2%');
        // 阈值要放过 Pong 这类纯色背景 + 小精灵的简单游戏（实测 flatBlockRatio 0.875 / 4 色）；
        // 真正整屏纯色/空白遮挡是接近 1.0 的纯色块且亮度方差极小。
        if (m.flatBlockRatio > 0.97 && m.lumaStd < 8)
            hard.push('疑似整屏纯色/空白遮挡：纯色块 >97% 且亮度方差 <8');
        if (m.quantizedColors < 3) hard.push('疑似单色画面：量化颜色数 <3');
        // 静态场景本身可能是正常的，卡死只作为 warning，不判定整次 selfcheck 失败
        if (out.diff !== null && out.diff < 0.5) soft.push('疑似画面卡死：首末帧几乎相同');
        out.issues = hard.concat(soft);
        out.verdict = hard.length ? 'suspicious' : (soft.length ? 'static' : 'ok');
    } catch (e) {
        out.verdict = 'decode_failed';
        out.issues.push('PNG 解码失败: ' + e.message);
    }
    return out;
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
    const dir = process.argv[2] || '/root/workspace/shots';
    const files = fs.readdirSync(dir).filter((f) => /^frame\d+\.png$/.test(f))
        .sort((a, b) => parseInt(a.slice(5), 10) - parseInt(b.slice(5), 10));
    console.log(JSON.stringify(analyzeFrames(dir, files), null, 2));
}
