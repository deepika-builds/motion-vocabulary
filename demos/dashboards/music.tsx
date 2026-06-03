"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { Anno } from "@/components/annotation";

const ALBUMS = [
  { id: "a", title: "Midnight Drive", artist: "Neon Coast", art: "from-violet-500 to-fuchsia-500" },
  { id: "b", title: "Paper Planes", artist: "Yuki", art: "from-sky-500 to-cyan-400" },
  { id: "c", title: "Slow Bloom", artist: "Marigold", art: "from-rose-500 to-orange-400" },
  { id: "d", title: "Glasshouse", artist: "Atria", art: "from-emerald-500 to-teal-400" },
  { id: "e", title: "Afterglow", artist: "Lune", art: "from-indigo-500 to-purple-400" },
  { id: "f", title: "Saltwater", artist: "Pier 7", art: "from-amber-500 to-yellow-400" },
];

const PLAYLISTS = ["Made for you", "Liked songs", "Recently played", "Focus", "Chill mix", "On repeat"];

export function MusicDashboard({ annotate }: { annotate: boolean }) {
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const current = ALBUMS[0];

  return (
    <div className="relative flex min-h-[440px] flex-col bg-[#0c0c0e] text-zinc-200">
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 border-r border-white/[0.06] p-3 sm:flex">
          <span className="mb-2 px-2 font-mono text-[10px] uppercase tracking-widest text-zinc-600">Library</span>
          {PLAYLISTS.map((p, i) => (
            <button
              key={p}
              className={`rounded-md px-2 py-1.5 text-left text-[12px] transition-colors ${
                i === 0 ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Main */}
        <div className="relative flex-1 p-5">
          <h3 className="text-base font-semibold text-zinc-100">Made for you</h3>
          <p className="text-[11px] text-zinc-500">Fresh picks based on your week.</p>

          <motion.div
            className="relative mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          >
            {ALBUMS.map((al) => (
              <motion.button
                key={al.id}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="group/al rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-left"
              >
                <div className={`mb-2 aspect-square rounded-lg bg-gradient-to-br ${al.art}`} />
                <p className="truncate text-[12px] font-medium text-zinc-100">{al.title}</p>
                <p className="truncate text-[10px] text-zinc-500">{al.artist}</p>
              </motion.button>
            ))}
            {annotate && (
              <>
                <Anno termId="stagger" label="Stagger" style={{ top: -12, left: 8 }} />
                <Anno termId="hover" label="Hover scale" style={{ top: 30, right: 8 }} align="right" />
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Now-playing bar */}
      <div className="relative flex items-center gap-3 border-t border-white/[0.08] bg-[#161619] px-4 py-3">
        {/* layoutId on the OUTER wrapper; float on the INNER element so the
            morph (layout transform) and the float (y transform) don't collide. */}
        <motion.div layoutId="np-art" className="h-11 w-11 shrink-0">
          <motion.div
            className={`h-full w-full rounded-lg bg-gradient-to-br ${current.art}`}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        {annotate && <Anno termId="float" label="Float" style={{ top: -14, left: 4 }} />}

        {/* Title marquee */}
        <div className="relative w-28 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <motion.div
            className="flex whitespace-nowrap text-[12px] font-medium text-zinc-100"
            animate={playing ? { x: ["0%", "-50%"] } : { x: "0%" }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <span className="pr-8">{current.title} — {current.artist}</span>
            <span className="pr-8">{current.title} — {current.artist}</span>
          </motion.div>
          {annotate && <Anno termId="marquee" label="Marquee" style={{ top: -16, left: 0 }} />}
        </div>

        {/* Equalizer */}
        <div className="flex h-5 items-end gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-accent-soft"
              animate={playing ? { height: [4, 18, 8, 16, 4] } : { height: 4 }}
              transition={{ duration: 0.9, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: i * 0.12 }}
            />
          ))}
        </div>
        {annotate && <Anno termId="alternate" label="Yoyo" style={{ top: -14, left: 168 }} />}

        <div className="flex-1" />

        {/* Scrubber */}
        <Scrubber annotate={annotate} />

        {/* Controls */}
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => setPlaying((p) => !p)}
          className="grid h-9 w-9 place-items-center rounded-full bg-white text-black"
        >
          {playing ? "❚❚" : "▶"}
        </motion.button>

        {/* Like */}
        <button
          onClick={() => {
            setLiked((v) => !v);
            if (!liked) setBurst((b) => b + 1);
          }}
          className="relative grid h-9 w-9 place-items-center"
        >
          <AnimatePresence>
            {burst > 0 && liked && (
              <motion.span
                key={burst}
                className="absolute rounded-full border-2 border-rose-400"
                initial={{ width: 6, height: 6, opacity: 0.8 }}
                animate={{ width: 40, height: 40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            )}
          </AnimatePresence>
          <motion.span
            animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
            className={liked ? "text-rose-400" : "text-zinc-500"}
          >
            ♥
          </motion.span>
          {annotate && <Anno termId="ripple" label="Pop + Ripple" style={{ top: -16, right: 0 }} align="right" />}
        </button>

        {/* Expand */}
        <div className="relative">
          <button
            onClick={() => setExpanded(true)}
            className="grid h-9 w-9 place-items-center rounded-md text-zinc-500 hover:bg-white/10 hover:text-zinc-200"
          >
            ⤢
          </button>
          {annotate && <Anno termId="morph" label="Morph — tap ⤢" style={{ top: -16, right: 0 }} align="right" />}
        </div>
      </div>

      {/* Expanded now-playing (morph) */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/70 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
          >
            <motion.div layoutId="np-art" className="h-40 w-40" onClick={(e) => e.stopPropagation()}>
              <div className={`h-full w-full rounded-2xl bg-gradient-to-br ${current.art} shadow-2xl`} />
            </motion.div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">{current.title}</p>
              <p className="text-sm text-zinc-400">{current.artist}</p>
            </div>
            <p className="font-mono text-[10px] text-zinc-500">tap outside to collapse</p>
            {annotate && <Anno termId="morph" label="Shared element" style={{ top: 30, left: "52%" }} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Scrubber({ annotate }: { annotate: boolean }) {
  const W = 120;
  const x = useMotionValue(W * 0.4);
  const fill = useTransform(x, (v) => `${(v / W) * 100}%`);
  return (
    <div className="relative hidden items-center md:flex">
      <span className="mr-2 font-mono text-[9px] text-zinc-500">1:24</span>
      <div className="relative h-1 rounded-full bg-white/15" style={{ width: W }}>
        <motion.div className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: fill }} />
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: W }}
          dragElastic={0}
          dragMomentum={false}
          style={{ x }}
          // Centered with negative margins, not translate — Framer's drag
          // writes `transform` directly and would override Tailwind translate.
          className="absolute left-0 top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 cursor-grab rounded-full bg-white shadow active:cursor-grabbing"
        />
      </div>
      <span className="ml-2 font-mono text-[9px] text-zinc-500">3:02</span>
      {annotate && <Anno termId="drag" label="Drag scrubber" style={{ top: -16, left: 20 }} />}
    </div>
  );
}
