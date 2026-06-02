# The Vocabulary of Motion — Design Spec

**Date:** 2026-06-02
**Status:** Approved (design), pending implementation plan

## Summary

A single-page Next.js site that presents the animation vocabulary from
[animations.dev/vocabulary](https://animations.dev/vocabulary) as a grid of
**21st.dev-style cards**. Each card shows a **live interactive preview**, a
one-line **definition**, a **replay** control, and an expandable **code** tab
with the real snippet driving that demo. Concepts that can't be shown as a
standalone moving demo (performance, principles) appear in a definition-only
**glossary** so the page still covers the whole vocabulary.

The source page defines ~91 terms across ~12 categories. We build live demos for
a curated, genuinely-demoable **~24 terms** spanning every category, and list the
rest as glossary entries.

## Goals

- Faithful to the source vocabulary's terms and definitions.
- 21st.dev presentation quality: live preview + explanation + code + replay.
- Each demo's code tab shows the *actual* code running the preview.
- Architecture that makes adding more terms trivial (typed registry).
- Respects `prefers-reduced-motion`.

## Non-goals

- Not a full course / not reproducing animations.dev's written lessons.
- Not building demos for pure-concept terms (jank, compositing, etc.).
- No backend, no CMS, no auth, no deployment pipeline (just a runnable app).

## Tech stack

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS** for styling
- **Framer Motion (`motion`)** for animation fidelity (springs, layout, stagger)
- A lightweight code-display component (pre/code + copy); syntax highlighting
  optional/minimal to avoid heavy deps.

## Architecture

```
app/
  layout.tsx            # html shell, fonts, dark theme
  globals.css           # Tailwind layers + theme tokens
  page.tsx              # hero + sticky category nav + card grid + glossary
components/
  vocab-card.tsx        # generic card shell: preview / definition / replay / code toggle
  category-nav.tsx      # sticky filter pills; filtering animates grid (layout)
  code-block.tsx        # mono code display + copy button
  glossary.tsx          # definition-only list for conceptual terms
demos/
  enter-exit.tsx
  timing.tsx            # stagger, orchestration, duration vs delay
  easing.tsx            # switchable ease curves + cubic-bezier
  spring.tsx            # tension/damping/mass sliders, bounce, interruptible
  transforms.tsx        # translate/scale/rotate/skew, 3D tilt
  transitions.tsx       # layout animation, accordion, morph
  gestures.tsx          # hover, press, drag, swipe-to-dismiss, shake, ripple
  ambient.tsx           # marquee, pulse, float, typewriter, number ticker, skeleton
lib/
  vocabulary.ts         # typed registry: term -> {category, definition, Demo, code}
  use-reduced-motion.ts # (or use framer-motion's hook) reduced-motion gate
```

### Data model (`lib/vocabulary.ts`)

```ts
type Category =
  | "Enter/Exit" | "Timing" | "Easing" | "Spring"
  | "Transforms" | "Transitions" | "Gestures" | "Ambient";

interface VocabTerm {
  id: string;            // slug, e.g. "stagger"
  name: string;          // "Stagger"
  category: Category;
  definition: string;    // one-line, faithful to source
  Demo: React.ComponentType;  // the live preview component
  code: string;          // the actual snippet shown in the Code tab
  interactive?: boolean; // true => "try it" hint instead of replay
}
```

Each card is rendered generically from a `VocabTerm`. The card shell is
responsible for layout, the replay key (remounting the demo to replay), and the
code toggle. Demos are dumb, self-contained components.

### Replay mechanism

The card holds a `replayKey` integer. Clicking Replay increments it and it's
passed as React `key` to the demo wrapper, forcing a clean remount so the
enter animation plays again. Interactive demos (drag, hover, sliders) show a
"try it" affordance instead.

## Curated demo set (~24)

- **Enter/Exit:** Fade, Slide in, Scale in, Pop in, Reveal
- **Timing:** Stagger, Orchestration, Duration vs Delay
- **Easing:** Easing curves (ease-out/in/in-out/linear switch), Cubic-bezier
- **Spring:** Spring (sliders), Bounce, Interruptible
- **Transforms:** Translate/Scale/Rotate/Skew, 3D tilt
- **Transitions:** Layout animation, Accordion, Morph
- **Gestures:** Hover, Press/Tap, Drag, Swipe to dismiss, Shake, Ripple
- **Ambient:** Marquee, Pulse, Float, Typewriter, Number ticker, Skeleton shimmer

## Glossary (definition-only)

Remaining conceptual terms from the source, grouped: Performance (frame rate,
jank, dropped frame, compositing, will-change, layout thrashing, hardware
acceleration, reduced motion) and Principles (purposeful animation,
anticipation, follow-through, squash & stretch, perceived performance, frequency
of use, spatial consistency, continuity), plus any other source terms not given
a live demo.

## Visual design

- Dark theme: bg `#0a0a0a`, zinc text, single violet/indigo accent.
- Inter (UI) + a mono font (code). Subtle borders, hover glow on cards.
- Hero: "The Vocabulary of Motion" + subtitle + source attribution.
- Sticky category nav: filter pills; grid reflow animates via layout animation.
- Card: ~16:10 preview stage on top, name + category tag, one-line definition,
  Replay (↻) + Code (`</>`) toggle row; code slides in beneath preview.
- Responsive grid: 3 → 2 → 1 columns.

## Accessibility

- Honor `prefers-reduced-motion`: demos fall back to final/static state.
- Keyboard-focusable replay/code controls; visible focus rings.
- Sufficient contrast for text on dark bg.

## Success criteria

- `npm run dev` serves the page; all ~24 demos animate correctly.
- Each card's code tab matches the demo's behavior.
- Category filtering works and animates.
- Reduced-motion mode disables motion gracefully.
- Glossary covers remaining source terms.

## Attribution

Page credits animations.dev (Emil Kowalski) as the source of the vocabulary and
definitions; this is an educational representation, not a copy of the course.
