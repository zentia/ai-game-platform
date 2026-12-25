#!/usr/bin/env node
/** walking-block：纯 ESM 旁路（无构建步骤），照 three/voxel-musou 的套路。
 *  上游 index.html 的 importmap 指向 /node_modules/three（绝对路径，CDN/COEP 都不通），
 *  这里把 three r170 与两个 addon 放进 vendor/，改成相对路径；85MB 的 audio/ 与胶片帧
 *  只服务于离线渲染影片，浏览器页面并不加载，因此不纳入。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DL = path.join(REPO_ROOT, 'dl', 'walking-block');
const SRC = path.join(DL, 'upstream', 'walking-block-main');
const PROJECT = path.join(REPO_ROOT, 'three', 'walking-block');
const RAW = 'https://raw.githubusercontent.com/Leonxlnx/walking-block/main/';
const TREE = JSON.parse(fs.readFileSync(
    path.join(REPO_ROOT, 'dl', 'tree-Leonxlnx-walking-block.json'), 'utf8')).tree;

fs.mkdirSync(DL, { recursive: true });
if (!fs.existsSync(SRC)) {
    const tarball = path.join(DL, 'upstream.tar.gz');
    execFileSync('curl', ['-sfL', '--max-time', '300', '-o', tarball,
        'https://codeload.github.com/Leonxlnx/walking-block/tar.gz/refs/heads/main']);
    fs.mkdirSync(path.join(DL, 'upstream'), { recursive: true });
    execFileSync('python', ['-c',
        `import tarfile;tarfile.open(r"${tarball}",'r:gz').extractall(r"${path.join(DL, 'upstream')}",filter='data')`]);
}
// three r170 只取页面实际 import 的三个文件
const NPM_CLI = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const pack = path.join(DL, 'three.tgz');
if (!fs.existsSync(pack)) {
    execFileSync(process.execPath, [NPM_CLI, 'pack', 'three@0.170.0', '--pack-destination', DL],
        { stdio: 'inherit' });
    const tgz = fs.readdirSync(DL).find((f) => /^three-0\.170\.0\.tgz$/.test(f));
    if (!tgz) throw new Error('npm pack 产物名不符');
    fs.renameSync(path.join(DL, tgz), pack);
    fs.mkdirSync(path.join(DL, 'three-pkg'), { recursive: true });
    execFileSync('python', ['-c',
        `import tarfile;tarfile.open(r"${pack}",'r:gz').extractall(r"${path.join(DL, 'three-pkg')}",filter='data')`]);
}
const PKG = path.join(DL, 'three-pkg', 'package');
const VENDOR = path.join(PROJECT, 'vendor');
fs.mkdirSync(path.join(VENDOR, 'addons', 'controls'), { recursive: true });
fs.mkdirSync(path.join(VENDOR, 'addons', 'utils'), { recursive: true });
fs.copyFileSync(path.join(PKG, 'build', 'three.module.js'), path.join(VENDOR, 'three.module.js'));
fs.copyFileSync(path.join(PKG, 'examples', 'jsm', 'controls', 'OrbitControls.js'),
    path.join(VENDOR, 'addons', 'controls', 'OrbitControls.js'));
fs.copyFileSync(path.join(PKG, 'examples', 'jsm', 'utils', 'BufferGeometryUtils.js'),
    path.join(VENDOR, 'addons', 'utils', 'BufferGeometryUtils.js'));

fs.mkdirSync(path.join(PROJECT, 'src', 'mods'), { recursive: true });
for (const e of TREE) {
    if (e.type !== 'blob' || !e.path.startsWith('src/') || !e.path.endsWith('.js')) continue;
    let s = fs.readFileSync(path.join(SRC, e.path), 'utf8');
    s = s.replaceAll("getElementById('c')", "getElementById('canvas')")
        .replace('renderer.setPixelRatio(1);', 'renderer.setPixelRatio(0.6);');
    fs.writeFileSync(path.join(PROJECT, e.path), s);
}
let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
html = html.replace('<canvas id="c"></canvas>', '<canvas id="canvas"></canvas>')
    .replace('/node_modules/three/build/three.module.js', './vendor/three.module.js')
    .replace('/node_modules/three/examples/jsm/', './vendor/addons/')
    .replace('src="/src/main.js"', 'src="./src/main.js"')
    .replace('width=device-width, initial-scale=1',
        'width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover')
    .replace('</head>', `<script>
(function(){function r(d){d.p=location.pathname;fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){})}
addEventListener('error',function(e){r({js:e.message,src:e.filename,line:e.lineno})});
addEventListener('unhandledrejection',function(e){r({rejection:String((e.reason&&e.reason.message)||e.reason)})});})();
</script>
</head>`);
fs.writeFileSync(path.join(PROJECT, 'index.html'), html);
fs.copyFileSync(path.join(REPO_ROOT, 'three', 'voxel-musou', 'build.mjs'),
    path.join(PROJECT, 'build.mjs'));
fs.writeFileSync(path.join(PROJECT, 'meta.json'), JSON.stringify({
    name: 'Walking Block · 行走的楼', orientation: 'landscape',
    desc: 'three.js 纯代码生成的巨型苏联公寓楼，八条机械腿穿过蓝暮雾中的湿地，可自由转视角',
}) + '\n');
console.log('staged three/walking-block');
