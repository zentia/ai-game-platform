#!/usr/bin/env python3
"""Godot 4 资产编译器（构建期内容编译，不预渲染任何交互帧）。

    python scripts/godot-asset-compiler.py --project three/megastructure/native --platform android-vulkan \
        --editor <godot-binary> --export-preset Android --out build/afpc-android.pck
    python scripts/godot-asset-compiler.py --project three/megastructure/native --platform android-vulkan --restore

职责（目前已实现）：
  1. 按目标平台切换 rendering_method（Web -> gl_compatibility；Android Vulkan -> mobile）。
  2. 按目标平台选择纹理导入格式：Godot 的 VRAM 纹理与平台绑定，
     s3tc_bptc 是桌面/GL 格式，Android 只认 etc2_astc；headless 编辑器无法
     生成移动 VRAM 纹理时，统一降到无损导入（compress/mode=0）再重新导入。
  3. 调 Godot 编辑器 --editor --quit 重新导入、--export-pack 导出平台 pck。
  4. 全程备份原始文件，导出后自动恢复，不影响同工程的其它平台产物。
  5. 输出 asset-compile-report.json，记录实际做了哪些转换。

尚未实现（在报告里显式标注，别假装做了）：LOD 链 / meshlet 簇数据、
网格合并与 instancing 数据、光照贴图与 light probe 烘焙、ASTC 压缩产物、
持久 shader/pipeline cache。这些是后续资产编译器的能力。
"""
import argparse
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE_DIR = os.path.join(ROOT, 'build', '.asset-compiler-state')

# 平台 -> (rendering_method, 纹理压缩模式)
PLATFORMS = {
    'web': ('gl_compatibility', None),        # 保持工程原有导入设置
    'android-vulkan': ('mobile', 0),          # 0 = Lossless，绕开 s3tc_bptc
    'android-vulkan-mobile': ('mobile', 0),
}


def run(cmd, **kw):
    return subprocess.run(cmd, **kw)


def find_imports(project):
    out = []
    for base, _dirs, files in os.walk(project):
        if os.path.sep + '.godot' in base:
            continue
        for f in files:
            if f.endswith('.import'):
                out.append(os.path.join(base, f))
    return sorted(out)


def backup(project, platform, scene_arg):
    st = os.path.join(STATE_DIR, platform, os.path.basename(project))
    if os.path.exists(st):
        shutil.rmtree(st)
    os.makedirs(st, exist_ok=True)
    pg = os.path.join(project, 'project.godot')
    shutil.copy(pg, os.path.join(st, 'project.godot'))
    imports = {}
    for i, f in enumerate(find_imports(project)):
        dst = os.path.join(st, 'import%03d.import' % i)
        shutil.copy(f, dst)
        imports[dst] = os.path.relpath(f, ROOT)
    meta = {'project': os.path.relpath(project, ROOT), 'platform': platform,
            'scene': scene_arg, 'imports': imports}
    with open(os.path.join(st, 'meta.json'), 'w', encoding='utf-8') as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=2)
    return st, meta


