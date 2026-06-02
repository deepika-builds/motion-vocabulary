import type { ComponentType } from "react";
import * as EnterExit from "@/demos/enter-exit";
import * as Timing from "@/demos/timing";
import * as Easing from "@/demos/easing";
import * as Spring from "@/demos/spring";
import * as Transforms from "@/demos/transforms";
import * as Transitions from "@/demos/transitions";
import * as Gestures from "@/demos/gestures";
import * as Ambient from "@/demos/ambient";

export const CATEGORIES = [
  "Enter/Exit",
  "Timing",
  "Easing",
  "Spring",
  "Transforms",
  "Transitions",
  "Gestures",
  "Ambient",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface VocabTerm {
  id: string;
  name: string;
  category: Category;
  definition: string;
  Demo: ComponentType;
  code: string;
  /** Interactive demos invite the user to play instead of offering a replay. */
  interactive?: boolean;
}

export const VOCABULARY: VocabTerm[] = [
  // ── Enter / Exit ──────────────────────────────────────────────
  {
    id: "fade",
    name: "Fade",
    category: "Enter/Exit",
    definition: "An element appears or disappears by changing opacity.",
    Demo: EnterExit.FadeDemo,
    code: `<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
/>`,
  },
  {
    id: "slide",
    name: "Slide in",
    category: "Enter/Exit",
    definition: "An element enters by sliding in from off to its place.",
    Demo: EnterExit.SlideDemo,
    code: `<motion.div
  initial={{ opacity: 0, x: -60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
/>`,
  },
  {
    id: "scale-in",
    name: "Scale in",
    category: "Enter/Exit",
    definition: "An element grows from smaller to full size, paired with a fade.",
    Demo: EnterExit.ScaleInDemo,
    code: `<motion.div
  initial={{ opacity: 0, scale: 0.6 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
/>`,
  },
  {
    id: "pop-in",
    name: "Pop in",
    category: "Enter/Exit",
    definition: "An element appears with a slight overshoot, bouncing into place.",
    Demo: EnterExit.PopInDemo,
    code: `<motion.div
  initial={{ opacity: 0, scale: 0.3 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ type: "spring", stiffness: 500, damping: 12 }}
/>`,
  },
  {
    id: "reveal",
    name: "Reveal",
    category: "Enter/Exit",
    definition: "Content is uncovered gradually by animating a clip-path.",
    Demo: EnterExit.RevealDemo,
    code: `<motion.div
  initial={{ clipPath: "inset(0 100% 0 0)" }}
  animate={{ clipPath: "inset(0 0% 0 0)" }}
  transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
/>`,
  },

  // ── Timing ────────────────────────────────────────────────────
  {
    id: "stagger",
    name: "Stagger",
    category: "Timing",
    definition: "Animate several items one after another with a small delay between each.",
    Demo: Timing.StaggerDemo,
    code: `<motion.div
  initial="hidden"
  animate="show"
  variants={{ show: { transition: { staggerChildren: 0.12 } } }}
>
  {items.map((i) => (
    <motion.div key={i} variants={{
      hidden: { opacity: 0, y: 20 },
      show:   { opacity: 1, y: 0 },
    }} />
  ))}
</motion.div>`,
  },
  {
    id: "orchestration",
    name: "Orchestration",
    category: "Timing",
    definition: "Deliberately timing multiple animations so they feel like one coordinated motion.",
    Demo: Timing.OrchestrationDemo,
    code: `// Parent delays then staggers its children
variants={{
  show: { transition: { delayChildren: 0.25, staggerChildren: 0.1 } },
}}`,
  },
  {
    id: "duration-delay",
    name: "Duration vs Delay",
    category: "Timing",
    definition: "Duration is how long an animation takes; delay is the wait before it starts.",
    Demo: Timing.DurationDelayDemo,
    code: `// delay: waits, then moves
transition={{ duration: 0.6, delay: 0.6 }}

// duration: moves slowly, no wait
transition={{ duration: 1.4 }}`,
  },

  // ── Easing ────────────────────────────────────────────────────
  {
    id: "easing",
    name: "Easing curves",
    category: "Easing",
    definition: "The rate an animation speeds up or slows down — ease-out is the UI default.",
    Demo: Easing.EasingDemo,
    interactive: true,
    code: `const CURVES = {
  "ease-out":    [0, 0, 0.2, 1],   // starts fast, ends slow (default)
  "ease-in":     [0.4, 0, 1, 1],   // starts slow, ends fast
  "ease-in-out": [0.4, 0, 0.2, 1], // slow, fast, slow
  linear:        "linear",         // constant speed
};

<motion.div animate={{ x: 224 }} transition={{ ease: CURVES[active] }} />`,
  },
  {
    id: "cubic-bezier",
    name: "Cubic-bezier",
    category: "Easing",
    definition: "A custom easing curve you define for precise control — here, an overshoot.",
    Demo: Easing.CubicBezierDemo,
    code: `<motion.div
  initial={{ y: -36, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
/>`,
  },

  // ── Spring ────────────────────────────────────────────────────
  {
    id: "spring",
    name: "Spring",
    category: "Spring",
    definition: "Motion driven by physics — stiffness, damping, mass — instead of a fixed duration.",
    Demo: Spring.SpringDemo,
    interactive: true,
    code: `<motion.div
  layout
  transition={{ type: "spring", stiffness, damping, mass }}
/>
// stiffness → snappier · damping → less bounce · mass → heavier`,
  },
  {
    id: "bounce",
    name: "Bounce",
    category: "Spring",
    definition: "A spring that overshoots and settles, adding playfulness.",
    Demo: Spring.BounceDemo,
    code: `<motion.div
  initial={{ y: -50 }}
  animate={{ y: 0 }}
  transition={{ type: "spring", stiffness: 400, damping: 8 }}
/>`,
  },
  {
    id: "interruptible",
    name: "Interruptible",
    category: "Spring",
    definition: "An animation that can be smoothly redirected mid-flight instead of finishing first.",
    Demo: Spring.InterruptibleDemo,
    interactive: true,
    code: `// Update the target while it's still moving —
// the spring carries its current velocity into the new path.
<motion.div
  animate={{ x: target.x, y: target.y }}
  transition={{ type: "spring", stiffness: 120, damping: 14 }}
/>`,
  },

  // ── Transforms ────────────────────────────────────────────────
  {
    id: "transforms",
    name: "Translate · Scale · Rotate · Skew",
    category: "Transforms",
    definition: "The core 2D transforms: move, resize, spin, and slant an element.",
    Demo: Transforms.TransformsDemo,
    code: `animate={{ x: [0, 12, 0] }}        // translate
animate={{ scale: [1, 1.25, 1] }}  // scale
animate={{ rotate: [0, 90, 0] }}   // rotate
animate={{ skewX: [0, 24, 0] }}    // skew`,
  },
  {
    id: "tilt-3d",
    name: "3D tilt",
    category: "Transforms",
    definition: "Rotate in 3D space (rotateX / rotateY) under a perspective to add depth.",
    Demo: Transforms.Tilt3DDemo,
    interactive: true,
    code: `<div style={{ perspective: 600 }}>
  <motion.div
    style={{ transformStyle: "preserve-3d" }}
    animate={{ rotateX, rotateY }}     // from pointer position
    transition={{ type: "spring", stiffness: 200, damping: 20 }}
  />
</div>`,
  },

  // ── Transitions ───────────────────────────────────────────────
  {
    id: "layout",
    name: "Layout animation",
    category: "Transitions",
    definition: "When an element's size or position changes, it animates to the new spot instead of snapping.",
    Demo: Transitions.LayoutDemo,
    interactive: true,
    code: `// Just add the \`layout\` prop. Reorder the array and
// Framer Motion animates each item to its new position.
<motion.div layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />`,
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "Transitions",
    definition: "A section smoothly expands and collapses its height to show or hide content.",
    Demo: Transitions.AccordionDemo,
    interactive: true,
    code: `<AnimatePresence initial={false}>
  {open && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
    />
  )}
</AnimatePresence>`,
  },
  {
    id: "morph",
    name: "Morph",
    category: "Transitions",
    definition: "One shape smoothly turns into another — like the Dynamic Island.",
    Demo: Transitions.MorphDemo,
    interactive: true,
    code: `<motion.button layout transition={{ type: "spring", stiffness: 400, damping: 30 }}>
  <motion.span layout className="dot" />
  <AnimatePresence>
    {expanded && <motion.span animate={{ width: "auto", opacity: 1 }}>…</motion.span>}
  </AnimatePresence>
</motion.button>`,
  },

  // ── Gestures ──────────────────────────────────────────────────
  {
    id: "hover",
    name: "Hover",
    category: "Gestures",
    definition: "A visual change when the cursor moves over an element.",
    Demo: Gestures.HoverDemo,
    interactive: true,
    code: `<motion.div
  whileHover={{ scale: 1.08, boxShadow: "0 20px 40px -12px rgba(139,124,246,.6)" }}
  transition={{ type: "spring", stiffness: 400, damping: 20 }}
/>`,
  },
  {
    id: "press",
    name: "Press / Tap",
    category: "Gestures",
    definition: "A subtle scale-down when an element is clicked, so it feels physical.",
    Demo: Gestures.PressDemo,
    interactive: true,
    code: `<motion.button
  whileTap={{ scale: 0.92 }}
  transition={{ type: "spring", stiffness: 600, damping: 18 }}
/>`,
  },
  {
    id: "drag",
    name: "Drag",
    category: "Gestures",
    definition: "Moving an element by grabbing it, with elastic constraints.",
    Demo: Gestures.DragDemo,
    interactive: true,
    code: `<motion.div
  drag
  dragConstraints={{ left: -90, right: 90, top: -50, bottom: 50 }}
  dragElastic={0.3}
  whileDrag={{ scale: 1.1 }}
/>`,
  },
  {
    id: "swipe-dismiss",
    name: "Swipe to dismiss",
    category: "Gestures",
    definition: "Dragging an element off-screen to close it, like a drawer or toast.",
    Demo: Gestures.SwipeDismissDemo,
    interactive: true,
    code: `<motion.div
  drag="x"
  onDragEnd={(_, info) => {
    if (Math.abs(info.offset.x) > 100) dismiss();
  }}
  exit={{ x: 300, opacity: 0 }}
/>`,
  },
  {
    id: "shake",
    name: "Shake",
    category: "Gestures",
    definition: "A quick side-to-side jitter signaling an error or rejected input.",
    Demo: Gestures.ShakeDemo,
    interactive: true,
    code: `controls.start({
  x: [0, -10, 10, -8, 8, -4, 4, 0],
  transition: { duration: 0.5 },
});`,
  },
  {
    id: "ripple",
    name: "Ripple",
    category: "Gestures",
    definition: "A circle expanding from the point of a tap, confirming the press.",
    Demo: Gestures.RippleDemo,
    interactive: true,
    code: `<motion.span
  style={{ left: x, top: y }}
  initial={{ width: 0, height: 0, opacity: 0.6 }}
  animate={{ width: 220, height: 220, x: -110, y: -110, opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
/>`,
  },

  // ── Ambient ───────────────────────────────────────────────────
  {
    id: "marquee",
    name: "Marquee",
    category: "Ambient",
    definition: "Text or content that scrolls continuously in a loop.",
    Demo: Ambient.MarqueeDemo,
    code: `<motion.div
  animate={{ x: ["0%", "-50%"] }}
  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
>
  {[...items, ...items]}
</motion.div>`,
  },
  {
    id: "pulse",
    name: "Pulse",
    category: "Ambient",
    definition: "A gentle repeating scale or opacity change to draw attention.",
    Demo: Ambient.PulseDemo,
    code: `<motion.div
  animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
/>`,
  },
  {
    id: "float",
    name: "Float",
    category: "Ambient",
    definition: "A gentle, continuous up-and-down drift that makes a static element feel alive.",
    Demo: Ambient.FloatDemo,
    code: `<motion.div
  animate={{ y: [0, -12, 0] }}
  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
/>`,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    category: "Ambient",
    definition: "Text appearing one character at a time, as if being typed.",
    Demo: Ambient.TypewriterDemo,
    code: `// reveal one more character on a timer
useEffect(() => {
  const t = setTimeout(() => setN((c) => c + 1), 55);
  return () => clearTimeout(t);
}, [n]);

return <p>{full.slice(0, n)}<Caret /></p>;`,
  },
  {
    id: "number-ticker",
    name: "Number ticker",
    category: "Ambient",
    definition: "Digits counting up to a value, using tabular (fixed-width) numerals.",
    Demo: Ambient.NumberTickerDemo,
    code: `const count = useMotionValue(0);
animate(count, 2847, { duration: 2, ease: [0.16, 1, 0.3, 1] });
// render with \`tabular-nums\` so digits don't shift`,
  },
  {
    id: "skeleton",
    name: "Skeleton shimmer",
    category: "Ambient",
    definition: "A placeholder with a moving sheen shown while content loads.",
    Demo: Ambient.SkeletonDemo,
    code: `<div className="relative overflow-hidden bg-white/[0.06]">
  <div className="absolute inset-0 -translate-x-full animate-shimmer
                  bg-gradient-to-r from-transparent via-white/10 to-transparent" />
</div>`,
  },
];

export const GLOSSARY: { group: string; terms: { name: string; definition: string }[] }[] = [
  {
    group: "Performance",
    terms: [
      { name: "Frame rate (FPS)", definition: "Frames drawn per second. 60fps is the baseline; 120fps on newer displays." },
      { name: "Jank", definition: "Visible stutter when the browser drops frames because it can't keep up." },
      { name: "Dropped frame", definition: "A frame the browser missed its deadline to draw, causing a tiny hitch." },
      { name: "Compositing", definition: "Letting the GPU move or fade an element on its own layer without redoing layout or paint." },
      { name: "will-change", definition: "A CSS hint that an element is about to animate, so the browser can promote it ahead of time." },
      { name: "Layout thrashing", definition: "Animating width, height, top, or left forces the browser to recalculate layout repeatedly." },
      { name: "Hardware acceleration", definition: "Animating transform and opacity lets the GPU keep motion smooth." },
      { name: "Reduced motion", definition: "Respecting prefers-reduced-motion by toning down or removing motion." },
    ],
  },
  {
    group: "Principles",
    terms: [
      { name: "Purposeful animation", definition: "Motion should orient, give feedback, or show relationships — not just decorate." },
      { name: "Anticipation", definition: "A small wind-up in the opposite direction before a move, hinting at what's coming." },
      { name: "Follow-through", definition: "Parts of an element keep moving and settle slightly after the main motion stops." },
      { name: "Squash & stretch", definition: "Deforming an element as it moves to convey weight, speed, and flexibility." },
      { name: "Perceived performance", definition: "The right animation makes an interface feel faster, even when it isn't." },
      { name: "Frequency of use", definition: "The more often a user sees an animation, the shorter and subtler it should be." },
      { name: "Spatial consistency", definition: "Animate so an element keeps its identity and position across states." },
      { name: "Continuity transition", definition: "A change that keeps the user oriented by visually connecting before and after." },
    ],
  },
];
