window.__ModuleLoader__.load({id:'dsh-ustc-notifai',factory:require=>{const module={exports:{}};var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.mjs
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);

// src/client/icons.jsx
var import_react = __toESM(require("react"), 1);
function Svg({ size = 18, className = "", children }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      className
    },
    children
  );
}
function NotifAiIcon({ size = 20 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M6 8a6 6 0 0 1 12 0c0 4.5 2 6.5 2 6.5H4s2-2 2-6.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M10.3 18.5a1.94 1.94 0 0 0 3.4 0" }));
}
function CheckIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M5 12.5l4.2 4.2L19 7" }));
}
function CloseIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M18 6L6 18M6 6l12 12" }));
}
function RefreshIcon({ size = 18, className = "" }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size, className }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M21 3v6h-6" }));
}
function SearchIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M20 20l-3.5-3.5" }));
}
function TuneIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 6h16M7 12h10M10 18h4" }));
}
function BookmarkIcon({ size = 16, filled = false }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: filled ? "currentColor" : "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react.default.createElement("path", { d: "M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z" })
  );
}
function ThumbUpIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0l4-8a2 2 0 0 1 2 2v4h5.2a2 2 0 0 1 2 2.4l-1.3 6.5A2 2 0 0 1 17 20H7" }));
}
function ThumbDownIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M17 13V4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-3zm0 0l-4 8a2 2 0 0 1-2-2v-4H5.8a2 2 0 0 1-2-2.4l1.3-6.5A2 2 0 0 1 7 4h10" }));
}
function TaskCheckIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "3" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 12l2.5 2.5L16 9" }));
}
function ChevronDownIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M6 9l6 6 6-6" }));
}
function DownloadIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M7 10l5 5 5-5M12 15V3" }));
}
function ExternalLinkIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }));
}
function InfoIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 16v-4M12 8h.01" }));
}

// src/client/NotifAiView.jsx
var import_react5 = __toESM(require("react"), 1);

// src/client/api.mjs
var DAY_MS = 864e5;
var SNACKBAR_DURATION_MS = 4500;
var SHANGHAI_TZ = "Asia/Shanghai";
var SH_DATE_FORMAT = new Intl.DateTimeFormat("sv-SE", {
  timeZone: SHANGHAI_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
var SH_CLOCK_FORMAT = new Intl.DateTimeFormat("zh-CN", {
  timeZone: SHANGHAI_TZ,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function shIsoDate(ms = Date.now()) {
  return SH_DATE_FORMAT.format(ms);
}
function shClock(ms) {
  return SH_CLOCK_FORMAT.format(ms);
}
function safeExternalUrl(raw) {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const url = new URL(raw);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}
async function notifaiApi(op, data = {}, signal) {
  const response = await fetch("/api/ustc-notifai", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ op, data }),
    signal
  });
  const result = await response.json().catch(() => {
    throw new Error(`NotifAI \u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u7ED3\u679C\uFF08HTTP ${response.status}\uFF09`);
  });
  if (!result || typeof result !== "object") {
    throw new Error(`NotifAI \u670D\u52A1\u8FD4\u56DE\u683C\u5F0F\u5F02\u5E38\uFF08HTTP ${response.status}\uFF09`);
  }
  if (!response.ok) {
    throw new Error(result.error ?? `HTTP ${response.status}`);
  }
  return result.value;
}

// src/client/NotifAiDetailDialog.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/SafeMarkdown.jsx
var import_react2 = __toESM(require("react"), 1);
var INLINE_PATTERN = "(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|\\[[^\\]\\n]+\\]\\([^)\\s]+\\)|https?:\\/\\/[^\\s<>\"')\\]]+)";
function renderInline(text, keyPrefix = "in") {
  if (!text) return null;
  const out = [];
  let last = 0;
  let match;
  let idx = 0;
  const inlineRe = new RegExp(INLINE_PATTERN, "g");
  while ((match = inlineRe.exec(text)) !== null) {
    if (match.index > last) {
      out.push(text.slice(last, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;
    if (token.startsWith("`") && token.endsWith("`")) {
      out.push(/* @__PURE__ */ import_react2.default.createElement("code", { key }, token.slice(1, -1)));
    } else if (token.startsWith("**") && token.endsWith("**") || token.startsWith("__") && token.endsWith("__")) {
      out.push(/* @__PURE__ */ import_react2.default.createElement("strong", { key }, renderInline(token.slice(2, -2), key)));
    } else if (token.startsWith("*") && token.endsWith("*") || token.startsWith("_") && token.endsWith("_")) {
      out.push(/* @__PURE__ */ import_react2.default.createElement("em", { key }, renderInline(token.slice(1, -1), key)));
    } else if (token.startsWith("[")) {
      const split = token.indexOf("](");
      const label = token.slice(1, split);
      const rawUrl = token.slice(split + 2, -1);
      const safe = safeExternalUrl(rawUrl);
      if (safe) {
        out.push(
          /* @__PURE__ */ import_react2.default.createElement("a", { key, href: safe, target: "_blank", rel: "noopener noreferrer", className: "uc-link" }, label)
        );
      } else {
        out.push(label);
      }
    } else {
      const safe = safeExternalUrl(token);
      if (safe) {
        out.push(
          /* @__PURE__ */ import_react2.default.createElement("a", { key, href: safe, target: "_blank", rel: "noopener noreferrer", className: "uc-link" }, token)
        );
      } else {
        out.push(token);
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 && typeof out[0] === "string" ? out[0] : out;
}
function splitTableCells(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}
function isTableDivider(line) {
  const cells = splitTableCells(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}
function SafeMarkdown({ content }) {
  if (typeof content !== "string" || !content.trim()) return null;
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (/^```/.test(line.trim())) {
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push(
        /* @__PURE__ */ import_react2.default.createElement("pre", { key: `code-${blocks.length}` }, /* @__PURE__ */ import_react2.default.createElement("code", null, codeLines.join("\n")))
      );
      continue;
    }
    if (/^(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      blocks.push(/* @__PURE__ */ import_react2.default.createElement("hr", { key: `hr-${blocks.length}` }));
      i++;
      continue;
    }
    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(line.trim());
    if (headingMatch) {
      const level = Math.min(4, headingMatch[1].length);
      const Tag = `h${level}`;
      blocks.push(/* @__PURE__ */ import_react2.default.createElement(Tag, { key: `h-${blocks.length}` }, renderInline(headingMatch[2], `h-${blocks.length}`)));
      i++;
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const headers = splitTableCells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableCells(lines[i]));
        i++;
      }
      const key2 = `tbl-${blocks.length}`;
      blocks.push(
        /* @__PURE__ */ import_react2.default.createElement("div", { key: key2, className: "uc-md-table-wrap" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "uc-table" }, /* @__PURE__ */ import_react2.default.createElement("thead", null, /* @__PURE__ */ import_react2.default.createElement("tr", null, headers.map((h, ci) => /* @__PURE__ */ import_react2.default.createElement("th", { key: ci }, renderInline(h, `${key2}-h${ci}`))))), /* @__PURE__ */ import_react2.default.createElement("tbody", null, rows.map((row, ri) => /* @__PURE__ */ import_react2.default.createElement("tr", { key: ri }, headers.map((_, ci) => /* @__PURE__ */ import_react2.default.createElement("td", { key: ci }, renderInline(row[ci] ?? "", `${key2}-r${ri}c${ci}`))))))))
      );
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      const key2 = `bq-${blocks.length}`;
      blocks.push(/* @__PURE__ */ import_react2.default.createElement("blockquote", { key: key2 }, renderInline(quoteLines.join(" "), key2)));
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, ""));
        i++;
      }
      const key2 = `ul-${blocks.length}`;
      blocks.push(
        /* @__PURE__ */ import_react2.default.createElement("ul", { key: key2 }, items.map((item, li) => /* @__PURE__ */ import_react2.default.createElement("li", { key: li }, renderInline(item, `${key2}-${li}`))))
      );
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      const key2 = `ol-${blocks.length}`;
      blocks.push(
        /* @__PURE__ */ import_react2.default.createElement("ol", { key: key2 }, items.map((item, li) => /* @__PURE__ */ import_react2.default.createElement("li", { key: li }, renderInline(item, `${key2}-${li}`))))
      );
      continue;
    }
    const paraLines = [];
    while (i < lines.length && lines[i].trim() && !/^```/.test(lines[i].trim()) && !/^(#{1,6})\s+/.test(lines[i].trim()) && !/^\s*>\s?/.test(lines[i]) && !/^\s*[-*+]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]) && !/^(?:-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i].trim())) {
      paraLines.push(lines[i].trim());
      i++;
    }
    const key = `p-${blocks.length}`;
    blocks.push(/* @__PURE__ */ import_react2.default.createElement("p", { key }, renderInline(paraLines.join(" "), key)));
  }
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "uc-md-prose" }, blocks);
}

// src/client/ui.jsx
var import_react3 = __toESM(require("react"), 1);
function MdButton({ variant = "tonal", size = "md", type = "button", icon = null, children, className = "", buttonRef, ...props }) {
  const classes = ["uc-btn", `uc-btn--${variant}`, size === "sm" ? "uc-btn--sm" : "", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ import_react3.default.createElement("button", { ref: buttonRef, type, className: classes, ...props }, icon, children);
}
function MdIconButton({ variant = "standard", type = "button", label, children, className = "", buttonRef, ...props }) {
  const classes = ["uc-icon-btn", variant !== "standard" ? `uc-icon-btn--${variant}` : "", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ import_react3.default.createElement("button", { ref: buttonRef, type, className: classes, "aria-label": label, title: props.title ?? label, ...props }, children);
}
function MdSegmentedButton({ options, value, onChange, ariaLabel }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-segmented", role: "group", "aria-label": ariaLabel }, options.map((opt) => {
    const active = opt.value === value;
    return /* @__PURE__ */ import_react3.default.createElement("button", { key: opt.value, type: "button", className: "uc-segmented-btn", "aria-pressed": active, onClick: () => onChange(opt.value) }, active ? /* @__PURE__ */ import_react3.default.createElement(CheckIcon, { size: 15 }) : opt.icon ?? null, /* @__PURE__ */ import_react3.default.createElement("span", null, opt.label));
  }));
}
function MdChip({ selected = false, onClick, children, className = "", ...props }) {
  return /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: `uc-chip ${selected ? "uc-chip--selected" : ""} ${className}`.trim(), "aria-pressed": selected, onClick, ...props }, selected ? /* @__PURE__ */ import_react3.default.createElement(CheckIcon, { size: 14 }) : null, children);
}
function MdBadge({ tone = "neutral", children, className = "" }) {
  return /* @__PURE__ */ import_react3.default.createElement("span", { className: `uc-badge uc-badge--${tone} ${className}`.trim() }, children);
}
function MdStatusBanner({ tone = "info", icon = null, action = null, children }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: `uc-banner uc-banner--${tone}`, role: tone === "error" ? "alert" : "status" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-banner-body" }, icon ?? /* @__PURE__ */ import_react3.default.createElement(InfoIcon, { size: 16 }), /* @__PURE__ */ import_react3.default.createElement("span", null, children)), action);
}
function SafeLink({ href, children, className = "uc-link", showIcon = true, onClick, ...props }) {
  const safe = safeExternalUrl(href);
  if (!safe) return /* @__PURE__ */ import_react3.default.createElement("span", { className, ...props }, children);
  return /* @__PURE__ */ import_react3.default.createElement("a", { href: safe, target: "_blank", rel: "noopener noreferrer", className, onClick, ...props }, children, showIcon ? /* @__PURE__ */ import_react3.default.createElement(ExternalLinkIcon, { size: 13 }) : null);
}
function MdDialog({ open, onClose, title, subtitle = null, headerExtra = null, footer = null, size = "md", closedBy = "any", children }) {
  const dialogRef = (0, import_react3.useRef)(null);
  const titleId = (0, import_react3.useId)();
  (0, import_react3.useEffect)(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) {
        if (typeof el.showModal === "function") el.showModal();
        else el.setAttribute("open", "");
      }
    } else if (el.open) {
      if (typeof el.close === "function") el.close();
      else el.removeAttribute("open");
    }
  }, [open]);
  if (!open) return null;
  return /* @__PURE__ */ import_react3.default.createElement(
    "dialog",
    {
      ref: dialogRef,
      className: `uc-dialog uc-dialog--${size}`,
      "aria-labelledby": titleId,
      onCancel: (e) => {
        if (closedBy === "none") e.preventDefault();
        else {
          e.preventDefault();
          onClose?.();
        }
      },
      onClick: (e) => {
        if (closedBy === "any" && e.target === dialogRef.current) onClose?.();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-dialog-header" }, /* @__PURE__ */ import_react3.default.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ import_react3.default.createElement("h2", { id: titleId, className: "uc-dialog-title" }, title), subtitle ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-dialog-subtitle" }, subtitle) : null), /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, headerExtra, /* @__PURE__ */ import_react3.default.createElement(MdIconButton, { label: "\u5173\u95ED\u5BF9\u8BDD\u6846", disabled: closedBy === "none", onClick: onClose }, /* @__PURE__ */ import_react3.default.createElement(CloseIcon, { size: 18 })))),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-dialog-body" }, children),
    footer ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "uc-dialog-footer" }, footer) : null
  );
}

