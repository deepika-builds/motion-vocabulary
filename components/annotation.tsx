"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";

/**
 * An inline motion label pinned next to the element it describes.
 * Deep-links to the term on the Vocabulary page.
 */
export function Anno({
  termId,
  label,
  style,
  align = "left",
}: {
  termId: string;
  label: string;
  style?: CSSProperties;
  /** which side the dot sits relative to the pill */
  align?: "left" | "right";
}) {
  return (
    <motion.div
      className="pointer-events-none absolute z-30"
      style={style}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    >
      <Link
        href={`/#${termId}`}
        className={`pointer-events-auto flex items-center gap-1 ${
          align === "right" ? "flex-row-reverse" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent ring-2 ring-accent/30" />
        <span className="whitespace-nowrap rounded-md border border-accent/30 bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] leading-none text-accent-soft backdrop-blur-sm transition-colors hover:bg-accent/30 hover:text-white">
          {label}
        </span>
      </Link>
    </motion.div>
  );
}
