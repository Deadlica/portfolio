"use client";

import type { BufferId } from "@/lib/files";
import { FILES } from "@/lib/files";

export default function Bufferline({
  active,
  open,
  onOpen,
  onClose,
}: {
  active: BufferId;
  open: BufferId[];
  onOpen: (id: BufferId) => void;
  onClose: (id: BufferId) => void;
}) {
  const openFiles = FILES.filter((f) => open.includes(f.id))
    .sort((a, b) => open.indexOf(a.id) - open.indexOf(b.id));

  return (
    <div
      className="flex items-stretch text-sm overflow-x-auto"
      style={{ background: "var(--panel)" }}
    >
      {openFiles.map((f) => {
        const isActive = f.id === active;
        return (
          <div key={f.id} className="flex items-stretch">
            <div
              className="flex items-center gap-2 pl-3 pr-2 py-1.5 whitespace-nowrap"
              style={{
                background: isActive ? "var(--background)" : "transparent",
                color: isActive ? "var(--foreground)" : "var(--muted)",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              <button
                onClick={() => onOpen(f.id)}
                className="flex items-center gap-2 outline-none"
                style={{ color: "inherit" }}
              >
                <f.Icon size={14} />
                <span>{f.name}</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(f.id);
                }}
                aria-label={`close ${f.name}`}
                className="opacity-60 hover:opacity-100 transition-opacity px-1 rounded hover:bg-[color:var(--cursor-line)]"
                style={{ color: "var(--muted)" }}
              >
                ✗
              </button>
            </div>
            <span
              aria-hidden
              className="self-stretch flex items-center"
              style={{ color: "var(--border)" }}
            >
              │
            </span>
          </div>
        );
      })}
      <div className="flex-1" style={{ background: "var(--panel)" }} />
    </div>
  );
}