// src/client/NotifAiDetailDialog.jsx
var CONTENT_TYPE_LABELS = Object.freeze({
  notice: "\u901A\u77E5\u516C\u544A",
  news: "\u65B0\u95FB",
  public_notice: "\u516C\u793A",
  other: "\u5176\u4ED6"
});
function NotifAiDetailDialog({
  open,
  notice,
  onClose,
  onBookmarkToggle,
  onOpenTodo,
  bookmarkBusy = false
}) {
  const [detail, setDetail] = (0, import_react4.useState)(null);
  const [loading, setLoading] = (0, import_react4.useState)(false);
  const [upstreamError, setUpstreamError] = (0, import_react4.useState)("");
  const [reloadNonce, setReloadNonce] = (0, import_react4.useState)(0);
  const loadedIdRef = (0, import_react4.useRef)(null);
  const noticeId = notice?.id ?? null;
  (0, import_react4.useEffect)(() => {
    if (!open || !notice) {
      setDetail(null);
      setLoading(false);
      setUpstreamError("");
      setReloadNonce(0);
      loadedIdRef.current = null;
      return;
    }
    if (loadedIdRef.current && loadedIdRef.current !== notice.id) {
      loadedIdRef.current = null;
      setReloadNonce(0);
    }
    setDetail((prev) => prev?.id === notice.id ? {
      ...prev,
      ...notice,
      contentLoaded: Boolean(prev.contentLoaded || notice.contentLoaded),
      cleanContent: notice.cleanContent ?? prev.cleanContent
    } : notice);
  }, [open, notice]);
  (0, import_react4.useEffect)(() => {
    if (!open || !noticeId) return void 0;
    setUpstreamError("");
    if (notice?.upstreamMissing && !notice.contentLoaded || reloadNonce === 0 && (typeof notice?.cleanContent === "string" || loadedIdRef.current === noticeId)) {
      setLoading(false);
      return void 0;
    }
    const controller = new AbortController();
    setLoading(true);
    notifaiApi("notifai-detail", { id: noticeId, ...reloadNonce > 0 ? { refresh: true } : {} }, controller.signal).then((res) => {
      if (controller.signal.aborted) return;
      if (res?.item) {
        if (res.item.contentLoaded) loadedIdRef.current = noticeId;
        setDetail(res.item);
      }
      if (res?.upstreamError) setUpstreamError(res.upstreamError);
    }).catch((err) => {
      if (controller.signal.aborted) return;
      setUpstreamError(err.message);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [open, noticeId, notice?.contentLoaded, notice?.upstreamMissing, reloadNonce]);
  const item = detail?.id === noticeId ? detail : notice;
  const officialHref = safeExternalUrl(item?.originUrl);
  return /* @__PURE__ */ import_react4.default.createElement(
    MdDialog,
    {
      open,
      onClose,
      size: "lg",
      title: item?.title ?? "\u901A\u77E5\u8BE6\u60C5",
      footer: /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, officialHref ? /* @__PURE__ */ import_react4.default.createElement(SafeLink, { href: officialHref, className: "uc-btn uc-btn--outlined uc-btn--sm" }, "\u67E5\u770B\u5B98\u7F51\u539F\u6587") : null, item ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(
        MdButton,
        {
          variant: item.bookmarked ? "filled" : "tonal",
          size: "sm",
          disabled: bookmarkBusy,
          icon: /* @__PURE__ */ import_react4.default.createElement(BookmarkIcon, { size: 15, filled: Boolean(item.bookmarked) }),
          onClick: () => onBookmarkToggle?.(item)
        },
        item.bookmarked ? "\u5DF2\u6536\u85CF" : "\u6536\u85CF"
      ), /* @__PURE__ */ import_react4.default.createElement(
        MdButton,
        {
          variant: item.todoItemId ? "outlined" : "tonal",
          size: "sm",
          icon: /* @__PURE__ */ import_react4.default.createElement(TaskCheckIcon, { size: 15 }),
          onClick: () => onOpenTodo?.(item)
        },
        item.todoItemId ? "\u5DF2\u52A0\u5F85\u529E" : "\u52A0\u5165\u5F85\u529E"
      )) : null, /* @__PURE__ */ import_react4.default.createElement(MdButton, { variant: "tonal", size: "sm", onClick: onClose }, "\u5173\u95ED"))
    },
    item ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-chip-row" }, /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: "primary" }, item.source), item.sourceGroup ? /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: "neutral" }, item.sourceGroup) : null, item.contentType ? /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: "neutral" }, CONTENT_TYPE_LABELS[item.contentType] ?? item.contentType) : null, item.targetAudience ? /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: "secondary" }, "\u9762\u5411\uFF1A", item.targetAudience) : null, item.publishDate ? /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: "neutral" }, "\u53D1\u5E03\u65E5\u671F\uFF1A", item.publishDate) : null, item.deadline ? /* @__PURE__ */ import_react4.default.createElement(MdBadge, { tone: item.expired ? "neutral" : "warning" }, item.expired ? `\u5DF2\u622A\u6B62\uFF08${item.deadline} \u65E5\u5386\u65E5\uFF09` : `\u622A\u6B62\u65E5\u671F\uFF1A${item.deadline}\uFF08\u65E5\u5386\u65E5\uFF09`) : null), item.aiSummary ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-surface-card", style: { padding: "12px 14px" } }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-field-label", style: { marginBottom: 4 } }, "AI \u6458\u8981\uFF08\u672C\u673A\u5C55\u793A\uFF09"), /* @__PURE__ */ import_react4.default.createElement("p", { style: { margin: 0 } }, item.aiSummary)) : null, item.upstreamMissing && !item.contentLoaded ? /* @__PURE__ */ import_react4.default.createElement(MdStatusBanner, { tone: "warning" }, "\u539F\u901A\u77E5\u5DF2\u4ECE\u4E0A\u6E38\u4E0B\u7EBF\uFF0C\u672C\u673A\u672A\u7F13\u5B58\u6B63\u6587\u3002") : null, item.upstreamMissing && item.contentLoaded ? /* @__PURE__ */ import_react4.default.createElement(MdStatusBanner, { tone: "info" }, "\u539F\u901A\u77E5\u5DF2\u4ECE\u4E0A\u6E38\u4E0B\u7EBF\uFF0C\u5F53\u524D\u5C55\u793A\u672C\u673A\u7F13\u5B58\u5FEB\u7167\u3002") : null, upstreamError ? /* @__PURE__ */ import_react4.default.createElement(
      MdStatusBanner,
      {
        tone: "warning",
        action: /* @__PURE__ */ import_react4.default.createElement(
          MdButton,
          {
            variant: "text",
            size: "sm",
            icon: /* @__PURE__ */ import_react4.default.createElement(RefreshIcon, { size: 14 }),
            onClick: () => setReloadNonce((n) => n + 1)
          },
          "\u91CD\u8BD5"
        )
      },
      "\u6B63\u6587\u52A0\u8F7D\u53D7\u9650\uFF1A",
      upstreamError
    ) : null, loading ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-tool-progress", "aria-label": "\u6B63\u5728\u52A0\u8F7D\u6B63\u6587" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-tool-progress-bar" })) : null, item.contentLoaded && typeof item.cleanContent === "string" ? item.cleanContent ? /* @__PURE__ */ import_react4.default.createElement(SafeMarkdown, { content: item.cleanContent }) : /* @__PURE__ */ import_react4.default.createElement("p", { className: "uc-muted", style: { margin: 0 } }, "\u8BE5\u901A\u77E5\u6682\u65E0\u989D\u5916\u6B63\u6587\u5185\u5BB9\u3002") : null, item.attachments?.length ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "uc-surface-card uc-surface-card--outlined", style: { padding: "12px 14px", display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ import_react4.default.createElement("strong", { style: { fontSize: "var(--md-sys-typescale-title-small-size)" } }, "\u9644\u4EF6\u94FE\u63A5\uFF08", item.attachments.length, "\uFF09"), item.attachments.map((att, idx) => /* @__PURE__ */ import_react4.default.createElement(SafeLink, { key: `${att.url}-${idx}`, href: att.url, className: "uc-link" }, /* @__PURE__ */ import_react4.default.createElement(DownloadIcon, { size: 14 }), /* @__PURE__ */ import_react4.default.createElement("span", null, att.name || "\u4E0B\u8F7D\u9644\u4EF6")))) : null) : null
  );
}

