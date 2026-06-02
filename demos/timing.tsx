"use client";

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

export function DurationDelayDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="w-14 text-right text-[11px] text-zinc-500">delay</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent"
          initial={{ x: 0, opacity: 0.3 }}
          animate={{ x: 120, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="w-14 text-right text-[11px] text-zinc-500">duration</span>
        <motion.div
          className="h-8 w-8 rounded-lg bg-accent-soft"
          initial={{ x: 0, opacity: 0.3 }}
          animate={{ x: 120, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
