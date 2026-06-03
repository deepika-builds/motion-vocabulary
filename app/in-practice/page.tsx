"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DASHBOARDS } from "@/lib/dashboards";
import { DashboardBlock } from "@/components/dashboard-block";

export default function InPractice() {
  return (
    <main className="min-h-screen px-4 pb-32">
      {/* Hero */}
      <header className="mx-auto max-w-6xl pb-12 pt-16 text-center sm:pt-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft"
        >
          Motion in practice
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl"
        >
          The vocabulary, in real dashboards
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400"
        >
          Three fully interactive product surfaces, built from the same terms. Each
          motion is labeled where it happens — toggle{" "}
          <span className="font-mono text-[13px] text-accent-soft">Annotate</span> off for the
          clean product view, or hit{" "}
          <span className="font-mono text-[13px] text-accent-soft">Replay</span> to watch it
          load again. Tap any label to jump to that term.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-xs text-zinc-600"
        >
          Interact with everything — hover, drag, swipe, play. See each term solo on the{" "}
          <Link href="/" className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 hover:text-accent-soft">
            Vocabulary
          </Link>{" "}
          page.
        </motion.p>
      </header>

      {/* Dashboards */}
      <div className="mx-auto flex max-w-5xl flex-col gap-20">
        {DASHBOARDS.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <DashboardBlock dashboard={d} index={i} />
          </motion.div>
        ))}
      </div>

      <footer className="mx-auto mt-24 max-w-5xl border-t border-white/[0.06] pt-8 text-center text-xs text-zinc-600">
        {DASHBOARDS.length} interactive dashboards · the animations.dev vocabulary, composed
      </footer>
    </main>
  );
}
