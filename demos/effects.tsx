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