// src/client/NotifAiView.jsx
var VIEW_OPTIONS = [
  { value: "all", label: "\u5168\u90E8\u901A\u77E5" },
  { value: "deadlines", label: "\u8FD1\u671F\u622A\u6B62" },
  { value: "saved", label: "\u6211\u7684\u6536\u85CF" }
];
var SORT_OPTIONS = [
  { value: "recommended", label: "\u4E3A\u4F60\u63A8\u8350" },
  { value: "time", label: "\u6309\u53D1\u5E03\u65F6\u95F4" },
  { value: "deadline", label: "\u6309\u622A\u6B62\u65E5\u671F" }
];
var DEADLINE_WINDOWS = [7, 30, 90];
var CONTENT_TYPE_OPTIONS = [
  { value: "", label: "\u5168\u90E8\u6587\u4F53" },
  { value: "notice", label: "\u901A\u77E5\u516C\u544A" },
  { value: "news", label: "\u65B0\u95FB" },
  { value: "public_notice", label: "\u516C\u793A" },
  { value: "other", label: "\u5176\u4ED6" }
];
var CONTENT_TYPE_LABELS2 = Object.freeze({
  notice: "\u901A\u77E5\u516C\u544A",
  news: "\u65B0\u95FB",
  public_notice: "\u516C\u793A",
  other: "\u5176\u4ED6"
});
var SOURCE_GROUP_ORDER = ["\u6821\u7EA7\u90E8\u95E8", "\u4E8C\u7EA7\u5B66\u9662", "\u5176\u4ED6"];
function deadlineBadgeText(deadline, expired) {
  if (!deadline) return null;
  if (expired) return `\u5DF2\u622A\u6B62 \xB7 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
  const todayIso = shIsoDate(Date.now());
  const todayMs = Date.parse(`${todayIso}T00:00:00Z`);
  const dlMs = Date.parse(`${deadline}T00:00:00Z`);
  if (!Number.isFinite(todayMs) || !Number.isFinite(dlMs)) return `\u622A\u6B62 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
  const days = Math.round((dlMs - todayMs) / DAY_MS);
  if (days === 0) return `\u4ECA\u65E5\u622A\u6B62 \xB7 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
  if (days === 1) return `\u660E\u5929\u622A\u6B62 \xB7 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
  if (days > 1) return `\u5269 ${days} \u5929 \xB7 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
  return `\u5DF2\u622A\u6B62 \xB7 ${deadline}\uFF08\u65E5\u5386\u65E5\uFF09`;
}
function formatSyncTime(ms) {
  if (!Number.isFinite(ms)) return "\u5C1A\u672A\u540C\u6B65";
  return `${shIsoDate(ms)} ${shClock(ms)}`;
}
function SearchableSourcePicker({ sources, value, onChange }) {
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [filterText, setFilterText] = (0, import_react5.useState)("");
  const wrapRef = (0, import_react5.useRef)(null);
  (0, import_react5.useEffect)(() => {
    if (!open) return void 0;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  const selectedSource = (0, import_react5.useMemo)(
    () => (sources ?? []).find((s) => s.id === value) ?? null,
    [sources, value]
  );
  const grouped = (0, import_react5.useMemo)(() => {
    const q = filterText.trim().toLowerCase();
    const filtered = (sources ?? []).filter((s) => {
      if (!q) return true;
      return s.name?.toLowerCase().includes(q) || s.id?.toLowerCase().includes(q) || s.group?.toLowerCase().includes(q);
    });
    const map = /* @__PURE__ */ new Map();
    for (const grp of SOURCE_GROUP_ORDER) map.set(grp, []);
    for (const item of filtered) {
      const grp = SOURCE_GROUP_ORDER.includes(item.group) ? item.group : "\u5176\u4ED6";
      map.get(grp).push(item);
    }
    return SOURCE_GROUP_ORDER.map((grp) => ({ group: grp, items: map.get(grp) })).filter((entry) => entry.items.length > 0);
  }, [sources, filterText]);
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-source-picker", ref: wrapRef }, /* @__PURE__ */ import_react5.default.createElement(
    MdButton,
    {
      variant: value ? "filled" : "outlined",
      size: "sm",
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      onClick: () => setOpen((v) => !v)
    },
    /* @__PURE__ */ import_react5.default.createElement("span", null, selectedSource ? `\u6765\u6E90\uFF1A${selectedSource.name}` : "\u5168\u90E8\u6765\u6E90"),
    /* @__PURE__ */ import_react5.default.createElement(ChevronDownIcon, { size: 14 })
  ), open ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-source-popover", role: "dialog", "aria-label": "\u7B5B\u9009\u6765\u6E90" }, /* @__PURE__ */ import_react5.default.createElement(
    "input",
    {
      type: "search",
      className: "uc-input",
      placeholder: "\u5FEB\u6377\u641C\u7D22\u6765\u6E90\u540D\u79F0\u2026",
      value: filterText,
      onChange: (e) => setFilterText(e.target.value),
      autoFocus: true
    }
  ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-source-popover-list", role: "listbox", "aria-label": "\u6765\u6E90\u5217\u8868" }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": !value,
      className: "uc-source-option",
      onClick: () => {
        onChange("");
        setOpen(false);
      }
    },
    /* @__PURE__ */ import_react5.default.createElement("span", null, "\u5168\u90E8\u6765\u6E90")
  ), grouped.length ? grouped.map((sec) => /* @__PURE__ */ import_react5.default.createElement("div", { key: sec.group }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-source-group-label" }, sec.group), sec.items.map((src) => /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      key: src.id,
      type: "button",
      role: "option",
      "aria-selected": value === src.id,
      className: "uc-source-option",
      onClick: () => {
        onChange(src.id);
        setOpen(false);
      }
    },
    /* @__PURE__ */ import_react5.default.createElement("span", null, src.name),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-muted uc-tabular" }, src.count)
  )))) : /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-muted", style: { padding: "12px 8px", textAlign: "center" } }, "\u672A\u627E\u5230\u5339\u914D\u6765\u6E90"))) : null);
}
function NotifAiTodoDialog({ draft, onClose, onSubmitted }) {
  const [title, setTitle] = (0, import_react5.useState)("");
  const [date, setDate] = (0, import_react5.useState)("");
  const [startTime, setStartTime] = (0, import_react5.useState)("");
  const [endTime, setEndTime] = (0, import_react5.useState)("");
  const [notes, setNotes] = (0, import_react5.useState)("");
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [errorMsg, setErrorMsg] = (0, import_react5.useState)("");
  (0, import_react5.useEffect)(() => {
    if (!draft) return;
    setTitle(draft.title ?? "");
    setDate(draft.deadline ?? "");
    setStartTime("");
    setEndTime("");
    setNotes([
      `\u6765\u6E90\uFF1A${draft.source}\uFF08NotifAI\uFF09`,
      draft.aiSummary && `\u6458\u8981\uFF1A${draft.aiSummary}`,
      draft.originUrl && `\u5B98\u7F51\u539F\u6587\uFF1A${draft.originUrl}`
    ].filter(Boolean).join("\n"));
    setErrorMsg("");
  }, [draft]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!draft) return;
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setErrorMsg("\u8BF7\u8F93\u5165\u5F85\u529E\u6807\u9898");
      return;
    }
    if ((startTime || endTime) && !date) {
      setErrorMsg("\u586B\u5199\u8D77\u6B62\u65F6\u95F4\u524D\u8BF7\u5148\u9009\u62E9\u65E5\u671F");
      return;
    }
    if (startTime && endTime && endTime <= startTime) {
      setErrorMsg("\u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4");
      return;
    }
    setBusy(true);
    setErrorMsg("");
    try {
      const res = await notifaiApi("notifai-to-todo", {
        id: draft.id,
        title: trimmedTitle,
        date: date || null,
        startTime: startTime || null,
        endTime: endTime || null,
        notes: notes.trim()
      });
      onSubmitted?.(draft.id, res);
      onClose?.();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ import_react5.default.createElement(
    MdDialog,
    {
      open: Boolean(draft),
      onClose: () => {
        if (!busy) onClose?.();
      },
      closedBy: busy ? "none" : "any",
      title: "\u52A0\u5165\u672C\u5730\u5F85\u529E",
      footer: /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(MdButton, { variant: "text", disabled: busy, onClick: onClose }, "\u53D6\u6D88"), /* @__PURE__ */ import_react5.default.createElement(MdButton, { variant: "filled", disabled: busy, onClick: handleSubmit }, busy ? "\u4FDD\u5B58\u4E2D\u2026" : "\u786E\u8BA4\u52A0\u5165\u5F85\u529E"))
    },
    /* @__PURE__ */ import_react5.default.createElement("form", { onSubmit: handleSubmit, className: "uc-account-fields" }, errorMsg ? /* @__PURE__ */ import_react5.default.createElement(MdStatusBanner, { tone: "error" }, errorMsg) : null, /* @__PURE__ */ import_react5.default.createElement("label", { className: "uc-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u5F85\u529E\u6807\u9898"), /* @__PURE__ */ import_react5.default.createElement(
      "input",
      {
        className: "uc-input",
        value: title,
        maxLength: 200,
        disabled: busy,
        onChange: (e) => setTitle(e.target.value),
        required: true
      }
    )), /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-identity-grid" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "uc-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u622A\u6B62\u65E5\u671F\uFF08\u5168\u5929\uFF0C\u53EF\u7559\u7A7A\uFF09"), /* @__PURE__ */ import_react5.default.createElement(
      "input",
      {
        type: "date",
        className: "uc-input",
        value: date,
        disabled: busy,
        onChange: (e) => setDate(e.target.value)
      }
    )), /* @__PURE__ */ import_react5.default.createElement("label", { className: "uc-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u5F00\u59CB\u65F6\u95F4\uFF08\u53EF\u9009\uFF09"), /* @__PURE__ */ import_react5.default.createElement(
      "input",
      {
        type: "time",
        className: "uc-input",
        value: startTime,
        disabled: busy,
        onChange: (e) => setStartTime(e.target.value)
      }
    )), /* @__PURE__ */ import_react5.default.createElement("label", { className: "uc-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u7ED3\u675F\u65F6\u95F4\uFF08\u53EF\u9009\uFF09"), /* @__PURE__ */ import_react5.default.createElement(
      "input",
      {
        type: "time",
        className: "uc-input",
        value: endTime,
        disabled: busy,
        onChange: (e) => setEndTime(e.target.value)
      }
    ))), /* @__PURE__ */ import_react5.default.createElement("label", { className: "uc-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u5907\u6CE8"), /* @__PURE__ */ import_react5.default.createElement(
      "textarea",
      {
        className: "uc-textarea",
        value: notes,
        maxLength: 2e3,
        disabled: busy,
        onChange: (e) => setNotes(e.target.value)
      }
    )))
  );
}
var NO_INTERESTS = [];
function NotifAiView({ active, accountVersion = 0, onShowSnackbar, onOpenProfileDialog, campus, localInterests = NO_INTERESTS }) {
  const effectiveInterests = campus?.interests ?? localInterests;
  const openProfile = onOpenProfileDialog ?? campus?.openProfileDialog;
  const [view, setView] = (0, import_react5.useState)("all");
  const [sort, setSort] = (0, import_react5.useState)("recommended");
  const [deadlineDays, setDeadlineDays] = (0, import_react5.useState)(30);
  const [source, setSource] = (0, import_react5.useState)("");
  const [category, setCategory] = (0, import_react5.useState)("");
  const [contentType, setContentType] = (0, import_react5.useState)("");
  const [keywordInput, setKeywordInput] = (0, import_react5.useState)("");
  const [keyword, setKeyword] = (0, import_react5.useState)("");
  const [page, setPage] = (0, import_react5.useState)(1);
  const [listData, setListData] = (0, import_react5.useState)(null);
  const [loading, setLoading] = (0, import_react5.useState)(true);
  const [syncing, setSyncing] = (0, import_react5.useState)(false);
  const [errorMsg, setErrorMsg] = (0, import_react5.useState)("");
  const [detailNotice, setDetailNotice] = (0, import_react5.useState)(null);
  const [todoDraft, setTodoDraft] = (0, import_react5.useState)(null);
  const [dismissedIds, setDismissedIds] = (0, import_react5.useState)(() => /* @__PURE__ */ new Set());
  const [pendingBookmarks, setPendingBookmarks] = (0, import_react5.useState)(() => /* @__PURE__ */ new Set());
  const [pendingLikes, setPendingLikes] = (0, import_react5.useState)(() => /* @__PURE__ */ new Set());
  const bookmarkLockRef = (0, import_react5.useRef)(/* @__PURE__ */ new Set());
  const likeLockRef = (0, import_react5.useRef)(/* @__PURE__ */ new Set());
  const dislikeTimersRef = (0, import_react5.useRef)(/* @__PURE__ */ new Map());
  const listSeqRef = (0, import_react5.useRef)(0);
  const listCtrlRef = (0, import_react5.useRef)(null);
  const syncCtrlRef = (0, import_react5.useRef)(null);
  const pendingSearchRecordRef = (0, import_react5.useRef)(false);
  const [searchNonce, setSearchNonce] = (0, import_react5.useState)(0);
  const buildQuery = (0, import_react5.useCallback)((overrides = {}) => {
    const query = {
      view: overrides.view ?? view,
      sort: overrides.sort ?? sort,
      source: (overrides.source ?? source) || void 0,
      category: (overrides.category ?? category) || void 0,
      keyword: (overrides.keyword ?? keyword) || void 0,
      interests: overrides.interests ?? effectiveInterests,
      page: overrides.page ?? page,
      pageSize: 20,
      recordSearch: overrides.recordSearch ?? false
    };
    const ct = overrides.contentType ?? contentType;
    if (ct) query.contentType = ct;
    if (query.view === "deadlines") {
      query.deadlineDays = overrides.deadlineDays ?? deadlineDays;
    }
    return query;
  }, [view, sort, source, category, contentType, keyword, effectiveInterests, page, deadlineDays]);
  const loadList = (0, import_react5.useCallback)(async (overrides = {}) => {
    const seq = ++listSeqRef.current;
    listCtrlRef.current?.abort();
    const controller = new AbortController();
    listCtrlRef.current = controller;
    const recordSearch = overrides.recordSearch ?? pendingSearchRecordRef.current;
    pendingSearchRecordRef.current = false;
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await notifaiApi("notifai-list", buildQuery({ ...overrides, recordSearch }), controller.signal);
      if (controller.signal.aborted || seq !== listSeqRef.current) return;
      setListData(data);
      if (Number.isInteger(data?.page) && data.page >= 1 && data.page !== (overrides.page ?? page)) {
        setPage(data.page);
      }
    } catch (err) {
      if (controller.signal.aborted || seq !== listSeqRef.current) return;
      setErrorMsg(err.message);
    } finally {
      if (!controller.signal.aborted && seq === listSeqRef.current) setLoading(false);
    }
  }, [buildQuery, page]);
  const latestList = (0, import_react5.useRef)(loadList);
  (0, import_react5.useEffect)(() => {
    latestList.current = loadList;
  }, [loadList]);
  const runSync = (0, import_react5.useCallback)(async (force = false) => {
    syncCtrlRef.current?.abort();
    const controller = new AbortController();
    syncCtrlRef.current = controller;
    setSyncing(true);
    try {
      const res = await notifaiApi("notifai-sync", { force }, controller.signal);
      if (controller.signal.aborted) return;
      await latestList.current({ recordSearch: false });
      if (controller.signal.aborted) return;
      if (force) {
        onShowSnackbar?.({
          message: res?.sync?.state === "degraded" ? "NotifAI \u540C\u6B65\u672A\u5B8C\u5168\u6210\u529F\uFF0C\u5DF2\u4FDD\u7559\u672C\u673A\u7F13\u5B58" : `\u540C\u6B65\u5B8C\u6210\uFF08\u65B0\u589E ${res?.syncedNew ?? 0} \u6761\uFF09`
        });
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      if (force) onShowSnackbar?.({ message: `\u540C\u6B65\u5931\u8D25\uFF1A${err.message}` });
    } finally {
      if (!controller.signal.aborted) setSyncing(false);
    }
  }, [onShowSnackbar]);
  (0, import_react5.useEffect)(() => () => {
    listCtrlRef.current?.abort();
    syncCtrlRef.current?.abort();
    for (const t of dislikeTimersRef.current.values()) clearTimeout(t);
    dislikeTimersRef.current.clear();
  }, []);
  (0, import_react5.useEffect)(() => {
    void loadList();
  }, [loadList, accountVersion, searchNonce]);
  (0, import_react5.useEffect)(() => {
    void runSync(false);
  }, [accountVersion]);
  (0, import_react5.useEffect)(() => {
    const sub = campus?.subscribeAgendaRefresh;
    if (typeof sub !== "function") return void 0;
    return sub(() => {
      void loadList({ recordSearch: false });
    });
  }, [campus?.subscribeAgendaRefresh, loadList]);
  const handleViewChange = (nextView) => {
    setView(nextView);
    setPage(1);
    if (nextView === "deadlines" && sort !== "deadline") setSort("deadline");
    else if (nextView === "all" && sort === "deadline") setSort("recommended");
  };
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleaned = keywordInput.trim();
    pendingSearchRecordRef.current = Boolean(cleaned);
    setKeyword(cleaned);
    setPage(1);
    if (cleaned === keyword && page === 1) {
      setSearchNonce((n) => n + 1);
    }
  };
  const handleClearSearch = () => {
    setKeywordInput("");
    if (keyword) {
      setKeyword("");
      setPage(1);
    }
  };
  const handleOpenDetail = (item) => {
    if (!item?.id) return;
    notifaiApi("notifai-feedback", { action: "open", id: item.id }).catch(() => {
    });
    setDetailNotice(item);
  };
  const handleBookmarkToggle = async (item) => {
    if (!item?.id || bookmarkLockRef.current.has(item.id)) return;
    bookmarkLockRef.current.add(item.id);
    setPendingBookmarks(new Set(bookmarkLockRef.current));
    const action = item.bookmarked ? "remove" : "save";
    try {
      const res = await notifaiApi("notifai-bookmark", { id: item.id, action });
      const nextBookmarked = Boolean(res?.bookmarked);
      setListData((prev) => {
        if (!prev) return prev;
        const nextItems = view === "saved" && !nextBookmarked ? prev.items.filter((row) => row.id !== item.id) : prev.items.map((row) => row.id === item.id ? {
          ...row,
          bookmarked: nextBookmarked,
          upstreamMissing: res?.item?.upstreamMissing ?? row.upstreamMissing
        } : row);
        return {
          ...prev,
          items: nextItems,
          total: view === "saved" && !nextBookmarked ? Math.max(0, prev.total - 1) : prev.total,
          sync: prev.sync ? { ...prev.sync, bookmarkedCount: res?.bookmarkedCount ?? prev.sync.bookmarkedCount } : prev.sync
        };
      });
      setDetailNotice((prev) => prev?.id === item.id ? { ...prev, bookmarked: nextBookmarked } : prev);
      if (view === "saved" && !nextBookmarked) void latestList.current({ recordSearch: false });
      onShowSnackbar?.({ message: nextBookmarked ? "\u5DF2\u52A0\u5165\u300C\u6211\u7684\u6536\u85CF\u300D" : "\u5DF2\u53D6\u6D88\u6536\u85CF" });
    } catch (err) {
      onShowSnackbar?.({ message: `\u64CD\u4F5C\u5931\u8D25\uFF1A${err.message}` });
    } finally {
      bookmarkLockRef.current.delete(item.id);
      setPendingBookmarks(new Set(bookmarkLockRef.current));
    }
  };
  const handleLike = async (item) => {
    if (!item?.id || likeLockRef.current.has(item.id)) return;
    likeLockRef.current.add(item.id);
    setPendingLikes(new Set(likeLockRef.current));
    try {
      await notifaiApi("notifai-feedback", { action: "like", id: item.id });
      onShowSnackbar?.({ message: "\u5DF2\u8BB0\u5F55\u6B63\u53CD\u9988\uFF0C\u540E\u7EED\u4E3A\u4F60\u4F18\u5148\u63A8\u8350\u540C\u7C7B\u901A\u77E5" });
    } catch (err) {
      onShowSnackbar?.({ message: `\u53CD\u9988\u5931\u8D25\uFF1A${err.message}` });
    } finally {
      likeLockRef.current.delete(item.id);
      setPendingLikes(new Set(likeLockRef.current));
    }
  };
  const handleDislike = (item) => {
    if (!item?.id) return;
    const prevTimer = dislikeTimersRef.current.get(item.id);
    if (prevTimer) clearTimeout(prevTimer);
    setDismissedIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      return next;
    });
    const timer = setTimeout(() => {
      dislikeTimersRef.current.delete(item.id);
      notifaiApi("notifai-feedback", { action: "dislike", id: item.id }).catch(() => {
      });
    }, SNACKBAR_DURATION_MS);
    dislikeTimersRef.current.set(item.id, timer);
    onShowSnackbar?.({
      message: "\u5DF2\u51CF\u5C11\u6B64\u7C7B\u901A\u77E5\u63A8\u8350",
      actionLabel: "\u64A4\u9500",
      onAction: () => {
        const pending = dislikeTimersRef.current.get(item.id);
        if (pending) {
          clearTimeout(pending);
          dislikeTimersRef.current.delete(item.id);
        }
        setDismissedIds((prev) => {
          const next = new Set(prev);
          next.delete(item.id);
          return next;
        });
      }
    });
  };
  const handleTodoSubmitted = (noticeId, res) => {
    const todoId = res?.todoItem?.id ?? "created";
    setListData((prev) => prev ? {
      ...prev,
      items: prev.items.map((row) => row.id === noticeId ? { ...row, todoItemId: todoId } : row)
    } : prev);
    setDetailNotice((prev) => prev?.id === noticeId ? { ...prev, todoItemId: todoId } : prev);
    campus?.triggerAgendaRefresh?.();
    onShowSnackbar?.({ message: res?.status === "exists" ? "\u8BE5\u901A\u77E5\u5DF2\u5728\u672C\u5730\u5F85\u529E\u4E2D" : "\u5DF2\u52A0\u5165\u672C\u5730\u5F85\u529E" });
  };
  const sync = listData?.sync;
  const visibleItems = (0, import_react5.useMemo)(
    () => (listData?.items ?? []).filter((item) => !dismissedIds.has(item.id)),
    [listData, dismissedIds]
  );
  const total = listData?.total ?? 0;
  const totalPages = listData?.totalPages ?? 0;
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-page-container", "aria-hidden": !active || void 0 }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-toolbar" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-chip-row" }, /* @__PURE__ */ import_react5.default.createElement(MdSegmentedButton, { options: VIEW_OPTIONS, value: view, onChange: handleViewChange, ariaLabel: "NotifAI \u89C6\u56FE" }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-chip-row", role: "group", "aria-label": "\u6392\u5E8F\u65B9\u5F0F" }, SORT_OPTIONS.map((opt) => /* @__PURE__ */ import_react5.default.createElement(
    MdChip,
    {
      key: opt.value,
      selected: sort === opt.value,
      onClick: () => {
        setSort(opt.value);
        setPage(1);
      }
    },
    opt.label
  )))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-chip-row" }, openProfile ? /* @__PURE__ */ import_react5.default.createElement(MdButton, { variant: "outlined", size: "sm", icon: /* @__PURE__ */ import_react5.default.createElement(TuneIcon, { size: 16 }), onClick: openProfile }, "\u5174\u8DA3\u753B\u50CF") : null, /* @__PURE__ */ import_react5.default.createElement(
    MdButton,
    {
      variant: "tonal",
      size: "sm",
      disabled: syncing,
      icon: /* @__PURE__ */ import_react5.default.createElement(RefreshIcon, { size: 16, className: syncing ? "uc-icon-spin" : "" }),
      onClick: () => void runSync(true)
    },
    syncing ? "\u540C\u6B65\u4E2D\u2026" : "\u5237\u65B0"
  ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-notifai-status-bar" }, /* @__PURE__ */ import_react5.default.createElement("span", null, "\u6570\u636E\u6E90\uFF1ANotifAI\uFF08\u72EC\u7ACB\u9879\u76EE\uFF09"), /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-tabular" }, sync ? `\u5DF2\u7F13\u5B58 ${sync.cachedCount} \u6761 \xB7 \u6536\u85CF ${sync.bookmarkedCount} \u6761 \xB7 \u4E0A\u6B21\u540C\u6B65 ${formatSyncTime(sync.lastSyncAt)}` : "\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u7F13\u5B58\u2026")), (sync?.state === "degraded" || sync?.state === "error") && sync.cachedCount > 0 ? /* @__PURE__ */ import_react5.default.createElement(MdStatusBanner, { tone: "warning" }, "\u4E0A\u6E38\u6682\u65F6\u5F02\u5E38\uFF0C\u6682\u7528\u672C\u673A\u7F13\u5B58", sync.upstreamError ? `\uFF08${sync.upstreamError}\uFF09` : "") : null, (sync?.state === "degraded" || sync?.state === "error") && sync.cachedCount === 0 ? /* @__PURE__ */ import_react5.default.createElement(
    MdStatusBanner,
    {
      tone: "error",
      action: /* @__PURE__ */ import_react5.default.createElement(MdButton, { variant: "text", size: "sm", disabled: syncing, onClick: () => void runSync(true) }, "\u91CD\u8BD5")
    },
    "\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5 NotifAI\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5",
    sync.upstreamError ? `\uFF08${sync.upstreamError}\uFF09` : ""
  ) : null, errorMsg ? /* @__PURE__ */ import_react5.default.createElement(MdStatusBanner, { tone: "error" }, errorMsg) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-filters" }, /* @__PURE__ */ import_react5.default.createElement("form", { onSubmit: handleSearchSubmit, className: "uc-search-bar", style: { minWidth: 260 } }, /* @__PURE__ */ import_react5.default.createElement(
    "input",
    {
      type: "search",
      "aria-label": "\u641C\u7D22 NotifAI \u901A\u77E5",
      placeholder: "\u641C\u7D22\u6807\u9898\u3001\u6458\u8981\u3001\u6765\u6E90\u3001\u53D7\u4F17\u53CA\u5DF2\u9605\u8BFB\u6B63\u6587",
      maxLength: 200,
      value: keywordInput,
      onChange: (e) => setKeywordInput(e.target.value)
    }
  ), keywordInput ? /* @__PURE__ */ import_react5.default.createElement(MdIconButton, { label: "\u6E05\u9664\u641C\u7D22", onClick: handleClearSearch, style: { width: 28, height: 28 } }, /* @__PURE__ */ import_react5.default.createElement(CloseIcon, { size: 15 })) : null, /* @__PURE__ */ import_react5.default.createElement(MdIconButton, { type: "submit", label: "\u641C\u7D22", style: { width: 30, height: 30 } }, /* @__PURE__ */ import_react5.default.createElement(SearchIcon, { size: 17 }))), /* @__PURE__ */ import_react5.default.createElement(
    SearchableSourcePicker,
    {
      sources: listData?.sources ?? [],
      value: source,
      onChange: (next) => {
        setSource(next);
        setPage(1);
      }
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    "select",
    {
      className: "uc-select",
      "aria-label": "\u6309\u5206\u7C7B\u7B5B\u9009",
      style: { width: "auto", minWidth: 136 },
      value: category,
      onChange: (e) => {
        setCategory(e.target.value);
        setPage(1);
      }
    },
    /* @__PURE__ */ import_react5.default.createElement("option", { value: "" }, "\u5168\u90E8\u5206\u7C7B"),
    (listData?.categories ?? []).map((cat) => /* @__PURE__ */ import_react5.default.createElement("option", { key: cat.key, value: cat.key }, cat.name, "\uFF08", cat.count, "\uFF09"))
  ), /* @__PURE__ */ import_react5.default.createElement(
    "select",
    {
      className: "uc-select",
      "aria-label": "\u6309\u6587\u4F53\u7B5B\u9009",
      style: { width: "auto", minWidth: 112 },
      value: contentType,
      onChange: (e) => {
        setContentType(e.target.value);
        setPage(1);
      }
    },
    CONTENT_TYPE_OPTIONS.map((opt) => /* @__PURE__ */ import_react5.default.createElement("option", { key: opt.value, value: opt.value }, opt.label))
  )), view === "deadlines" ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-chip-row" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-field-label" }, "\u622A\u6B62\u7A97\u53E3\uFF1A"), DEADLINE_WINDOWS.map((d) => /* @__PURE__ */ import_react5.default.createElement(MdChip, { key: d, selected: deadlineDays === d, onClick: () => {
    setDeadlineDays(d);
    setPage(1);
  } }, "\u672A\u6765 ", d, " \u5929"))) : null, loading && !listData ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-tool-progress", "aria-label": "\u52A0\u8F7D\u901A\u77E5\u4E2D" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-tool-progress-bar" })) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-list" }, visibleItems.length ? visibleItems.map((item) => {
    const dlText = deadlineBadgeText(item.deadline, item.expired);
    const officialHref = safeExternalUrl(item.originUrl);
    return /* @__PURE__ */ import_react5.default.createElement("article", { key: item.id, className: "uc-feed-card" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-card-top" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-chip-row" }, /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "primary" }, item.source), item.contentType ? /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "neutral" }, CONTENT_TYPE_LABELS2[item.contentType] ?? item.contentType) : null, item.targetAudience ? /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "secondary" }, "\u9762\u5411\uFF1A", item.targetAudience) : null, item.bookmarked ? /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "success" }, "\u5DF2\u6536\u85CF") : null, item.todoItemId ? /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "success" }, "\u5DF2\u52A0\u5F85\u529E") : null, item.upstreamMissing ? /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: "warning" }, "\u539F\u901A\u77E5\u5DF2\u4E0B\u7EBF") : null), /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-feed-meta uc-tabular" }, item.publishDate ? `\u53D1\u5E03\u65E5\u671F\uFF1A${item.publishDate}` : "\u53D1\u5E03\u65E5\u671F\u672A\u6CE8\u660E")), /* @__PURE__ */ import_react5.default.createElement("h3", { className: "uc-feed-card-title" }, /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        type: "button",
        className: "uc-link",
        style: { border: 0, background: "transparent", padding: 0, textAlign: "start", font: "inherit", cursor: "pointer" },
        onClick: () => handleOpenDetail(item)
      },
      item.title
    )), dlText ? /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement(MdBadge, { tone: item.expired ? "neutral" : "warning" }, dlText)) : null, item.aiSummary ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "uc-feed-summary" }, item.aiSummary) : null, item.reason ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-reason" }, item.reason) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-feed-actions" }, /* @__PURE__ */ import_react5.default.createElement(MdButton, { variant: "tonal", size: "sm", onClick: () => handleOpenDetail(item) }, "\u9605\u8BFB\u6B63\u6587"), /* @__PURE__ */ import_react5.default.createElement(
      MdButton,
      {
        variant: item.bookmarked ? "filled" : "outlined",
        size: "sm",
        disabled: pendingBookmarks.has(item.id),
        icon: /* @__PURE__ */ import_react5.default.createElement(BookmarkIcon, { size: 15, filled: Boolean(item.bookmarked) }),
        onClick: () => void handleBookmarkToggle(item)
      },
      item.bookmarked ? "\u5DF2\u6536\u85CF" : "\u6536\u85CF"
    ), /* @__PURE__ */ import_react5.default.createElement(
      MdButton,
      {
        variant: item.todoItemId ? "outlined" : "tonal",
        size: "sm",
        icon: /* @__PURE__ */ import_react5.default.createElement(TaskCheckIcon, { size: 15 }),
        onClick: () => setTodoDraft(item)
      },
      item.todoItemId ? "\u5DF2\u52A0\u5F85\u529E" : "\u52A0\u5165\u5F85\u529E"
    ), /* @__PURE__ */ import_react5.default.createElement(
      MdIconButton,
      {
        label: "\u6709\u7528",
        disabled: pendingLikes.has(item.id),
        onClick: () => void handleLike(item)
      },
      /* @__PURE__ */ import_react5.default.createElement(ThumbUpIcon, { size: 16 })
    ), /* @__PURE__ */ import_react5.default.createElement(MdIconButton, { label: "\u4E0D\u611F\u5174\u8DA3", onClick: () => handleDislike(item) }, /* @__PURE__ */ import_react5.default.createElement(ThumbDownIcon, { size: 16 })), officialHref ? /* @__PURE__ */ import_react5.default.createElement(SafeLink, { href: officialHref, className: "uc-link", style: { marginInlineStart: "auto" } }, "\u5B98\u7F51\u539F\u6587") : null));
  }) : !loading ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-empty-state" }, /* @__PURE__ */ import_react5.default.createElement("span", null, view === "saved" ? "\u6682\u65E0\u6536\u85CF\u7684\u901A\u77E5" : "\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u901A\u77E5")) : null), total > 0 && totalPages > 1 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "uc-pagination" }, /* @__PURE__ */ import_react5.default.createElement(
    MdButton,
    {
      variant: "outlined",
      size: "sm",
      disabled: page <= 1 || loading,
      onClick: () => setPage((p) => Math.max(1, p - 1))
    },
    "\u4E0A\u4E00\u9875"
  ), /* @__PURE__ */ import_react5.default.createElement("span", { className: "uc-muted uc-tabular" }, page, " / ", totalPages, "\uFF08\u5171 ", total, " \u6761\uFF09"), /* @__PURE__ */ import_react5.default.createElement(
    MdButton,
    {
      variant: "outlined",
      size: "sm",
      disabled: !listData?.hasMore || loading,
      onClick: () => setPage((p) => p + 1)
    },
    "\u4E0B\u4E00\u9875"
  )) : null, /* @__PURE__ */ import_react5.default.createElement(
    NotifAiDetailDialog,
    {
      open: Boolean(detailNotice),
      notice: detailNotice,
      onClose: () => setDetailNotice(null),
      onBookmarkToggle: handleBookmarkToggle,
      onOpenTodo: (item) => setTodoDraft(item),
      bookmarkBusy: Boolean(detailNotice && pendingBookmarks.has(detailNotice.id))
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    NotifAiTodoDialog,
    {
      draft: todoDraft,
      onClose: () => setTodoDraft(null),
      onSubmitted: handleTodoSubmitted
    }
  ));
}

// src/client/styles.mjs
var STYLE_ID = "uc-notifai-styles";
var NOTIFAI_CSS = `
.uc-notifai-status-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  padding: 8px 14px;
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--uc-theme-panel);
  font-size: var(--md-sys-typescale-body-small-size);
  color: var(--md-sys-color-on-surface-variant);
}

