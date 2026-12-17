import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOTIFAI_CONTENT_TYPES, officialNoticeUrl, validNoticeId } from './notifai-upstream.mjs';
import { classifyError, safeHttpUrl, sanitizeFault, sanitizeText } from './shared.mjs';

const IPC_MAX_REQUEST_BYTES = 16 * 1024;
const IPC_CONNECTION_TIMEOUT_MS = 5_000;
const NOTIFAI_DETAIL_TIMEOUT_MS = 8_000;
const NOTIFAI_COLD_START_TIMEOUT_MS = 20_000;
const NOTIFAI_MAX_MATCHED_SOURCES = 15;
const NOTIFAI_DETAIL_LIMIT = 4_000;
const NOTIFAI_MAX_ATTACHMENTS = 20;
const MAX_COUNT = 20_000;
const NOTIFAI_CATEGORY_KEY = /^[a-z0-9_]{1,80}$/;

const PLUGIN_ROOT = dirname(fileURLToPath(import.meta.url));
const SERVER_SCRIPT = join(PLUGIN_ROOT, 'mcp.mjs');

function clipCodePoints(raw, max) {
  if (typeof raw !== 'string' || raw.length <= max) return typeof raw === 'string' ? raw : '';
  const chars = [...raw];
  return chars.length <= max ? raw : chars.slice(0, max).join('');
}

function exactDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

function isLocalUrl(href) {
  const host = new URL(href).hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '');
  return !host.includes('.') || host === 'localhost' || /\.(?:localhost|local|internal|lan|home|arpa)$/.test(host)
    || host.split('.').every((part) => /^\d{1,3}$/.test(part))
    || (/^[0-9a-f:]+$/i.test(host) && host.includes(':'));
}

export function notifaiPublicItem(raw, { detail = false } = {}) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !validNoticeId(raw.id)) return null;
  const title = sanitizeText(raw.title, 300);
  if (!title) return null;
  const item = {
    id: raw.id,
    title,
    sourceId: sanitizeText(raw.sourceId, 80),
    source: sanitizeText(raw.source, 80),
    sourceGroup: ['校级部门', '二级学院', '其他'].includes(raw.sourceGroup) ? raw.sourceGroup : '其他',
    categories: Array.isArray(raw.categories)
      ? [...new Set(raw.categories.filter((key) => typeof key === 'string' && NOTIFAI_CATEGORY_KEY.test(key)))].slice(0, 8)
      : [],
    contentType: NOTIFAI_CONTENT_TYPES.has(raw.contentType) ? raw.contentType : null,
    publishDate: exactDate(raw.publishDate),
    deadline: exactDate(raw.deadline),
    aiSummary: sanitizeText(raw.aiSummary, 600),
    targetAudience: sanitizeText(raw.targetAudience, 300),
    originUrl: officialNoticeUrl(raw.originUrl),
    attachments: Array.isArray(raw.attachments)
      ? raw.attachments.slice(0, NOTIFAI_MAX_ATTACHMENTS)
        .map((entry) => {
          const url = officialNoticeUrl(entry?.url) ?? safeHttpUrl(entry?.url);
          const name = sanitizeText(entry?.name, 200);
          return url && name && !isLocalUrl(url) ? { name, url } : null;
        })
        .filter(Boolean)
      : [],
    contentLoaded: raw.contentLoaded === true,
    upstreamMissing: raw.upstreamMissing === true,
    ...(Number.isFinite(raw.score) ? { score: raw.score } : {}),
    ...(typeof raw.reason === 'string' && raw.reason ? { reason: sanitizeText(raw.reason, 200) } : {}),
    ...(Array.isArray(raw.topics) && raw.topics.length
      ? { topics: raw.topics.slice(0, 16).map((topic) => sanitizeText(topic, 64)).filter(Boolean) }
      : {})
  };
  if (detail) {
    item.cleanContent = clipCodePoints(raw.cleanContent, NOTIFAI_DETAIL_LIMIT);
    item.contentTruncated = typeof raw.cleanContent === 'string' && [...raw.cleanContent].length > NOTIFAI_DETAIL_LIMIT;
  }
  return item;
}

