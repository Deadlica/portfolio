"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRightIcon, XIcon } from "lucide-react";
import { projects, type Project } from "@/lib/projects";

export default function ProjectList() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
  }, [active]);

  return (
    <>
      <ul className="flex flex-col gap-2">
        {projects.map((p, i) => (
          <motion.li
            key={p.slug}
            layoutId={`card-${p.slug}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: "easeOut" }}
          >
            <button
              onClick={() => setActive(p)}
              className="group w-full text-left block p-5 -mx-5 rounded-lg border border-transparent hover:border-border hover:bg-foreground/[0.03] transition-all cursor-pointer"
            >
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <motion.h3
                  layoutId={`title-${p.slug}`}
                  className="font-medium text-lg flex items-center gap-1.5"
                >
                  {p.title}
                  <ArrowUpRightIcon
                    size={16}
                    className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                  />
                </motion.h3>
                <span className="text-xs text-muted font-mono shrink-0">
                  {p.tech.join(" · ")}
                </span>
              </div>
              <motion.p layoutId={`blurb-${p.slug}`} className="text-muted text-sm leading-relaxed">
                {p.blurb}
              </motion.p>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              layoutId={`card-${active.slug}`}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background border border-border rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-foreground/[0.06] transition-colors"
              >
                <XIcon size={18} />
              </button>

              {active.media && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15, duration: 0.4 }}
                  className="mb-6 -mx-2 rounded-lg overflow-hidden border border-border bg-foreground/[0.03]"
                >
                  {active.media.type === "video" ? (
                    <video
                      src={active.media.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-auto"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={active.media.src} alt={active.title} className="w-full h-auto" />
                  )}
                </motion.div>
              )}

              <motion.h2
                layoutId={`title-${active.slug}`}
                className="text-2xl sm:text-3xl font-semibold mb-2"
              >
                {active.title}
              </motion.h2>
              <motion.p
                layoutId={`blurb-${active.slug}`}
                className="text-muted text-sm mb-4"
              >
                {active.blurb}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                <p className="leading-relaxed mb-5">{active.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {active.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2 py-1 rounded-md bg-foreground/[0.06] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 text-sm">
                  {active.github && (
                    <a
                      href={active.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-muted transition-colors"
                    >
                      GitHub <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                  {active.demo && (
                    <a
                      href={active.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-muted transition-colors"
                    >
                      Demo <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
