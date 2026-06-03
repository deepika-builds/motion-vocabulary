"use client";

import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue } from "framer-motion";
import { Anno } from "@/components/annotation";

function useCountUp(to: number, start: boolean) {
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(mv, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    const unsub = mv.on("change", (v) => setVal(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [start, to, mv]);
  return val;
}

const STATS = [
  { label: "Revenue", value: 48230, prefix: "$", delta: "+12.4%" },
  { label: "Active users", value: 9412, prefix: "", delta: "+4.1%" },
  { label: "Orders", value: 1284, prefix: "", delta: "+8.7%" },
  { label: "Churn", value: 2, prefix: "", suffix: "%", delta: "-0.3%", down: true },
];

const TABS = ["Overview", "Analytics", "Reports"];

export function AnalyticsDashboard({ annotate }: { annotate: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 850);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-[420px] bg-[#0c0c0e] p-5 text-zinc-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-zinc-100">Overview</h3>
          <p className="text-[11px] text-zinc-500">Welcome back — here&apos;s your month.</p>
        </div>
        <div className="relative flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
          <span className="relative flex h-2 w-2">
            <motion.span
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
              animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[10px] text-zinc-400">Live</span>
          {annotate && <Anno termId="pulse" label="Pulse" style={{ top: -22, right: 0 }} align="right" />}
        </div>
      </div>

      {/* Tabs */}
      <div className="relative mt-4 flex gap-1 border-b border-white/[0.06]">
        {TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`relative px-3 py-2 text-[13px] transition-colors ${
              i === tab ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {t}
            {i === tab && (
              <motion.span
                layoutId="dash-tab"
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
          </button>
        ))}
        {annotate && <Anno termId="layout" label="Layout animation" style={{ top: 34, left: 6 }} />}
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        {!loaded ? (
          <motion.div
            key="skeleton"
            exit={{ opacity: 0 }}
            className="relative mt-4 grid grid-cols-4 gap-3"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="relative h-20 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
            ))}
            {annotate && <Anno termId="skeleton" label="Skeleton / Shimmer" style={{ top: -10, left: 8 }} />}
          </motion.div>
        ) : (
          <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            {/* Stat cards */}
            <motion.div
              className="relative mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {STATS.map((s) => (
                <StatCard key={s.label} stat={s} loaded={loaded} />
              ))}
              {annotate && (
                <>
                  <Anno termId="stagger" label="Stagger" style={{ top: -10, left: 8 }} />
                  <Anno termId="number-ticker" label="Number ticker" style={{ top: 18, left: 70 }} />
                  <Anno termId="hover" label="Hover lift" style={{ bottom: -12, right: 8 }} align="right" />
                </>
              )}
            </motion.div>

            {/* Chart */}
            <div className="relative mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium text-zinc-300">Revenue trend</span>
                <span className="font-mono text-[10px] text-zinc-500">30d</span>
              </div>
              <AreaChart loaded={loaded} />
              {annotate && <Anno termId="line-drawing" label="Line drawing" style={{ top: 44, left: "42%" }} />}
            </div>

            {/* Bars */}
            <div className="relative mt-3 flex h-44 items-end gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              {[78, 120, 64, 150, 100, 132, 88].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-accent/70 to-accent-soft"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  style={{ height: h, originY: 1 }}
                  transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300, damping: 20 }}
                />
              ))}
              {annotate && <Anno termId="scale" label="Staggered grow" style={{ top: -10, right: 8 }} align="right" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ stat, loaded }: { stat: (typeof STATS)[number]; loaded: boolean }) {
  const v = useCountUp(stat.value, loaded);
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
    >
      <p className="text-[11px] text-zinc-500">{stat.label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-zinc-100">
        {stat.prefix}
        {Math.round(v).toLocaleString()}
        {stat.suffix ?? ""}
      </p>
      <p className={`mt-0.5 text-[10px] ${stat.down ? "text-rose-400" : "text-emerald-400"}`}>{stat.delta}</p>
    </motion.div>
  );
}

function AreaChart({ loaded }: { loaded: boolean }) {
  // Smooth, mostly-rising curve. `S` joints reflect the previous control
  // point, so every segment connects tangentially — no kinks or breaks.
  const line = "M0,78 C40,74 64,60 100,58 S168,60 200,46 S272,26 300,26";
  const area = `${line} L300,100 L0,100 Z`;
  // Reveal with a left→right clip wipe instead of animating pathLength.
  // pathLength uses a dash pattern, which renders broken segments when the
  // path is non-uniformly stretched (preserveAspectRatio="none").
  return (
    <motion.div
      className="h-28 w-full"
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={loaded ? { clipPath: "inset(0 0% 0 0)" } : {}}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b7cf6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8b7cf6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="line-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b7cf6" />
            <stop offset="100%" stopColor="#a99bff" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#area-fill)" />
        <path d={line} fill="none" stroke="url(#line-stroke)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}
