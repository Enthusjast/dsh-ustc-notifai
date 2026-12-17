import assert from 'node:assert/strict';
import { mkdtempSync, renameSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setImmediate as tick } from 'node:timers/promises';
import test from 'node:test';
import { createNotifAi } from '../src/notifai.mjs';
import { CampusInputError } from '../src/shared.mjs';

const NOW = Date.parse('2026-12-07T18:00:00Z'); // Dec 8 in Beijing
const sources = [{ id: 'teach', name: '教务处', group: '校级部门', noticeCount: 14 }];
const categories = [{ key: 'course_selection', name: '选课通知', description: '选课、退课与补选', noticeCount: 10 }];
const notice = (id, data = {}) => ({ id, title: `公告 ${id}`, source: '教务处', firstSeen: '2026-12-06T05:25:00+08:00',
  publishDate: '2026-12-05', deadline: null, categories: ['course_selection'], contentType: 'notice',
  aiSummary: '', targetAudience: '', originUrl: `https://teach.ustc.edu.cn/notice/${id}`, cleanContent: '', attachments: [], ...data });
const page = (items, nextCursor = null) => ({ items, total: items.length, nextCursor });

function createMockCampus() {
  const todos = new Map();
  let revision = 0;
  let seq = 0;
  let searches = [];
  let disliked = new Set();
  let mutedSources = new Set();
  let positiveCount = 0;
  let stateVersion = 1;

  return {
    localRevision: () => revision,
    recommendationContext: () => ({ userContext: { searches: [...searches] } }),
    findItems: ({ id } = {}) => ({
      items: id ? (todos.has(id) ? [todos.get(id)] : []) : Array.from(todos.values())
    }),
    mutateItem(data = {}, options = {}) {
      if (data.action === 'create') {
        if ((data.startTime || data.endTime) && !data.date) throw new CampusInputError('请先填写日期');
        if ((data.startTime || data.endTime) && !(data.startTime && data.endTime)) throw new CampusInputError('请成对填写起止时间');
        const id = options.createId ?? `local_${++seq}`;
        if (todos.has(id)) return { status: 'exists', item: todos.get(id) };
        const item = {
          id,
          kind: data.kind ?? 'task',
          title: data.title,
          ...(data.date ? { date: data.date } : {}),
          ...(data.startTime ? { startTime: data.startTime } : {}),
          ...(data.endTime ? { endTime: data.endTime } : {}),
          notes: data.notes ?? '',
          allDay: Boolean(data.date && !data.startTime)
        };
        todos.set(id, item);
        revision++;
        return { status: 'created', item };
      }
      if (data.action === 'remove') {
        todos.delete(data.id);
        revision++;
        return { status: 'removed' };
      }
      return { status: 'ok' };
    },
    agenda: ({ from, through }) => ({
      entries: Array.from(todos.values()).filter(item => item.date && item.date >= from && item.date <= through)
    }),
    recommender: {
      version: () => stateVersion,
      filterVisible(items) {
        return items.filter(item => !disliked.has(item.id) && !mutedSources.has(String(item.source ?? '').toLowerCase()));
      },
      rank(items) {
        return items
          .filter(item => !disliked.has(item.id) && !mutedSources.has(String(item.source ?? '').toLowerCase()))
          .map((item, idx) => {
            const deadline = item.deadline;
            let score = 1 - idx * 0.001;
            let reason = '推荐排序';
            if (deadline === '2026-12-08') { score += 10; reason = '今日截止'; }
            else if (deadline && deadline > '2026-12-08' && deadline <= '2026-12-12') { score += 5; reason = '近期截止'; }
            else if (deadline && deadline < '2026-12-08') { score -= 5; reason = '已过截止'; }
            return { ...item, score, reason, topics: item.topicIds ?? [] };
          })
          .sort((a, b) => b.score - a.score);
      },
      recordFeedback(payload) {
        stateVersion++;
        if (payload.action === 'like' || payload.action === 'save') positiveCount++;
        if (payload.action === 'dislike' && payload.itemId) disliked.add(payload.itemId);
        if (payload.action === 'mute_source' && payload.source) mutedSources.add(payload.source.toLowerCase());
        if (payload.action === 'unmute_source' && payload.source) mutedSources.delete(payload.source.toLowerCase());
        if (payload.action === 'reset' && payload.confirm) {
          disliked.clear();
          mutedSources.clear();
          searches = [];
        }
        return { ok: true };
      },
      recordSearch({ keyword }) {
        stateVersion++;
        if (keyword) searches.push(keyword);
      }
    },
    stats: () => ({ totalPositive: positiveCount, dislikedCount: disliked.size })
  };
}

