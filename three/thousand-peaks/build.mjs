#!/usr/bin/env node
/** 把 src/ 的 14 个模块 + vendor/three.iife.min.js 内联成单个 index.html。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入部署目录）
 *  结构照上游 0xCodez/thousand-peaks 的 tools/build.mjs：每个模块包一层 IIFE，
 *  共享 window.K / window.THREE，单模块语法错误不会带崩其余模块。
 *  自包含产物没有 import / CDN / 外部请求，可直接在 COEP: require-corp 下运行。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const SRC = path.join(ROOT, 'src');

const files = fs.readdirSync(SRC).filter(f => /^\d\d_.+\.js$/.test(f)).sort();
const esc = s => s.replace(/<\/script/gi, '<\\/script');
const three = fs.readFileSync(path.join(ROOT, 'vendor', 'three.iife.min.js'), 'utf8');
let shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');

let mods = '';
for (const f of files) {
  const code = fs.readFileSync(path.join(SRC, f), 'utf8');
  mods += `<script>(function(K,THREE){'use strict';\n${esc(code)}\n})(window.K=window.K||{},window.THREE);\n//# sourceURL=src/${f}\n</script>\n`;
}
shell = shell.replace('<!--THREE-->', () =>
  `<script>/* three.js r180 — MIT, see vendor/THREE-LICENSE */\n${esc(three)}\nwindow.THREE=THREE;</script>`);
shell = shell.replace('<!--MODULES-->', () => mods);

fs.mkdirSync(OUT_DIR, { recursive: true });
const out = path.join(OUT_DIR, 'index.html');
const tmp = out + '.tmp' + process.pid;
fs.writeFileSync(tmp, shell);
fs.renameSync(tmp, out);
console.log(`built ${out} (${(shell.length / 1024) | 0} KB, ${files.length} modules)`);
