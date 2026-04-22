"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { BufferId } from "@/lib/files";
import { FILES } from "@/lib/files";
import { S } from "./syntax";

// 5x7 pixel font for "SAMUEL"
// Each letter is a 5-col x 7-row grid of 0/1.
const FONT: Record<string, number[][]> = {
  S: [
    [0,1,1,1,1],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [0,1,1,1,0],
    [0,0,0,0,1],
    [0,0,0,0,1],
    [1,1,1,1,0],
  ],
  A: [
    [0,0,1,0,0],
    [0,1,0,1,0],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,1,1,1,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
  ],
  M: [
    [1,0,0,0,1],
    [1,1,0,1,1],
    [1,0,1,0,1],
    [1,0,1,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
  ],
  U: [
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [1,0,0,0,1],
    [0,1,1,1,0],
  ],
  E: [
    [1,1,1,1,1],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,1,1,1,0],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,1,1,1,1],
  ],
  L: [
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,0,0,0,0],
    [1,1,1,1,1],
  ],
};

const WORD = "SAMUEL";

function AsciiBanner() {
  const px = 10;        // pixel size
  const gap = 1;        // empty col between letters (in pixels)
  const letterCols = 5;
  const rows = 7;
  const totalCols = WORD.length * (letterCols + gap) - gap;
  const width = totalCols * px;
  const height = rows * px;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ maxWidth: "34rem", display: "block" }}
      aria-label="Samuel"
      shapeRendering="crispEdges"
    >
      {[...WORD].map((ch, li) => {
        const letter = FONT[ch];
        if (!letter) return null;
        const xOffset = li * (letterCols + gap) * px;
        return letter.map((row, r) =>
          row.map((v, c) =>
            v ? (
              <rect
                key={`${li}-${r}-${c}`}
                x={xOffset + c * px}
                y={r * px}
                width={px}
                height={px}
                fill="var(--syn-blue)"
              />
            ) : null,
          ),
        );
      })}
    </svg>
  );
}

const ITEMS: { key: string; label: string; id: BufferId; icon: string }[] = [
  { key: "r", label: "Read README", id: "readme",   icon: "" },
  { key: "a", label: "About me",    id: "me",       icon: "" },
  { key: "p", label: "Projects",    id: "projects", icon: "" },
  { key: "c", label: "Contact",     id: "contact",  icon: "" },
];

export default function AlphaDashboard({
  onOpen,
}: {
  onOpen: (id: BufferId) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const hit = ITEMS.find((it) => it.key === e.key.toLowerCase());
      if (hit) {
        e.preventDefault();
        onOpen(hit.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpen]);

  return (
    <div className="flex flex-col items-center justify-center h-full py-10 select-none">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <AsciiBanner />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-xs mb-6"
        style={{ color: "var(--muted)" }}
      >
        developer · portfolio · press <span style={S.orange}>:</span> for commands
      </motion.div>

      <motion.ul
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
        className="flex flex-col gap-0.5 text-sm"
      >
        {ITEMS.map((it) => (
          <motion.li
            key={it.key}
            variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
          >
            <button
              onClick={() => onOpen(it.id)}
              className="flex items-center gap-3 px-3 py-1 rounded hover:bg-[color:var(--cursor-line)] transition-colors"
              style={{ color: "var(--foreground)" }}
            >
              <span className="w-4 text-center" style={{ color: "var(--syn-orange)" }}>
                {it.key}
              </span>
              <span style={{ color: "var(--syn-blue)" }}>{it.icon}</span>
              <span>{it.label}</span>
              <span className="ml-2 text-xs" style={{ color: "var(--muted)" }}>
                {FILES.find((f) => f.id === it.id)?.name ?? ""}
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="mt-10 text-[11px] flex gap-4"
        style={{ color: "var(--muted)" }}
      >
        <span>alpha</span>
        <span>·</span>
        <span>nvim 0.10</span>
        <span>·</span>
        <span>ready.</span>
      </motion.div>
    </div>
  );
}
