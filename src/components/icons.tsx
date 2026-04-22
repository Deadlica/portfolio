"use client";

import type { CSSProperties } from "react";

type P = { size?: number; style?: CSSProperties; className?: string };

export function GitBranch({ size = 14, style, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={style} className={className} aria-hidden>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  );
}

export function GithubIcon({ size = 16, style, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      style={style} className={className} aria-hidden>
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function MailIcon({ size = 16, style, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={style} className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16, style, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      style={style} className={className} aria-hidden>
      <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM8 19H5V8h3v11ZM6.5 6.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM20 19h-3v-5.6c0-1.3-.5-2-1.6-2s-1.9.8-1.9 2V19h-3V8h2.9v1.3a3.4 3.4 0 0 1 3-1.6c2.2 0 3.6 1.3 3.6 4.1V19Z" />
    </svg>
  );
}

function FileBadge({ label, color, size = 14 }: { label: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden
      style={{ display: "inline-block", flexShrink: 0 }}>
      <rect x="1" y="3" width="22" height="18" rx="3" fill={color} />
      <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="800"
        fontFamily='ui-monospace, "JetBrains Mono", monospace' fill="#fff">
        {label}
      </text>
    </svg>
  );
}

export function TsIcon(p: P) { return <FileBadge label="TS" color="#3178c6" size={p.size ?? 14} />; }
export function MdIcon(p: P) { return <FileBadge label="MD" color="#083fa1" size={p.size ?? 14} />; }
