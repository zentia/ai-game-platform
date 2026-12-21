#!/usr/bin/env node
/** 设备侧 MCP server（stdio / 换行分隔 JSON-RPC），给 WorkBuddy CLI 三个编排工具。
 *  只用 Node 内置模块，手机上的 proot 里可直接跑；逻辑复用 ai_loop.mjs。
 */
import readline from 'node:readline';
import { validateProject, triggerBuild, REPO_ROOT } from './ai_loop.mjs';
import { runDeploy } from './godot_web_deploy.mjs';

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
