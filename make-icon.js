// 从 icon-src.webp 生成各密度启动图标（圆角遮罩）。
// 母图由 3000（三谦）「混元生图 / HY-Image-3.5」生成，不是程序化 SVG：
//   POST /ihub.php?c=GaitDraw&a=imagine&save_local=1&sd_flag=Hunyuan
//   tool_name=Hunyuan, model_name=HY-Image-3.5, 1:1, 2K
//   本次 trigger_id: 202612281614JPZiJCaU（2026-12-28）
// 提示词要点（风格来源：B站 UP 主「巨构AI」，砼核 / 巨物压迫感 / 废土美学）：
//   超巨大混凝土构造物、退台冠部、密集竖肋、水平凹廊、风化水痕与斑驳污渍，
//   绝大多数暗窗 + 极少数暖窗；青蓝钢灰深空与风雪、赭金逆光长阴影、云海荒原与巨环弧线，
//   前景 1.8m 人影与暖色光晕作尺度标尺；低饱和冷暖对冲、超广角、极简留白、无文字无边框。
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC = "icon-src.webp";
const SIZES = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };

(async () => {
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
