import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { createNotifAi } from './notifai.mjs';
import { CampusInputError, classifyError, makeFault } from './shared.mjs';

const MAX_BODY_BYTES = 256 * 1024;
const PACKAGE_VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;

export function migrateLegacyDatabase(profileDir, targetDir) {
  const legacyDb = join(profileDir, 'ustc-campus', 'notifai.sqlite');
  const targetDb = join(targetDir, 'notifai.sqlite');
  if (existsSync(targetDb) || !existsSync(legacyDb)) return false;
  mkdirSync(targetDir, { recursive: true });
  try {
    const escaped = targetDb.replace(/'/g, "''");
    const db = new DatabaseSync(legacyDb);
    try {
      db.exec(`VACUUM INTO '${escaped}'`);
    } finally {
      db.close();
    }
    return true;
  } catch {
    try {
      copyFileSync(legacyDb, targetDb);
      return true;
    } catch {
      return false;
    }
  }
}

async function readJsonBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new CampusInputError('请求为空');
  const parts = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) throw new CampusInputError('请求太大');
      parts.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  try {
    const parsed = JSON.parse(Buffer.concat(parts).toString('utf8'));
    if (!parsed || typeof parsed !== 'object' || (parsed.data != null && typeof parsed.data !== 'object')) {
      throw new CampusInputError('请求格式无效');
    }
    return parsed;
  } catch (error) {
    if (error instanceof CampusInputError) throw error;
    throw new CampusInputError('无法解析 JSON 请求');
  }
}

export const inject = ['profileContext'];

export function apply(ctx) {
  const dir = join(ctx.profileContext.dir, 'ustc-notifai');
  migrateLegacyDatabase(ctx.profileContext.dir, dir);

  let campusExt = null;
  const recommenderBridge = {
    version() {
      return campusExt?.profile?.version ? campusExt.profile.version() : 0;
    },
    rank(items, options) {
      return campusExt ? campusExt.profile.rank(items, options) : items;
    },
    filterVisible(items, options) {
      return campusExt?.profile?.filterVisible ? campusExt.profile.filterVisible(items, options) : items;
    },
    recordFeedback(payload) {
      if (campusExt) return campusExt.profile.recordFeedback(payload);
      return { ok: true };
    },
    recordSearch(payload) {
      if (campusExt) return campusExt.profile.recordSearch(payload);
    }
  };

  const notifai = createNotifAi({
    dir,
    recommender: recommenderBridge,
    recommendationContext: () => (campusExt ? campusExt.profile.getRecommendationContext() : {}),
    localRevision: () => (campusExt ? campusExt.localAgenda.revision() : 0),
    mutateItem: (data, options) => {
      if (!campusExt) {
        throw new CampusInputError('请先安装并启用「科大校园工作台」主插件，才能将通知加入日程待办。');
      }
      return campusExt.localAgenda.mutateItem(data, options);
    },
    findTodo: (id) => (campusExt ? campusExt.localAgenda.findTodo(id) : null)
  });

  ctx.provide('ustcNotifAi', {
    list: notifai.list,
    sync: notifai.sync,
    detail: notifai.detail,
    cachedDetail: notifai.cachedDetail,
    status: notifai.status
  });

  ctx.inject(['ustcCampusExt'], (scope) => {
    const ext = scope.ustcCampusExt;
    campusExt = ext;
    const reg = ext.registerPlugin({
      id: 'dsh-ustc-notifai',
      name: 'NotifAI 全校公开通知',
      version: PACKAGE_VERSION,
      api: '^1',
      description: '聚合全校 137 个公开通知源，按北京时间截止日浏览、收藏与一键转入日程待办。',
      repository: 'https://github.com/TwinJades/dsh-ustc-notifai',
      capabilities: ['tab', 'profile', 'local-agenda', 'mcp']
    }, (pluginCtx) => {
      pluginCtx.onDispose(ext.profile.registerSourceLabels('dsh-ustc-notifai', () => notifai.sourceLabels()));
    });
    return () => {
      if (campusExt === ext) campusExt = null;
      reg.dispose();
    };
  });

  const ops = new Map([
    ['notifai-list', (data) => notifai.list(data)],
    ['notifai-sync', (data) => notifai.sync(data)],
    ['notifai-detail', (data) => notifai.detail(data)],
    ['notifai-bookmark', (data) => notifai.bookmark(data)],
    ['notifai-to-todo', (data) => notifai.toTodo(data)],
    ['notifai-feedback', (data) => notifai.feedback(data)],
    ['notifai-status', () => notifai.status()],
    ['notifai-capabilities', () => ({ hasCampusExt: Boolean(campusExt) })]
  ]);

  ctx.inject(['connection'], (scope) => scope.connection.fetch.register({
    path: '/api/ustc-notifai',
    methods: ['POST'],
    requestBody: 'streaming',
    async fetch(request) {
      const headers = { 'cache-control': 'no-store' };
      const type = request.headers.get('content-type') ?? '';
      if (type.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
        return Response.json({ error: '仅支持 JSON 请求' }, { status: 415, headers });
      }
      try {
        const body = await readJsonBody(request);
        const handler = ops.get(body.op);
        if (!handler) throw new CampusInputError('未知的 NotifAI 操作');
        const value = await handler(body.data ?? {});
        return Response.json({ value }, { headers });
      } catch (error) {
        if (error instanceof CampusInputError) {
          return Response.json({ error: error.message }, { status: 400, headers });
        }
        return Response.json({
          error: 'NotifAI 服务异常，请稍后重试',
          fault: classifyError(error) ?? makeFault('internal', 'host_error')
        }, { status: 500, headers });
      }
    }
  }));

  ctx.effect(() => () => {
    notifai.close();
  });
}
