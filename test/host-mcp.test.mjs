import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import vm from 'node:vm';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

import { apply as applyHost, migrateLegacyDatabase } from '../src/host.mjs';
import { apply as applyMcpHost } from '../src/mcp-host.mjs';

test('migrateLegacyDatabase copies legacy ustc-campus/notifai.sqlite without deleting source', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'notifai-migrate-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const legacyDir = join(root, 'ustc-campus');
  const targetDir = join(root, 'ustc-notifai');
  mkdirSync(legacyDir, { recursive: true });
  const legacyDb = join(legacyDir, 'notifai.sqlite');
  const db = new DatabaseSync(legacyDb);
  db.exec('CREATE TABLE test_keep (id TEXT PRIMARY KEY); INSERT INTO test_keep VALUES (\'notice-1\');');
  db.close();

  assert.equal(migrateLegacyDatabase(root, targetDir), true);
  assert.equal(existsSync(legacyDb), true, 'legacy database must remain intact');
  const targetDb = new DatabaseSync(join(targetDir, 'notifai.sqlite'));
  try {
    assert.equal(targetDb.prepare('SELECT id FROM test_keep').get().id, 'notice-1');
  } finally {
    targetDb.close();
  }
  assert.equal(migrateLegacyDatabase(root, targetDir), false, 'do not overwrite existing target');
});

test('host integrates optionally with ustcCampusExt and degrades gracefully standalone', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'notifai-host-'));

  const provided = {};
  const injectedHandlers = new Map();
  let route;
  let cleanupHost;

  t.after(() => {
    cleanupHost?.();
    rmSync(root, { recursive: true, force: true });
  });

  applyHost({
    profileContext: { dir: root },
    provide(name, value) { provided[name] = value; },
    inject(names, cb) {
      const key = names[0];
      if (key === 'connection') {
        cb({ connection: { fetch: { register(r) { route = r; } } } });
      } else {
        injectedHandlers.set(key, cb);
      }
    },
    effect(fn) { cleanupHost = fn(); }
  });

  assert.ok(provided.ustcNotifAi, 'ustcNotifAi must be provided');
  assert.ok(route && route.path === '/api/ustc-notifai');

  // Standalone call works and refuses toTodo gracefully without crashing
  const listRes = await route.fetch(new Request('http://local/api/ustc-notifai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ op: 'notifai-list', data: {} })
  }));
  assert.equal(listRes.status, 200);
  const capRes = await route.fetch(new Request('http://local/api/ustc-notifai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ op: 'notifai-capabilities', data: {} })
  }));
  assert.equal((await capRes.json()).value.hasCampusExt, false);

  // Connect mock ustcCampusExt dynamically
  const extCalls = [];
  const disposeExt = injectedHandlers.get('ustcCampusExt')({
    ustcCampusExt: {
      registerPlugin(manifest, setup) {
        extCalls.push(manifest.id);
        const disposers = [];
        setup({
          onDispose(fn) { disposers.push(fn); }
        });
        return { ok: true, dispose() { while (disposers.length) disposers.pop()(); } };
      },
      profile: {
        registerSourceLabels(id) { extCalls.push(`labels:${id}`); return () => extCalls.push(`unlabels:${id}`); },
        rank: (items) => items,
        recordFeedback: () => ({ ok: true }),
        recordSearch: () => {},
        getRecommendationContext: () => ({})
      },
      localAgenda: {
        revision: () => 1,
        mutateItem: () => ({ status: 'created' }),
        findTodo: () => null
      }
    }
  });
  assert.deepEqual(extCalls, ['dsh-ustc-notifai', 'labels:dsh-ustc-notifai']);
  disposeExt();
  assert.ok(extCalls.includes('unlabels:dsh-ustc-notifai'));
});

