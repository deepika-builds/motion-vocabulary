"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const dot = "h-12 w-12 rounded-xl bg-gradient-to-br from-accent to-accent-soft";

export function StaggerDemo() {
  return (
    <motion.div
      className="flex gap-3"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
      }}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className={dot}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}

export function OrchestrationDemo() {
  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial="hidden"
      animate="show"
    >
      <motion.div
        className="h-12 w-44 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
        variants={{ hidden: { opacity: 0, y: -16 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      <motion.div
        className="flex gap-3"
        variants={{ show: { transition: { delayChildren: 0.25, staggerChildren: 0.1 } } }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-9 w-9 rounded-lg bg-white/10"
            variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

export function DurationDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="w-12 text-right font-mono text-[10px] text-zinc-500">0.4s</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent"
          initial={{ x: 0 }}
          animate={{ x: 120 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="w-12 text-right font-mono text-[10px] text-zinc-500">1.6s</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent-soft"
          initial={{ x: 0 }}
          animate={{ x: 120 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

export function DelayDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="w-14 text-right font-mono text-[10px] text-zinc-500">no delay</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent"
          initial={{ x: 0, opacity: 0.4 }}
          animate={{ x: 120, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="w-14 text-right font-mono text-[10px] text-zinc-500">0.8s delay</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent-soft"
          initial={{ x: 0, opacity: 0.4 }}
          animate={{ x: 120, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function KeyframesDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="h-12 w-12 rounded-xl"
        animate={{
          x: [-60, 0, 60, 0, -60],
          backgroundColor: ["#8b7cf6", "#f472b6", "#34d399", "#f472b6", "#8b7cf6"],
          borderRadius: ["30%", "50%", "30%", "50%", "30%"],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="flex gap-6 font-mono text-[9px] text-zinc-600">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

export function SteppedDemo() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => s + 1), 500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative grid h-20 w-20 place-items-center rounded-full border border-white/10">
        <motion.div
          className="absolute bottom-1/2 h-8 w-0.5 origin-bottom rounded-full bg-accent-soft"
          animate={{ rotate: step * 30 }}
          transition={{ type: "spring", stiffness: 500, damping: 26 }}
        />
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>
      <span className="font-mono text-[9px] text-zinc-600">jumps in discrete steps</span>
    </div>
  );
}
