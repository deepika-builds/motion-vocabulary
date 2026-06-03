"use client";

import { useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  Reorder,
  useAnimationControls,
  useMotionValue,
  useTransform,
} from "framer-motion";
import type { AnimationPlaybackControls } from "framer-motion";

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

export function HoldToConfirmDemo() {
  const [done, setDone] = useState(false);
  const progress = useMotionValue(0);
  const width = useTransform(progress, (v) => `${v * 100}%`);
  const ctrl = useRef<AnimationPlaybackControls | null>(null);

  function start() {
    setDone(false);
    progress.set(0);
    ctrl.current = animate(progress, 1, {
      duration: 1.2,
      ease: "linear",
      onComplete: () => setDone(true),
    });
  }
  function cancel() {
    ctrl.current?.stop();
    if (progress.get() < 1) animate(progress, 0, { duration: 0.25 });
  }

  return (
    <button
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      className="relative h-11 w-44 select-none overflow-hidden rounded-xl border border-white/10 bg-white/5 text-sm font-medium text-zinc-200"
    >
      <motion.span
        className="absolute inset-y-0 left-0 bg-accent/30"
        style={{ width }}
      />
      <span className="relative z-10">{done ? "Confirmed ✓" : "Hold to confirm"}</span>
    </button>
  );
}

export function DragToReorderDemo() {
  const [items, setItems] = useState(["Inbox", "Drafts", "Sent", "Archive"]);
  return (
    <Reorder.Group
      axis="y"
      values={items}
      onReorder={setItems}
      className="flex w-44 flex-col gap-2"
    >
      {items.map((item) => (
        <Reorder.Item
          key={item}
          value={item}
          whileDrag={{ scale: 1.04, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.6)" }}
          className="flex cursor-grab items-center gap-2 rounded-lg border border-white/10 bg-[#161619] px-3 py-2 text-[13px] text-zinc-200 active:cursor-grabbing"
        >
          <span className="text-zinc-600">≡</span>
          {item}
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}

export function RubberBandingDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid h-28 w-40 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.85}
          className="grid h-20 w-32 cursor-grab place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-soft text-center font-mono text-[10px] text-white active:cursor-grabbing"
        >
          drag past
          <br />
          the edge
        </motion.div>
      </div>
      <span className="font-mono text-[10px] text-zinc-600">resists, then snaps back</span>
    </div>
  );
}

export function TooltipDemo() {
  const [show, setShow] = useState(false);
  return (
    <div className="grid h-full min-h-[120px] place-items-center">
      <div className="relative">
        <button
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          onFocus={() => setShow(true)}
          onBlur={() => setShow(false)}
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200"
        >
          Hover me
        </button>
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 6 }}
              transition={{ type: "spring", stiffness: 500, damping: 26 }}
              style={{ transformOrigin: "bottom center" }}
              className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-900 shadow-lg"
            >
              Saved to library
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-zinc-100" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function PullToRefreshDemo() {
  const y = useMotionValue(0);
  const [refreshing, setRefreshing] = useState(false);
  const pullOpacity = useTransform(y, [0, 50], [0, 1]);
  const pullRotate = useTransform(y, [0, 90], [0, 320]);
  return (
    <div className="relative h-[160px] w-full max-w-[220px] overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <div className="pointer-events-none absolute inset-x-0 top-2 grid place-items-center">
        {refreshing ? (
          <motion.span
            className="text-accent-soft"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          >
            ⟳
          </motion.span>
        ) : (
          <motion.span style={{ opacity: pullOpacity, rotate: pullRotate }} className="text-zinc-500">
            ↓
          </motion.span>
        )}
      </div>
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.6, bottom: 0 }}
        style={{ y }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 70 && !refreshing) {
            setRefreshing(true);
            setTimeout(() => setRefreshing(false), 1300);
          }
        }}
        className="relative space-y-2 p-3"
      >
        <p className="pb-1 font-mono text-[10px] text-zinc-600">pull down to refresh ↓</p>
        {["Aanya", "Marcus", "Priya", "Tom", "Sofia"].map((n) => (
          <div key={n} className="flex items-center gap-2 rounded-lg bg-white/5 p-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-accent to-accent-soft" />
            <span className="text-[12px] text-zinc-300">{n}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