function setup(t, fetchRoute, options = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'campus-notifai-'));
  const dbPath = join(dir, 'notifai.sqlite');
  const delays = [], calls = [];
  let inFlight = 0, peak = 0;
  let ts = NOW, store, campus = createMockCampus();
  let rankCalls = 0;
  const now = () => ts;
  const baseOptions = { dir, now, baseUrl: 'https://notifai.example/api', wait: async delay => delays.push(delay),
    async fetch(value, init) {
      const url = new URL(value), path = url.pathname.replace(/^\/api/, '');
      calls.push([path, url.searchParams, init.body ? JSON.parse(init.body) : null, init]);
      peak = Math.max(++inFlight, peak);
      try {
        await tick();
        const result = await fetchRoute(path, url.searchParams, init);
        if (result instanceof Response) return result;
        return Response.json(result ?? (path === '/stats' ? { lastCrawlAt: '2026-12-07T14:00:00+00:00' }
          : path === '/sources' ? sources : path === '/categories' ? categories : page([])));
      } finally { inFlight--; }
    } };
  function reopen() {
    store?.close();
    const rank = campus.recommender.rank;
    const wrappedRecommender = {
      ...campus.recommender,
      rank: (...args) => { rankCalls++; return rank(...args); }
    };
    store = createNotifAi({
      ...baseOptions,
      recommender: wrappedRecommender,
      recommendationContext: campus.recommendationContext,
      localRevision: campus.localRevision,
      mutateItem: campus.mutateItem,
      findTodo: id => campus.findItems({ id }).items.find(item => item.kind === 'task'),
      ...options
    });
  }
  reopen();
  t.after(() => { store.close(); rmSync(dir, { recursive: true, force: true }); });
  return { dir, dbPath, calls, delays, peak: () => peak, ranks: () => rankCalls, setTime: value => { ts = value; }, reopen,
    get store() { return store; }, get campus() { return campus; } };
}

const ids = result => result.items.map(item => item.id);

test('cold start is single-flight, paginated, credentialless, and shares its serial queue with detail', async t => {
  const a = notice('select', { title: '选课安排', aiSummary: '请看补考要求', targetAudience: 'BCD' });
  const b = notice('exam', { title: '补考安排' });
  const older = { id: 'late-deadline', title: '截止补齐', source: '教务处', publishDate: '2026-04-11', deadline: '2026-12-08' };
  const kit = setup(t, (path, params, init) => {
    assert.equal(init.credentials, 'omit');
    assert.equal(init.redirect, 'error');
    assert.equal(init.headers.cookie, undefined);
    assert.equal(init.headers.authorization, undefined);
    assert.equal(params.has('keyword'), false);
    if (path === '/notices') return params.get('cursor') === 'second' ? page([b]) : page([a], 'second');
    if (path === '/notices/deadlines') return page([older]);
    if (path === '/notices/select') return { ...a, cleanContent: '## 正文\r\nABC\u0000 补考：全部详情' };
  });
  assert.equal(kit.store.list().sync.state, 'idle');
  const worker = kit.store.sync({ query: { keyword: '选课', sort: 'time', recordSearch: true } });
  const coalesced = kit.store.sync({ force: true, query: { keyword: '补考', sort: 'time' } });
  assert.equal(kit.store.list().sync.state, 'syncing');
  const [first, second] = await Promise.all([worker, coalesced]);
  assert.deepEqual(ids(first.list), ['select']);
  assert.deepEqual(ids(second.list), ['exam', 'select']);
  assert.equal(first.syncedNew, 3);
  assert.equal(first.sync.cachedCount, 3);
  assert.equal(first.sync.lastUpstreamCrawlAt, '2026-12-07T14:00:00.000Z');
  assert.equal(kit.store.list({ view: 'deadlines', deadlineDays: 7 }).items[0].deadline, '2026-12-08');
  assert.deepEqual(ids(kit.store.list({ keyword: '选课 bcd 补考' })), ['select']);
  assert.deepEqual(ids(kit.store.list({ keyword: '补', sort: 'time' })), ['exam', 'select', 'late-deadline']);
  assert.equal(kit.store.list({ keyword: '%' }).total, 0);
  assert.equal(kit.store.list({ source: 'teach', category: 'course_selection', pageSize: 1, page: 23 }).page, 2);
  assert.equal((await kit.store.sync()).syncedNew, 0);

  const [refreshed, detail, joinedDetail] = await Promise.all([
    kit.store.sync({ force: true }), kit.store.detail({ id: 'select' }), kit.store.detail({ id: 'select' })
  ]);
  assert.equal(refreshed.sync.state, 'ok');
  assert.equal(kit.peak(), 1);
  assert.equal(detail.item.cleanContent, '## 正文\nABC 补考：全部详情');
  assert.deepEqual(joinedDetail, detail);
  assert.equal((await kit.store.detail({ id: 'select' })).fromCache, true);
  assert.throws(() => kit.store.list({ pageSize: 51 }), CampusInputError);
  assert.throws(() => kit.store.list({ deadlineDays: 91 }), CampusInputError);
});

