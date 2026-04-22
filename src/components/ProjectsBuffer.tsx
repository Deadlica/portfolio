"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/projects";
import { S } from "./syntax";

// Primary language → coloured dot (github-style)
const LANG_COLOR: Record<string, string> = {
  "C++":        "#f34b7d",
  "CUDA":       "#3a4e3a",
  "Python":     "#3572A5",
  "Cython":     "#fedf5b",
  "CuPy":       "#3572A5",
  "PyTorch":    "#ee4c2c",
  "TypeScript": "#3178c6",
  "React":      "#61dafb",
  "Java":       "#b07219",
  "SQL":        "#dad8d8",
  "Spring Boot":"#6db33f",
  "PHP":        "#4F5D95",
  "MySQL":      "#00758F",
  "JavaScript": "#f1e05a",
  "HTML5":      "#e34c26",
  "OpenCV":     "#5c3ee8",
  "SFML":       "#8cc84b",
  "OpenMP":     "#1e88e5",
  "MPI":        "#5c3ee8",
  "FDTD":       "#9e9e9e",
};

function langColor(tech: string[]) {
  for (const t of tech) if (LANG_COLOR[t]) return LANG_COLOR[t];
  return "var(--muted)";
}

export default function ProjectsBuffer({
  onOpen,
}: {
  onOpen: (p: Project) => void;
}) {
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const q = query.toLowerCase();
  const filtered = q
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.blurb ?? "").toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q)),
      )
    : projects;

  useEffect(() => setIdx(0), [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const p = filtered[idx];
        if (p) onOpen(p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, idx, onOpen]);

  const active = filtered[idx];

  return (
    <div className="flex flex-col h-full font-mono text-sm">
      {/* Header bar — mimics Telescope prompt */}
      <div
        className="flex items-center gap-2 px-4 py-2 border-b"
        style={{ borderColor: "var(--border)", background: "var(--status-bg)" }}
      >
        <span style={{ color: "var(--syn-purple)" }}></span>
        <span style={{ color: "var(--muted)" }}>Projects</span>
        <span className="mx-2" style={{ color: "var(--border)" }}>│</span>
        <span style={{ color: "var(--syn-purple)" }}>❯</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="filter projects…"
          className="flex-1 bg-transparent outline-none"
          style={{ color: "var(--foreground)" }}
          autoFocus
        />
        <span className="text-xs" style={{ color: "var(--muted)" }}>
          {filtered.length}/{projects.length}
        </span>
      </div>

      {/* Split: list + preview */}
      <div className="flex flex-1 overflow-hidden">
        {/* Results list */}
        <ul
          ref={listRef}
          className="w-1/2 min-w-[18rem] overflow-y-auto py-2"
          style={{ borderRight: "1px solid var(--border)" }}
        >
          {filtered.map((p, i) => {
            const isActive = i === idx;
            return (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.02 * i, duration: 0.2 }}
              >
                <button
                  onMouseEnter={() => setIdx(i)}
                  onClick={() => onOpen(p)}
                  className="w-full text-left px-4 py-1.5 flex items-center gap-3"
                  style={{
                    background: isActive ? "var(--cursor-line)" : "transparent",
                    borderLeft: isActive
                      ? "2px solid var(--syn-purple)"
                      : "2px solid transparent",
                  }}
                >
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: langColor(p.tech) }}
                    aria-hidden
                  />
                  <span
                    className="truncate"
                    style={{
                      color: isActive ? "var(--foreground)" : "var(--foreground)",
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    {p.title}
                  </span>
                  <span
                    className="ml-auto text-xs truncate hidden sm:inline"
                    style={{ color: "var(--muted)" }}
                  >
                    {p.tech[0]}
                  </span>
                </button>
              </motion.li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center" style={{ color: "var(--muted)" }}>
              no matches
            </li>
          )}
        </ul>

        {/* Preview pane */}
        <div className="flex-1 overflow-y-auto p-6 hidden md:block">
          {active ? (
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ background: langColor(active.tech) }}
                />
                <span style={S.comment} className="text-xs">
                  ~/projects/{active.slug}.md
                </span>
              </div>
              <h2
                className="text-xl font-semibold mb-1"
                style={{ color: "var(--syn-blue)" }}
              >
                {active.title}
              </h2>
              {active.blurb && (
                <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>
                  {active.blurb}
                </p>
              )}
              <p className="mb-4 leading-relaxed">{active.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {active.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded border"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--syn-cyan)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-5 text-sm">
                {active.github && (
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
                    style={{ color: "var(--syn-green)" }}
                  >
                    github →
                  </a>
                )}
                {active.demo && (
                  <a
                    href={active.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
                    style={{ color: "var(--syn-green)" }}
                  >
                    demo →
                  </a>
                )}
              </div>
              <button
                onClick={() => onOpen(active)}
                className="mt-6 text-xs px-3 py-1 rounded border hover:bg-[color:var(--cursor-line)] transition-colors"
                style={{ borderColor: "var(--border)", color: "var(--muted)" }}
              >
                open full view ↵
              </button>
            </motion.div>
          ) : (
            <div style={{ color: "var(--muted)" }} className="text-sm">
              nothing selected
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-4 py-1 text-[11px] border-t flex gap-3"
        style={{
          background: "var(--status-bg)",
          borderColor: "var(--border)",
          color: "var(--muted)",
        }}
      >
        <span>j/k navigate</span>
        <span>↵ open</span>
        <span>type to filter</span>
      </div>
    </div>
  );
}
