import type { ComponentType } from "react";
import { AnalyticsDashboard } from "@/demos/dashboards/analytics";
import { MusicDashboard } from "@/demos/dashboards/music";
import { MailDashboard } from "@/demos/dashboards/mail";

export interface Dashboard {
  id: string;
  title: string;
  blurb: string;
  url: string;
  Component: ComponentType<{ annotate: boolean }>;
}

export const DASHBOARDS: Dashboard[] = [
  {
    id: "analytics",
    title: "Analytics dashboard",
    blurb:
      "The home screen of a SaaS app. Watch it load: a skeleton shimmers, then cards stagger in while their numbers count up, the revenue line draws itself, and bars spring up from the baseline.",
    url: "app.acme.co/overview",
    Component: AnalyticsDashboard,
  },
  {
    id: "music",
    title: "Music player",
    blurb:
      "Ambient, continuous motion that makes an app feel alive. The grid staggers in, album art floats, the equalizer yoyos, the title marquees, you can drag the scrubber, and the now-playing bar morphs into a full panel.",
    url: "play.acme.fm",
    Component: MusicDashboard,
  },
  {
    id: "mail",
    title: "Mail client",
    blurb:
      "Dense, list-driven UI where motion aids orientation. The list staggers in, swipe a message left to archive it, selecting one slides the reading pane in the right direction, and composing scales a dialog up before a toast slides in.",
    url: "mail.acme.co",
    Component: MailDashboard,
  },
];