def restore(project):
    found = []
    for platform in os.listdir(STATE_DIR) if os.path.isdir(STATE_DIR) else []:
        d = os.path.join(STATE_DIR, platform)
        if not os.path.isdir(d):
            continue
        for name in os.listdir(d):
            st = os.path.join(d, name)
            mf = os.path.join(st, 'meta.json')
            if not os.path.exists(mf):
                continue
            meta = json.load(open(mf, encoding='utf-8'))
            target = os.path.join(ROOT, meta['project'])
            if os.path.abspath(target) != os.path.abspath(project):
                continue
            shutil.copy(os.path.join(st, 'project.godot'), os.path.join(target, 'project.godot'))
            for dst, rel in meta['imports'].items():
                shutil.copy(dst, os.path.join(ROOT, rel))
            found.append(platform)
            shutil.rmtree(st)
    return found


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--project', required=True)
    ap.add_argument('--platform', required=True, choices=sorted(PLATFORMS))
    ap.add_argument('--editor', default='')
    ap.add_argument('--export-preset', default='Android')
    ap.add_argument('--out', default='')
    ap.add_argument('--scene', default='')
    ap.add_argument('--restore', action='store_true')
    a = ap.parse_args()
    project = os.path.join(ROOT, a.project) if not os.path.isabs(a.project) else a.project
    if a.restore:
        print('已恢复平台:', restore(project))
        return
    if a.platform not in PLATFORMS:
        raise SystemExit('未知平台: ' + a.platform)

    method, tex_mode = PLATFORMS[a.platform]
    st, meta = backup(project, a.platform, a.scene)
    report = {'platform': a.platform, 'project': meta['project'],
              'rendering_method': method, 'texture_conversions': [],
              'implemented': ['rendering_method', 'texture_import_format', 'reimport', 'export_pack',
                              'geometry_scan', 'lod_threshold_data', 'instancing_group_data',
                              'runtime_lod_consumer'],
              'data_only_not_consumed': ['instancing_group_data'],
              'not_implemented': ['meshlet_clusters', 'lightmap_bake', 'astc_compression',
                                  'pipeline_cache', 'runtime_instancing_consumer']}

    try:
        pg = os.path.join(project, 'project.godot')
        s = open(pg, encoding='utf-8').read()
        s2 = s.replace('renderer/rendering_method="gl_compatibility"',
                       'renderer/rendering_method="%s"' % method)
        s2 = s2.replace('renderer/rendering_method.mobile="gl_compatibility"',
                        'renderer/rendering_method.mobile="%s"' % method)
        if s2 != s:
            open(pg, 'w', encoding='utf-8', newline='').write(s2)
            report['rendering_method_changed'] = True

        if tex_mode is not None:
            for f in find_imports(project):
                s = open(f, encoding='utf-8').read()
                if 'compress/mode=2' not in s and 'compress/mode=1' not in s:
                    continue
                s2 = s.replace('compress/mode=2', 'compress/mode=%d' % tex_mode)
                s2 = s2.replace('compress/mode=1', 'compress/mode=%d' % tex_mode)
                if s2 != s:
                    open(f, 'w', encoding='utf-8', newline='').write(s2)
                    report['texture_conversions'].append(os.path.relpath(f, ROOT))
        report['report_path'] = os.path.join('build', 'asset-compile-report.json')
        os.makedirs(os.path.join(ROOT, 'build'), exist_ok=True)
        with open(os.path.join(ROOT, report['report_path']), 'w', encoding='utf-8') as fh:
            json.dump(report, fh, ensure_ascii=False, indent=2)

        if a.editor:
            print('重新导入 ...')
            r = run([a.editor, '--headless', '--path', project, '--editor', '--quit'],
                    capture_output=True, text=True)
            report['reimport_returncode'] = r.returncode
            # 编译期几何扫描：LOD 阈值与 instancing 分组数据（只读，不改场景）
            helper = os.path.join(ROOT, 'scripts', 'godot-vulkan', 'asset_compile_geometry.gd')
            tmp = os.path.join(project, 'asset_compile_geometry.gd')
            shutil.copy(helper, tmp)
            consumer = os.path.join(project, 'asset_geometry_consumer.gd')
            try:
                g = run([a.editor, '--headless', '--path', project,
                         '--script', 'res://asset_compile_geometry.gd'],
                        capture_output=True, text=True)
                report['geometry_scan_returncode'] = g.returncode
                src = os.path.join(project, '.godot', 'asset_compile_geometry.json')
                if os.path.exists(src):
                    data = json.load(open(src, encoding='utf-8'))
                    dst = os.path.join(ROOT, 'build', 'asset-geometry.json')
                    shutil.copy(src, dst)
                    report['geometry'] = {'scenes': data['scenes'],
                        'mesh_instances': data['mesh_instances'], 'total_tris': data['total_tris'],
                        'instancing_groups': len(data['instancing_groups']),
                        'lod_candidates': len(data['lod_candidates']),
                        'path': 'build/asset-geometry.json'}
                    # 运行时消费器：把编译数据内联进 GDScript 常量，临时 autoload 接线。
                    tpl = open(os.path.join(ROOT, 'scripts', 'godot-vulkan',
                        'asset_geometry_consumer.gd'), encoding='utf-8').read()
                    inline = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
                    open(consumer, 'w', encoding='utf-8', newline='').write(
                        tpl.replace('__ASSET_GEOMETRY_DATA__', inline))
                    pg = os.path.join(project, 'project.godot')
                    cfg = open(pg, encoding='utf-8').read()
                    autoload_line = 'AssetGeometry="*res://asset_geometry_consumer.gd"'
                    if '[autoload]' in cfg and 'AssetGeometry=' not in cfg:
                        cfg = cfg.replace('[autoload]',
                            '[autoload]' + chr(10) + autoload_line, 1)
                    else:
                        cfg += chr(10) + '[autoload]' + chr(10) + autoload_line + chr(10)
                    open(pg, 'w', encoding='utf-8', newline='').write(cfg)
                    report['runtime_consumer'] = {'autoload': True, 'lod_candidates': len(data['lod_candidates'])}
            finally:
                if os.path.exists(tmp): os.remove(tmp)
                # consumer 必须留到 --export-pack 之后（见外层 finally）
        if a.out:
            out = a.out if os.path.isabs(a.out) else os.path.join(ROOT, a.out)
            os.makedirs(os.path.dirname(out), exist_ok=True)
            if not a.editor:
                raise SystemExit('--out 需要 --editor')
            if report.get('runtime_consumer'):
                # 消费器脚本是编译期新增的，需再让编辑器扫一次文件系统才会被导出
                run([a.editor, '--headless', '--path', project, '--editor', '--quit'],
                    capture_output=True, text=True)
            print('导出 pck ...')
            r = run([a.editor, '--headless', '--path', project,
                     '--export-pack', a.export_preset, out], capture_output=True, text=True)
            report['export_returncode'] = r.returncode
            report['pck'] = os.path.relpath(out, ROOT)
            if r.returncode != 0:
                print(r.stdout[-2000:], r.stderr[-2000:])
        with open(os.path.join(ROOT, report['report_path']), 'w', encoding='utf-8') as fh:
            json.dump(report, fh, ensure_ascii=False, indent=2)
        print(json.dumps(report, ensure_ascii=False, indent=2))
    finally:
        tmp_gd = os.path.join(project, 'asset_compile_geometry.gd')
        consumer_gd = os.path.join(project, 'asset_geometry_consumer.gd')
        for t in (tmp_gd, consumer_gd):
            if os.path.exists(t): os.remove(t)
        restore(project)


if __name__ == '__main__':
    main()
