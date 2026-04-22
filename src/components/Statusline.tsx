"use client";

import { GitBranch } from "./icons";
import type { BufferId } from "@/lib/files";
import { FILES } from "@/lib/files";

export type Mode = "NORMAL" | "INSERT" | "VISUAL" | "REPLACE" | "COMMAND";

const MODE_COLOR: Record<Mode, string> = {
  NORMAL:  "var(--mode-normal)",
  INSERT:  "var(--mode-insert)",
  VISUAL:  "var(--mode-visual)",
  REPLACE: "var(--mode-replace)",
  COMMAND: "var(--mode-command)",
};

export default function Statusline({
  active,
  mode,
  line,
  total,
}: {
  active: BufferId;
  mode: Mode;
  line: number;
  total: number;
}) {
  const file = FILES.find((f) => f.id === active);
  const color = MODE_COLOR[mode];
  const percent = total > 1 ? Math.round((line / total) * 100) : 100;

  // Lualine-style angled segments using clip-path
  const leftArrow = { clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)" };
  const rightArrow = { clipPath: "polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%)" };

  return (
    <div
      className="flex items-stretch text-xs select-none"
      style={{ background: "var(--status-bg)", color: "var(--status-fg)" }}
    >
      {/* mode */}
      <div
        className="pl-3 pr-4 py-1 font-bold"
        style={{ background: color, color: "var(--background)", ...leftArrow }}
      >
        {mode}
      </div>
      {/* branch */}
      <div
        className="px-3 py-1 flex items-center gap-1.5"
        style={{ background: "var(--status-mid)" }}
      >
        <GitBranch size={12} style={{ color: "var(--syn-purple)" }} />
        <span>main</span>
      </div>
      {/* filename */}
      <div className="px-3 py-1 flex-1 truncate">
        {file?.name ?? "[alpha]"}
      </div>
      {/* filetype */}
      <div
        className="px-3 py-1 hidden sm:block"
        style={{ background: "var(--status-mid)", color: "var(--muted)" }}
      >
        {file?.lang ?? "dashboard"}
      </div>
      {/* location */}
      <div
        className="pl-4 pr-3 py-1 font-bold"
        style={{ background: color, color: "var(--background)", ...rightArrow }}
      >
        {line}:{total} · {percent}%
      </div>
    </div>
  );
}
