"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BufferId } from "@/lib/files";
import { type Project } from "@/lib/projects";
import NeoTree from "@/components/NvimTree";
import Bufferline from "@/components/Bufferline";
import Statusline, { type Mode } from "@/components/Statusline";
import Buffer from "@/components/Buffer";
import ProjectsBuffer from "@/components/ProjectsBuffer";
import AlphaDashboard from "@/components/AlphaDashboard";
import CommandPalette, { useCommands } from "@/components/CommandPalette";
import { renderMe, renderContact, renderReadme } from "@/components/buffers";
import { S } from "@/components/syntax";

export default function Home() {
  const [buffer, setBuffer] = useState<BufferId>("alpha");
  const [openBuffers, setOpenBuffers] = useState<BufferId[]>([]);
  const [active, setActive] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("NORMAL");
  const [treeOpen, setTreeOpen] = useState(true);

  const openBuffer = (id: BufferId) => {
    setBuffer(id);
    if (id !== "alpha") {
      setOpenBuffers((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
  };

  const closeBuffer = (id: BufferId) => {
    setOpenBuffers((prev) => {
      const next = prev.filter((b) => b !== id);
      if (buffer === id) {
        setBuffer(next[next.length - 1] ?? "alpha");
      }
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (e.key === "Escape") {
        setActive(null);
        setPaletteOpen(false);
        setMode("NORMAL");
        return;
      }
      // Shift+L/H works even while typing in a filter box
      if (e.altKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        setTreeOpen((v) => !v);
        return;
      }
      if (e.shiftKey && (e.key === "L" || e.key === "H")) {
        if (openBuffers.length < 2) return;
        e.preventDefault();
        const i = openBuffers.indexOf(buffer);
        const len = openBuffers.length;
        const next = e.key === "L"
          ? openBuffers[(i + 1) % len]
          : openBuffers[(i - 1 + len) % len];
        setBuffer(next);
        return;
      }
      if (typing || paletteOpen) return;
      if (e.key === ":" || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        setPaletteOpen(true);
        setMode("COMMAND");
      } else if (e.key.toLowerCase() === "h" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setBuffer("alpha");
      } else if (e.key === "i") {
        setMode("INSERT");
      } else if (e.key === "v") {
        setMode("VISUAL");
      } else if (e.key === "R") {
        setMode("REPLACE");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, buffer, openBuffers]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
  }, [active]);

  const commands = useCommands(openBuffer);

  const lines = useMemo(() => {
    switch (buffer) {
      case "me":       return renderMe();
      case "projects": return [];
      case "contact":  return renderContact();
      case "readme":   return renderReadme();
      case "alpha":    return [];
    }
  }, [buffer]);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {treeOpen && <NeoTree active={buffer} onOpen={openBuffer} />}
        <div className="flex flex-col flex-1 min-w-0">
          {buffer !== "alpha" && openBuffers.length > 0 && (<Bufferline active={buffer} open={openBuffers} onOpen={openBuffer} onClose={closeBuffer} />)}
          <div className="flex-1 overflow-auto relative" style={{ background: "var(--background)" }}>
            <AnimatePresence initial={false}>
              <motion.div
                key={buffer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.08 }}
                className="absolute inset-0 overflow-auto"
              >
                {buffer === "alpha" ? (
                  <AlphaDashboard onOpen={openBuffer} />
                ) : buffer === "projects" ? (
                  <ProjectsBuffer onOpen={setActive} />
                ) : (
                  <Buffer lines={lines} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <Statusline
            active={buffer}
            mode={mode}
            line={Math.max(1, lines.length)}
            total={Math.max(1, lines.length)}
          />
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => { setPaletteOpen(false); setMode("NORMAL"); }}
        commands={commands}
      />

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 backdrop-blur-md"
              style={{ background: "rgba(0,0,0,0.6)" }}
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", damping: 24, stiffness: 260 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-md border font-mono"
              style={{ background: "var(--panel)", borderColor: "var(--border)" }}
            >
              <div
                className="flex items-center justify-between px-3 py-1 text-xs border-b"
                style={{ background: "var(--status-bg)", borderColor: "var(--border)" }}
              >
                <span style={S.comment}>{`~/projects/${active.slug}.md`}</span>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="hover:text-[color:var(--syn-red)] transition-colors"
                >
                  :q
                </button>
              </div>
              <div className="p-5 sm:p-6 overflow-y-auto max-h-[calc(90vh-2rem)]">
                {active.media && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="mb-5 rounded overflow-hidden border"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {active.media.type === "video" ? (
                      <video src={active.media.src} autoPlay loop muted playsInline className="w-full h-auto" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={active.media.src} alt={active.title} className="w-full h-auto" />
                    )}
                  </motion.div>
                )}

                <h2 className="text-xl sm:text-2xl mb-1">
                  <span style={S.comment}># </span>
                  <span style={{ color: "var(--syn-blue)", fontWeight: 600 }}>{active.title}</span>
                </h2>
                <p className="text-[color:var(--muted)] text-sm mb-4">{active.blurb}</p>
                <p className="leading-relaxed mb-5">{active.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {active.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded border"
                      style={{ borderColor: "var(--border)", color: "var(--syn-cyan)" }}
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
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
