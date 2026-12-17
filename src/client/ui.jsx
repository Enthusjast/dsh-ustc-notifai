import React, { useEffect, useId, useRef } from 'react';
import { safeExternalUrl } from './api.mjs';
import { CheckIcon, CloseIcon, ExternalLinkIcon, InfoIcon } from './icons.jsx';

export function MdButton({ variant = 'tonal', size = 'md', type = 'button', icon = null, children, className = '', buttonRef, ...props }) {
  const classes = ['uc-btn', `uc-btn--${variant}`, size === 'sm' ? 'uc-btn--sm' : '', className].filter(Boolean).join(' ');
  return <button ref={buttonRef} type={type} className={classes} {...props}>{icon}{children}</button>;
}

export function MdIconButton({ variant = 'standard', type = 'button', label, children, className = '', buttonRef, ...props }) {
  const classes = ['uc-icon-btn', variant !== 'standard' ? `uc-icon-btn--${variant}` : '', className].filter(Boolean).join(' ');
  return (
    <button ref={buttonRef} type={type} className={classes} aria-label={label} title={props.title ?? label} {...props}>
      {children}
    </button>
  );
}

export function MdSegmentedButton({ options, value, onChange, ariaLabel }) {
  return (
    <div className="uc-segmented" role="group" aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button key={opt.value} type="button" className="uc-segmented-btn" aria-pressed={active} onClick={() => onChange(opt.value)}>
            {active ? <CheckIcon size={15} /> : opt.icon ?? null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function MdChip({ selected = false, onClick, children, className = '', ...props }) {
  return (
    <button type="button" className={`uc-chip ${selected ? 'uc-chip--selected' : ''} ${className}`.trim()} aria-pressed={selected} onClick={onClick} {...props}>
      {selected ? <CheckIcon size={14} /> : null}
      {children}
    </button>
  );
}

export function MdBadge({ tone = 'neutral', children, className = '' }) {
  return <span className={`uc-badge uc-badge--${tone} ${className}`.trim()}>{children}</span>;
}

export function MdStatusBanner({ tone = 'info', icon = null, action = null, children }) {
  return (
    <div className={`uc-banner uc-banner--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <div className="uc-banner-body">{icon ?? <InfoIcon size={16} />}<span>{children}</span></div>
      {action}
    </div>
  );
}

export function SafeLink({ href, children, className = 'uc-link', showIcon = true, onClick, ...props }) {
  const safe = safeExternalUrl(href);
  if (!safe) return <span className={className} {...props}>{children}</span>;
  return (
    <a href={safe} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick} {...props}>
      {children}
      {showIcon ? <ExternalLinkIcon size={13} /> : null}
    </a>
  );
}

export function MdDialog({ open, onClose, title, subtitle = null, headerExtra = null, footer = null, size = 'md', closedBy = 'any', children }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) {
        if (typeof el.showModal === 'function') el.showModal();
        else el.setAttribute('open', '');
      }
    } else if (el.open) {
      if (typeof el.close === 'function') el.close();
      else el.removeAttribute('open');
    }
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialogRef}
      className={`uc-dialog uc-dialog--${size}`}
      aria-labelledby={titleId}
      onCancel={(e) => { if (closedBy === 'none') e.preventDefault(); else { e.preventDefault(); onClose?.(); } }}
      onClick={(e) => { if (closedBy === 'any' && e.target === dialogRef.current) onClose?.(); }}
    >
      <div className="uc-dialog-header">
        <div style={{ minWidth: 0 }}>
          <h2 id={titleId} className="uc-dialog-title">{title}</h2>
          {subtitle ? <div className="uc-dialog-subtitle">{subtitle}</div> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {headerExtra}
          <MdIconButton label="关闭对话框" disabled={closedBy === 'none'} onClick={onClose}>
            <CloseIcon size={18} />
          </MdIconButton>
        </div>
      </div>
      <div className="uc-dialog-body">{children}</div>
      {footer ? <div className="uc-dialog-footer">{footer}</div> : null}
    </dialog>
  );
}
