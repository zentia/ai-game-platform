#!/usr/bin/env node
/** 设备侧 MCP server（stdio / 换行分隔 JSON-RPC），给 WorkBuddy CLI 三个编排工具。
 *  只用 Node 内置模块，手机上的 proot 里可直接跑；逻辑复用 ai_loop.mjs。
 */
import readline from 'node:readline';
import { execFile } from 'node:child_process';
import path from 'node:path';
import { validateProject, triggerBuild, REPO_ROOT } from './ai_loop.mjs';
import { runDeploy } from './godot_web_deploy.mjs';

/** 跑 scripts/selfcheck.mjs 并把结构化结果交回 CLI，AI 无需人工喂截图/日志。 */
function selfcheck(a = {}) {
  const argv = [path.join(REPO_ROOT, 'scripts', 'selfcheck.mjs')];
  if (a.project) argv.push('--project', a.project);
  if (a.frames) argv.push('--frames', String(a.frames));
  if (a.click) argv.push('--click', a.click);
  if (a.key) argv.push('--key', a.key);
  if (a.wheel_in) argv.push('--wheel-in', String(a.wheel_in));
  if (a.log) argv.push('--log', String(a.log));
  if (a.probe !== false) argv.push('--probe');
  return new Promise((resolve) => {
    execFile(process.execPath, argv, { cwd: REPO_ROOT, timeout: 180000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => {
        try { resolve(JSON.parse(stdout)); }
        catch { resolve({ status: 'failed', reason: String(err || stderr).slice(0, 400), stdout: stdout.slice(-400) }); }
      });
  });
}

const TOOLS = [
  {
    name: 'validate_project',
    description: '校验 godot/universe 宇宙工程的 Godot 工程文本（GDScript / 场景，设备可跑）',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'trigger_build',
    description: '触发 GitHub Actions workflow_dispatch，把编译出包交给云端',
    inputSchema: {
      type: 'object',
      properties: {
        workflow: { type: 'string', description: 'workflow 文件名，默认 build_godot_web.yml' },
        ref: { type: 'string', description: '分支，默认 main' },
      },
    },
  },
  {
    name: 'deploy_godot_web',
    description: '下载最近一次成功的 Godot Web 导出产物并解压，可选同时启动静态服务',
    inputSchema: {
      type: 'object',
      properties: {
        dir: { type: 'string', description: '解压目录，默认 /sdcard/Download/DSH-Go/godot-web' },
        serve: { type: 'boolean', description: '静态服务未运行时自动启动，默认 false' },
      },
    },
  },
  {
    name: 'selfcheck',
    description: '自主验证：查平台已部署游戏清单、真实渲染截图（可注入点击/按键/滚轮）、读构建日志与 Godot 报错，返回结构化 JSON。用于「只给目标、自己验证」的闭环，不需要人工提供测试数据',
    inputSchema: {
      type: 'object',
      properties: {
        project: { type: 'string', description: 'godot/ 下的工程名，如 cogito / pong / universe；不传则只查平台状态' },
        frames: { type: 'number', description: '截图帧数，默认 30' },
        click: { type: 'string', description: '注入点击坐标 "x,y"（Xvfb 1280x720 口径）' },
        key: { type: 'string', description: '注入按键，逗号分隔，如 "w,space"' },
        wheel_in: { type: 'number', description: '滚轮上滚次数' },
        log: { type: 'number', description: '附带最近 N 行 watch/guard 日志，默认 20' },
        probe: { type: 'boolean', description: '是否查 18082 平台清单，默认 true' },
      },
    },
  },
  {
    name: 'project_root',
    description: '返回设备上的工程根目录',
    inputSchema: { type: 'object', properties: {} },
  },
];

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', async (line) => {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  if (msg.id === undefined) return; // 通知不需要响应

  let result = {};
  try {
    if (msg.method === 'initialize') {
      result = {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'universe-device-orchestrator', version: '0.1.0' },
      };
    } else if (msg.method === 'tools/list') {
      result = { tools: TOOLS };
    } else if (msg.method === 'tools/call') {
      const p = msg.params || {};
      const a = p.arguments || {};
      if (p.name === 'validate_project') {
        result = { content: [{ type: 'text', text: JSON.stringify(validateProject()) }] };
      } else if (p.name === 'trigger_build') {
        result = { content: [{ type: 'text', text: JSON.stringify(await triggerBuild(a)) }] };
      } else if (p.name === 'deploy_godot_web') {
        result = { content: [{ type: 'text', text: JSON.stringify(await runDeploy(a)) }] };
      } else if (p.name === 'selfcheck') {
        result = { content: [{ type: 'text', text: JSON.stringify(await selfcheck(a)) }] };
      } else if (p.name === 'project_root') {
        result = { content: [{ type: 'text', text: REPO_ROOT }] };
      } else {
        result = { content: [{ type: 'text', text: 'unknown tool' }], isError: true };
      }
    }
  } catch (e) {
    result = { content: [{ type: 'text', text: String(e) }], isError: true };
  }
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: msg.id, result }) + '\n');
});
