"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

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

export function EnterExitDemo() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow((s) => !s), show ? 1500 : 650);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <div className="grid h-16 place-items-center">
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key="ee"
            className={chip}
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function CrossfadeDemo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % 2), 1600);
    return () => clearInterval(t);
  }, []);
  const looks = ["from-accent to-accent-soft", "from-pink-500 to-rose-400"];
  return (
    <div className="relative h-16 w-40">
      <AnimatePresence>
        <motion.div
          key={i}
          className={`absolute inset-0 grid place-items-center rounded-2xl bg-gradient-to-br ${looks[i]} text-sm font-semibold text-white`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {i === 0 ? "Before" : "After"}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
