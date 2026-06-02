"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Toast = { id: number; title: string; body: string; tone: "ok" | "info" };

const MESSAGES: Omit<Toast, "id">[] = [
  { title: "Changes saved", body: "Your settings were updated.", tone: "ok" },
  { title: "New comment", body: "Riya mentioned you in “Q3 plan”.", tone: "info" },
  { title: "Export ready", body: "report.csv finished downloading.", tone: "ok" },
  { title: "Invite sent", body: "We emailed alex@acme.co.", tone: "info" },
];

export function ToastDemo() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  function push() {
    const id = counter.current++;
    const msg = MESSAGES[id % MESSAGES.length];
    setToasts((t) => [...t, { ...msg, id }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 4000);
  }

  return (
    <div className="relative h-full min-h-[320px] w-full">
      <div className="grid h-full place-items-center">
        <button
          onClick={push}
          className="rounded-lg bg-gradient-to-br from-accent to-accent-soft px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 active:scale-95"
        >
          Trigger notification
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-4 right-4 flex w-[240px] flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0, right: 0.9 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 80)
                  setToasts((cur) => cur.filter((x) => x.id !== t.id));
              }}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="pointer-events-auto cursor-grab rounded-xl border border-white/10 bg-[#161619] p-3 shadow-xl shadow-black/40 active:cursor-grabbing"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                    t.tone === "ok" ? "bg-emerald-400" : "bg-accent-soft"
                  }`}
                />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-zinc-100">{t.title}</p>
                  <p className="truncate text-[11px] text-zinc-500">{t.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="pointer-events-none absolute bottom-2 left-4 font-mono text-[10px] text-zinc-600">
        swipe a toast right to dismiss →
      </p>
    </div>
  );
}
