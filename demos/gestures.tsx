"use client";

import { useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";

export function HoverDemo() {
  return (
    <motion.div
      className="grid h-20 w-32 cursor-pointer place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft font-mono text-xs text-white"
      whileHover={{ scale: 1.08, boxShadow: "0 20px 40px -12px rgba(139,124,246,0.6)" }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      hover me
    </motion.div>
  );
}

export function PressDemo() {
  return (
    <motion.button
      className="rounded-xl bg-gradient-to-br from-accent to-accent-soft px-6 py-3 text-sm font-semibold text-white"
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 600, damping: 18 }}
    >
      press me
    </motion.button>
  );
}

export function DragDemo() {
  return (
    <div className="grid h-full min-h-[120px] w-full place-items-center">
      <motion.div
        drag
        dragConstraints={{ left: -90, right: 90, top: -50, bottom: 50 }}
        dragElastic={0.3}
        whileDrag={{ scale: 1.1, cursor: "grabbing" }}
        className="grid h-16 w-16 cursor-grab place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft font-mono text-[10px] text-white"
      >
        drag
      </motion.div>
    </div>
  );
}

export function SwipeDismissDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="grid h-full min-h-[110px] w-full place-items-center">
      <AnimatePresence onExitComplete={() => setTimeout(() => setVisible(true), 350)}>
        {visible && (
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 100) setVisible(false);
            }}
            exit={{ x: 300, opacity: 0 }}
            className="flex w-56 cursor-grab items-center gap-3 rounded-xl border border-white/10 bg-panel px-4 py-3 active:cursor-grabbing"
          >
            <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-soft" />
            <div className="text-xs text-zinc-300">
              Swipe me away →
              <div className="text-[10px] text-zinc-500">drag past the edge to dismiss</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ShakeDemo() {
  const controls = useAnimationControls();
  return (
    <motion.button
      animate={controls}
      onClick={() =>
        controls.start({
          x: [0, -10, 10, -8, 8, -4, 4, 0],
          transition: { duration: 0.5 },
        })
      }
      className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-6 py-3 text-sm font-medium text-rose-300"
    >
      wrong password
    </motion.button>
  );
}

export function RippleDemo() {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  return (
    <button
      className="relative h-20 w-40 overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-accent-soft font-mono text-xs text-white"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const id = ripples.length + 1 + Math.floor(performance.now());
        setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      }}
    >
      tap anywhere
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/40"
            style={{ left: r.x, top: r.y }}
            initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.6 }}
            animate={{ width: 220, height: 220, x: -110, y: -110, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onAnimationComplete={() => setRipples((rr) => rr.filter((x) => x.id !== r.id))}
          />
        ))}
      </AnimatePresence>
    </button>
  );
}
