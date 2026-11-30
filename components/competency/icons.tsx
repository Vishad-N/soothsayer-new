/**
 * Line icons for the Digital Competency diagrams. All drawn on a 48 grid with the
 * same stroke, round joins, and one soft filled accent each.
 */
const ACCENT = { fill: "currentColor", fillOpacity: 0.22 };

const ICONS = {
  // a target with an arrow landing on its centre
  strategy: (
    <>
      <path d="M38.5 20.500a16 16 0 11-11-11" />
      <circle cx="23" cy="25" r="8.500" />
      <circle cx="23" cy="25" r="2.500" {...ACCENT} fillOpacity={1} />
      <path d="M23 25L36 12M33 8.500V15h6.500L44 10.500h-5v-5z" />
    </>
  ),
  // a data store, checked and ready
  readiness: (
    <>
      <ellipse cx="21" cy="11" rx="13" ry="5" {...ACCENT} />
      <path d="M8 11v24c0 2.800 5.800 5 13 5h1M34 11v10M8 19c0 2.800 5.800 5 13 5s13-2.200 13-5M8 27c0 2.800 5.800 5 13 5h1" />
      <circle cx="34" cy="34" r="9" />
      <path d="M30 34.500l3 3 5.500-6" />
    </>
  ),
  // three people, learning together
  workforce: (
    <>
      <circle cx="24" cy="16" r="6.500" {...ACCENT} />
      <path d="M13 39v-3c0-6 4.900-10 11-10s11 4 11 10v3" />
      <circle cx="10" cy="20" r="4" />
      <circle cx="38" cy="20" r="4" />
      <path d="M4 36v-1.500c0-3.800 2.700-6.500 6.500-6.500M44 36v-1.500c0-3.800-2.700-6.500-6.500-6.500" />
    </>
  ),
  // a gain / effort matrix with the high gain, low pain quadrant picked out
  portfolio: (
    <>
      <path d="M8 7v33h33" />
      <rect x="14" y="10" width="11" height="11" rx="2.500" {...ACCENT} fillOpacity={0.4} />
      <rect x="29" y="10" width="11" height="11" rx="2.500" />
      <rect x="14" y="25" width="11" height="10" rx="2.500" />
      <rect x="29" y="25" width="11" height="10" rx="2.500" />
      <path d="M16.800 15.500l2 2 3.600-3.800" />
    </>
  ),
  // the continuous delivery loop
  mlops: (
    <>
      <path d="M24 24c-3.500-4.800-6.600-8-11-8a8 8 0 100 16c4.400 0 7.500-3.200 11-8s6.600-8 11-8a8 8 0 110 16c-4.400 0-7.500-3.200-11-8z" />
      <circle cx="13" cy="24" r="2.500" {...ACCENT} fillOpacity={1} />
      <circle cx="35" cy="24" r="2.500" {...ACCENT} fillOpacity={1} />
      <path d="M17 9.500h14M17 38.500h14" strokeOpacity="0.55" />
    </>
  ),
  // a shield carrying a check
  governance: (
    <>
      <path d="M24 5l15 5.500V23c0 9.500-6 16.500-15 20-9-3.500-15-10.500-15-20V10.500z" />
      <path d="M24 11l10 3.700V23c0 6.600-3.800 11.600-10 14.300C17.800 34.600 14 29.600 14 23v-8.300z" {...ACCENT} stroke="none" />
      <path d="M17.500 23.500l4.500 4.500 9-9.500" />
    </>
  ),
  // a presenter in front of a room
  training: (
    <>
      <rect x="14" y="6" width="28" height="19" rx="3" {...ACCENT} />
      <path d="M21 13h14M21 18.500h9" />
      <circle cx="7.500" cy="15" r="3.500" />
      <path d="M3 29v-3.500c0-2.800 2-4.500 4.500-4.500s3 .8 6.500 .8" />
      <circle cx="14" cy="34" r="3" />
      <circle cx="26" cy="34" r="3" />
      <circle cx="38" cy="34" r="3" />
      <path d="M9.500 44c.4-3 2-4.500 4.500-4.500s4.100 1.500 4.500 4.500M21.500 44c.4-3 2-4.500 4.500-4.500s4.100 1.500 4.500 4.500M33.500 44c.4-3 2-4.500 4.500-4.500s4.100 1.500 4.500 4.500" />
    </>
  ),
  // one hub sharing to connected nodes
  knowledge: (
    <>
      <circle cx="24" cy="24" r="8" {...ACCENT} />
      <path d="M20.500 24l2.500 2.500 4.500-5M24 16V9M24 32v7M17 20l-6-4M31 20l6-4M17 28l-6 4M31 28l6 4" />
      <circle cx="24" cy="6" r="3" />
      <circle cx="24" cy="42" r="3" />
      <circle cx="8.500" cy="14" r="3" />
      <circle cx="39.500" cy="14" r="3" />
      <circle cx="8.500" cy="34" r="3" />
      <circle cx="39.500" cy="34" r="3" />
    </>
  ),
  // stacked layers, end to end
  solutions: (
    <>
      <path d="M24 6l17 8.500L24 23 7 14.500z" {...ACCENT} />
      <path d="M7 23.500L24 32l17-8.500M7 32.500L24 41l17-8.500" />
    </>
  ),
  // an idea held by a team
  innovation: (
    <>
      <path d="M18.500 27c-3-2-5-5.200-5-9a10.500 10.500 0 0121 0c0 3.800-2 7-5 9v4h-11z" {...ACCENT} />
      <path d="M20 36h8M24 31v-9l-3.500-3.500M24 22l3.500-3.500M6 18h3M39 18h3M10.500 6.500l2.300 2.300M37.500 6.500l-2.300 2.300" />
      <path d="M13 43c1.500-2.300 3.600-3.500 6-3.500h10c2.400 0 4.500 1.200 6 3.500" />
    </>
  ),
  // rising steps with a flag at the top
  growth: (
    <>
      <path d="M6 42V32h11v10M17 42V25h11v17M28 42V18h11v24M3 42h42" />
      <path d="M28 18h11v24H28z" {...ACCENT} stroke="none" />
      <path d="M33.500 18V5M33.500 6h10l-3 3.500 3 3.500h-10M8 23l12-10M14.500 13H20v5.500" />
    </>
  ),
};

export type IconName = keyof typeof ICONS;

export function CompetencyIcon({ name, size = 24, ...rest }: { name: IconName; size?: number } & Omit<React.SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {ICONS[name]}
    </svg>
  );
}
