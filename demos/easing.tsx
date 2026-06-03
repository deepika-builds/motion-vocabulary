"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Easing } from "framer-motion";

/** A chip looping left↔right on a track with a given ease. */
function Track({ ease, label }: { ease: Easing; label: string }) {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="relative h-9 w-full max-w-[240px]">
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
        <motion.div
          className="absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
          initial={{ left: 0 }}
          animate={{ left: "calc(100% - 32px)" }}
          transition={{ duration: 1.4, ease, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>
      <span className="font-mono text-[10px] text-zinc-600">{label}</span>
    </div>
  );
}

const EASES = [
  { ease: [0, 0, 0.2, 1] as Easing, color: "from-accent to-accent-soft", label: "ease-out" },
  { ease: [0.4, 0, 1, 1] as Easing, color: "from-sky-500 to-cyan-400", label: "ease-in" },
  { ease: [0.4, 0, 0.2, 1] as Easing, color: "from-pink-500 to-rose-400", label: "ease-in-out" },
  { ease: "linear" as Easing, color: "from-emerald-500 to-teal-400", label: "linear" },
];

export function EasingDemo() {
  // All four racing at once — the essence of "easing" is the speed curve.
  return (
    <div className="flex w-full max-w-[260px] flex-col gap-2.5">
      {EASES.map((e) => (
        <div key={e.label} className="flex items-center gap-2">
          <span className="w-16 shrink-0 text-right font-mono text-[9px] text-zinc-500">{e.label}</span>
          <div className="relative h-5 flex-1">
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
            <motion.div
              className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-md bg-gradient-to-br ${e.color}`}
              initial={{ left: 0 }}
              animate={{ left: "calc(100% - 16px)" }}
              transition={{ duration: 1.6, ease: e.ease, repeat: Infinity, repeatType: "reverse" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const EaseOutDemo = () => <Track ease={[0, 0, 0.2, 1]} label="starts fast, ends slow" />;
export const EaseInDemo = () => <Track ease={[0.4, 0, 1, 1]} label="starts slow, ends fast" />;
export const EaseInOutDemo = () => <Track ease={[0.4, 0, 0.2, 1]} label="slow · fast · slow" />;
export const LinearDemo = () => <Track ease="linear" label="constant speed" />;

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

export function AsymmetricEasingDemo() {
  // Accelerates slowly, decelerates sharply — different rates each direction.
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="relative h-9 w-full max-w-[240px]">
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
        <motion.div
          className="absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
          initial={{ left: 0 }}
          animate={{ left: "calc(100% - 32px)" }}
          transition={{ duration: 1.8, ease: [0.85, 0, 0.15, 1], repeat: Infinity, repeatType: "reverse" }}
        />
      </div>
      <span className="font-mono text-[10px] text-zinc-600">slow build · sharp finish</span>
    </div>
  );
}
