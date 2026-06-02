"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SCENARIOS } from "@/lib/scenarios";
import { ScenarioBlock } from "@/components/scenario";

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
          The vocabulary, composed
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400"
        >
          Individual terms are easy. The craft is combining them into real product
          moments that feel inevitable. Here are four common surfaces, fully
          interactive — with the exact terms each one stitches together and the
          reasoning a good engineer applies.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-xs text-zinc-600"
        >
          Tap the chips to jump to a term on the{" "}
          <Link href="/" className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 hover:text-accent-soft">
            Vocabulary
          </Link>{" "}
          page.
        </motion.p>
      </header>

      {/* Scenarios */}
      <div className="mx-auto flex max-w-6xl flex-col gap-20">
        {SCENARIOS.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScenarioBlock scenario={s} index={i} />
          </motion.div>
        ))}
      </div>

      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/[0.06] pt-8 text-center text-xs text-zinc-600">
        {SCENARIOS.length} real-world surfaces · see each term solo on the{" "}
        <Link href="/" className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 hover:text-accent-soft">
          Vocabulary
        </Link>{" "}
        page
      </footer>
    </main>
  );
}