.uc-source-picker {
  position: relative;
  display: inline-flex;
}

.uc-source-popover {
  position: absolute;
  top: calc(100% + 6px);
  inset-inline-start: 0;
  z-index: 25;
  width: min(340px, calc(100vw - 32px));
  max-height: 360px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: var(--md-sys-shape-corner-large);
  background: var(--md-sys-color-surface-container-high);
  border: 1px solid var(--md-sys-color-outline-variant);
  box-shadow: var(--uc-shadow-md);
}

.uc-source-popover-list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 270px;
}

.uc-source-group-label {
  padding: 6px 8px 2px;
  font-size: var(--md-sys-typescale-label-small-size);
  font-weight: 600;
  color: var(--md-sys-color-on-surface-variant);
}

.uc-source-option {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--md-sys-color-on-surface);
  padding: 6px 10px;
  border-radius: var(--md-sys-shape-corner-small);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: start;
  font: inherit;
  font-size: var(--md-sys-typescale-body-small-size);
  cursor: pointer;
}

.uc-source-option:hover {
  background: var(--md-sys-color-surface-container-highest);
}

.uc-source-option[aria-selected="true"] {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
  font-weight: 600;
}

.uc-md-prose {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: var(--md-sys-typescale-body-medium-size);
  line-height: 1.6;
  color: var(--md-sys-color-on-surface);
  overflow-wrap: anywhere;
}

