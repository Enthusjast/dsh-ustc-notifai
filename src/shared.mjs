export const DAY = 86_400_000;
const SH_OFFSET = 8 * 3600_000;

export class CampusInputError extends Error {}

export function shDate(ms = Date.now()) {
  return new Date(ms + SH_OFFSET).toISOString().slice(0, 10);
}

export function shanghaiEpoch(year, month, day, hour = 0, minute = 0, second = 0) {
  const y = Number(year);
  const mo = Number(month);
  const d = Number(day);
  const h = Number(hour);
  const mi = Number(minute);
  const s = Number(second);
  if (![y, mo, d, h, mi, s].every(Number.isInteger)) return null;
  const epoch = Date.UTC(y, mo - 1, d, h - 8, mi, s);
  if (!Number.isFinite(epoch)) return null;
  const check = new Date(epoch + SH_OFFSET);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return epoch;
}

export function safeHttpUrl(raw, base) {
  if (typeof raw !== 'string') return null;
  const value = raw.trim();
  if (!value || /[\u0000-\u001f\u007f]/.test(value)) return null;
  if (/^(?:javascript|data|vbscript|file|blob):/i.test(value)) return null;
  let url;
  try {
    url = base ? new URL(value, base) : new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  return url.href;
}

export function sanitizeText(raw, maxLength = 500) {
  if (typeof raw !== 'string') return '';
  let text = raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, ' ')
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')
    .replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (maxLength > 0 && text.length > maxLength) {
    text = text.slice(0, maxLength);
    const last = text.charCodeAt(text.length - 1);
    if (last >= 0xd800 && last <= 0xdbff) text = text.slice(0, -1);
    text = text.trim();
  }
  return text;
}

const FAULT_CATEGORIES = new Set([
  'timeout', 'network', 'upstream', 'browser', 'parse', 'storage', 'update', 'uncertain', 'degraded', 'internal'
]);
const CODE_RE = /^[a-z][a-z0-9_]{1,47}$/;

export function makeFault(category, code = null) {
  const normalized = FAULT_CATEGORIES.has(category) ? category : 'internal';
  const safeCode = typeof code === 'string' && CODE_RE.test(code) ? code : null;
  return Object.freeze({ category: normalized, ...(safeCode ? { code: safeCode } : {}), reportable: false });
}

export function sanitizeFault(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (!FAULT_CATEGORIES.has(raw.category)) return null;
  return makeFault(raw.category, raw.code);
}

export function classifyError(error, fallbackCategory = 'internal') {
  if (!error) return makeFault(fallbackCategory, 'unexpected_error');
  const embedded = sanitizeFault(error?.fault);
  if (embedded) return embedded;
  if (error?.name === 'CampusInputError') return null;
  const code = String(error?.code ?? '');
  const msg = String(error?.message ?? '');
  if (error?.name === 'TimeoutError' || ['ETIMEDOUT', 'timeout', 'IPC_TIMEOUT'].includes(code)) {
    return makeFault('timeout', 'request_timeout');
  }
  if (['ECONNRESET', 'ENOTFOUND', 'ECONNREFUSED', 'EAI_AGAIN'].includes(code) || /fetch failed|networkerror/i.test(msg)) {
    return makeFault('network', 'network_error');
  }
  if (code === 'upstream_error' || error?.name === 'UpstreamError') {
    return makeFault('upstream', 'upstream_error');
  }
  if (['ENOENT', 'EACCES', 'EPERM', 'ENOSPC', 'EBUSY'].includes(code) || /sqlite/i.test(code || msg)) {
    return makeFault('storage', 'storage_error');
  }
  return makeFault(fallbackCategory, 'unexpected_error');
}
