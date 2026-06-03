"use client";

import { useState } from "react";
import type { Dashboard } from "@/lib/dashboards";

export function DashboardBlock({ dashboard, index }: { dashboard: Dashboard; index: number }) {
  const [annotate, setAnnotate] = useState(true);
  const [replay, setReplay] = useState(0);
  const { Component } = dashboard;

  return (
    <section>
      <div className="mb-4">
        <div className="font-mono text-xs text-accent-soft">{String(index + 1).padStart(2, "0")}</div>
        <h3 className="mt-1 text-xl font-semibold text-zinc-100">{dashboard.title}</h3>
        <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-zinc-400">{dashboard.blurb}</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/40">
        {/* Browser chrome + toolbar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="ml-1 hidden flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-center font-mono text-[11px] text-zinc-500 sm:block">
            {dashboard.url}
          </div>
          <div className="flex flex-1 items-center justify-end gap-2 sm:flex-none">
            <button
              onClick={() => setAnnotate((a) => !a)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                annotate ? "bg-accent/20 text-accent-soft ring-1 ring-accent/40" : "bg-white/5 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${annotate ? "bg-accent" : "bg-zinc-600"}`} />
              Annotate
            </button>
            <button
              onClick={() => setReplay((r) => r + 1)}
              title="Replay"
              className="grid h-7 w-7 place-items-center rounded-md bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.79-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Dashboard (remounts on replay) */}
        <Component key={replay} annotate={annotate} />
      </div>
    </section>
  );
}
