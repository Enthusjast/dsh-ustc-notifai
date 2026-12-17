const STYLE_ID = 'uc-notifai-styles';

const NOTIFAI_CSS = `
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

export function ensureNotifAiStyles() {
  if (typeof document === 'undefined' || !document.head) return () => {};
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.append(style);
  }
  if (style.textContent !== NOTIFAI_CSS) style.textContent = NOTIFAI_CSS;
  return () => {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
  };
}
