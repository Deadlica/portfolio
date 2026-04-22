"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BufferId } from "@/lib/files";

export type Command = {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
};

export function useCommands(setBuffer: (id: BufferId) => void): Command[] {
  return useMemo(
    () => [
      { id: "home", label: ":home", hint: "back to start screen", run: () => setBuffer("alpha") },
      { id: "alpha", label: ":alpha", hint: "back to start screen", run: () => setBuffer("alpha") },
      { id: "projects", label: ":projects", hint: "open projects buffer", run: () => setBuffer("projects") },
      { id: "about", label: ":about", hint: "open me.ts", run: () => setBuffer("me") },
      { id: "contact", label: ":contact", hint: "open contact.md", run: () => setBuffer("contact") },
      { id: "readme", label: ":readme", hint: "open README.md", run: () => setBuffer("readme") },
      { id: "github", label: ":github", hint: "open github", run: () => window.open("https://github.com/deadlica", "_blank") },
      { id: "email", label: ":email", hint: "open email client", run: () => (window.location.href = "mailto:you@example.com") },
      { id: "source", label: ":source", hint: "view site source", run: () => window.open("https://github.com/deadlica", "_blank") },
    ],
    [setBuffer],
  );
}

export default function CommandPalette({
  open,
  onClose,
  commands,
}: {
  open: boolean;
  onClose: () => void;
  commands: Command[];
}) {
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.replace(/^:/, "").toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.id.includes(q) || c.label.toLowerCase().includes(q),
    );
  }, [query, commands]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setIdx(0), [query]);

  const run = (c: Command) => { c.run(); onClose(); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "n")) {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "p")) {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[idx];
      if (c) run(c);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={onClose}
          />
          <motion.div
            initial={{ y: -8, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            className="relative w-full max-w-xl rounded-md border shadow-2xl overflow-hidden font-mono"
            style={{ background: "var(--panel)", borderColor: "var(--border)" }}
          >
            <div
              className="px-3 py-1 text-xs border-b"
              style={{ background: "var(--status-bg)", borderColor: "var(--border)", color: "var(--syn-comment)" }}
            >
              Telescope — commands
            </div>
            <div className="p-3 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-2">
                <span style={{ color: "var(--syn-purple)" }}>❯</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="type a command…"
                  className="flex-1 bg-transparent outline-none text-sm"
                  style={{ color: "var(--foreground)" }}
                />
              </div>
            </div>
            <ul className="max-h-72 overflow-y-auto py-1 no-scrollbar">
              {filtered.length === 0 && (
                <li className="px-3 py-2 text-sm" style={{ color: "var(--muted)" }}>
                  no matches
                </li>
              )}
              {filtered.map((c, i) => {
                const isActive = i === idx;
                return (
                  <li key={c.id}>
                    <button
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => run(c)}
                      className="w-full text-left px-3 py-1.5 flex items-center justify-between gap-4 text-sm"
                      style={{
                        background: isActive ? "var(--cursor-line)" : "transparent",
                        color: "var(--foreground)",
                        borderLeft: isActive ? "2px solid var(--syn-purple)" : "2px solid transparent",
                      }}
                    >
                      <span style={{ color: "var(--syn-green)" }}>{c.label}</span>
                      {c.hint && (
                        <span style={{ color: "var(--muted)" }} className="text-xs">
                          {c.hint}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div
              className="px-3 py-1 text-[11px] border-t flex gap-3"
              style={{ background: "var(--status-bg)", borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <span>↑↓ navigate</span>
              <span>↵ run</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
