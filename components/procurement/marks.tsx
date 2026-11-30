/** Procurement icons (48 grid, one stroke weight, one soft accent) and the raised tile they sit on. */
const A = { fill: "currentColor", fillOpacity: 0.22 };

const MARKS = {
  smart: (<><path d="M17 31c-4-2.500-7-6.800-7-12a14 14 0 0128 0c0 5.200-3 9.500-7 12v5H17z" {...A} /><path d="M18 42h12M24 36V24l-5-5M24 24l5-5" /></>),
  process: (<><path d="M39 19A16 16 0 0010 17M9 29a16 16 0 0029 2" /><path d="M10 8v9h9M38 40v-9h-9" /><path d="M26 16l-8 10h6l-2 8 8-10h-6z" {...A} /></>),
  predict: (<><path d="M7 7v34h34" /><path d="M12 33l8-9 7 5 6-8" /><path d="M33 21l8-10" strokeDasharray="3 4" /><circle cx="41" cy="11" r="3" {...A} fillOpacity={1} /><path d="M12 33l8-9 7 5 6-8v20H12z" {...A} stroke="none" /></>),
  supplier: (<><circle cx="24" cy="14" r="6" {...A} /><circle cx="11" cy="34" r="5" /><circle cx="37" cy="34" r="5" /><path d="M20 19l-6 10M28 19l6 10M16 34h16" /></>),
  efficiency: (<><circle cx="24" cy="27" r="15" /><path d="M24 27l8-8M19 5h10M24 5v7M37 13l3-3" /><path d="M24 12a15 15 0 0115 15H24z" {...A} stroke="none" /></>),
  integration: (<><path d="M8 14h11a5 5 0 1110 0h11v11a5 5 0 100 10v7H8V31a5 5 0 100-10z" {...A} /></>),
  sourcing: (<><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="9" {...A} /><circle cx="24" cy="24" r="2" /><path d="M24 3v8M24 37v8M3 24h8M37 24h8" /></>),
  touchless: (<><path d="M11 5h19l9 9v29H11z" {...A} /><path d="M30 5v9h9M17 30l5 5 10-11" /></>),
  compliance: (<><path d="M24 5l15 5.500V23c0 9.500-6 16.500-15 20-9-3.500-15-10.500-15-20V10.500z" {...A} /><path d="M17 23.500l5 5 9-10" /></>),
  domain: (<><path d="M24 5l17 8.500L24 22 7 13.500z" {...A} /><path d="M7 23l17 8.500L41 23M7 32.500L24 41l17-8.500" /></>),
  tailored: (<><path d="M6 13h20M36 13h6M6 24h6M22 24h20M6 35h24M40 35h2" /><circle cx="31" cy="13" r="5" {...A} /><circle cx="17" cy="24" r="5" {...A} /><circle cx="35" cy="35" r="5" {...A} /></>),
  measured: (<><path d="M6 42h36" /><path d="M10 42V30h7v12M21 42V22h7v20M32 42V12h7v30" {...A} /><path d="M8 20l11-9 6 4 9-9M27 6h7v7" /></>),
  enterprise: (<><path d="M8 43V9a3 3 0 013-3h17a3 3 0 013 3v34M31 20h7a3 3 0 013 3v20M4 43h40" /><path d="M14 14h4M22 14h3M14 22h4M22 22h3M14 30h4M22 30h3" /><path d="M16 43v-6h7v6" {...A} /></>),
  security: (<><rect x="10" y="21" width="28" height="21" rx="4" {...A} /><path d="M16 21v-6a8 8 0 0116 0v6M24 29v6" /></>),
  plug: (<><path d="M17 5v10M31 5v10M12 15h24v7a12 12 0 01-24 0z" {...A} /><path d="M24 34v9" /></>),
  alert: (<><path d="M24 7l19 34H5z" {...A} /><path d="M24 19v10M24 35h.01" /></>),
  check: (<><circle cx="24" cy="24" r="17" {...A} /><path d="M16 24.500l6 6 11-12" /></>),
  spark: (<><path d="M22 8l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" {...A} /><path d="M38 6v10M33 11h10" /></>),
  model: (<><circle cx="11" cy="13" r="4" /><circle cx="11" cy="35" r="4" /><circle cx="37" cy="24" r="4" /><circle cx="24" cy="24" r="5" {...A} /><path d="M14.500 15.500L20 21M14.500 32.500L20 27M29 24h4" /></>),
};

export type MarkName = keyof typeof MARKS;

export function Mark({ name, className = "size-6" }: { name: MarkName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {MARKS[name]}
    </svg>
  );
}

/** An icon on a raised, lit tile. */
export function MarkTile({ name }: { name: MarkName }) {
  return (
    <span className="grid size-16 shrink-0 place-items-center rounded-[18px] bg-[linear-gradient(150deg,#17667c,#0a3342)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_5px_0_#06232e,0_16px_24px_-10px_rgb(12_38_49/0.45)]">
      <Mark name={name} className="size-9" />
    </span>
  );
}

/** Decorative scenes for the three impact figures. They carry no data of their own. */
export function ImpactArt({ kind }: { kind: "return" | "saved" | "time" }) {
  return (
    <svg aria-hidden viewBox="0 0 240 130" className="h-auto w-full max-w-[260px]">
      <defs>
        <linearGradient id={`im-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fe3f6" />
          <stop offset="1" stopColor="#007f9e" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="116" rx="96" ry="9" fill="#00b4d8" opacity="0.14" />
      {kind === "return" && (
        <g>
          {[24, 40, 58, 78, 100].map((h, i) => <rect key={h} x={42 + i * 33} y={114 - h} width="22" height={h} rx="5" fill={`url(#im-${kind})`} opacity={0.35 + i * 0.16} />)}
          <path d="M44 74C92 70 138 52 192 8" fill="none" stroke="#d9f5fb" strokeWidth="3" strokeLinecap="round" />
          <path d="M178 8h15v15" fill="none" stroke="#d9f5fb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "saved" && (
        <g>
          {[[70, 3], [120, 5], [170, 7]].map(([x, n]) => (
            <g key={x}>
              {Array.from({ length: n }, (_, i) => (
                <g key={i} transform={`translate(${x} ${108 - i * 12})`}>
                  <path d="M-21 0v7c0 4 9.400 7 21 7s21-3 21-7V0" fill="#06667f" />
                  <ellipse rx="21" ry="7" fill={`url(#im-${kind})`} stroke="#d9f5fb" strokeOpacity="0.5" />
                </g>
              ))}
            </g>
          ))}
          <circle cx="170" cy="14" r="4" fill="#d9f5fb" className="animate-glow" />
        </g>
      )}
      {kind === "time" && (
        <g transform="translate(120 66)" fill="none" strokeLinecap="round">
          <circle r="48" stroke="#fff" strokeOpacity="0.14" strokeWidth="9" />
          <path d="M0 -48A48 48 0 1 1 -45.700 14.800" stroke={`url(#im-${kind})`} strokeWidth="9" />
          <path d="M0 0L-24 -17" stroke="#d9f5fb" strokeWidth="4" />
          <path d="M0 0V-30" stroke="#7fe3f6" strokeWidth="4" />
          <circle r="5" fill="#d9f5fb" />
          <path d="M-62 -14h-22M-60 4h-34M-62 22h-18M62 -14h12M60 4h22" stroke="#6fdcf0" strokeOpacity="0.5" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}