test('standalone MCP server exposes notifai_search and notifai_detail over stdio', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'notifai-mcp-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const cleanups = [];
  const registrations = [];
  const mockNotifAi = {
    status: () => ({ state: 'ok', lastSyncAt: 1_767_000_000_000, cachedCount: 1, retentionDays: 180 }),
    list: async () => ({
      items: [{
        id: 'n1',
        title: '高数期末考试安排',
        sourceId: 'teach',
        source: '教务处',
        sourceGroup: '校级部门',
        categories: ['exam'],
        contentType: 'notice',
        publishDate: '2026-12-01',
        deadline: '2026-12-20',
        aiSummary: '考试时间公布',
        targetAudience: '本科生',
        originUrl: 'https://www.teach.ustc.edu.cn/1',
        attachments: [],
        contentLoaded: true,
        upstreamMissing: false,
        bookmarked: true
      }],
      total: 1,
      sources: [{ id: 'teach', name: '教务处', group: '校级部门', count: 1 }],
      categories: [{ key: 'exam', name: '考试', description: '', count: 1 }],
      sync: { state: 'ok', lastSyncAt: 1_767_000_000_000, cachedCount: 1, upcomingDeadlines7d: 1, retentionDays: 180 }
    }),
    cachedDetail: ({ id }) => id === 'n1' ? {
      id: 'n1', title: '高数期末考试安排', sourceId: 'teach', source: '教务处', sourceGroup: '校级部门',
      categories: ['exam'], contentType: 'notice', publishDate: '2026-12-01', deadline: '2026-12-20',
      aiSummary: '考试时间公布', targetAudience: '本科生', originUrl: 'https://www.teach.ustc.edu.cn/1',
      attachments: [], contentLoaded: true, cleanContent: '正文内容详情', upstreamMissing: false
    } : null
  };

  await applyMcpHost({
    profileContext: { dir: root },
    ustcNotifAi: mockNotifAi,
    effect(fn) { cleanups.push(fn()); },
    mcpManager: { register(name, entry) { registrations.push({ name, entry }); } }
  });
  t.after(async () => { for (const c of cleanups) await c(); });

  assert.equal(registrations.length, 1);
  assert.equal(registrations[0].name, 'ustc_notifai');
  const { entry } = registrations[0];
  const transport = new StdioClientTransport({
    command: entry.command,
    args: entry.args,
    cwd: entry.cwd,
    env: { ...process.env, ...entry.env },
    stderr: 'pipe'
  });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  await client.connect(transport);
  t.after(() => client.close());

  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(x => x.name).sort(), ['notifai_detail', 'notifai_search']);

  const searchRes = JSON.parse((await client.callTool({ name: 'notifai_search', arguments: { keyword: '高数' } })).content[0].text);
  assert.equal(searchRes.items[0].id, 'n1');
  assert.equal(searchRes.items[0].bookmarked, undefined, 'personal bookmark must stay private');

  const detailRes = JSON.parse((await client.callTool({ name: 'notifai_detail', arguments: { noticeId: 'n1' } })).content[0].text);
  assert.equal(detailRes.item.cleanContent, '正文内容详情');
  assert.equal(detailRes.review.url, 'https://www.teach.ustc.edu.cn/1');
});

test('lib/client.js bundles cleanly and registers NotifAI tab on campus UI registry', () => {
  const bundlePath = new URL('../lib/client.js', import.meta.url);
  const bundle = readFileSync(bundlePath, 'utf8');
  const registeredTabs = [];
  const uiSymbol = Symbol.for('dsh-ustc-campus.ui.v1');
  const mockReact = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    Fragment: Symbol('Fragment'),
    Component: class Component {}
  };
  let loaded;
  const sandbox = {
    Symbol,
    globalThis: null,
    window: { __ModuleLoader__: { load(entry) { loaded = entry; } } },
    document: { head: { append() {} }, getElementById: () => null, createElement: () => ({ id: '', textContent: '', remove() {} }) },
    console,
    setInterval,
    clearInterval
  };
  sandbox.globalThis = sandbox;
  sandbox[uiSymbol] = {
    registerTab(tab) {
      registeredTabs.push(tab);
      return () => { registeredTabs.length = 0; };
    }
  };
  vm.runInNewContext(bundle, sandbox);
  assert.equal(loaded.id, 'dsh-ustc-notifai');
  const mod = loaded.factory((id) => {
    if (id === 'react') return mockReact;
    throw new Error(`Unexpected external: ${id}`);
  });
  let cleanup;
  mod.apply({ effect(fn) { cleanup = fn(); } });
  assert.equal(registeredTabs.length, 1);
  assert.equal(registeredTabs[0].id, 'notifai');
  assert.equal(registeredTabs[0].label, 'NotifAI');
  cleanup();
  assert.equal(registeredTabs.length, 0);
});
