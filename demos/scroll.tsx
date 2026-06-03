"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const scrollBox =
  "relative h-[180px] w-full max-w-[260px] overflow-y-auto rounded-xl border border-white/10 bg-black/30 [scrollbar-width:thin]";

export function ScrollRevealDemo() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={scrollBox}>
      <p className="sticky top-0 z-10 bg-black/60 px-3 py-1.5 text-center font-mono text-[10px] text-zinc-500 backdrop-blur">
        scroll ↓
      </p>
      <div className="space-y-3 p-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ root: ref, amount: 0.6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-lg bg-white/5 p-3"
          >
            <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-accent to-accent-soft" />
            <div className="h-2 flex-1 rounded bg-white/10" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ScrollDrivenDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  return (
    <div className="w-full max-w-[260px]">
      <div className="sticky top-0 z-10 flex items-center gap-3 rounded-t-xl border border-white/10 bg-[#161619] px-3 py-2">
        <motion.div
          style={{ rotate }}
          className="h-6 w-6 rounded-md bg-gradient-to-br from-accent to-accent-soft"
        />
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div style={{ width }} className="h-full rounded-full bg-accent" />
        </div>
      </div>
      <div ref={ref} className="h-[150px] overflow-y-auto rounded-b-xl border border-t-0 border-white/10 bg-black/30">
        <div className="h-[420px] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent p-3">
          <p className="font-mono text-[10px] text-zinc-600">scroll — progress is tied to position</p>
        </div>
      </div>
    </div>
  );
}

export function ParallaxDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fgY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  return (
    <div ref={ref} className={scrollBox}>
      <div className="relative h-[360px]">
        <motion.div
          style={{ y: bgY }}
          className="pointer-events-none absolute inset-x-0 top-6 grid place-items-center"
        >
          <div className="text-7xl opacity-20">🌌</div>
        </motion.div>
        <motion.div
          style={{ y: fgY }}
          className="absolute inset-x-6 top-20 rounded-xl bg-gradient-to-br from-accent to-accent-soft p-4 text-sm font-semibold text-white shadow-xl"
        >
          Foreground
          <p className="mt-1 text-[10px] font-normal text-white/70">moves faster than the background</p>
        </motion.div>
        <p className="absolute bottom-3 left-0 right-0 text-center font-mono text-[10px] text-zinc-600">
          scroll ↓
        </p>
      </div>
    </div>
  );
}

export function PageTransitionDemo() {
  const [[page, dir], setPage] = useState<[number, number]>([0, 0]);
  const titles = ["Home", "Library", "Profile"];
  const go = (d: number) => setPage(([p]) => [(p + d + titles.length) % titles.length, d]);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#161619]">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={page}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? 180 : -180, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? -180 : 180, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 flex flex-col gap-2 p-3"
          >
            <div className="text-sm font-semibold text-zinc-100">{titles[page]}</div>
            <div className="h-2 w-3/4 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
            <div className="mt-auto h-10 rounded-lg bg-gradient-to-br from-accent/40 to-accent-soft/40" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        <button onClick={() => go(-1)} className="rounded-md bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10">← Back</button>
        <button onClick={() => go(1)} className="rounded-md bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10">Next →</button>
      </div>
    </div>
  );
}

export function ViewTransitionDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative grid h-full min-h-[170px] w-full place-items-center">
      {!open && (
        <motion.button
          layoutId="vt-card"
          onClick={() => setOpen(true)}
          className="flex h-16 w-40 items-center gap-3 rounded-xl bg-gradient-to-br from-accent to-accent-soft p-3 text-left"
        >
          <motion.div layoutId="vt-thumb" className="h-10 w-10 rounded-lg bg-white/30" />
          <motion.span layoutId="vt-title" className="text-sm font-semibold text-white">
            Open ↗
          </motion.span>
        </motion.button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="vt-card"
            onClick={() => setOpen(false)}
            className="absolute inset-2 z-10 cursor-pointer rounded-xl bg-gradient-to-br from-accent to-accent-soft p-4"
          >
            <motion.div layoutId="vt-thumb" className="h-12 w-12 rounded-lg bg-white/30" />
            <motion.span layoutId="vt-title" className="mt-3 block text-base font-bold text-white">
              Detail view
            </motion.span>
            <p className="mt-1 text-[11px] text-white/70">Shared elements morph between states. Tap to go back.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
