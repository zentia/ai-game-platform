#!/usr/bin/env python3
"""三谦（3000.woa.com/ai/#/dashboard/3d/hunyuan/geometry）混元3D 几何生成的命令行封装。

    python scripts/sanqian3d.py login
    python scripts/sanqian3d.py whoami
    python scripts/sanqian3d.py credit
    python scripts/sanqian3d.py assets
    python scripts/sanqian3d.py generate --image ref.png --model hunyuan-3d-v3.6-flash \
        --face-count 500000 --wait --out model.glb
    python scripts/sanqian3d.py generate --image ref.png --dry-run
    python scripts/sanqian3d.py download --id 123 --md5 <img_md5> --out model.glb

页面所有请求走 /ihub.php?c=..&a=.. 或 /api/v2?..，POST JSON 自带
sign=md5(f"{timestamp}DE4UdQqVdjsJfAFm") 与 timestamp，并把 cookie ihub-Ticket
同时放在 ticket 请求头里。login 用本机 Edge 走 OA「Quick login」拿 cookie，
之后都是纯 HTTP 调用；登录态存 ~/.sanqian3d/cookies.json（不入库）。
"""
import argparse
import base64
import hashlib
import json
import mimetypes
import os
import random
import sys
import time

import requests

BASE = 'https://3000.woa.com'
PAGE_URL = BASE + '/ai/#/dashboard/3d/hunyuan/geometry'
SIGN_SALT = 'DE4UdQqVdjsJfAFm'
STATE_DIR = os.path.join(os.path.expanduser('~'), '.sanqian3d')
COOKIE_FILE = os.path.join(STATE_DIR, 'cookies.json')
EDGE_PROFILE = os.path.join(STATE_DIR, 'edge-profile')
MODELS = ('hunyuan-3d-v3.6', 'hunyuan-3d-v3.6-flash', 'hunyuan-3d-v3.5', 'hunyuan-3d-v3.1')


def die(msg, code=1):
    print('ERROR: ' + msg, file=sys.stderr)
    sys.exit(code)


def dump(obj):
    print(json.dumps(obj, ensure_ascii=False, indent=2))


def load_cookies():
    try:
        with open(COOKIE_FILE, encoding='utf-8') as f:
            jar = json.load(f)
        if not jar.get('ihub-Ticket'):
            die('登录态缺少 ihub-Ticket，请先运行 login')
        return jar
    except FileNotFoundError:
        die('未找到登录态，请先运行 login（' + COOKIE_FILE + '）')


def save_cookies(jar):
    os.makedirs(STATE_DIR, exist_ok=True)
    with open(COOKIE_FILE, 'w', encoding='utf-8') as f:
        json.dump(jar, f, ensure_ascii=False, indent=1)
    try:
        os.chmod(COOKIE_FILE, 0o600)
    except OSError:
        pass


class Client:
    def __init__(self):
        self.jar = load_cookies()
        self.session = requests.Session()
        self.session.trust_env = False  # 内网直连，绕开系统代理
        self.user = None

    def call(self, path, data=None, method='POST'):
        ts = int(time.time())
        body = dict(data or {})
        body['sign'] = hashlib.md5((str(ts) + SIGN_SALT).encode()).hexdigest()
        body['timestamp'] = ts
        headers = {'Content-Type': 'application/json',
                   'ticket': self.jar.get('ihub-Ticket', '')}
        try:
            r = self.session.request(method, BASE + path,
                                     json=body if method == 'POST' else None,
                                     cookies=self.jar, headers=headers, timeout=60)
        except requests.RequestException as e:
            die('请求失败: %s' % e)
        text = r.text or ''
        if text.lstrip().lower().startswith('<!doctype') or 'passport.woa.com' in r.url:
            die('登录态已失效，请重新运行 login')
        if r.status_code != 200:
            die('HTTP %s: %s' % (r.status_code, text[:300]))
        try:
            out = r.json()
        except ValueError:
            die('响应不是 JSON: ' + text[:300])
        if str(out.get('ret')) != '1':
            die('%s -> ret=%s msg=%s' % (path, out.get('ret'), out.get('msg')))
        return out

    def whoami(self):
        if self.user is None:
            self.user = self.call('/ihub.php?c=webTask&a=getUserAuth&type=json')['data']['enName']
        return self.user

    def ticket(self):
        out = self.call('/AiModel/User/getTicket', method='GET')
        t = out['data']['ticket']
        self.jar['ihub-Ticket'] = t
        save_cookies(self.jar)
        return t

    def assets(self, tool='Hunyuan3D', page_size=50):
        return self.call('/ihub.php?c=GaitUser&a=queryImg', {
            'app_id': 0, 'username': self.whoami(), 'type': 4,
            'page_size': page_size, 'page_no': 1, 'has_more': 2,
            'with_path': 1, 'tool_name': tool,
        })['data']


