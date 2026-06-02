import type { ReactNode } from "react";

/** A faux browser window — chrome on top, content area below. */
export function BrowserFrame({
  url = "app.example.com",
  children,
}: {
  url?: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0e] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="ml-2 flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-center font-mono text-[11px] text-zinc-500">
          {url}
        </div>
      </div>
      <div className="stage-grid relative min-h-[320px]">{children}</div>
    </div>
  );
}

/** A faux phone — notch on top, tall content area. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-[260px] overflow-hidden rounded-[2.2rem] border-[6px] border-[#1a1a1e] bg-[#0c0c0e] shadow-2xl shadow-black/50">
      <div className="relative flex items-center justify-center py-2">
        <div className="h-1.5 w-16 rounded-full bg-white/10" />
      </div>
      <div className="stage-grid relative min-h-[440px] px-4 pb-6">{children}</div>
    </div>
  );
}
