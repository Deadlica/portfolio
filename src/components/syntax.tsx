"use client";

import type { ReactNode, CSSProperties } from "react";

export const S = {
  kw:      { color: "var(--syn-purple)" } as CSSProperties,
  str:     { color: "var(--syn-green)" } as CSSProperties,
  fn:      { color: "var(--syn-blue)" } as CSSProperties,
  num:     { color: "var(--syn-orange)" } as CSSProperties,
  prop:    { color: "var(--syn-red)" } as CSSProperties,
  punct:   { color: "var(--foreground)" } as CSSProperties,
  comment: { color: "var(--syn-comment)", fontStyle: "italic" } as CSSProperties,
  heading: { color: "var(--syn-blue)", fontWeight: 600 } as CSSProperties,
  orange:  { color: "var(--syn-orange)" } as CSSProperties,
};

export function Str({ children }: { children: ReactNode }) {
  return <span style={S.str}>&quot;{children}&quot;</span>;
}
export function Link({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      style={S.str}
      className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      &quot;{children}&quot;
    </a>
  );
}
