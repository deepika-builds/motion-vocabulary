"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const COMMANDS = [
  { icon: "✦", label: "New document", hint: "C" },
  { icon: "⌕", label: "Search files", hint: "/" },
  { icon: "◑", label: "Toggle theme", hint: "T" },
  { icon: "↗", label: "Invite teammate", hint: "I" },
  { icon: "⚙", label: "Open settings", hint: "," },
  { icon: "★", label: "Star this project", hint: "S" },
  { icon: "⤓", label: "Export as CSV", hint: "E" },
];

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  return (
    <div className="relative grid h-full min-h-[320px] w-full place-items-center p-6">
      {/* Fake app surface */}
      <div className="w-full max-w-sm text-center">
        <p className="text-sm text-zinc-400">Your workspace</p>
        <button
          onClick={() => setOpen(true)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10"
        >
          Press
          <kbd className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[11px] text-zinc-400">⌘K</kbd>
          to open
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 z-10 flex items-start justify-center bg-black/50 p-6 pt-12 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ type: "spring", stiffness: 460, damping: 32 }}
              className="w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-[#161619] shadow-2xl shadow-black/60"
            >
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, results.length - 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  }
                  if (e.key === "Enter") setOpen(false);
                }}
                placeholder="Type a command…"
                className="w-full border-b border-white/[0.06] bg-transparent px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
              />
              <motion.ul
                className="max-h-[200px] overflow-y-auto p-1.5"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.03 } } }}
              >
                {results.map((c, i) => (
                  <motion.li
                    key={c.label}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setOpen(false)}
                    variants={{
                      hidden: { opacity: 0, y: 6 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm"
                  >
                    {i === active && (
                      <motion.span
                        layoutId="cmdk-active"
                        className="absolute inset-0 rounded-lg bg-accent/20 ring-1 ring-accent/40"
                        transition={{ type: "spring", stiffness: 600, damping: 40 }}
                      />
                    )}
                    <span className="relative z-10 w-4 text-center text-accent-soft">{c.icon}</span>
                    <span className="relative z-10 flex-1 text-zinc-200">{c.label}</span>
                    <kbd className="relative z-10 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                      {c.hint}
                    </kbd>
                  </motion.li>
                ))}
                {results.length === 0 && (
                  <li className="px-3 py-6 text-center text-xs text-zinc-600">No commands found</li>
                )}
              </motion.ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
