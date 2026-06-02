import Link from "next/link";
import type { Scenario } from "@/lib/scenarios";
import { BrowserFrame, PhoneFrame } from "./device-frame";

export function ScenarioBlock({ scenario, index }: { scenario: Scenario; index: number }) {
  const { Demo } = scenario;

  return (
    <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      {/* Device */}
      <div className={scenario.frame === "phone" ? "grid place-items-center" : ""}>
        {scenario.frame === "browser" ? (
          <BrowserFrame url={scenario.url}>
            <Demo />
          </BrowserFrame>
        ) : (
          <PhoneFrame>
            <Demo />
          </PhoneFrame>
        )}
      </div>

      {/* Annotation */}
      <div className="lg:py-4">
        <div className="mb-2 font-mono text-xs text-accent-soft">
          {String(index + 1).padStart(2, "0")}
        </div>
        <h3 className="text-xl font-semibold text-zinc-100">{scenario.title}</h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-zinc-400">{scenario.blurb}</p>

        <div className="mt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
            Vocabulary in play
          </p>
          <div className="flex flex-wrap gap-1.5">
            {scenario.terms.map((t) => (
              <Link
                key={t.id}
                href={`/#${t.id}`}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300 transition-colors hover:border-accent/50 hover:text-white"
              >
                {t.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-accent/20 bg-accent/[0.06] p-3.5">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-accent-soft">
            Engineer&apos;s takeaway
          </p>
          <p className="text-[12.5px] leading-relaxed text-zinc-300">{scenario.takeaway}</p>
        </div>
      </div>
    </section>
  );
}