function notifaiSyncStatus(raw) {
  const status = raw && typeof raw === 'object' ? raw : {};
  const state = ['idle', 'syncing', 'ok', 'degraded', 'error'].includes(status.state) ? status.state : 'idle';
  const count = (value) => (Number.isSafeInteger(value) && value >= 0 && value <= MAX_COUNT ? value : 0);
  const failed = state === 'degraded' || state === 'error';
  return {
    state,
    lastSyncAt: Number.isSafeInteger(status.lastSyncAt) && status.lastSyncAt > 0 ? status.lastSyncAt : null,
    lastUpstreamCrawlAt: typeof status.lastUpstreamCrawlAt === 'string' && status.lastUpstreamCrawlAt.length <= 40
      ? sanitizeText(status.lastUpstreamCrawlAt, 40) || null
      : null,
    cachedCount: count(status.cachedCount),
    upcomingDeadlines7d: count(status.upcomingDeadlines7d),
    retentionDays: count(status.retentionDays),
    upstreamError: failed ? 'NotifAI 暂时无法同步，以下内容来自本机缓存。' : null
  };
}

function matchedSources(sources, items) {
  const sourceId = (item) => sanitizeText(item?.sourceId, 80);
  const known = new Map((Array.isArray(sources) ? sources : []).map((entry) => [sanitizeText(entry?.id, 80), entry]));
  const matched = new Map();
  for (const item of items) {
    const id = sourceId(item);
    if (id) matched.set(id, (matched.get(id) ?? 0) + 1);
  }
  return [...matched].map(([id, hits]) => {
    const entry = known.get(id);
    return {
      id,
      name: sanitizeText(entry?.name, 80) || sanitizeText(items.find((item) => sourceId(item) === id)?.source, 80) || id,
      group: ['校级部门', '二级学院', '其他'].includes(entry?.group) ? entry.group : '其他',
      count: Number.isSafeInteger(entry?.count) && entry.count >= 0 ? entry.count : hits
    };
  }).slice(0, NOTIFAI_MAX_MATCHED_SOURCES);
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      const error = new Error('IPC timeout');
      error.code = 'IPC_TIMEOUT';
      reject(error);
    }, ms);
    timer.unref?.();
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export function createHostHandlers(ctx) {
  const service = ctx?.ustcNotifAi;
  if (!service) return {};

  let coldStart = null;
  let coldStartAttempted = false;
  const wake = () => {
    if (!coldStart) {
      coldStart = Promise.resolve()
        .then(() => withTimeout(Promise.resolve(service.sync({})), NOTIFAI_COLD_START_TIMEOUT_MS))
        .then(() => undefined, () => undefined)
        .finally(() => { coldStart = null; });
    }
    return coldStart;
  };
  const warmUp = () => {
    if (coldStart) return coldStart;
    if (coldStartAttempted) return;
    const status = service.status();
    if (status?.state !== 'idle' || (status.lastSyncAt ?? 0) > 0 || status.cachedCount > 0) return;
    coldStartAttempted = true;
    return wake();
  };

  return {
    'notifai-search': async (args = {}) => {
      await warmUp();
      const offset = Number.isSafeInteger(args.offset) && args.offset >= 0 && args.offset <= 20_000 ? args.offset : 0;
      const text = (value, max) => (typeof value === 'string' && value.length <= max ? value : undefined);
      const deadlineDays = Number.isSafeInteger(args.deadlineDays) && args.deadlineDays >= 1 && args.deadlineDays <= 90
        ? args.deadlineDays : 30;
      const sort = args.sort === 'deadline' || args.sort === 'time' ? args.sort
        : args.onlyDeadlines === true ? 'deadline' : 'recommended';
      const result = await service.list({
        ...(args.onlyDeadlines === true ? { view: 'deadlines' } : {}),
        sort,
        keyword: text(args.keyword, 200),
        source: text(args.source, 150),
        category: text(args.category, 80),
        contentType: NOTIFAI_CONTENT_TYPES.has(args.contentType) ? args.contentType : undefined,
        interests: Array.isArray(args.interests)
          ? args.interests.filter((entry) => typeof entry === 'string' && entry.length <= 64).slice(0, 12)
          : undefined,
        pageSize: Number.isSafeInteger(args.pageSize) && args.pageSize >= 1 && args.pageSize <= 50 ? args.pageSize : 20,
        recordSearch: typeof args.keyword === 'string' && args.keyword.trim() !== ''
      }, { offset, deadlineDays, searchChannel: 'chat', publicOnly: true });
      if (!result || !Array.isArray(result.items)) {
        return {
          items: [],
          total: 0,
          sync: notifaiSyncStatus(result?.sync),
          ...(result?.fault ? { fault: sanitizeFault(result.fault) } : {})
        };
      }
      return {
        items: result.items.map((item) => notifaiPublicItem(item)).filter(Boolean),
        total: Number.isSafeInteger(result.total) && result.total >= 0 ? result.total : 0,
        sync: notifaiSyncStatus(result.sync),
        sources: matchedSources(result.sources, result.items),
        categories: Array.isArray(result.categories)
          ? result.categories.filter((entry) => typeof entry?.key === 'string' && NOTIFAI_CATEGORY_KEY.test(entry.key)).map((entry) => ({
            key: entry.key,
            name: sanitizeText(entry.name, 80),
            description: sanitizeText(entry.description, 200),
            count: Number.isSafeInteger(entry?.count) && entry.count >= 0 ? entry.count : 0
          }))
          : [],
        ...(result.fault ? { fault: sanitizeFault(result.fault) } : {})
      };
    },
    'notifai-detail': async (args = {}) => {
      let cached;
      try {
        cached = service.cachedDetail({ id: args.id });
      } catch {
        return { item: null };
      }
      const item = notifaiPublicItem(cached, { detail: true });
      if (!item) return { item: null };
      if (item.contentLoaded) return { item };
      if (item.upstreamMissing || typeof service.detail !== 'function') return { item, bodyStatus: 'not_downloaded' };
      try {
        const fetched = await withTimeout(Promise.resolve().then(() => service.detail({ id: args.id })), NOTIFAI_DETAIL_TIMEOUT_MS);
        const fresh = notifaiPublicItem(fetched?.item ?? fetched, { detail: true });
        if (fresh?.contentLoaded) return { item: fresh };
        if (fetched?.fault) return { item: fresh ?? item, bodyStatus: 'not_downloaded', fault: sanitizeFault(fetched.fault) };
        if (fresh?.upstreamMissing) return { item: fresh, bodyStatus: 'not_downloaded' };
      } catch (error) {
        return { item, bodyStatus: 'not_downloaded', fault: classifyError(error, 'upstream') };
      }
      return { item, bodyStatus: 'not_downloaded' };
    }
  };
}

