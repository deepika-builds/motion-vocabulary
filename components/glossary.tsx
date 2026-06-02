import { GLOSSARY } from "@/lib/vocabulary";

export function Glossary() {
  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-zinc-100">Reference glossary</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Concepts that shape motion but aren&apos;t a standalone demo — the rest of the vocabulary.
        </p>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        {GLOSSARY.map((group) => (
          <div key={group.group}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent-soft">
              {group.group}
            </h3>
            <dl className="space-y-4">
              {group.terms.map((t) => (
                <div key={t.name} className="border-l border-white/10 pl-4">
                  <dt className="text-sm font-medium text-zinc-200">{t.name}</dt>
                  <dd className="mt-0.5 text-[13px] leading-relaxed text-zinc-500">{t.definition}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
