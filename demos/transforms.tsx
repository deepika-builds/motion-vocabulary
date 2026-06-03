"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const tile = "h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-accent-soft";
const loop = { duration: 1.6, repeat: Infinity, repeatType: "reverse" as const, ease: "easeInOut" as const };

export const TranslateDemo = () => (
  <motion.div className={tile} animate={{ x: [-20, 20] }} transition={loop} />
);
export const ScaleDemo = () => (
  <motion.div className={tile} animate={{ scale: [0.8, 1.25] }} transition={loop} />
);
export const RotateDemo = () => (
  <motion.div className={tile} animate={{ rotate: [0, 180] }} transition={loop} />
);
export const SkewDemo = () => (
  <motion.div className={tile} animate={{ skewX: [-20, 20] }} transition={loop} />
);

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

export function PerspectiveDemo() {
  return (
    <div className="flex items-center gap-8">
      {[
        { p: 1000, label: "far (1000)" },
        { p: 250, label: "near (250)" },
      ].map((c) => (
        <div key={c.p} className="flex flex-col items-center gap-2" style={{ perspective: c.p }}>
          <motion.div
            className="grid h-16 w-16 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-soft"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <span className="font-mono text-[9px] text-zinc-600">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

export function TransformOriginDemo() {
  return (
    <div className="flex items-center gap-8">
      {[
        { origin: "center", label: "center" },
        { origin: "top left", label: "top-left" },
      ].map((c) => (
        <div key={c.label} className="flex flex-col items-center gap-2">
          <motion.div
            className="h-14 w-14 rounded-xl bg-gradient-to-br from-accent to-accent-soft"
            style={{ transformOrigin: c.origin }}
            animate={{ rotate: [0, 90, 0], scale: [1, 0.6, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-[9px] text-zinc-600">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

export function OriginAwareDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative grid h-full min-h-[150px] w-full place-items-center">
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg bg-white/10 px-3 py-1.5 text-xs text-zinc-200"
      >
        Open menu ▾
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            style={{ transformOrigin: "top center" }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
            className="absolute top-[calc(50%+24px)] w-32 rounded-lg border border-white/10 bg-[#161619] p-1 shadow-xl"
          >
            {["Profile", "Settings", "Sign out"].map((m) => (
              <div key={m} className="rounded px-2 py-1 text-[11px] text-zinc-300 hover:bg-white/10">
                {m}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <span className="pointer-events-none absolute bottom-1 font-mono text-[9px] text-zinc-600">
        grows from the trigger, not its center
      </span>
    </div>
  );
}