function tokenMatches(expected, received) {
  if (typeof received !== 'string' || received.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(received, 'utf8'));
}

export async function createNotifAiPipe({ handlers } = {}) {
  const table = new Map(Object.entries(handlers ?? {}));
  if (table.size === 0) throw new TypeError('at least one handler is required');

  const token = randomBytes(32).toString('hex');
  let socketDir = null;
  let address;
  if (process.platform === 'win32') {
    address = `\\\\.\\pipe\\dsh-ustc-notifai-${process.pid}-${randomUUID()}`;
  } else {
    socketDir = mkdtempSync(join(tmpdir(), 'dsh-ustc-notifai-'));
    chmodSync(socketDir, 0o700);
    address = join(socketDir, 'notifai.sock');
  }

  const sockets = new Set();
  let closed = false;
  const server = createServer({ allowHalfOpen: false }, (socket) => {
    sockets.add(socket);
    socket.setEncoding('utf8');
    let buffer = '';
    let handled = false;
    let processing = false;
    const drop = () => { sockets.delete(socket); socket.destroy(); };
    let timer = setTimeout(drop, IPC_CONNECTION_TIMEOUT_MS);
    timer.unref?.();

    const reply = (payload) => {
      if (handled || socket.destroyed) return;
      handled = true;
      clearTimeout(timer);
      try { socket.end(`${JSON.stringify(payload)}\n`); } catch { drop(); }
    };

    socket.on('error', drop);
    socket.on('close', () => { clearTimeout(timer); sockets.delete(socket); });
    socket.on('data', async (chunk) => {
      if (handled || processing) return;
      buffer += chunk;
      if (Buffer.byteLength(buffer) > IPC_MAX_REQUEST_BYTES) return reply({ v: 1, ok: false, error: 'too-large' });
      const newline = buffer.indexOf('\n');
      if (newline < 0) return;

      let request;
      try { request = JSON.parse(buffer.slice(0, newline)); } catch { request = null; }
      if (!request || request.v !== 1 || typeof request.op !== 'string' || !table.has(request.op)) {
        return reply({ v: 1, ok: false, error: 'bad-request' });
      }
      if (!tokenMatches(token, request.token)) return reply({ v: 1, ok: false, error: 'forbidden' });
      const args = request.args ?? {};
      if (!args || typeof args !== 'object' || Array.isArray(args)) return reply({ v: 1, ok: false, error: 'bad-request' });
      processing = true;
      clearTimeout(timer);
      try {
        timer = setTimeout(drop, 25_000);
        timer.unref?.();
        const value = await withTimeout(Promise.resolve().then(() => table.get(request.op)({ ...args })), 24_000);
        if (!closed) reply({ v: 1, ok: true, result: value ?? null });
      } catch (error) {
        if (!closed) reply({ v: 1, ok: false, error: error?.code === 'IPC_TIMEOUT' ? 'timeout' : 'failed', fault: classifyError(error) });
      }
    });
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.once('listening', resolve);
    server.listen(address);
  });

  return {
    address,
    token,
    async close() {
      if (closed) return;
      closed = true;
      for (const s of sockets) { try { s.destroy(); } catch { /* ignore */ } }
      sockets.clear();
      await new Promise((resolve) => server.close(() => resolve()));
      if (socketDir) { try { rmSync(socketDir, { recursive: true, force: true }); } catch { /* ignore */ } }
    }
  };
}