.uc-md-prose h1,
.uc-md-prose h2,
.uc-md-prose h3,
.uc-md-prose h4 {
  margin: 6px 0 2px;
  font-family: var(--md-ref-typeface-brand);
  font-weight: 600;
  line-height: 1.35;
}

.uc-md-prose h1 { font-size: var(--md-sys-typescale-title-large-size); }
.uc-md-prose h2 { font-size: var(--md-sys-typescale-title-medium-size); }
.uc-md-prose h3, .uc-md-prose h4 { font-size: var(--md-sys-typescale-title-small-size); }
.uc-md-prose p { margin: 0; }
.uc-md-prose ul, .uc-md-prose ol {
  margin: 0;
  padding-inline-start: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.uc-md-prose blockquote {
  margin: 0;
  padding: 6px 12px;
  border-inline-start: 3px solid var(--md-sys-color-primary);
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface-variant);
  border-radius: 0 var(--md-sys-shape-corner-small) var(--md-sys-shape-corner-small) 0;
}

.uc-md-prose pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--md-sys-shape-corner-small);
  background: var(--md-sys-color-surface-container-highest);
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: var(--md-sys-typescale-body-small-size);
}

.uc-md-prose code {
  padding: 1px 5px;
  border-radius: var(--md-sys-shape-corner-extra-small);
  background: var(--md-sys-color-surface-container-highest);
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 0.9em;
}

