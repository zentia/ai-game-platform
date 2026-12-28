// 生成「巨构 · 绝对尺度」启动图标母图 icon-src.webp 与各密度 ic_launcher.png。
// 与游戏内 megastructure.gd 同一套规则：程序化几何 + 确定性参数，配色取自
// ZENITH / HORIZON / CONCRETE / KEY_COLOR 的冷暖对冲，1.8m 小人作尺度标尺。
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC = "icon-src.webp";
const SIZES = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const N = 1024;

function iconSvg() {
    const x0 = 236, w0 = 552, segs = 7, sw = w0 / segs, baseY = 752;
    const heights = [352, 430, 500, 548, 500, 430, 352];
    let body = "";
    for (let s = 0; s < segs; s++) {
        const x = x0 + s * sw;
        const h = heights[s];
        const y = baseY - h;
        body += `<rect x="${x}" y="${y}" width="${sw - 2}" height="${h}" fill="url(#concrete)"/>`;
        // 退台冠部：逐级收窄，制造不可能的工程尺度
        for (let k = 0; k < 3; k++) {
            const kw = sw * (0.78 - k * 0.20);
            body += `<rect x="${x + (sw - kw) / 2}" y="${y - (k + 1) * 11}" `
                + `width="${kw}" height="11" fill="#4b555f"/>`;
        }
        // 竖向肋：把立面切成能被人眼度量的重复单元
        for (let r = 1; r <= 3; r++) {
            body += `<rect x="${x + r * sw / 4}" y="${y}" width="3" height="${h}" `
                + `fill="#2e3844" opacity="0.75"/>`;
        }
        // 凹廊横带
        for (let b = 1; b * 26 < h; b++) {
            body += `<rect x="${x}" y="${baseY - b * 26}" width="${sw - 2}" height="3" `
                + `fill="#28323c" opacity="0.65"/>`;
        }
        // 窗格矩阵：绝大多数是暗洞，约 1.5% 还亮着暖窗
        for (let c = 0; c < 4; c++) {
            for (let r = 0; r * 30 < h - 20; r++) {
                const wx = x + 8 + c * 17, wy = baseY - 18 - r * 30;
                const lit = (s * 31 + c * 17 + r * 7) % 53 === 0;
                body += `<rect x="${wx}" y="${wy}" width="6" height="9" `
                    + `fill="${lit ? "#ffc078" : "#202a33"}" opacity="${lit ? 1 : 0.8}"/>`;
            }
        }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a111b"/>
      <stop offset="0.45" stop-color="#1b2836"/>
      <stop offset="0.68" stop-color="#6b533c"/>
      <stop offset="0.76" stop-color="#2a2b2b"/>
      <stop offset="1" stop-color="#0d141a"/>
    </linearGradient>
    <linearGradient id="concrete" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#38434e"/>
      <stop offset="0.7" stop-color="#59616a"/>
      <stop offset="1" stop-color="#7a6c58"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.68" cy="0.52" r="0.5">
      <stop offset="0" stop-color="#ffc27a" stop-opacity="0.85"/>
      <stop offset="0.5" stop-color="#ff9e52" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#ff9e52" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9b49b" stop-opacity="0"/>
      <stop offset="1" stop-color="#c9b49b" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="${N}" height="${N}" fill="url(#sky)"/>
  <rect width="${N}" height="${N}" fill="url(#sun)"/>
  <!-- 巨环：环心在画面外的上半段弧 -->
  <path d="M 40 700 A 900 900 0 0 1 990 120" fill="none"
        stroke="#8a7f70" stroke-width="12" opacity="0.5"/>
  <!-- 云海荒原 -->
  <ellipse cx="180" cy="706" rx="330" ry="26" fill="#b9ab98" opacity="0.22"/>
  <ellipse cx="860" cy="722" rx="280" ry="22" fill="#b9ab98" opacity="0.18"/>
  <g>${body}</g>
  <!-- 逆光边缘光 -->
  <rect x="786" y="204" width="3" height="548" fill="#ffc27a" opacity="0.65"/>
  <rect x="0" y="${baseY}" width="${N}" height="${N - baseY}" fill="url(#fog)"/>
  <rect x="0" y="${baseY}" width="${N}" height="3" fill="#b08a5e" opacity="0.6"/>
  <!-- 尺度标尺：1.8m 的小人 -->
  <circle cx="512" cy="790" r="26" fill="#ffc27a" opacity="0.18"/>
  <circle cx="512" cy="772" r="5" fill="#ffd9a0"/>
  <rect x="509" y="778" width="6" height="16" fill="#ffd9a0"/>
</svg>`;
}

(async () => {
    // 母图也由代码生成，改配色/构图后 npm run icon 一步可复现。
    await sharp(Buffer.from(iconSvg())).resize(N, N).webp({ quality: 95 }).toFile(SRC);
    const meta = await sharp(SRC).metadata();
    console.log("源图", meta.width + "x" + meta.height, meta.format);
    for (const [d, size] of Object.entries(SIZES)) {
        const r = Math.round(size * 0.2);
        const base = await sharp(SRC).resize(size, size, { fit: "cover" }).toBuffer();
        const mask = Buffer.from(
            `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#fff"/></svg>`
        );
        const out = await sharp(base)
            .composite([{ input: mask, blend: "dest-in" }])
            .png()
            .toBuffer();
        const dir = path.join("app/res", "mipmap-" + d);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "ic_launcher.png"), out);
        console.log(d, size + "px", out.length + "B");
    }
})().catch((e) => { console.error("失败", e); process.exit(1); });