function nodeRuntime() {
  if (process.versions.electron) {
    const resources = process.resourcesPath;
    if (typeof resources === 'string' && resources) {
      const bundled = join(resources, 'runtime', 'primary-runtime', 'dependencies', 'node', 'bin', process.platform === 'win32' ? 'node.exe' : 'node');
      if (existsSync(bundled)) return { command: bundled, env: {} };
    }
    return { command: process.execPath, env: { ELECTRON_RUN_AS_NODE: '1' } };
  }
  return { command: process.execPath, env: {} };
}

export function buildMcpRegistration(pipe, dataDir) {
  const runtime = nodeRuntime();
  return {
    transport: 'stdio',
    toolLoading: 'on-demand',
    command: runtime.command,
    args: [SERVER_SCRIPT],
    env: {
      ...runtime.env,
      NOTIFAI_MCP_PIPE: pipe.address,
      NOTIFAI_MCP_IPC_TOKEN: pipe.token,
      NOTIFAI_MCP_DATA_DIR: dataDir
    },
    cwd: PLUGIN_ROOT
  };
}

export const inject = ['mcpManager', 'ustcNotifAi', 'profileContext'];

export async function apply(ctx) {
  const dataDir = join(ctx.profileContext.dir, 'ustc-notifai-mcp');
  mkdirSync(dataDir, { recursive: true });
  const handlers = createHostHandlers(ctx);
  const pipe = await createNotifAiPipe({ handlers });
  ctx.effect(() => () => pipe.close());
  try {
    ctx.mcpManager.register('ustc_notifai', buildMcpRegistration(pipe, dataDir));
  } catch (error) {
    await pipe.close();
    throw error;
  }
}
