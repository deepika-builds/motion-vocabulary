"use client";

import { useState } from "react";

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => {
          navigator.clipboard?.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="absolute right-2 top-2 rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-200"
      >
        {copied ? "copied" : "copy"}
      </button>
      <pre className="overflow-x-auto rounded-lg bg-black/60 p-4 pr-16 font-mono text-[11px] leading-relaxed text-zinc-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}
