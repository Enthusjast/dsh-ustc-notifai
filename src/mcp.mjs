import { connect } from 'node:net';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { safeHttpUrl, sanitizeText } from './shared.mjs';

const SERVER_VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const IPC_MAX_BYTES = 3 * 1024 * 1024;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const NOTIFAI_CATEGORIES = Object.freeze([
  'course_selection', 'exam', 'scholarship', 'academic_lecture', 'campus_event', 'enrollment',
  'course_info', 'graduation', 'internship_job', 'library', 'admin', 'research', 'competition',
  'abroad', 'party', 'logistics', 'other'
]);
const NOTIFAI_CONTENT_TYPES = new Set(['news', 'notice', 'public_notice', 'other']);
const NOTIFAI_SOURCE_GROUPS = new Set(['校级部门', '二级学院', '其他']);
const NOTIFAI_CATEGORY_KEY = /^[a-z0-9_]{1,80}$/;
const NOTIFAI_DETAIL_LIMIT = 4_000;

function clipCodePoints(raw, max) {
  if (raw.length <= max) return raw;
  const chars = [...raw];
  return chars.length <= max ? raw : chars.slice(0, max).join('');
}

function officialOrigin(raw) {
  const href = safeHttpUrl(raw);
  if (!href) return null;
  try {
    const { protocol, hostname, port } = new URL(href);
    return protocol === 'https:' && !port && /(?:^|\.)(ustc\.edu\.cn|ustclug\.org)$/.test(hostname) ? href : null;
  } catch {
    return null;
  }
}

function notifaiItem(raw, detail) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const id = sanitizeText(raw.id, 120);
  const title = sanitizeText(raw.title, 300);
  if (!id || !title) return null;
  const dateOrNull = (value) => (typeof value === 'string' && DATE_RE.test(value) ? value : null);
  const item = {
    id,
    title,
    sourceId: sanitizeText(raw.sourceId, 80),
    source: sanitizeText(raw.source, 80),
    sourceGroup: NOTIFAI_SOURCE_GROUPS.has(raw.sourceGroup) ? raw.sourceGroup : '其他',
    categories: Array.isArray(raw.categories)
      ? raw.categories.filter((key) => typeof key === 'string' && NOTIFAI_CATEGORY_KEY.test(key)).slice(0, 8)
      : [],
    contentType: NOTIFAI_CONTENT_TYPES.has(raw.contentType) ? raw.contentType : null,
    publishDate: dateOrNull(raw.publishDate),
    deadline: dateOrNull(raw.deadline),
    aiSummary: sanitizeText(raw.aiSummary, 600),
    targetAudience: sanitizeText(raw.targetAudience, 300),
    originUrl: officialOrigin(raw.originUrl),
    attachments: Array.isArray(raw.attachments)
      ? raw.attachments.slice(0, 20).map((entry) => {
        const url = safeHttpUrl(entry?.url);
        const name = sanitizeText(entry?.name, 200);
        return url && name ? { name, url } : null;
      }).filter(Boolean)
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
    const body = clipCodePoints(typeof raw.cleanContent === 'string' ? raw.cleanContent : '', NOTIFAI_DETAIL_LIMIT);
    item.cleanContent = body;
    item.contentTruncated = raw.contentTruncated === true || body.length < (raw.cleanContent?.length ?? 0);
  }
  return item;
}

function notifaiSync(raw) {
  if (!raw || typeof raw !== 'object') return { state: 'idle', lastSyncAt: null, cachedCount: 0, upstreamError: null };
  const count = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : 0);
  const failed = raw.state === 'degraded' || raw.state === 'error';
  return {
    state: ['idle', 'syncing', 'ok', 'degraded', 'error'].includes(raw.state) ? raw.state : 'idle',
    lastSyncAt: Number.isSafeInteger(raw.lastSyncAt) && raw.lastSyncAt > 0 ? raw.lastSyncAt : null,
    lastUpstreamCrawlAt: sanitizeText(raw.lastUpstreamCrawlAt, 40) || null,
    cachedCount: count(raw.cachedCount),
    upcomingDeadlines7d: count(raw.upcomingDeadlines7d),
    retentionDays: count(raw.retentionDays),
    upstreamError: failed ? 'NotifAI 暂时无法同步，以下内容来自本机缓存。' : null
  };
}

function requestHost(op, args = {}) {
  const pipe = process.env.NOTIFAI_MCP_PIPE;
  const token = process.env.NOTIFAI_MCP_IPC_TOKEN;
  if (!pipe || !token) return Promise.resolve({ ok: false, error: 'not-configured' });
  return new Promise((resolve) => {
    const socket = connect(pipe);
    let buffer = '';
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      socket.destroy();
      resolve(value);
    };
    const timer = setTimeout(() => finish({ ok: false, error: 'timeout' }), 26_000);
    timer.unref?.();
    socket.setEncoding('utf8');
    socket.on('error', () => finish({ ok: false, error: 'unavailable' }));
    socket.on('connect', () => {
      socket.write(`${JSON.stringify({ v: 1, token, op, args })}\n`);
    });
    socket.on('data', (chunk) => {
      buffer += chunk;
      if (Buffer.byteLength(buffer) > IPC_MAX_BYTES) return finish({ ok: false, error: 'too-large' });
      const idx = buffer.indexOf('\n');
      if (idx < 0) return;
      try {
        const res = JSON.parse(buffer.slice(0, idx));
        finish(res?.ok ? { ok: true, value: res.result } : { ok: false, error: res?.error ?? 'failed', fault: res?.fault });
      } catch {
        finish({ ok: false, error: 'parse' });
      }
    });
    socket.on('end', () => finish({ ok: false, error: 'ended' }));
  });
}

