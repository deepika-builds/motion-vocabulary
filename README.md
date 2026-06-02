# The Vocabulary of Motion

An interactive glossary of UI animation — a representation of the
[animations.dev/vocabulary](https://animations.dev/vocabulary) page, presented
in the style of [21st.dev](https://21st.dev): every term gets a **live demo**, a
**definition**, a **replay** control, and the **code** behind it.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## How it's structured

- `lib/vocabulary.ts` — the typed registry. Each term binds a definition → a
  demo component → its code snippet. Adding a term is one new entry + one demo.
- `demos/*.tsx` — self-contained live demos, one file per category.
- `components/vocab-card.tsx` — the generic 21st.dev-style card shell
  (preview · definition · replay · code toggle).
- `components/category-nav.tsx` — sticky filter pills; the grid reflows with a
  layout animation.
- `components/glossary.tsx` — definition-only entries for conceptual terms
  (performance, principles) that aren't standalone demos.

24 live demos across 8 categories, plus a reference glossary covering the rest of
the source vocabulary. Respects `prefers-reduced-motion`.

> Vocabulary and definitions are adapted from animations.dev (Emil Kowalski) for
> educational purposes.
