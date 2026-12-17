export const DAY_MS = 86_400_000;
export const SNACKBAR_DURATION_MS = 4500;
export const SHANGHAI_TZ = 'Asia/Shanghai';

const SH_DATE_FORMAT = new Intl.DateTimeFormat('sv-SE', {
  timeZone: SHANGHAI_TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

const SH_CLOCK_FORMAT = new Intl.DateTimeFormat('zh-CN', {
  timeZone: SHANGHAI_TZ,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
});

export function shIsoDate(ms = Date.now()) {
  return SH_DATE_FORMAT.format(ms);
}

export function shClock(ms) {
  return SH_CLOCK_FORMAT.format(ms);
}

export function safeExternalUrl(raw) {
  if (typeof raw !== 'string' || !raw) return null;
  try {
    const url = new URL(raw);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

export async function notifaiApi(op, data = {}, signal) {
  const response = await fetch('/api/ustc-notifai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ op, data }),
    signal
  });
  const result = await response.json().catch(() => {
    throw new Error(`NotifAI 服务未返回有效结果（HTTP ${response.status}）`);
  });
  if (!result || typeof result !== 'object') {
    throw new Error(`NotifAI 服务返回格式异常（HTTP ${response.status}）`);
  }
  if (!response.ok) {
    throw new Error(result.error ?? `HTTP ${response.status}`);
  }
  return result.value;
}
