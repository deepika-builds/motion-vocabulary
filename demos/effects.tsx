"use client";

import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";

export function BlurDemo() {
  return (
    <motion.div
      className="grid h-16 w-32 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-sm font-semibold text-white"
      animate={{ filter: ["blur(0px)", "blur(8px)", "blur(0px)"] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      focus
    </motion.div>
  );
}

export function ClipPathDemo() {
  return (
    <motion.div
      className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-xs font-semibold text-white"
      animate={{
        clipPath: [
          "circle(20% at 50% 50%)",
          "circle(75% at 50% 50%)",
          "circle(20% at 50% 50%)",
        ],
      }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      clip
    </motion.div>
  );
}

export function MaskDemo() {
  const size = useMotionValue(10);
  const mask = useTransform(
    size,
    (s) => `radial-gradient(circle at 50% 50%, #000 ${s * 0.45}px, transparent ${s}px)`,
  );
  useEffect(() => {
    const c = animate(size, 150, {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    });
    return () => c.stop();
  }, [size]);
  return (
    <motion.div
      className="grid h-20 w-40 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-base font-bold text-white"
      style={{ WebkitMaskImage: mask as unknown as string, maskImage: mask as unknown as string }}
    >
      soft reveal
    </motion.div>
  );
}

export function BeforeAfterDemo() {
  const W = 180;
  const x = useMotionValue(W / 2);
  const clip = useTransform(x, (v) => `inset(0 ${W - v}px 0 0)`);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 overflow-hidden rounded-xl border border-white/10" style={{ width: W }}>
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sky-600 to-cyan-500 text-sm font-semibold text-white">
          After
        </div>
        <motion.div
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent to-accent-soft text-sm font-semibold text-white"
          style={{ clipPath: clip }}
        >
          Before
        </motion.div>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: W }}
          dragElastic={0}
          dragMomentum={false}
          style={{ x }}
          className="absolute top-0 z-10 flex h-full w-0.5 cursor-ew-resize items-center justify-center bg-white"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[10px] text-black shadow">
            ⇄
          </span>
        </motion.div>
      </div>
      <span className="font-mono text-[10px] text-zinc-600">drag the divider</span>
    </div>
  );
}

export function LineDrawingDemo() {
  return (
    <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
      <motion.path
        d="M15 52 L40 76 L85 24"
        stroke="url(#g)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b7cf6" />
          <stop offset="100%" stopColor="#a99bff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TextMorphDemo() {
  const words = ["Design", "Motion", "Detail", "Craft"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="grid h-10 place-items-center">
      <AnimatePresence mode="wait">
        <motion.div key={i} className="flex text-2xl font-bold text-zinc-100">
          {words[i].split("").map((c, j) => (
            <motion.span
              key={j}
              initial={{ opacity: 0, y: 12, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ delay: j * 0.04, duration: 0.3 }}
            >
              {c}
            </motion.span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function TabularNumbersDemo() {
  const [n, setN] = useState(10000);
  useEffect(() => {
    const t = setInterval(() => setN(11111 + Math.floor(Math.random() * 88888)), 380);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-col gap-3 font-mono text-xl">
      <div className="flex items-center gap-3">
        <span className="w-16 text-[9px] text-zinc-500">normal</span>
        <span style={{ fontVariantNumeric: "normal" }} className="text-zinc-400">
          {n.toLocaleString()}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="w-16 text-[9px] text-zinc-500">tabular</span>
        <span className="tabular-nums text-accent-soft">{n.toLocaleString()}</span>
      </div>
    </div>
  );
}

const CONFETTI_COLORS = ["#8b7cf6", "#f472b6", "#34d399", "#fbbf24", "#38bdf8", "#fb7185"];

export function ConfettiDemo() {
  const [parts, setParts] = useState<{ id: number; x: number; y: number; rot: number; color: string }[]>([]);
  function fire() {
    const base = Math.floor(performance.now());
    const batch = Array.from({ length: 22 }).map((_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const dist = 50 + Math.random() * 70;
      return {
        id: base + i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        rot: Math.random() * 540 - 270,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      };
    });
    setParts((p) => [...p, ...batch]);
  }
  return (
    <div className="relative grid h-full min-h-[150px] w-full place-items-center">
      <button
        onClick={fire}
        className="rounded-lg bg-gradient-to-br from-accent to-accent-soft px-5 py-2.5 text-sm font-semibold text-white active:scale-95"
      >
        Celebrate 🎉
      </button>
      <div className="pointer-events-none absolute left-1/2 top-1/2">
        <AnimatePresence>
          {parts.map((p) => (
            <motion.span
              key={p.id}
              className="absolute h-2 w-1.5 rounded-[1px]"
              style={{ backgroundColor: p.color }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: [0, p.x, p.x * 1.1], y: [0, p.y, p.y + 150], opacity: [1, 1, 0], rotate: p.rot }}
              transition={{ duration: 1.1, ease: [0.2, 0.6, 0.4, 1], times: [0, 0.35, 1] }}
              onAnimationComplete={() => setParts((cur) => cur.filter((x) => x.id !== p.id))}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProgressDemo() {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      repeat: Infinity,
      repeatDelay: 0.7,
      onUpdate: (x) => setV(x),
    });
    return () => c.stop();
  }, []);
  return (
    <div className="flex w-full max-w-[220px] flex-col gap-4">
      <div>
        <div className="mb-1 flex justify-between font-mono text-[9px] text-zinc-500">
          <span>determinate</span>
          <span className="tabular-nums">{Math.round(v)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft" style={{ width: `${v}%` }} />
        </div>
      </div>
      <div>
        <div className="mb-1 font-mono text-[9px] text-zinc-500">indeterminate</div>
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-accent to-accent-soft"
            animate={{ left: ["-35%", "100%"] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}
