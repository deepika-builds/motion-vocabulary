import type { ComponentType } from "react";
import * as EE from "@/demos/enter-exit";
import * as TI from "@/demos/timing";
import * as EA from "@/demos/easing";
import * as SP from "@/demos/spring";
import * as TR from "@/demos/transforms";
import * as TN from "@/demos/transitions";
import * as SC from "@/demos/scroll";
import * as GE from "@/demos/gestures";
import * as AM from "@/demos/ambient";
import * as FX from "@/demos/effects";
import * as PR from "@/demos/principles";

export const CATEGORIES = [
  "Enter/Exit",
  "Timing",
  "Easing",
  "Spring",
  "Transforms",
  "Transitions",
  "Scroll",
  "Gestures",
  "Ambient",
  "Polish & Effects",
  "Principles",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface VocabTerm {
  id: string;
  name: string;
  category: Category;
  definition: string;
  /** Live demo. Omit for abstract "concept" terms shown as definition-only cards. */
  Demo?: ComponentType;
  /** Code snippet for the Code tab. Omit to hide the toggle. */
  code?: string;
  /** Interactive/looping demos invite the user to play instead of offering a replay. */
  interactive?: boolean;
}

export const VOCABULARY: VocabTerm[] = [
  // ── Enter / Exit ──────────────────────────────────────────────
  {
    id: "fade",
    name: "Fade",
    category: "Enter/Exit",
    definition: "An element appears or disappears by changing opacity.",
    Demo: EE.FadeDemo,
    code: `<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
  transition={{ duration: 0.6, ease: "easeOut" }} />`,
  },
  {
    id: "slide",
    name: "Slide in",
    category: "Enter/Exit",
    definition: "An element enters by sliding in from off-screen.",
    Demo: EE.SlideDemo,
    code: `<motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />`,
  },
  {
    id: "scale-in",
    name: "Scale in",
    category: "Enter/Exit",
    definition: "An element grows from smaller to full size, often paired with a fade.",
    Demo: EE.ScaleInDemo,
    code: `<motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} />`,
  },
  {
    id: "pop-in",
    name: "Pop in",
    category: "Enter/Exit",
    definition: "An element appears with a slight overshoot, like it bounces into place.",
    Demo: EE.PopInDemo,
    code: `transition={{ type: "spring", stiffness: 500, damping: 12 }}`,
  },
  {
    id: "reveal",
    name: "Reveal",
    category: "Enter/Exit",
    definition: "Content is uncovered gradually, often by animating a clip-path or mask.",
    Demo: EE.RevealDemo,
    code: `initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }}`,
  },
  {
    id: "enter-exit",
    name: "Enter / Exit",
    category: "Enter/Exit",
    definition: "The animation an element plays when it's added to or removed from the screen.",
    Demo: EE.EnterExitDemo,
    interactive: true,
    code: `<AnimatePresence>
  {show && <motion.div initial={{ scale: 0.5, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} />}
</AnimatePresence>`,
  },

  // ── Timing ────────────────────────────────────────────────────
  {
    id: "stagger",
    name: "Stagger",
    category: "Timing",
    definition: "Animate several items one after another with a small delay between each.",
    Demo: TI.StaggerDemo,
    code: `variants={{ show: { transition: { staggerChildren: 0.12 } } }}`,
  },
  {
    id: "orchestration",
    name: "Orchestration",
    category: "Timing",
    definition: "Deliberately timing multiple animations so they feel like one coordinated motion.",
    Demo: TI.OrchestrationDemo,
    code: `variants={{ show: { transition: { delayChildren: 0.25, staggerChildren: 0.1 } } }}`,
  },
  {
    id: "duration",
    name: "Duration",
    category: "Timing",
    definition: "How long an animation takes.",
    Demo: TI.DurationDemo,
    code: `transition={{ duration: 0.4 }}   // vs  transition={{ duration: 1.6 }}`,
  },
  {
    id: "delay",
    name: "Delay",
    category: "Timing",
    definition: "Time before an animation starts.",
    Demo: TI.DelayDemo,
    code: `transition={{ duration: 0.6, delay: 0.8 }}`,
  },
  {
    id: "keyframes",
    name: "Keyframes",
    category: "Timing",
    definition: "Defined points in an animation (0%, 50%, 100%) that the browser fills the gaps between.",
    Demo: TI.KeyframesDemo,
    interactive: true,
    code: `animate={{ x: [-60, 0, 60, 0, -60], borderRadius: ["30%", "50%", "30%", "50%", "30%"] }}`,
  },
  {
    id: "interpolation",
    name: "Interpolation / Tween",
    category: "Timing",
    definition: "Generating all the in-between frames between a start and end value, so motion is continuous.",
  },
  {
    id: "fill-mode",
    name: "Fill mode",
    category: "Timing",
    definition: "Whether an element keeps its first or last frame's styles before and after the animation runs.",
  },
  {
    id: "stepped",
    name: "Stepped animation",
    category: "Timing",
    definition: "An animation divided into discrete steps, like a clock's second hand or a countdown.",
    Demo: TI.SteppedDemo,
    interactive: true,
    code: `// advance by a fixed step on a timer (or CSS steps())
animate={{ rotate: step * 30 }} transition={{ type: "spring", stiffness: 500 }}`,

  },

  // ── Easing ────────────────────────────────────────────────────
  {
    id: "easing",
    name: "Easing",
    category: "Easing",
    definition: "The rate at which an animation speeds up or slows down.",
    Demo: EA.EasingDemo,
    interactive: true,
    code: `// the four standard curves, racing together
"ease-out": [0,0,.2,1] · "ease-in": [.4,0,1,1] · "ease-in-out": [.4,0,.2,1] · "linear"`,
  },
  {
    id: "ease-out",
    name: "Ease-out",
    category: "Easing",
    definition: "Starts fast, ends slow. The default for most UI and anything responding to the user.",
    Demo: EA.EaseOutDemo,
    interactive: true,
    code: `transition={{ ease: [0, 0, 0.2, 1] }}`,
  },
  {
    id: "ease-in",
    name: "Ease-in",
    category: "Easing",
    definition: "Starts slow, ends fast. Usually avoided for UI; can feel sluggish.",
    Demo: EA.EaseInDemo,
    interactive: true,
    code: `transition={{ ease: [0.4, 0, 1, 1] }}`,
  },
  {
    id: "ease-in-out",
    name: "Ease-in-out",
    category: "Easing",
    definition: "Slow, fast, slow. Good for elements already on screen moving from A to B.",
    Demo: EA.EaseInOutDemo,
    interactive: true,
    code: `transition={{ ease: [0.4, 0, 0.2, 1] }}`,
  },
  {
    id: "linear",
    name: "Linear",
    category: "Easing",
    definition: "Constant speed. Avoid for UI; reserve for spinners or marquees.",
    Demo: EA.LinearDemo,
    interactive: true,
    code: `transition={{ ease: "linear" }}`,
  },
  {
    id: "cubic-bezier",
    name: "Cubic-bezier",
    category: "Easing",
    definition: "A custom easing curve you define for precise control — here, an overshoot.",
    Demo: EA.CubicBezierDemo,
    interactive: true,
    code: `transition={{ ease: [0.34, 1.56, 0.64, 1] }}`,
  },
  {
    id: "asymmetric-easing",
    name: "Asymmetric easing",
    category: "Easing",
    definition: "A curve that accelerates and decelerates at different rates.",
    Demo: EA.AsymmetricEasingDemo,
    interactive: true,
    code: `transition={{ ease: [0.85, 0, 0.15, 1] }}  // slow build, sharp finish`,
  },

  // ── Spring ────────────────────────────────────────────────────
  {
    id: "spring",
    name: "Spring",
    category: "Spring",
    definition: "Motion driven by physics — stiffness, damping, mass — instead of a fixed duration.",
    Demo: SP.SpringDemo,
    interactive: true,
    code: `transition={{ type: "spring", stiffness, damping, mass }}`,
  },
  {
    id: "stiffness",
    name: "Stiffness / Tension",
    category: "Spring",
    definition: "How strongly the spring pulls toward its target. Higher feels snappier.",
    Demo: SP.StiffnessDemo,
    interactive: true,
    code: `{ type: "spring", stiffness: 80 }   // vs  stiffness: 600`,
  },
  {
    id: "damping",
    name: "Damping",
    category: "Spring",
    definition: "How quickly a spring settles. Lower damping means more bounce and oscillation.",
    Demo: SP.DampingDemo,
    interactive: true,
    code: `{ type: "spring", damping: 5 }   // bouncy   vs   damping: 30`,
  },
  {
    id: "mass",
    name: "Mass",
    category: "Spring",
    definition: "How heavy the animated element feels. More mass makes it slower.",
    Demo: SP.MassDemo,
    interactive: true,
    code: `{ type: "spring", mass: 0.5 }   // light   vs   mass: 3`,
  },
  {
    id: "bounce",
    name: "Bounce",
    category: "Spring",
    definition: "A spring that overshoots and settles, adding playfulness.",
    Demo: SP.BounceDemo,
    code: `transition={{ type: "spring", stiffness: 400, damping: 8 }}`,
  },
  {
    id: "interruptible",
    name: "Interruptible",
    category: "Spring",
    definition: "An animation that can be smoothly redirected mid-flight instead of finishing first.",
    Demo: SP.InterruptibleDemo,
    interactive: true,
    code: `// update the target while moving — the spring carries its velocity
animate={{ x: target.x, y: target.y }} transition={{ type: "spring" }}`,
  },
  {
    id: "perceptual-duration",
    name: "Perceptual duration",
    category: "Spring",
    definition: "How long a spring feels finished, even though it keeps micro-settling.",
  },
  {
    id: "momentum",
    name: "Momentum",
    category: "Spring",
    definition: "Motion that carries velocity, especially after a drag or interruption.",
  },
  {
    id: "velocity",
    name: "Velocity",
    category: "Spring",
    definition: "How fast and in which direction an element is moving.",
  },

  // ── Transforms ────────────────────────────────────────────────
  {
    id: "translate",
    name: "Translate",
    category: "Transforms",
    definition: "Move an element along the X or Y axis.",
    Demo: TR.TranslateDemo,
    interactive: true,
    code: `animate={{ x: [-20, 20] }}`,
  },
  {
    id: "scale",
    name: "Scale",
    category: "Transforms",
    definition: "Make an element bigger or smaller.",
    Demo: TR.ScaleDemo,
    interactive: true,
    code: `animate={{ scale: [0.8, 1.25] }}`,
  },
  {
    id: "rotate",
    name: "Rotate",
    category: "Transforms",
    definition: "Spin an element around a point.",
    Demo: TR.RotateDemo,
    interactive: true,
    code: `animate={{ rotate: [0, 180] }}`,
  },
  {
    id: "skew",
    name: "Skew",
    category: "Transforms",
    definition: "Slant an element along the X or Y axis, shearing it out of its rectangle.",
    Demo: TR.SkewDemo,
    interactive: true,
    code: `animate={{ skewX: [-20, 20] }}`,
  },
  {
    id: "tilt-3d",
    name: "3D tilt / Flip",
    category: "Transforms",
    definition: "Rotate in 3D space (rotateX / rotateY) under a perspective to add depth.",
    Demo: TR.Tilt3DDemo,
    interactive: true,
    code: `<div style={{ perspective: 600 }}>
  <motion.div style={{ transformStyle: "preserve-3d" }} animate={{ rotateX, rotateY }} />
</div>`,
  },
  {
    id: "perspective",
    name: "Perspective",
    category: "Transforms",
    definition: "How strong the 3D effect looks — a lower value exaggerates depth.",
    Demo: TR.PerspectiveDemo,
    interactive: true,
    code: `<div style={{ perspective: 250 }}>…</div>   // lower = more dramatic`,
  },
  {
    id: "transform-origin",
    name: "Transform origin",
    category: "Transforms",
    definition: "The anchor point a scale or rotation grows or spins from.",
    Demo: TR.TransformOriginDemo,
    interactive: true,
    code: `style={{ transformOrigin: "top left" }}`,
  },
  {
    id: "origin-aware",
    name: "Origin-aware animation",
    category: "Transforms",
    definition: "Elements animate from their trigger rather than from their own center.",
    Demo: TR.OriginAwareDemo,
    interactive: true,
    code: `style={{ transformOrigin: "top center" }}
initial={{ scale: 0.6 }} animate={{ scale: 1 }}`,
  },

  // ── Transitions ───────────────────────────────────────────────
  {
    id: "layout",
    name: "Layout animation",
    category: "Transitions",
    definition: "When an element's size or position changes, it animates to the new spot instead of snapping.",
    Demo: TN.LayoutDemo,
    interactive: true,
    code: `<motion.div layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />`,
  },
  {
    id: "accordion",
    name: "Accordion / Collapse",
    category: "Transitions",
    definition: "A section smoothly expands and collapses its height to show or hide content.",
    Demo: TN.AccordionDemo,
    interactive: true,
    code: `<motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} />`,
  },
  {
    id: "morph",
    name: "Morph",
    category: "Transitions",
    definition: "One shape smoothly turns into another shape, e.g. the Dynamic Island.",
    Demo: TN.MorphDemo,
    interactive: true,
    code: `<motion.button layout transition={{ type: "spring", stiffness: 400, damping: 30 }} />`,
  },
  {
    id: "shared-element",
    name: "Shared element transition",
    category: "Transitions",
    definition: "An element travels and transforms from one position into another.",
    Demo: TN.SharedElementDemo,
    interactive: true,
    code: `<motion.div layoutId={\`card-\${id}\`} />   // same layoutId in both states`,
  },
  {
    id: "direction-aware",
    name: "Direction-aware transition",
    category: "Transitions",
    definition: "Content slides one way going forward and the opposite way going back.",
    Demo: TN.DirectionAwareDemo,
    interactive: true,
    code: `variants={{
  enter: (d) => ({ x: d > 0 ? 160 : -160 }),
  exit:  (d) => ({ x: d > 0 ? -160 : 160 }),
}}`,
  },
  {
    id: "crossfade",
    name: "Crossfade",
    category: "Transitions",
    definition: "One element fades out as another fades in, in the same spot.",
    Demo: EE.CrossfadeDemo,
    interactive: true,
    code: `<AnimatePresence>
  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
</AnimatePresence>`,
  },
  {
    id: "continuity",
    name: "Continuity transition",
    category: "Transitions",
    definition: "A change that keeps the user oriented by visually connecting before and after.",
  },
  {
    id: "carousel",
    name: "Carousel / Slider",
    category: "Transitions",
    definition: "A horizontal pager that slides and snaps between slides, with dot indicators.",
    Demo: TN.CarouselDemo,
    interactive: true,
    code: `<motion.div className="flex" animate={{ x: -index * slideWidth }}
  transition={{ type: "spring", stiffness: 300, damping: 30 }} />`,
  },

  // ── Scroll ────────────────────────────────────────────────────
  {
    id: "scroll-reveal",
    name: "Scroll reveal",
    category: "Scroll",
    definition: "Elements fade or slide into place as they enter the viewport.",
    Demo: SC.ScrollRevealDemo,
    interactive: true,
    code: `<motion.div initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.6 }} />`,
  },
  {
    id: "scroll-driven",
    name: "Scroll-driven animation",
    category: "Scroll",
    definition: "An animation whose progress is tied directly to scroll position.",
    Demo: SC.ScrollDrivenDemo,
    interactive: true,
    code: `const { scrollYProgress } = useScroll({ container });
const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);`,
  },
  {
    id: "parallax",
    name: "Parallax",
    category: "Scroll",
    definition: "Background and foreground move at different speeds while scrolling, creating depth.",
    Demo: SC.ParallaxDemo,
    interactive: true,
    code: `const bgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
const fgY = useTransform(scrollYProgress, [0, 1], [0, -30]);`,
  },
  {
    id: "page-transition",
    name: "Page transition",
    category: "Scroll",
    definition: "An animation that plays when navigating from one page or route to another.",
    Demo: SC.PageTransitionDemo,
    interactive: true,
    code: `<AnimatePresence mode="popLayout" custom={dir}>
  <motion.div key={page} variants={pageVariants} … />
</AnimatePresence>`,
  },
  {
    id: "view-transition",
    name: "View transition",
    category: "Scroll",
    definition: "The browser morphs between two states or pages, connecting shared elements.",
    Demo: SC.ViewTransitionDemo,
    interactive: true,
    code: `// shared layoutId morphs the card into the full detail view
<motion.div layoutId="vt-card" />`,
  },

  // ── Gestures ──────────────────────────────────────────────────
  {
    id: "hover",
    name: "Hover",
    category: "Gestures",
    definition: "A visual change when the cursor moves over an element.",
    Demo: GE.HoverDemo,
    interactive: true,
    code: `whileHover={{ scale: 1.08 }}`,
  },
  {
    id: "press",
    name: "Press / Tap",
    category: "Gestures",
    definition: "A subtle scale-down when an element is clicked, so it feels physical.",
    Demo: GE.PressDemo,
    interactive: true,
    code: `whileTap={{ scale: 0.92 }}`,
  },
  {
    id: "hold-to-confirm",
    name: "Hold to confirm",
    category: "Gestures",
    definition: "A progress effect that fills up while the user holds a button.",
    Demo: GE.HoldToConfirmDemo,
    interactive: true,
    code: `onPointerDown={() => animate(progress, 1, { duration: 1.2, onComplete })}
onPointerUp={() => animate(progress, 0)}`,
  },
  {
    id: "drag",
    name: "Drag",
    category: "Gestures",
    definition: "Moving an element by grabbing it, with elastic constraints.",
    Demo: GE.DragDemo,
    interactive: true,
    code: `<motion.div drag dragConstraints={{ left: -90, right: 90 }} dragElastic={0.3} />`,
  },
  {
    id: "drag-reorder",
    name: "Drag to reorder",
    category: "Gestures",
    definition: "Dragging items in a list to rearrange them, while the others shift.",
    Demo: GE.DragToReorderDemo,
    interactive: true,
    code: `<Reorder.Group axis="y" values={items} onReorder={setItems}>
  {items.map((i) => <Reorder.Item key={i} value={i}>{i}</Reorder.Item>)}
</Reorder.Group>`,
  },
  {
    id: "swipe-dismiss",
    name: "Swipe to dismiss",
    category: "Gestures",
    definition: "Dragging an element off-screen to close it, like a drawer or toast.",
    Demo: GE.SwipeDismissDemo,
    interactive: true,
    code: `onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 100) dismiss() }}`,
  },
  {
    id: "rubber-banding",
    name: "Rubber-banding",
    category: "Gestures",
    definition: "Resistance and snap-back when you drag past a boundary (the iOS overscroll feel).",
    Demo: GE.RubberBandingDemo,
    interactive: true,
    code: `<motion.div drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={0.85} />`,
  },
  {
    id: "shake",
    name: "Shake / Wiggle",
    category: "Gestures",
    definition: "A quick side-to-side jitter signaling an error or rejected input.",
    Demo: GE.ShakeDemo,
    interactive: true,
    code: `controls.start({ x: [0, -10, 10, -8, 8, -4, 4, 0], transition: { duration: 0.5 } })`,
  },
  {
    id: "ripple",
    name: "Ripple",
    category: "Gestures",
    definition: "A circle expanding from the point of a tap, confirming the press.",
    Demo: GE.RippleDemo,
    interactive: true,
    code: `initial={{ width: 0, opacity: 0.6 }} animate={{ width: 220, opacity: 0 }}`,
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "Gestures",
    definition: "A small label that fades and scales in from its anchor on hover or focus.",
    Demo: GE.TooltipDemo,
    interactive: true,
    code: `<AnimatePresence>
  {show && <motion.div style={{ transformOrigin: "bottom center" }}
    initial={{ opacity: 0, scale: 0.8, y: 6 }} animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.8 }} />}
</AnimatePresence>`,
  },
  {
    id: "pull-to-refresh",
    name: "Pull to refresh",
    category: "Gestures",
    definition: "Drag a list down past the top to trigger a refresh, with a spinner that appears as you pull.",
    Demo: GE.PullToRefreshDemo,
    interactive: true,
    code: `<motion.div drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.6, bottom: 0 }}
  onDragEnd={(_, info) => info.offset.y > 70 && refresh()} />`,
  },

  // ── Ambient ───────────────────────────────────────────────────
  {
    id: "marquee",
    name: "Marquee",
    category: "Ambient",
    definition: "Text or content that scrolls continuously in a loop.",
    Demo: AM.MarqueeDemo,
    interactive: true,
    code: `animate={{ x: ["0%", "-50%"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}`,
  },
  {
    id: "loop",
    name: "Loop",
    category: "Ambient",
    definition: "An animation that repeats, a set number of times or infinitely.",
    Demo: AM.LoopDemo,
    interactive: true,
    code: `transition={{ repeat: Infinity }}   // or repeat: 3`,
  },
  {
    id: "alternate",
    name: "Alternate (yoyo)",
    category: "Ambient",
    definition: "A loop that plays forward then reverses each iteration.",
    Demo: AM.AlternateDemo,
    interactive: true,
    code: `transition={{ repeat: Infinity, repeatType: "reverse" }}`,
  },
  {
    id: "orbit",
    name: "Orbit",
    category: "Ambient",
    definition: "An element circling around another in a continuous path.",
    Demo: AM.OrbitDemo,
    interactive: true,
    code: `// rotate a wrapper; the child sits off-center
animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}`,
  },
  {
    id: "pulse",
    name: "Pulse",
    category: "Ambient",
    definition: "A gentle repeating scale or opacity change to draw attention.",
    Demo: AM.PulseDemo,
    interactive: true,
    code: `animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}`,
  },
  {
    id: "float",
    name: "Float",
    category: "Ambient",
    definition: "A gentle, continuous up-and-down drift that makes a static element feel alive.",
    Demo: AM.FloatDemo,
    interactive: true,
    code: `animate={{ y: [0, -12, 0] }} transition={{ duration: 2.4, repeat: Infinity }}`,
  },
  {
    id: "idle",
    name: "Idle animation",
    category: "Ambient",
    definition: "Subtle motion that plays while an element is just sitting there.",
    Demo: AM.IdleDemo,
    interactive: true,
    code: `animate={{ scale: [1, 1.06, 1], rotate: [0, 3, -3, 0] }}`,
  },

  // ── Effects ───────────────────────────────────────────────────
  {
    id: "blur",
    name: "Blur",
    category: "Polish & Effects",
    definition: "A blur filter used to soften an element or mask tiny imperfections.",
    Demo: FX.BlurDemo,
    interactive: true,
    code: `animate={{ filter: ["blur(0px)", "blur(8px)", "blur(0px)"] }}`,
  },
  {
    id: "clip-path",
    name: "Clip-path",
    category: "Polish & Effects",
    definition: "Clipping an element to a shape, used for reveals, masks, and before/after sliders.",
    Demo: FX.ClipPathDemo,
    interactive: true,
    code: `animate={{ clipPath: ["circle(20% at 50% 50%)", "circle(75% at 50% 50%)"] }}`,
  },
  {
    id: "mask",
    name: "Mask",
    category: "Polish & Effects",
    definition: "Revealing parts of an element using a shape or gradient — like clip-path, but with soft edges.",
    Demo: FX.MaskDemo,
    interactive: true,
    code: `style={{ maskImage: "radial-gradient(circle, #000 40px, transparent 80px)" }}`,
  },
  {
    id: "before-after",
    name: "Before / after slider",
    category: "Polish & Effects",
    definition: "A draggable divider that wipes between two overlaid images to compare them.",
    Demo: FX.BeforeAfterDemo,
    interactive: true,
    code: `const clip = useTransform(x, (v) => \`inset(0 \${W - v}px 0 0)\`);
<motion.div style={{ clipPath: clip }} />`,
  },
  {
    id: "line-drawing",
    name: "Line drawing",
    category: "Polish & Effects",
    definition: "An SVG path that draws itself in, like an invisible pen tracing it.",
    Demo: FX.LineDrawingDemo,
    interactive: true,
    code: `<motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />`,
  },
  {
    id: "text-morph",
    name: "Text morph",
    category: "Polish & Effects",
    definition: "Text that animates character by character when it changes.",
    Demo: FX.TextMorphDemo,
    interactive: true,
    code: `{word.split("").map((c, j) =>
  <motion.span initial={{ opacity: 0, rotateX: -90 }} animate={{ opacity: 1, rotateX: 0 }}
    transition={{ delay: j * 0.04 }}>{c}</motion.span>)}`,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    category: "Polish & Effects",
    definition: "Text appearing one character at a time, as if being typed.",
    Demo: AM.TypewriterDemo,
    interactive: true,
    code: `useEffect(() => { const t = setTimeout(() => setN((c) => c + 1), 55); … }, [n]);
return <p>{full.slice(0, n)}<Caret /></p>;`,
  },
  {
    id: "number-ticker",
    name: "Number ticker",
    category: "Polish & Effects",
    definition: "Digits rolling or counting up to a value.",
    Demo: AM.NumberTickerDemo,
    interactive: true,
    code: `const count = useMotionValue(0);
animate(count, 2847, { duration: 2, ease: [0.16, 1, 0.3, 1] });`,
  },
  {
    id: "tabular-numbers",
    name: "Tabular numbers",
    category: "Polish & Effects",
    definition: "Fixed-width digits so numbers don't shift around as they change.",
    Demo: FX.TabularNumbersDemo,
    interactive: true,
    code: `className="tabular-nums"   // font-variant-numeric: tabular-nums`,
  },
  {
    id: "skeleton",
    name: "Skeleton / Shimmer",
    category: "Polish & Effects",
    definition: "A placeholder with a moving sheen shown while content loads.",
    Demo: AM.SkeletonDemo,
    interactive: true,
    code: `<div className="relative overflow-hidden bg-white/5">
  <div className="absolute inset-0 -translate-x-full animate-shimmer
    bg-gradient-to-r from-transparent via-white/10 to-transparent" />
</div>`,
  },
  {
    id: "confetti",
    name: "Confetti / Particles",
    category: "Polish & Effects",
    definition: "A burst of particles that fly out and fall — a celebratory success moment.",
    Demo: FX.ConfettiDemo,
    interactive: true,
    code: `particles.map((p) => (
  <motion.span animate={{ x: [0, p.x], y: [0, p.y, p.y + 150], opacity: [1, 1, 0], rotate: p.rot }}
    transition={{ duration: 1.1, times: [0, 0.35, 1] }} />
))`,
  },
  {
    id: "progress",
    name: "Progress / Loader",
    category: "Polish & Effects",
    definition: "A determinate bar that fills toward a value, or an indeterminate sweep when the duration is unknown.",
    Demo: FX.ProgressDemo,
    interactive: true,
    code: `// determinate: width = value%   ·   indeterminate: a segment sweeps
<motion.div animate={{ left: ["-35%", "100%"] }} transition={{ repeat: Infinity }} />`,
  },

  // ── Principles ────────────────────────────────────────────────
  {
    id: "anticipation",
    name: "Anticipation",
    category: "Principles",
    definition: "A small wind-up in the opposite direction before a move, hinting at what's about to happen.",
    Demo: PR.AnticipationDemo,
    interactive: true,
    code: `animate={{ x: [0, -14, 150, 0] }}  // wind back, then launch
transition={{ times: [0, 0.3, 0.62, 1] }}`,
  },
  {
    id: "follow-through",
    name: "Follow-through",
    category: "Principles",
    definition: "Looser parts keep moving and settle slightly after the main element stops.",
    Demo: PR.FollowThroughDemo,
    interactive: true,
    code: `// body: stiff spring (stops crisply) · loose part: low damping (overshoots)
<motion.div transition={{ type: "spring", stiffness: 500, damping: 30 }} />
<motion.div transition={{ type: "spring", stiffness: 180, damping: 7 }} />`,
  },
  {
    id: "squash-stretch",
    name: "Squash & stretch",
    category: "Principles",
    definition: "Deforming an element as it moves to convey weight, speed, and flexibility.",
    Demo: PR.SquashStretchDemo,
    interactive: true,
    code: `animate={{ y: [-64, 0, 0, -64], scaleX: [1, 1, 1.4, 1], scaleY: [1, 1, 0.6, 1] }}
transition={{ times: [0, 0.45, 0.52, 1] }}`,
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
    ],
  },
  {
    group: "Principles",
    terms: [
      { name: "Purposeful animation", definition: "Motion should orient, give feedback, or show relationships — not just decorate." },
      { name: "Perceived performance", definition: "The right animation makes an interface feel faster, even when it isn't." },
      { name: "Frequency of use", definition: "The more often a user sees an animation, the shorter and subtler it should be." },
      { name: "Spatial consistency", definition: "Animate so an element keeps its identity and position across states." },
      { name: "Hardware acceleration", definition: "Animating transform and opacity lets the GPU keep motion smooth." },
      { name: "Reduced motion", definition: "Respecting prefers-reduced-motion by toning down or removing motion." },
    ],
  },
];
