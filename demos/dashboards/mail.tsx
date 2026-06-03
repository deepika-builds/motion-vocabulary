"use client";

import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue } from "framer-motion";
import { Anno } from "@/components/annotation";

function useCountUp(to: number, start = true) {
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const c = animate(mv, to, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    const u = mv.on("change", (v) => setVal(Math.round(v)));
    return () => {
      c.stop();
      u();
    };
  }, [start, to, mv]);
  return val;
}

type Msg = { id: number; from: string; subject: string; body: string; unread: boolean; color: string };

const SEED: Msg[] = [
  { id: 1, from: "Riya Mehta", subject: "Q3 launch plan", body: "Sharing the updated timeline — can you review the rollout section before Friday?", unread: true, color: "from-violet-500 to-fuchsia-500" },
  { id: 2, from: "Stripe", subject: "Your payout is on the way", body: "$4,210.00 will arrive in your account in 1–2 business days.", unread: true, color: "from-sky-500 to-cyan-400" },
  { id: 3, from: "Dev Patel", subject: "Re: design tokens", body: "Pushed the new spacing scale. Let me know if the rhythm feels right.", unread: false, color: "from-emerald-500 to-teal-400" },
  { id: 4, from: "Figma", subject: "3 new comments", body: "There are new comments on “Dashboard v3”.", unread: false, color: "from-rose-500 to-orange-400" },
  { id: 5, from: "Lena Ortiz", subject: "Lunch next week?", body: "Free Tuesday or Thursday — your pick. Want to catch up on the new role.", unread: false, color: "from-indigo-500 to-purple-400" },
];

export function MailDashboard({ annotate }: { annotate: boolean }) {
  const [messages, setMessages] = useState(SEED);
  const [[selId, dir], setSel] = useState<[number, number]>([1, 0]);
  const [compose, setCompose] = useState(false);
  const [toast, setToast] = useState(false);

  const unread = useCountUp(messages.filter((m) => m.unread).length || 0);
  const selected = messages.find((m) => m.id === selId) ?? messages[0];

  function select(id: number) {
    const prev = messages.findIndex((m) => m.id === selId);
    const next = messages.findIndex((m) => m.id === id);
    setSel([id, next > prev ? 1 : -1]);
    setMessages((ms) => ms.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  }
  function archive(id: number) {
    setMessages((ms) => ms.filter((m) => m.id !== id));
  }
  function send() {
    setCompose(false);
    setToast(true);
    setTimeout(() => setToast(false), 2600);
  }

  return (
    <div className="relative flex min-h-[440px] bg-[#0c0c0e] text-zinc-200">
      {/* Sidebar */}
      <div className="hidden w-36 shrink-0 flex-col gap-1 border-r border-white/[0.06] p-3 sm:flex">
        <button
          onClick={() => setCompose(true)}
          className="mb-2 rounded-lg bg-gradient-to-br from-accent to-accent-soft px-3 py-1.5 text-[12px] font-semibold text-white"
        >
          Compose
        </button>
        {[
          { name: "Inbox", count: unread },
          { name: "Starred" },
          { name: "Sent" },
          { name: "Drafts" },
          { name: "Archive" },
        ].map((f, i) => (
          <div
            key={f.name}
            className={`relative flex items-center justify-between rounded-md px-2 py-1.5 text-[12px] ${
              i === 0 ? "bg-white/10 text-white" : "text-zinc-400"
            }`}
          >
            {f.name}
            {f.count != null && (
              <span className="rounded-full bg-accent/30 px-1.5 text-[10px] tabular-nums text-accent-soft">{f.count}</span>
            )}
            {annotate && i === 0 && <Anno termId="number-ticker" label="Unread ticker" style={{ top: -12, right: -6 }} align="right" />}
          </div>
        ))}
      </div>

      {/* List */}
      <div className="relative w-1/2 shrink-0 overflow-hidden border-r border-white/[0.06] sm:w-56">
        <div className="border-b border-white/[0.06] px-3 py-2 text-[12px] font-medium text-zinc-300">Inbox</div>
        <motion.div className="p-2" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
          <AnimatePresence mode="popLayout">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                layout
                variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                exit={{ x: -320, opacity: 0 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={{ left: 0.7, right: 0 }}
                onDragEnd={(_, info) => info.offset.x < -80 && archive(m.id)}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                onClick={() => select(m.id)}
                className={`mb-1 cursor-pointer rounded-lg p-2.5 ${selId === m.id ? "bg-white/[0.07]" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <div className={`h-6 w-6 shrink-0 rounded-full bg-gradient-to-br ${m.color}`} />
                  <span className={`flex-1 truncate text-[12px] ${m.unread ? "font-semibold text-zinc-100" : "text-zinc-400"}`}>
                    {m.from}
                  </span>
                  {m.unread && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </div>
                <p className="mt-1 truncate text-[11px] text-zinc-400">{m.subject}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {annotate && (
          <>
            <Anno termId="stagger" label="Stagger" style={{ top: 34, left: 10 }} />
            <Anno termId="swipe-dismiss" label="Swipe to archive" style={{ top: 86, right: 6 }} align="right" />
            <Anno termId="hover" label="Hover" style={{ top: 140, left: 10 }} />
          </>
        )}
      </div>

      {/* Reading pane */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={selId}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? 60 : -60, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d >= 0 ? -60 : 60, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="absolute inset-0 p-5"
          >
            <h3 className="text-base font-semibold text-zinc-100">{selected?.subject}</h3>
            <div className="mt-2 flex items-center gap-2">
              <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${selected?.color}`} />
              <div>
                <p className="text-[12px] text-zinc-200">{selected?.from}</p>
                <p className="text-[10px] text-zinc-500">to me · just now</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-zinc-400">{selected?.body}</p>
          </motion.div>
        </AnimatePresence>
        {annotate && <Anno termId="direction-aware" label="Direction-aware pane" style={{ top: 8, right: 8 }} align="right" />}
      </div>

      {/* Compose modal */}
      <AnimatePresence>
        {compose && (
          <motion.div
            className="absolute inset-0 z-20 grid place-items-center bg-black/50 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompose(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.93, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="relative w-72 rounded-2xl border border-white/10 bg-[#161619] p-4 shadow-2xl"
            >
              <p className="text-[13px] font-semibold text-zinc-100">New message</p>
              <input placeholder="To" className="mt-3 w-full rounded-md border border-white/10 bg-black/30 px-2.5 py-1.5 text-[12px] text-zinc-200 outline-none placeholder:text-zinc-600" />
              <input placeholder="Subject" className="mt-2 w-full rounded-md border border-white/10 bg-black/30 px-2.5 py-1.5 text-[12px] text-zinc-200 outline-none placeholder:text-zinc-600" />
              <textarea placeholder="Write something…" rows={3} className="mt-2 w-full resize-none rounded-md border border-white/10 bg-black/30 px-2.5 py-1.5 text-[12px] text-zinc-200 outline-none placeholder:text-zinc-600" />
              <button onClick={send} className="mt-3 w-full rounded-lg bg-gradient-to-br from-accent to-accent-soft py-1.5 text-[12px] font-semibold text-white">
                Send
              </button>
              {annotate && <Anno termId="scale-in" label="Scale in" style={{ top: -14, left: 8 }} />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <div className="pointer-events-none absolute bottom-4 right-4 z-30">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-[#161619] px-3 py-2 shadow-xl"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[12px] text-zinc-200">Message sent</span>
              {annotate && <Anno termId="slide" label="Slide in" style={{ top: -16, left: 0 }} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