test('short-lived 500s back off; failed sync and detail preserve SQLite snapshots across restart', async t => {
  let statsFailures = 2, offline = false;
  const a = notice('a', { title: '退课补考' });
  const b = notice('b');
  const kit = setup(t, path => {
    if (offline) return new Response('private remote text', { status: 503 });
    if (path === '/stats' && statsFailures-- > 0) return new Response('internal', { status: 500 });
    if (path === '/notices') return page([a, b]);
    if (path === '/notices/a') return { ...a, cleanContent: '仅缓存正文字段' };
  });
  assert.equal((await kit.store.sync()).sync.state, 'ok');
  assert.deepEqual(kit.delays.slice(0, 3), [500, 1500, 200]);
  await kit.store.detail({ id: 'a' });
  kit.store.bookmark({ id: 'a', action: 'save' });
  offline = true;
  const fallback = await kit.store.sync({ force: true, query: { keyword: '缓存正文' } });
  assert.equal(fallback.sync.state, 'degraded');
  assert.deepEqual(ids(fallback.list), ['a']);
  assert.equal((await kit.store.detail({ id: 'a' })).item.cleanContent, '仅缓存正文字段');
  const result = await kit.store.detail({ id: 'b' });
  assert.equal(result.item.contentLoaded, false);
  assert.match(result.upstreamError, /503/);
  kit.store.close();
  renameSync(kit.dbPath, `${kit.dbPath}.closed`);
  renameSync(`${kit.dbPath}.closed`, kit.dbPath);
  kit.reopen();
  assert.equal(kit.store.status().state, 'degraded');
  assert.deepEqual(ids(kit.store.list({ view: 'saved', keyword: '仅缓存正文字段' })), ['a']);
});

test('retention honors 180 days, first discovery, seven-day grace, bookmark and confirmed to-do', async t => {
  let cold = true;
  const discovery = notice('undated', { publishDate: null });
  const kit = setup(t, path => {
    if (path === '/notices' && cold) return page([notice('plain'), notice('keep'), notice('todo'), discovery, notice('undated-never', { publishDate: null, firstSeen: null }),
      notice('grace', { deadline: '2027-06-01' }), notice('expired', { deadline: '2027-05-31' })]);
  });
  await kit.store.sync();
  kit.store.bookmark({ id: 'keep', action: 'save' });
  kit.store.toTodo({ id: 'todo' });
  cold = false;
  kit.setTime(Date.parse('2027-06-08T02:00:00Z'));
  const result = await kit.store.sync({ force: true });
  assert.equal(result.pruned, 4);
  assert.deepEqual(ids(kit.store.list()).sort(), ['grace', 'keep', 'todo']);
  kit.setTime(Date.parse('2027-06-09T02:00:00Z'));
  assert.equal((await kit.store.sync({ force: true })).pruned, 1);
  assert.deepEqual(ids(kit.store.list()).sort(), ['keep', 'todo']);
});

