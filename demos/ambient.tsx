"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";

export function MarqueeDemo() {
  const items = ["MOTION", "•", "EASING", "•", "SPRING", "•", "STAGGER", "•"];
  return (
    <div className="relative w-full max-w-[280px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <motion.div
        className="flex gap-4 whitespace-nowrap font-mono text-sm font-semibold text-accent-soft"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </motion.div>
    </div>
  );
}

export function PulseDemo() {
  return (
    <motion.div
      className="h-16 w-16 rounded-full bg-accent"
      animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function FloatDemo() {
  return (
    <motion.div
      className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-accent-soft shadow-xl shadow-accent/30"
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function TypewriterDemo() {
  const full = "Text appears one character at a time…";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= full.length) {
      const reset = setTimeout(() => setN(0), 1400);
      return () => clearTimeout(reset);
    }
    const t = setTimeout(() => setN((c) => c + 1), 55);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <p className="font-mono text-sm text-zinc-200">
      {full.slice(0, n)}
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-accent" />
    </p>
  );
}

export function NumberTickerDemo() {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const unsub = count.on("change", (v) => setDisplay(Math.round(v)));
    const controls = animate(count, 2847, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 0.6,
    });
    return () => {
      controls.stop();
      unsub();
    };
  }, [count]);
  return (
    <span className="font-mono text-4xl font-bold tabular-nums text-zinc-100">
      {display.toLocaleString()}
    </span>
  );
}

export function SkeletonDemo() {
  return (
    <div className="w-full max-w-[240px] space-y-3">
      {[
        "h-10 w-10 rounded-full",
        "h-3 w-full rounded",
        "h-3 w-3/4 rounded",
        "h-3 w-1/2 rounded",
      ].map((c, i) => (
        <div key={i} className={`relative overflow-hidden bg-white/[0.06] ${c}`}>
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      ))}
    </div>
  );
}

export function LoopDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="h-12 w-12 rounded-full border-[3px] border-white/10 border-t-accent"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <span className="font-mono text-[10px] text-zinc-600">repeat: Infinity</span>
    </div>
  );
}

export function AlternateDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-16 items-end gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-3 rounded-t bg-gradient-to-t from-accent to-accent-soft"
            animate={{ height: [10, 56, 10] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: i * 0.12,
            }}
          />
        ))}
      </div>
      <span className="font-mono text-[10px] text-zinc-600">repeatType: reverse (yoyo)</span>
    </div>
  );
}

export function OrbitDemo() {
  return (
    <div className="relative grid h-24 w-24 place-items-center">
      <div className="h-4 w-4 rounded-full bg-white/20" />
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-accent to-accent-soft" />
      </motion.div>
    </div>
  );
}

export function IdleDemo() {
  return (
    <motion.div
      className="h-16 w-16 rounded-[42%] bg-gradient-to-br from-accent to-accent-soft"
      animate={{
        scale: [1, 1.06, 1],
        rotate: [0, 3, -3, 0],
        borderRadius: ["42%", "48%", "42%"],
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
