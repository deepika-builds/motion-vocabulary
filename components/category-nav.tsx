"use client";

import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/vocabulary";

export type Filter = "All" | (typeof CATEGORIES)[number];

export function CategoryNav({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (f: Filter) => void;
}) {
  const filters: Filter[] = ["All", ...CATEGORIES];

  return (
    <div className="sticky top-14 z-20 -mx-4 border-b border-white/[0.06] bg-bg/80 px-4 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              active === f ? "text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {active === f && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
