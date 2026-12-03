/*
  TruthInTech icon set.
  One grid (24), one stroke (1.6, round caps and joins), drawn for this site.
  Utility glyphs are pure line. Concept glyphs (learn, speak, act, write, place,
  photos, mail) add a soft tonal fill (currentColor at 14%) on their main shape,
  so they read as a family and carry a little weight next to headings.
*/
import { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
export type IconComponent = (props: P) => JSX.Element;

function Svg({ children, ...props }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

const tone = { fill: "currentColor", fillOpacity: 0.14, stroke: "none" } as const;

/* ---------- utility ---------- */
export const ArrowRight: IconComponent = (p) => (
  <Svg {...p}><path d="M4.5 12h14" /><path d="M13.5 6.5 19 12l-5.5 5.5" /></Svg>
);
export const ArrowUpRight: IconComponent = (p) => (
  <Svg {...p}><path d="M7 17 17 7" /><path d="M9 7h8v8" /></Svg>
);
export const ChevronDown: IconComponent = (p) => <Svg {...p}><path d="m6.5 9.5 5.5 5.5 5.5-5.5" /></Svg>;
export const ChevronLeft: IconComponent = (p) => <Svg {...p}><path d="M14.5 6.5 9 12l5.5 5.5" /></Svg>;
export const ChevronRight: IconComponent = (p) => <Svg {...p}><path d="M9.5 6.5 15 12l-5.5 5.5" /></Svg>;
export const Check: IconComponent = (p) => <Svg {...p}><path d="m5 12.5 4.2 4.2L19 7" /></Svg>;
export const X: IconComponent = (p) => <Svg {...p}><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></Svg>;
export const Menu: IconComponent = (p) => <Svg {...p}><path d="M4 8h16M4 16h10" /></Svg>;
export const Download: IconComponent = (p) => (
  <Svg {...p}><path d="M12 4v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M5 19.5h14" /></Svg>
);
export const Copy: IconComponent = (p) => (
  <Svg {...p}><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" /><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /></Svg>
);
export const Play: IconComponent = (p) => (
  <Svg {...p}><path d="M8 5.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.1A.8.8 0 0 0 8 5.8Z" fill="currentColor" fillOpacity={0.14} /></Svg>
);
export const Send: IconComponent = (p) => (
  <Svg {...p}><path d="M20 4 10.5 13.5" /><path d="M20 4l-6 16-3.5-6.5L4 10l16-6Z" /></Svg>
);
export const Sun: IconComponent = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3" />
  </Svg>
);
export const Moon: IconComponent = (p) => (
  <Svg {...p}><path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10Z" /></Svg>
);
export const Mic: IconComponent = (p) => (
  <Svg {...p}><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7v2.8" /></Svg>
);
export const Video: IconComponent = (p) => (
  <Svg {...p}><rect x="3.5" y="6.5" width="12" height="11" rx="2.5" /><path d="m15.5 10.5 5-2.8v8.6l-5-2.8" /></Svg>
);
export const Wifi: IconComponent = (p) => (
  <Svg {...p}><path d="M4 9.5a11.5 11.5 0 0 1 16 0M7 12.8a7.2 7.2 0 0 1 10 0M10 16.1a2.9 2.9 0 0 1 4 0" /><circle cx="12" cy="19" r=".6" fill="currentColor" /></Svg>
);
export const Battery: IconComponent = (p) => (
  <Svg {...p}><rect x="3" y="8" width="16" height="8" rx="2.2" /><path d="M21 11v2" /><rect x="5" y="10" width="10" height="4" rx="1" fill="currentColor" stroke="none" /></Svg>
);
export const Linkedin: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-6M11.5 13a2.5 2.5 0 0 1 5 0v3.5" />
  </Svg>
);

/* ---------- concept ---------- */
/** Learn: a mortarboard over an open book line. */
export const Learn: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M2.8 9.2 12 5l9.2 4.2L12 13.4 2.8 9.2Z" {...tone} />
    <path d="M2.8 9.2 12 5l9.2 4.2L12 13.4 2.8 9.2Z" />
    <path d="M6.5 11v4.4c0 1.5 2.5 3.1 5.5 3.1s5.5-1.6 5.5-3.1V11M21.2 9.2v5" />
  </Svg>
);
/** Speak: a lectern with a voice line, for forums and assemblies. */
export const Speak: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M7 11h10l-1.4 9.5H8.4L7 11Z" {...tone} />
    <path d="M7 11h10l-1.4 9.5H8.4L7 11Z" />
    <path d="M5.5 11h13M12 8V6.5" />
    <path d="M9 4.2a4.2 4.2 0 0 1 6 0" />
  </Svg>
);
/** Act: a letter with a folded corner and a signature stroke. */
export const Act: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12z" {...tone} />
    <path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12z" />
    <path d="M14 3.5V8h4.5M9 12h6M9 17c1-1.4 1.8-1.4 2.4 0s1.4 1.4 2.4 0 1.4-.6 2.2.2" />
  </Svg>
);
/** Write: a pen nib drawing a line. */
export const Write: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M15.2 4.8 19.2 8.8 9.5 18.5 4.5 19.5 5.5 14.5Z" {...tone} />
    <path d="M15.2 4.8 19.2 8.8 9.5 18.5 4.5 19.5 5.5 14.5Z" />
    <path d="M13 7l4 4M13.5 20h6" />
  </Svg>
);
/** Place: a map pin with a hollow centre. */
export const Place: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" {...tone} />
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
);
/** Photos: two stacked frames with a horizon. */
export const Photos: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="6.5" y="6.5" width="14" height="12" rx="2.5" {...tone} />
    <rect x="6.5" y="6.5" width="14" height="12" rx="2.5" />
    <path d="M3.5 15.5V7a3.5 3.5 0 0 1 3.5-3.5h9.5M6.5 16l4-4 3 3 2-2 5 4.5" />
  </Svg>
);
/** Mail: an envelope. */
export const Mail: IconComponent = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" {...tone} />
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7 7.5 6 7.5-6" />
  </Svg>
);
/** Globe: reach across countries. */
export const Globe: IconComponent = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" {...tone} />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5c-2.4-2.6-3.5-5.4-3.5-8.5S9.6 6.1 12 3.5Z" />
  </Svg>
);
/** Scales: assessing impact fairly. */
export const Scales: IconComponent = (p) => (
  <Svg {...p}>
    <path d="M12 4v16M7 20h10M5 7h14" />
    <path d="M5 7 2.5 13a2.6 2.6 0 0 0 5 0L5 7ZM19 7l-2.5 6a2.6 2.6 0 0 0 5 0L19 7Z" {...tone} />
    <path d="M5 7 2.5 13a2.6 2.6 0 0 0 5 0L5 7ZM19 7l-2.5 6a2.6 2.6 0 0 0 5 0L19 7Z" />
  </Svg>
);
