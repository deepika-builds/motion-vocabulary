"use client";

import { forwardRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { VocabTerm } from "@/lib/vocabulary";
import { CodeBlock } from "./code-block";

export const VocabCard = forwardRef<HTMLDivElement, { term: VocabTerm }>(
  function VocabCard({ term }, ref) {
    const [replayKey, setReplayKey] = useState(0);
    const [showCode, setShowCode] = useState(false);
    const { Demo } = term;
    const hasCode = !!term.code;

    return (
      <motion.div
        ref={ref}
        id={term.id}
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="group flex scroll-mt-32 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel transition-colors hover:border-accent/40 target:border-accent target:ring-2 target:ring-accent/40"
      >
        {/* Preview stage */}
        <div className="stage-grid relative grid min-h-[180px] place-items-center overflow-hidden border-b border-white/[0.06] p-6">
          <span className="absolute left-3 top-3 z-10 rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
            {term.category}
          </span>
          {Demo ? (
            <div key={replayKey} className="grid w-full place-items-center">
              <Demo />
            </div>
          ) : (
            <ConceptVisual name={term.name} />
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15px] font-semibold text-zinc-100">{term.name}</h3>
            <div className="flex shrink-0 items-center gap-1.5">
              {Demo && !term.interactive && (
                <button
                  onClick={() => setReplayKey((k) => k + 1)}
                  title="Play"
                  className="grid h-7 w-7 place-items-center rounded-md bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.79-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </button>
              )}
              {hasCode && (
                <button
                  onClick={() => setShowCode((v) => !v)}
                  title="Toggle code"
                  className={`grid h-7 w-7 place-items-center rounded-md text-xs transition-colors ${
                    showCode ? "bg-accent text-white" : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-100"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m16 18 6-6-6-6" />
                    <path d="m8 6-6 6 6 6" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          <p className="text-[13px] leading-relaxed text-zinc-400">{term.definition}</p>
          {term.interactive && (
            <span className="font-mono text-[10px] text-accent-soft/70">— interactive, try it above</span>
          )}

          {hasCode && (
            <AnimatePresence initial={false}>
              {showCode && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-1">
                    <CodeBlock code={term.code!} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </motion.div>
    );
  },
);

/** Static visual for abstract "concept" terms that don't have a live demo. */
function ConceptVisual({ name }: { name: string }) {
  return (
    <div className="relative grid w-full place-items-center">
      <span className="select-none text-6xl font-bold text-white/[0.04]">∿</span>
      <span className="absolute font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
        concept
      </span>
    </div>
  );
}
