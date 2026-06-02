import type { ComponentType } from "react";
import { ToastDemo } from "@/demos/practice/toast";
import { CommandPaletteDemo } from "@/demos/practice/command";
import { ModalTabsDemo } from "@/demos/practice/modal";
import { MicroDemo } from "@/demos/practice/micro";

export interface Scenario {
  id: string;
  title: string;
  blurb: string;
  frame: "browser" | "phone";
  url?: string;
  Demo: ComponentType;
  /** Vocabulary term ids used here — deep-link to /#id on the vocabulary page. */
  terms: { id: string; name: string }[];
  takeaway: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "toasts",
    title: "Toast notifications",
    blurb:
      "Transient feedback that arrives in the corner, stacks politely, and gets out of the way. Each toast slides and fades in, the stack reorders with a spring when one leaves, and you can flick any of them away.",
    frame: "browser",
    url: "app.acme.co/dashboard",
    Demo: ToastDemo,
    terms: [
      { id: "slide", name: "Slide in" },
      { id: "fade", name: "Fade" },
      { id: "stagger", name: "Stagger" },
      { id: "spring", name: "Spring" },
      { id: "swipe-dismiss", name: "Swipe to dismiss" },
      { id: "layout", name: "Layout animation" },
    ],
    takeaway:
      "Entrance should be quick and from the screen edge so it reads as “new,” but exit should be even faster — users have already moved on. Let the stack animate its layout so a dismissed toast doesn't make the others jump.",
  },
  {
    id: "command-palette",
    title: "Command palette (⌘K)",
    blurb:
      "The power-user shortcut. A dimmed, blurred backdrop focuses attention while the panel scales in from center. Results stagger in, and the selection highlight glides between rows instead of blinking.",
    frame: "browser",
    url: "app.acme.co",
    Demo: CommandPaletteDemo,
    terms: [
      { id: "scale-in", name: "Scale in" },
      { id: "fade", name: "Fade" },
      { id: "stagger", name: "Stagger" },
      { id: "layout", name: "Layout animation" },
      { id: "easing", name: "Easing curves" },
    ],
    takeaway:
      "Scale from ~0.95, not from zero — overlays that grow from nothing feel slow and draw the eye to the wrong place. Animate the selection highlight with a shared layout id so arrow-key navigation feels continuous, and keep it snappy: this is a tool people use dozens of times a day.",
  },
  {
    id: "modal-tabs",
    title: "Modal dialog with tabs",
    blurb:
      "A focused task surface. The dialog scales up over a blurred backdrop, and inside, the tab underline slides to the active tab while content enters from the direction you're navigating.",
    frame: "browser",
    url: "app.acme.co/settings",
    Demo: ModalTabsDemo,
    terms: [
      { id: "scale-in", name: "Scale in" },
      { id: "fade", name: "Fade" },
      { id: "layout", name: "Layout animation" },
      { id: "morph", name: "Direction-aware" },
    ],
    takeaway:
      "Direction-aware content (slide left when going forward, right when going back) gives users a spatial model of where things live. The sliding underline is one shared element with a layout id — never cross-fade two separate underlines.",
  },
  {
    id: "micro-interactions",
    title: "Mobile micro-interactions",
    blurb:
      "The small stuff that makes an app feel alive: a cart count that rolls up when you add an item, a heart that pops and ripples when tapped, and a toggle whose knob springs across and reveals sub-settings.",
    frame: "phone",
    Demo: MicroDemo,
    terms: [
      { id: "press", name: "Press / Tap" },
      { id: "pop-in", name: "Pop in" },
      { id: "ripple", name: "Ripple" },
      { id: "number-ticker", name: "Number ticker" },
      { id: "spring", name: "Spring" },
      { id: "accordion", name: "Accordion" },
    ],
    takeaway:
      "These fire constantly, so keep them short (under ~300ms) and subtle. A tap should give physical feedback (scale down), a state change should confirm itself (pop, ripple, ticker), and revealing more content should push neighbors rather than overlapping them.",
  },
];