def find_edge():
    for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
              r'C:\Program Files\Microsoft\Edge\Application\msedge.exe'):
        if os.path.exists(p):
            return p
    die('未找到本机 Edge（login 需要 Edge + playwright）')


def cmd_login(args):
    try:
        import asyncio
        from playwright.async_api import async_playwright
    except ImportError:
        die('login 需要 playwright：pip install playwright（无需下载浏览器，用本机 Edge）')

    async def run():
        async with async_playwright() as p:
            ctx = await p.chromium.launch_persistent_context(
                EDGE_PROFILE, executable_path=find_edge(), headless=True,
                args=['--no-first-run', '--no-default-browser-check'])
            page = ctx.pages[0] if ctx.pages else await ctx.new_page()
            await page.goto(PAGE_URL, wait_until='domcontentloaded', timeout=60000)
            await page.wait_for_timeout(1500)
            if 'passport' in page.url:
                await page.locator('#btn_smartlogin').click(timeout=10000)
                for _ in range(30):
                    await page.wait_for_timeout(1000)
                    if '3000.woa.com/ai' in page.url:
                        break
            ok = '3000.woa.com/ai' in page.url
            # 页面初始化时才会 GET /AiModel/User/getTicket 并写 ihub-Ticket cookie
            cookies = []
            if ok:
                for _ in range(20):
                    cookies = await ctx.cookies()
                    if any(c['name'] == 'ihub-Ticket' for c in cookies):
                        break
                    await page.wait_for_timeout(1000)
            url = page.url
            await ctx.close()
            return ok, {c['name']: c['value'] for c in cookies
                        if 'woa.com' in c['domain']}, url

    ok, jar, url = asyncio.run(run())
    if not ok or not jar.get('ihub-Ticket'):
        die('OA 快速登录未完成（当前 URL: %s；可能需要 iOA 手机确认）' % url[:200])
    save_cookies(jar)
    print('登录态已保存到 ' + COOKIE_FILE)
    cmd_whoami(args)


def cmd_whoami(args):
    c = Client()
    dump({'user': c.whoami(),
          'auth': c.call('/ihub.php?c=webTask&a=getUserAuth&type=json')['data']})


def cmd_credit(args):
    dump(Client().call('/ihub.php?c=GaitApp&a=Credit&type=json',
                       {'app_id': '0'})['data'])


def cmd_assets(args):
    c = Client()
    dump(c.assets(args.tool, args.limit))


def cmd_task(args):
    dump(Client().call('/ihub.php?c=GaitUser&a=getImgTask',
                       {'id': args.id})['data'])


def upload_image(c, path):
    mime = mimetypes.guess_type(path)[0] or 'image/png'
    with open(path, 'rb') as f:
        data_url = 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode())
    out = c.call('/ihub.php?c=GaitMisc&a=uploadMaterial', {
        'image': data_url, 'app_id': '0', 'out_view': 1, 'hide': 1,
    })
    inner = (out.get('data') or {}).get('inner_url')
    if not inner:
        die('上传成功但未返回 inner_url: ' + json.dumps(out, ensure_ascii=False)[:500])
    return inner


