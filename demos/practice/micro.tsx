"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function MicroDemo() {
  return (
    <div className="flex h-full flex-col gap-4 pt-4">
      <p className="text-center text-[11px] font-medium uppercase tracking-widest text-zinc-600">
        Store
      </p>
      <AddToCart />
      <LikeButton />
      <SettingsToggle />
    </div>
  );
}

function AddToCart() {
  const [count, setCount] = useState(0);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-accent to-accent-soft" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-zinc-100">Aero Runner</p>
          <p className="text-[11px] text-zinc-500">$128.00</p>
        </div>
      </div>
      <button
        onClick={() => setCount((c) => c + 1)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft py-2 text-[13px] font-semibold text-white"
        // press feedback
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <motion.span whileTap={{ scale: 0.9 }} className="flex items-center gap-2">
          Add to cart
          <span className="flex h-5 min-w-5 items-center justify-center overflow-hidden rounded-full bg-black/25 px-1 text-[11px] tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.span>
      </button>
    </div>
  );
}

function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0);
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3">
      <span className="text-[13px] text-zinc-300">Save to favorites</span>
      <button
        onClick={() => {
          setLiked((v) => !v);
          if (!liked) setBurst((b) => b + 1);
        }}
        className="relative grid h-10 w-10 place-items-center"
      >
        {/* ripple ring */}
        <AnimatePresence>
          {burst > 0 && liked && (
            <motion.span
              key={burst}
              className="absolute rounded-full border-2 border-rose-400"
              initial={{ width: 8, height: 8, opacity: 0.8 }}
              animate={{ width: 44, height: 44, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 14 }}
          fill={liked ? "#fb7185" : "none"}
          stroke={liked ? "#fb7185" : "#71717a"}
          strokeWidth="2"
        >
          <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 5 5.2 5c2 0 3.3 1.1 4.1 2.3C10.2 6.1 11.5 5 13.5 5 16.7 5 18.4 8.4 17 11.7 14.5 16.4 12 21 12 21z" />
        </motion.svg>
      </button>
    </div>
  );
}

function SettingsToggle() {
  const [on, setOn] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center justify-between p-3">
        <span className="text-[13px] text-zinc-300">Wi-Fi</span>
        <button
          onClick={() => setOn((v) => !v)}
          className={`flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
            on ? "justify-end bg-accent" : "justify-start bg-white/15"
          }`}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 600, damping: 30 }}
            className="h-5 w-5 rounded-full bg-white shadow"
          />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {on && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="space-y-2 border-t border-white/[0.06] px-3 py-3">
              {["Home network", "Ask to join networks"].map((s) => (
                <div key={s} className="flex items-center justify-between text-[12px]">
                  <span className="text-zinc-400">{s}</span>
                  <span className="text-zinc-600">›</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
