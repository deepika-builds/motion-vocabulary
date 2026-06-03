"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";

export function SpringDemo() {
  const [on, setOn] = useState(false);
  const [stiffness, setStiffness] = useState(300);
  const [damping, setDamping] = useState(15);
  const [mass, setMass] = useState(1);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div
        className="flex w-full max-w-[240px] cursor-pointer items-center rounded-xl border border-white/10 bg-white/5 p-1.5"
        style={{ justifyContent: on ? "flex-end" : "flex-start" }}
        onClick={() => setOn((v) => !v)}
      >
        <motion.div
          layout
          className="h-10 w-10 rounded-lg bg-gradient-to-br from-accent to-accent-soft"
          transition={{ type: "spring", stiffness, damping, mass }}
        />
      </div>
      <div className="grid w-full max-w-[240px] grid-cols-1 gap-1.5 font-mono text-[10px] text-zinc-400">
        <Slider label="stiffness" value={stiffness} min={20} max={700} step={10} onChange={setStiffness} />
        <Slider label="damping" value={damping} min={2} max={40} step={1} onChange={setDamping} />
        <Slider label="mass" value={mass} min={0.2} max={4} step={0.1} onChange={setMass} />
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="w-16">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-accent"
      />
      <span className="w-8 text-right text-zinc-300">{value}</span>
    </label>
  );
}

export function BounceDemo() {
  return (
    <motion.div
      className="h-14 w-14 rounded-full bg-gradient-to-br from-accent to-accent-soft"
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 8, mass: 1 }}
    />
  );
}

export function InterruptibleDemo() {
  const [target, setTarget] = useState({ x: 0, y: 0 });
  return (
    <div
      className="relative h-full min-h-[120px] w-full cursor-crosshair"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTarget({ x: e.clientX - rect.left - 24, y: e.clientY - rect.top - 24 });
      }}
    >
      <span className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 font-mono text-[10px] text-zinc-500">
        click anywhere — redirect mid-flight
      </span>
      <motion.div
        className="pointer-events-none absolute h-12 w-12 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
        animate={{ x: target.x, y: target.y }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
      />
    </div>
  );
}

/** Two chips toggled together so you can compare one spring parameter. */
function ParamCompare({
  low,
  high,
  lowLabel,
  highLabel,
}: {
  low: Transition;
  high: Transition;
  lowLabel: string;
  highLabel: string;
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-3">
      {[
        { cfg: low, label: lowLabel, color: "from-accent to-accent-soft" },
        { cfg: high, label: highLabel, color: "from-pink-500 to-rose-400" },
      ].map((row, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-14 shrink-0 text-right font-mono text-[9px] text-zinc-500">{row.label}</span>
          <div className="relative h-8 w-[150px] rounded-lg border border-white/10 bg-white/5">
            <motion.div
              className={`absolute left-1 top-1 h-6 w-6 rounded-md bg-gradient-to-br ${row.color}`}
              animate={{ x: on ? 118 : 0 }}
              transition={row.cfg}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const StiffnessDemo = () => (
  <ParamCompare
    low={{ type: "spring", stiffness: 80, damping: 12 }}
    high={{ type: "spring", stiffness: 600, damping: 18 }}
    lowLabel="low"
    highLabel="high"
  />
);

export const DampingDemo = () => (
  <ParamCompare
    low={{ type: "spring", stiffness: 300, damping: 5 }}
    high={{ type: "spring", stiffness: 300, damping: 30 }}
    lowLabel="low (bouncy)"
    highLabel="high"
  />
);

export const MassDemo = () => (
  <ParamCompare
    low={{ type: "spring", stiffness: 300, damping: 14, mass: 0.5 }}
    high={{ type: "spring", stiffness: 300, damping: 14, mass: 3 }}
    lowLabel="light"
    highLabel="heavy"
  />
);