def build_request(inner, model, face_count, pbr, seed):
    """复刻页面 buildRequestData() 的 isHunyuan36 分支（单图）。"""
    flash = model.endswith('-flash')
    poly_type = 'Normal' if pbr else 'Geometry'
    params = {
        'app_id': '0', 'tool_name': 'Hunyuan3D', 'task_type': 'geometry',
        'model_name': model, 'views_mode': 0, 'face_count': int(face_count),
        'poly_type': poly_type, 'enable_pbr': bool(pbr), 'seed': seed,
        'image_url': inner,
    }
    body = dict(params)
    body['parameters'] = {
        'generate_mode': '单图生3D' if pbr else '单图生几何',
        'model_version': '混元 3D 3.6 Flash' if flash else '混元 3D 3.6',
        'face_count': params['face_count'], 'poly_type': poly_type,
        'enable_pbr': bool(pbr), 'seed': seed, 'input_image': [inner],
        'input_params': json.dumps(params, ensure_ascii=False, separators=(',', ':')),
    }
    if pbr:
        body['seam_less'] = False
        body['tex_fmt'] = 'jpg'
        body['tex_res'] = '4k'
        body['bake_lighting'] = False
        body['parameters'].update({'seam_less': False, 'tex_fmt': 'jpg',
                                   'tex_res': '4k', 'bake_lighting': False})
    return body


def asset_md5(row):
    """资产行的 img_md5：queryImg 行把它藏在 content.parameters 的 hash 键里。"""
    md5 = row.get('img_md5') or ''
    if isinstance(md5, list):
        md5 = md5[0] if md5 else ''
    if md5:
        return md5
    try:
        params = (json.loads(row.get('content') or '{}').get('parameters') or {})
        return next((k for k, v in params.items()
                     if isinstance(v, dict) and 'glb_url' in v), '')
    except (ValueError, TypeError):
        return ''


def download(c, task_id, md5, fmt, out_path, tool):
    res = c.call('/ihub.php?c=GaitSanQian&a=Download3DModel', {
        'username': c.whoami(), 'model': tool, 'id': task_id,
        'img_md5': md5, 'format': fmt,
    })
    cos_path = (res.get('data') or {}).get('cos_path')
    if not cos_path:
        die('未拿到 cos_path')
    url = BASE + '/atcos/' + cos_path.lstrip('/')
    url += ('&' if '?' in url else '?') + 'sanqian_ticket=' + c.ticket()
    r = c.session.get(url, cookies=c.jar, timeout=300)
    if r.status_code != 200 or r.content.lstrip()[:1] == b'{':
        die('下载失败 HTTP %s: %s' % (r.status_code, r.text[:300]))
    if out_path:
        with open(out_path, 'wb') as f:
            f.write(r.content)
        print('已保存 %s (%d bytes)' % (out_path, len(r.content)))
    return url


