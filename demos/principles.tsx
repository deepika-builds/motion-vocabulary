"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function AnticipationDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative h-12 w-full max-w-[220px]">
        <div className="absolute left-1 top-1/2 h-px w-[170px] -translate-y-1/2 bg-white/10" />
        <motion.div
          className="absolute left-1 top-1/2 h-10 w-10 -translate-y-1/2 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
          animate={{ x: [0, -14, 150, 0] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            times: [0, 0.3, 0.62, 1],
            ease: ["easeOut", "easeIn", "easeInOut"],
          }}
        />
      </div>
      <span className="font-mono text-[10px] text-zinc-600">small wind-up before the move</span>
    </div>
  );
}

export function FollowThroughDemo() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative h-16 w-full max-w-[220px]">
        {/* main body — stops crisply */}
        <motion.div
          className="absolute top-3 h-10 w-12 rounded-lg bg-gradient-to-br from-accent to-accent-soft"
          animate={{ x: on ? 150 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
        {/* loose part — overshoots and settles after */}
        <motion.div
          className="absolute top-0 h-4 w-4 rounded-full bg-pink-400"
          animate={{ x: on ? 158 : 8 }}
          transition={{ type: "spring", stiffness: 180, damping: 7 }}
        />
      </div>
      <span className="font-mono text-[10px] text-zinc-600">loose parts keep moving, then settle</span>
    </div>
  );
}

export function SquashStretchDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-28 w-20 place-items-end justify-center">
        <motion.div
          className="h-12 w-12 rounded-full bg-gradient-to-br from-accent to-accent-soft"
          style={{ originY: 1 }}
          animate={{
            y: [-64, 0, 0, -64],
            scaleX: [1, 1, 1.4, 1],
            scaleY: [1, 1, 0.6, 1],
          }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            times: [0, 0.45, 0.52, 1],
            ease: ["easeIn", "linear", "easeOut"],
          }}
        />
        <div className="h-1 w-16 rounded-full bg-white/10" />
      </div>
      <span className="font-mono text-[10px] text-zinc-600">deforms to convey weight & speed</span>
    </div>
  );
}