.uc-md-prose pre code { padding: 0; background: transparent; }

.uc-md-prose hr {
  border: 0;
  height: 1px;
  background: var(--md-sys-color-outline-variant);
  margin: 4px 0;
}

.uc-md-table-wrap { overflow-x: auto; }
`;
function ensureNotifAiStyles() {
  if (typeof document === "undefined" || !document.head) return () => {
  };
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.append(style);
  }
  if (style.textContent !== NOTIFAI_CSS) style.textContent = NOTIFAI_CSS;
  return () => {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
  };
}

// src/client.mjs
var UI_REGISTRY_SYMBOL = Symbol.for("dsh-ustc-campus.ui.v1");
var inject = [];
function apply(ctx) {
  ctx.effect(() => {
    const removeStyles = ensureNotifAiStyles();
    let disposeTab = null;
    let timer = null;
    let attempts = 0;
    const tryMount = () => {
      const ui = globalThis[UI_REGISTRY_SYMBOL];
      if (!ui || typeof ui.registerTab !== "function") return false;
      disposeTab = ui.registerTab({
        id: "notifai",
        pluginId: "dsh-ustc-notifai",
        label: "NotifAI",
        subtitle: "\u5168\u6821\u516C\u5F00\u901A\u77E5 \xB7 \u6458\u8981\u4E0E\u622A\u6B62",
        icon: NotifAiIcon,
        order: 40,
        Component: NotifAiView
      });
      return true;
    };
    if (!tryMount()) {
      timer = setInterval(() => {
        attempts += 1;
        if (tryMount() || attempts >= 100) {
          clearInterval(timer);
          timer = null;
        }
      }, 100);
      timer.unref?.();
    }
    return () => {
      if (timer) clearInterval(timer);
      disposeTab?.();
      removeStyles();
    };
  });
}

return module.exports;}});
