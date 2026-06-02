"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LayoutDemo() {
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const colors = ["from-accent to-accent-soft", "from-pink-500 to-rose-400", "from-sky-500 to-cyan-400", "from-emerald-500 to-teal-400"];
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2.5">
        {order.map((id) => (
          <motion.div
            key={id}
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={`h-12 w-12 rounded-xl bg-gradient-to-br ${colors[id]}`}
          />
        ))}
      </div>
      <button
        onClick={() => setOrder((o) => [o[3], o[0], o[2], o[1]])}
        className="rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400 hover:bg-white/10"
      >
        shuffle
      </button>
    </div>
  );
}

export function AccordionDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-white/10 bg-white/5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-zinc-200"
      >
        Details
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-zinc-500">
          ⌄
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="px-4 pb-4 text-xs leading-relaxed text-zinc-400">
              Height animates to fit its content instead of snapping open. The
              container clips the overflow while it expands.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MorphDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.button
      layout
      onClick={() => setExpanded((v) => !v)}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="flex items-center gap-2 overflow-hidden bg-black px-4 py-2.5 text-white shadow-lg"
      style={{ borderRadius: 999 }}
    >
      <motion.span layout className="h-3 w-3 rounded-full bg-accent" />
      <AnimatePresence>
        {expanded && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            className="whitespace-nowrap text-xs"
          >
            Now playing — tap to collapse
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