def cmd_generate(args):
    c = Client()
    if not 1000 <= args.face_count <= 2000000:
        die('face_count 需在 [1000, 2000000]')
    if args.model not in MODELS:
        die('model 需为 ' + ', '.join(MODELS))
    seed = args.seed or random.randint(1, 4294967295)
    if args.dry_run:
        dump({'url': '/ihub.php?c=GaitDraw&a=Create3D&plat_flag=Hunyuan3D',
              'method': 'POST',
              'body': build_request(args.image_url or '<上传后返回的 inner_url>',
                                    args.model, args.face_count, args.pbr, seed)})
        return
    if args.image_url:
        inner = args.image_url
    else:
        if not args.image:
            die('需要 --image 或 --image-url')
        if not os.path.isfile(args.image):
            die('图片不存在: ' + args.image)
        inner = upload_image(c, args.image)
        print('图片已上传: ' + inner, file=sys.stderr)
    body = build_request(inner, args.model, args.face_count, args.pbr, seed)
    known = {str(r.get('id')) for r in c.assets().get('rows') or []} if args.wait else set()
    out = c.call('/ihub.php?c=GaitDraw&a=Create3D&plat_flag=Hunyuan3D', body)
    data = out.get('data') or {}
    trigger_id = str((data.get('trigger_data') or {}).get('trigger_id') or '')
    print(json.dumps({'trigger_id': trigger_id, 'submitted': data}, ensure_ascii=False))
    if not args.wait:
        print('用 assets 查看结果，或用 download 下载产物。', file=sys.stderr)
        return
    deadline = time.time() + args.timeout
    row = None
    while time.time() < deadline:
        rows = c.assets().get('rows') or []
        fresh = [r for r in rows if str(r.get('id')) not in known]
        done = [r for r in fresh if str(r.get('status')) != '2']
        if done:
            row = done[0]
            break
        time.sleep(args.interval)
    if row is None:
        die('等待超时，任务可能仍在生成；用 assets 查看')
    dump(row)
    md5 = args.md5 or asset_md5(row)
    if args.out and md5:
        download(c, row.get('id'), md5, args.format, args.out,
                 row.get('tool_name') or row.get('toolName') or 'Hunyuan3D')
    elif args.out:
        print('资产行里没有 img_md5，请用 download --md5 指定', file=sys.stderr)


def cmd_download(args):
    c = Client()
    md5 = args.md5
    if not md5:
        row = c.call('/ihub.php?c=GaitUser&a=getImgTask', {'id': args.id})['data']
        md5 = asset_md5(row)
    if not md5:
        die('需要 --md5（见 assets 输出的 img_md5）')
    download(c, args.id, md5, args.format, args.out, args.tool)


def main():
    ap = argparse.ArgumentParser(description='三谦 / 混元3D 几何生成页 CLI')
    sub = ap.add_subparsers(dest='cmd', required=True)

    sub.add_parser('login', help='用本机 Edge 走 OA Quick login 拿登录态')
    sub.add_parser('whoami', help='当前登录账号与权限')
    sub.add_parser('credit', help='剩余额度')
    a = sub.add_parser('assets', help='3D 任务/资产列表')
    a.add_argument('--tool', default='Hunyuan3D')
    a.add_argument('--limit', type=int, default=50)
    t = sub.add_parser('task', help='按 id 查任务详情')
    t.add_argument('--id', type=int, required=True)

    g = sub.add_parser('generate', help='上传图片并提交几何生成')
    g.add_argument('--image', help='本地参考图')
    g.add_argument('--image-url', help='已有 inner_url，跳过上传')
    g.add_argument('--model', default='hunyuan-3d-v3.6')
    g.add_argument('--face-count', type=int, default=2000000)
    g.add_argument('--pbr', action='store_true', help='同时生成 PBR 材质')
    g.add_argument('--seed', type=int)
    g.add_argument('--dry-run', action='store_true', help='只打印请求体，不上传不提交')
    g.add_argument('--wait', action='store_true', help='轮询等待任务完成')
    g.add_argument('--timeout', type=int, default=900)
    g.add_argument('--interval', type=int, default=10)
    g.add_argument('--format', default='glb')
    g.add_argument('--md5', help='img_md5，覆盖自动探测值')
    g.add_argument('--out', help='完成后把模型下载到该路径')

    d = sub.add_parser('download', help='下载已生成模型')
    d.add_argument('--id', type=int, required=True)
    d.add_argument('--md5')
    d.add_argument('--format', default='glb')
    d.add_argument('--tool', default='Hunyuan3D')
    d.add_argument('--out', required=True)

    args = ap.parse_args()
    {'login': cmd_login, 'whoami': cmd_whoami, 'credit': cmd_credit,
     'assets': cmd_assets, 'task': cmd_task, 'generate': cmd_generate,
     'download': cmd_download}[args.cmd](args)


if __name__ == '__main__':
    main()