function textResult(data) {
  return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
}

function errorResult(message) {
  return { isError: true, content: [{ type: 'text', text: message }] };
}

export function registerTools(server) {
  server.registerTool(
    'notifai_search',
    {
      title: 'NotifAI 全校公开通知检索',
      description:
        '查询 NotifAI 汇总的全校 137 个公开来源通知与北京时间截止日。\n支持关键词、来源、分类（如 '
        + NOTIFAI_CATEGORIES.slice(0, 6).join('/') + '）、文体筛选与只看近期截止。读取本机缓存，搜索词不会发给上游。',
      inputSchema: {
        keyword: z.string().max(120).optional().describe('关键词（匹配标题、摘要与正文）'),
        source: z.string().max(80).optional().describe('来源 ID（如 teach）或中文来源名'),
        category: z.string().regex(/^[a-z0-9_]{1,80}$/).optional().describe('分类 key'),
        contentType: z.enum(['news', 'notice', 'public_notice', 'other']).optional().describe('文体筛选'),
        onlyDeadlines: z.boolean().optional().describe('只看有截止日期的通知'),
        deadlineDays: z.number().int().min(1).max(90).optional().describe('未来 N 天内截止（1–90，默认 30）'),
        sort: z.enum(['recommended', 'time', 'deadline']).optional().describe('排序方式'),
        interests: z.array(z.string().max(64)).max(12).optional().describe('兴趣关键词'),
        offset: z.number().int().min(0).max(20000).optional().describe('分页起点，默认 0'),
        limit: z.number().int().min(1).max(30).optional().describe('返回条数，默认 10')
      },
      annotations: { readOnlyHint: true, openWorldHint: true, idempotentHint: true }
    },
    async ({ keyword, source, category, contentType, onlyDeadlines, deadlineDays, sort, interests, offset = 0, limit = 10 }) => {
      const deadlinesOnly = onlyDeadlines === true || deadlineDays !== undefined;
      const reply = await requestHost('notifai-search', {
        keyword, source, category, contentType, interests,
        onlyDeadlines: deadlinesOnly,
        deadlineDays: deadlinesOnly ? (deadlineDays ?? 30) : undefined,
        sort: sort ?? (deadlinesOnly ? 'deadline' : 'recommended'),
        offset: Math.trunc(offset),
        pageSize: Math.trunc(limit)
      });
      const value = reply.ok ? reply.value : null;
      if (!value || !Array.isArray(value.items)) {
        return errorResult('NotifAI 通知暂时无法查询，请稍后重试。');
      }
      return textResult({
        timezone: 'Asia/Shanghai',
        status: 'ok',
        items: value.items.map((item) => notifaiItem(item, false)).filter(Boolean),
        total: Number.isSafeInteger(value.total) && value.total >= 0 ? value.total : 0,
        offset: Math.trunc(offset),
        nextOffset: Math.trunc(offset) + value.items.length < value.total && value.items.length > 0
          ? Math.trunc(offset) + value.items.length
          : null,
        sources: Array.isArray(value.sources) ? value.sources : [],
        categories: Array.isArray(value.categories) ? value.categories : [],
        sync: notifaiSync(value.sync)
      });
    }
  );

  server.registerTool(
    'notifai_detail',
    {
      title: 'NotifAI 通知正文详情',
      description: '按 noticeId 读取单条 NotifAI 通知的正文节选（最多 4000 字）与校方原文链接。',
      inputSchema: {
        noticeId: z.string().min(1).max(120).describe('由 notifai_search 返回的通知 ID')
      },
      annotations: { readOnlyHint: true, openWorldHint: true, idempotentHint: true }
    },
    async ({ noticeId }) => {
      const reply = await requestHost('notifai-detail', { id: noticeId });
      const value = reply.ok ? reply.value : null;
      if (!value || !value.item) {
        return errorResult('本机没有这条通知的缓存，请先检索或同步后再打开详情。');
      }
      const item = notifaiItem(value.item, true);
      return textResult({
        timezone: 'Asia/Shanghai',
        item,
        ...(value.bodyStatus ? { bodyStatus: value.bodyStatus } : {}),
        ...(item.originUrl ? { review: { kind: 'official_source', label: '查看通知原文（学校官网）', url: item.originUrl } } : {})
      });
    }
  );
}

export async function startServer() {
  const server = new McpServer({ name: 'ustc_notifai', version: SERVER_VERSION });
  registerTools(server);
  await server.connect(new StdioServerTransport());
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  startServer().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
