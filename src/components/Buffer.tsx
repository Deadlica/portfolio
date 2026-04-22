"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Buffer({ lines }: { lines: ReactNode[] }) {
  return (
    <pre className="flex text-sm sm:text-[15px] py-4 min-w-max font-mono">
      <div
        className="select-none pr-3 pl-4 text-right"
        style={{ color: "var(--line-nr)" }}
      >
        {lines.map((_, i) => {
          // nvim-style: absolute number on current (last) line, relative for others
          const isCur = i === lines.length - 1;
          const display = isCur ? i + 1 : Math.abs(i - (lines.length - 1));
          return (
            <div
              key={i}
              style={{
                color: isCur ? "var(--line-nr-cur)" : "var(--line-nr)",
                fontWeight: isCur ? 600 : 400,
              }}
            >
              {display}
            </div>
          );
        })}
      </div>
      {/* signcolumn */}
      <div className="w-4 shrink-0" aria-hidden />
      <div className="pr-8">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 + i * 0.02, duration: 0.2 }}
            className="whitespace-pre"
          >
            {line || "\u00a0"}
            {i === lines.length - 1 && <span className="caret" />}
          </motion.div>
        ))}
      </div>
    </pre>
  );
}
