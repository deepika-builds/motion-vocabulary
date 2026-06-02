"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { VOCABULARY } from "@/lib/vocabulary";
import { VocabCard } from "@/components/vocab-card";
import { CategoryNav, type Filter } from "@/components/category-nav";
import { Glossary } from "@/components/glossary";

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");

  const terms = useMemo(
    () => (filter === "All" ? VOCABULARY : VOCABULARY.filter((t) => t.category === filter)),
    [filter],
  );

  return (
    <main className="min-h-screen px-4 pb-32">
      {/* Hero */}
      <header className="mx-auto max-w-6xl pb-10 pt-20 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft"
        >
          An interactive glossary
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl"
        >
          The Vocabulary of Motion
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-400"
        >
          Every term in UI animation — shown, not just told. Play with a live demo,
          read the definition, and peek at the exact code behind each one.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-xs text-zinc-600"
        >
          Vocabulary &amp; definitions adapted from{" "}
          <a
            href="https://animations.dev/vocabulary"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 hover:text-accent-soft"
          >
            animations.dev
          </a>{" "}
          · built with Framer Motion
        </motion.p>
      </header>

      <CategoryNav active={filter} onChange={setFilter} />

      {/* Grid */}
      <LayoutGroup>
        <motion.div
          layout
          className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {terms.map((term) => (
              <VocabCard key={term.id} term={term} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <Glossary />

      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/[0.06] pt-8 text-center text-xs text-zinc-600">
        {VOCABULARY.length} live demos · a representation of the animations.dev vocabulary
      </footer>
    </main>
  );
}
