"use client";

import { motion } from "framer-motion";

const chip =
  "h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-accent-soft shadow-lg shadow-accent/30";

export function FadeDemo() {
  return (
    <motion.div
      className={chip}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    />
  );
}

export function SlideDemo() {
  return (
    <motion.div
      className={chip}
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export function ScaleInDemo() {
  return (
    <motion.div
      className={chip}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    />
  );
}

export function PopInDemo() {
  return (
    <motion.div
      className={chip}
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 12 }}
    />
  );
}

export function RevealDemo() {
  return (
    <div className="overflow-hidden rounded-2xl">
      <motion.div
        className="grid h-16 w-40 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-sm font-semibold text-white"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      >
        Revealed
      </motion.div>
    </div>
  );
}
