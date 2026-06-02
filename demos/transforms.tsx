"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const tile = "grid h-16 w-16 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-soft";

export function TransformsDemo() {
  const loop = { duration: 1.6, repeat: Infinity, repeatType: "reverse" as const, ease: "easeInOut" as const };
  return (
    <div className="grid grid-cols-4 gap-3">
      <div className="flex flex-col items-center gap-1.5">
        <motion.div className={tile} animate={{ x: [0, 12, 0] }} transition={loop} />
        <span className="font-mono text-[9px] text-zinc-500">translate</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <motion.div className={tile} animate={{ scale: [1, 1.25, 1] }} transition={loop} />
        <span className="font-mono text-[9px] text-zinc-500">scale</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <motion.div className={tile} animate={{ rotate: [0, 90, 0] }} transition={loop} />
        <span className="font-mono text-[9px] text-zinc-500">rotate</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <motion.div className={tile} animate={{ skewX: [0, 24, 0] }} transition={loop} />
        <span className="font-mono text-[9px] text-zinc-500">skew</span>
      </div>
    </div>
  );
}

export function Tilt3DDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });

  return (
    <div style={{ perspective: 600 }}>
      <motion.div
        ref={ref}
        className="grid h-28 w-44 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft font-mono text-xs text-white shadow-xl shadow-accent/30"
        onPointerMove={(e) => {
          const rect = ref.current!.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          setRot({ x: -py * 24, y: px * 24 });
        }}
        onPointerLeave={() => setRot({ x: 0, y: 0 })}
        animate={{ rotateX: rot.x, rotateY: rot.y }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        hover me
      </motion.div>
    </div>
  );
}