test('known categories, deadline urgency, and feedback integrate with recommender', async t => {
  const due = [
    notice('due-0', { deadline: '2026-12-08' }),
    notice('due-2', { deadline: '2026-12-12' }),
    notice('due-6', { deadline: '2026-12-07' })
  ];
  const kit = setup(t, path => path === '/notices' ? page([notice('exam', { categories: ['exam'] }), ...due]) : undefined);
  await kit.store.sync();
  const all = kit.store.list({ sort: 'recommended', pageSize: 50 });
  assert.ok(all.items.find(item => item.id === 'exam').topics.includes('academic_course'));
  assert.ok(ids(all).indexOf('due-0') < ids(all).indexOf('due-2'));
  assert.ok(ids(all).indexOf('due-2') < ids(all).indexOf('due-6'));
  kit.store.feedback({ id: 'exam', action: 'dislike' });
  assert.equal(kit.store.list({ sort: 'recommended', pageSize: 50 }).items.some(item => item.id === 'exam'), false);
  kit.campus.recommender.recordFeedback({ action: 'reset', confirm: true });
  assert.equal(kit.store.list({ sort: 'recommended', pageSize: 50 }).items.some(item => item.id === 'exam'), true);
});

test('conversion is confirm-only, all-day by default, idempotent, and recovers between its two durable writes', async t => {
  const a = notice('one', { title: '截止任务', aiSummary: '摘要文本', deadline: '2026-12-11' });
  const b = notice('two', { title: '恢复测试' });
  const kit = setup(t, path => path === '/notices' ? page([a, b]) : undefined);
  await kit.store.sync();
  assert.throws(() => kit.store.toTodo({ id: a.id, endTime: '03:00' }), CampusInputError);
  const result = kit.store.toTodo({ id: a.id });
  assert.equal(result.status, 'created');
  assert.equal(result.todoItem.date, '2026-12-11');
  assert.match(result.todoItem.notes, /教务处.*NotifAI/);
  assert.equal(kit.store.toTodo({ id: a.id, title: '重复点击' }).status, 'exists');
  const unscheduled = kit.store.toTodo({ id: b.id, date: null });
  const db = new DatabaseSync(kit.dbPath);
  db.prepare('UPDATE bookmarks SET todo_created_at = NULL WHERE notice_id = ?').run(b.id);
  db.close();
  kit.reopen();
  assert.equal(kit.store.cachedDetail({ id: b.id }).todoItemId, unscheduled.todoItem.id);
  assert.equal(kit.store.toTodo({ id: b.id }).status, 'exists');
});

test('old SQLite schemas migrate in place without losing a bookmark or previously loaded body', async t => {
  const old = notice('old-schema', { publishDate: null, firstSeen: '2026-12-07T17:00:00Z', cleanContent: '保留旧正文' });
  const kit = setup(t, path => path === '/notices' ? page([old]) : path === '/notices/old-schema' ? old : undefined);
  await kit.store.sync();
  await kit.store.detail({ id: old.id });
  kit.store.bookmark({ id: old.id, action: 'save' });
  kit.store.close();
  const legacy = new DatabaseSync(kit.dbPath);
  try {
    legacy.exec(`PRAGMA user_version = 0;
      ALTER TABLE sources RENAME TO testing_sources;
      CREATE TABLE sources (id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, grp TEXT NOT NULL,
        notice_count INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
      INSERT INTO sources SELECT * FROM testing_sources;
      DROP TABLE testing_sources;
      DROP INDEX idx_notices_effective_date;
      ALTER TABLE notices DROP COLUMN effective_date;`);
  } finally { legacy.close(); }
  kit.reopen();
  assert.deepEqual(ids(kit.store.list({ view: 'saved' })), [old.id]);
  const detail = await kit.store.detail({ id: old.id });
  assert.equal(detail.fromCache, true);
  assert.equal(detail.item.cleanContent, '保留旧正文');
});
