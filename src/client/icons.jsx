import React from 'react';

function Svg({ size = 18, className = '', children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function NotifAiIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M6 8a6 6 0 0 1 12 0c0 4.5 2 6.5 2 6.5H4s2-2 2-6.5" />
      <path d="M10.3 18.5a1.94 1.94 0 0 0 3.4 0" />
    </Svg>
  );
}

export function CheckIcon({ size = 16 }) {
  return <Svg size={size}><path d="M5 12.5l4.2 4.2L19 7" /></Svg>;
}

export function CloseIcon({ size = 18 }) {
  return <Svg size={size}><path d="M18 6L6 18M6 6l12 12" /></Svg>;
}

export function RefreshIcon({ size = 18, className = '' }) {
  return (
    <Svg size={size} className={className}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </Svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </Svg>
  );
}

export function TuneIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </Svg>
  );
}

export function BookmarkIcon({ size = 16, filled = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z" />
    </svg>
  );
}

export function ThumbUpIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0l4-8a2 2 0 0 1 2 2v4h5.2a2 2 0 0 1 2 2.4l-1.3 6.5A2 2 0 0 1 17 20H7" />
    </Svg>
  );
}

export function ThumbDownIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M17 13V4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-3zm0 0l-4 8a2 2 0 0 1-2-2v-4H5.8a2 2 0 0 1-2-2.4l1.3-6.5A2 2 0 0 1 7 4h10" />
    </Svg>
  );
}

export function TaskCheckIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M8 12l2.5 2.5L16 9" />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 16 }) {
  return <Svg size={size}><path d="M6 9l6 6 6-6" /></Svg>;
}

export function DownloadIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5M12 15V3" />
    </Svg>
  );
}

export function ExternalLinkIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <path d="M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </Svg>
  );
}

export function InfoIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </Svg>
  );
}
