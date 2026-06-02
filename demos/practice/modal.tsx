"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TABS = ["Account", "Notifications", "Billing"];

const CONTENT = [
  "Update your name, email, and avatar. Changes sync across every device instantly.",
  "Choose which events send you a push, an email, or nothing at all.",
  "You're on the Pro plan. Your card ending 4242 renews on the 1st.",
];

export function ModalTabsDemo() {
  const [open, setOpen] = useState(false);
  const [[tab, dir], setTab] = useState<[number, number]>([0, 0]);

  function go(next: number) {
    setTab([next, next > tab ? 1 : -1]);
  }

  return (
    <div className="relative grid h-full min-h-[320px] w-full place-items-center p-6">
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-gradient-to-br from-accent to-accent-soft px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 active:scale-95"
      >
        Open settings
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 z-10 grid place-items-center bg-black/50 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.93, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#161619] shadow-2xl shadow-black/60"
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                <h4 className="text-sm font-semibold text-zinc-100">Settings</h4>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-6 w-6 place-items-center rounded-md text-zinc-500 hover:bg-white/10 hover:text-zinc-200"
                >
                  ✕
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 px-3 pt-2">
                {TABS.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => go(i)}
                    className={`relative rounded-md px-3 py-1.5 text-[13px] transition-colors ${
                      i === tab ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {t}
                    {i === tab && (
                      <motion.span
                        layoutId="modal-tab"
                        className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 500, damping: 34 }}
                      />
                    )}
                  </button>
                ))}
              </div>
              <div className="border-t border-white/[0.06]" />

              {/* Direction-aware content */}
              <div className="relative h-28 overflow-hidden">
                <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                  <motion.p
                    key={tab}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ x: d * 40, opacity: 0 }),
                      center: { x: 0, opacity: 1 },
                      exit: (d: number) => ({ x: d * -40, opacity: 0 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 p-4 text-[13px] leading-relaxed text-zinc-400"
                  >
                    {CONTENT[tab]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
