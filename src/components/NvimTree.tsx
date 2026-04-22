"use client";

import type { BufferId } from "@/lib/files";
import { FILES } from "@/lib/files";

export default function NeoTree({
  active,
  onOpen,
}: {
  active: BufferId;
  onOpen: (id: BufferId) => void;
}) {
  return (
    <aside
      className="hidden md:flex flex-col w-60 shrink-0 text-sm border-r select-none"
      style={{ background: "var(--panel)", borderColor: "var(--border)" }}
    >
      <div
        className="px-3 py-1 text-xs uppercase tracking-wider border-b"
        style={{ color: "var(--muted)", borderColor: "var(--border)" }}
      >
        neo-tree
      </div>

      <div className="px-2 py-2 leading-6">
        <button
          onClick={() => onOpen("alpha")}
          className="flex items-center gap-1.5 px-1 w-full text-left hover:bg-[color:var(--cursor-line)] rounded transition-colors"
          title="back to start screen"
        >
          <span style={{ color: "var(--syn-yellow)" }}>▾</span>
          <span style={{ color: "var(--foreground)" }}>portfolio</span>
        </button>

        <ul className="mt-0.5">
          {FILES.map((f, i) => {
            const isActive = f.id === active;
            const isLast = i === FILES.length - 1;
            return (
              <li key={f.id}>
                <button
                  onClick={() => onOpen(f.id)}
                  className="w-full text-left flex items-center gap-1.5 pl-1.5 pr-2 hover:bg-[color:var(--cursor-line)] rounded transition-colors"
                  style={{
                    background: isActive ? "var(--cursor-line)" : "transparent",
                    color: isActive ? "var(--foreground)" : "var(--muted)",
                  }}
                >
                  <span
                    style={{ color: "var(--line-nr)" }}
                    className="inline-block w-3 text-center"
                  >
                    {isLast ? "└" : "│"}
                  </span>
                  <f.Icon size={12} />
                  <span className={isActive ? "font-semibold" : ""}>{f.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
