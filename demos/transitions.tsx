"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LayoutDemo() {
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const colors = ["from-accent to-accent-soft", "from-pink-500 to-rose-400", "from-sky-500 to-cyan-400", "from-emerald-500 to-teal-400"];
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2.5">
        {order.map((id) => (
          <motion.div
            key={id}
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={`h-12 w-12 rounded-xl bg-gradient-to-br ${colors[id]}`}
          />
        ))}
      </div>
      <button
        onClick={() => setOrder((o) => [o[3], o[0], o[2], o[1]])}
        className="rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400 hover:bg-white/10"
      >
        shuffle
      </button>
    </div>
  );
}

export function AccordionDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-white/10 bg-white/5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-zinc-200"
      >
        Details
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-zinc-500">
          ⌄
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="px-4 pb-4 text-xs leading-relaxed text-zinc-400">
              Height animates to fit its content instead of snapping open. The
              container clips the overflow while it expands.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MorphDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.button
      layout
      onClick={() => setExpanded((v) => !v)}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="flex items-center gap-2 overflow-hidden bg-black px-4 py-2.5 text-white shadow-lg"
      style={{ borderRadius: 999 }}
    >
      <motion.span layout className="h-3 w-3 rounded-full bg-accent" />
      <AnimatePresence>
        {expanded && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            className="whitespace-nowrap text-xs"
          >
            Now playing — tap to collapse
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

const GALLERY = [
  { id: "a", color: "from-accent to-accent-soft", title: "Aurora" },
  { id: "b", color: "from-pink-500 to-rose-400", title: "Ember" },
  { id: "c", color: "from-sky-500 to-cyan-400", title: "Tide" },
];

export function SharedElementDemo() {
  const [active, setActive] = useState<string | null>(null);
  const item = GALLERY.find((g) => g.id === active);
  return (
    <div className="relative grid h-full min-h-[160px] w-full place-items-center">
      <div className="flex gap-3">
        {GALLERY.map((g) => (
          <motion.button
            key={g.id}
            layoutId={`card-${g.id}`}
            onClick={() => setActive(g.id)}
            className={`h-14 w-14 rounded-xl bg-gradient-to-br ${g.color}`}
          >
            <motion.span layoutId={`title-${g.id}`} className="sr-only">
              {g.title}
            </motion.span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {item && (
          <motion.div
            className="absolute inset-0 z-10 grid place-items-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              layoutId={`card-${item.id}`}
              className={`grid h-32 w-44 place-items-end rounded-2xl bg-gradient-to-br ${item.color} p-3`}
            >
              <motion.span layoutId={`title-${item.id}`} className="text-sm font-semibold text-white">
                {item.title}
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DirectionAwareDemo() {
  const [[page, dir], setPage] = useState<[number, number]>([0, 0]);
  const pages = ["from-accent to-accent-soft", "from-pink-500 to-rose-400", "from-sky-500 to-cyan-400"];
  const go = (d: number) => setPage(([p]) => [(p + d + pages.length) % pages.length, d]);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-20 w-40 overflow-hidden rounded-xl border border-white/10">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={page}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? 160 : -160 }),
              center: { x: 0 },
              exit: (d: number) => ({ x: d > 0 ? -160 : 160 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${pages[page]} text-lg font-bold text-white`}
          >
            {page + 1}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        <button onClick={() => go(-1)} className="rounded-md bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10">← Back</button>
        <button onClick={() => go(1)} className="rounded-md bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10">Next →</button>
      </div>
    </div>
  );
}

export function CarouselDemo() {
  const slides = [
    "from-violet-500 to-fuchsia-500",
    "from-sky-500 to-cyan-400",
    "from-rose-500 to-orange-400",
    "from-emerald-500 to-teal-400",
  ];
  const [i, setI] = useState(0);
  const W = 176;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative overflow-hidden rounded-xl border border-white/10" style={{ width: W, height: 96 }}>
        <motion.div
          className="flex h-full"
          animate={{ x: -i * W }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {slides.map((s, idx) => (
            <div
              key={idx}
              className={`grid h-full shrink-0 place-items-center bg-gradient-to-br ${s} text-lg font-bold text-white`}
              style={{ width: W }}
            >
              {idx + 1}
            </div>
          ))}
        </motion.div>
        <button
          onClick={() => setI((v) => Math.max(0, v - 1))}
          className="absolute left-1 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-xs text-white"
        >
          ‹
        </button>
        <button
          onClick={() => setI((v) => Math.min(slides.length - 1, v + 1))}
          className="absolute right-1 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-xs text-white"
        >
          ›
        </button>
      </div>
      <div className="flex gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${i === idx ? "w-4 bg-accent" : "w-1.5 bg-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
