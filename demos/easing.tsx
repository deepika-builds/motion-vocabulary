"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Easing } from "framer-motion";

const CURVES: { label: string; ease: Easing }[] = [
  { label: "ease-out", ease: [0, 0, 0.2, 1] },
  { label: "ease-in", ease: [0.4, 0, 1, 1] },
  { label: "ease-in-out", ease: [0.4, 0, 0.2, 1] },
  { label: "linear", ease: "linear" },
];

export function EasingDemo() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative h-10 w-full max-w-[260px]">
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
        <motion.div
          key={`${active}-${run}`}
          className="absolute top-1/2 h-9 w-9 -translate-y-1/2 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
          initial={{ left: 0 }}
          animate={{ left: "calc(100% - 36px)" }}
          transition={{ duration: 1.1, ease: CURVES[active].ease }}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {CURVES.map((c, i) => (
          <button
            key={c.label}
            onClick={() => {
              setActive(i);
              setRun((r) => r + 1);
            }}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
              i === active
                ? "bg-accent text-white"
                : "bg-white/5 text-zinc-400 hover:bg-white/10"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CubicBezierDemo() {
  const [run, setRun] = useState(0);
  const ease: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        key={run}
        className="h-14 w-14 rounded-2xl bg-gradient-to-br from-accent to-accent-soft"
        initial={{ y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
      />
      <button
        onClick={() => setRun((r) => r + 1)}
        className="rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400 hover:bg-white/10"
      >
        cubic-bezier(.34, 1.56, .64, 1)
      </button>
    </div>
  );
}
