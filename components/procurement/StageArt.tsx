/**
 * One scene per procurement stage, each drawing what the stage actually does:
 * bids lined up and an award made, three documents matched and paid, a radar
 * catching a risk before a renewal. 560 x 440, text-free, CSS motion only.
 */
const BR = "#00b4d8";
const CY = "#6fdcf0";
const PALE = "#d9f5fb";
const DEEP = "#0b2f38";
const AMBER = "#f5b942";
const EDGE = "rgba(255,255,255,0.16)";

function Frame({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12414e" />
          <stop offset="0.55" stopColor="#0a2b35" />
          <stop offset="1" stopColor="#061c23" />
        </linearGradient>
        <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.13" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#dcf0f5" />
        </linearGradient>
        <linearGradient id={`${id}-cy`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fe3f6" />
          <stop offset="1" stopColor="#008fb0" />
        </linearGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={BR} stopOpacity="0.45" />
          <stop offset="1" stopColor={BR} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#fff" opacity="0.1" />
        </pattern>
        <filter id={`${id}-sh`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000" floodOpacity="0.35" />
        </filter>
      </defs>
      <rect width="560" height="440" rx="22" fill={`url(#${id}-bg)`} />
      <rect width="560" height="440" rx="22" fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  );
}

const Tick = ({ x, y, r = 14, fill = BR }: { x: number; y: number; r?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={fill} />
    <path d={`M${-r * 0.45} 0l${r * 0.3} ${r * 0.32} ${r * 0.58} -${r * 0.62}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ------------------------------------------------ source to contract --- */
export function SourceArt() {
  const bids = [
    { y: 92, w: 148 },
    { y: 140, w: 176 },
    { y: 188, w: 232, flag: true },
    { y: 236, w: 126, best: true },
    { y: 284, w: 164 },
  ];
  return (
    <Frame id="sa" label="Supplier bids normalized side by side, an outlier flagged, the best bid awarded and carried into a contract">
      <circle cx="430" cy="180" r="170" fill="url(#sa-halo)" />
      {/* bid comparison board */}
      <g filter="url(#sa-sh)">
        <rect x="34" y="46" width="318" height="290" rx="16" fill="url(#sa-panel)" stroke={EDGE} />
      </g>
      <rect x="56" y="64" width="92" height="8" rx="4" fill={PALE} opacity="0.8" />
      <rect x="156" y="64" width="46" height="8" rx="4" fill={PALE} opacity="0.3" />
      {/* the common unit line every bid is aligned to */}
      <path d="M270 82V316" stroke={CY} strokeOpacity="0.65" strokeDasharray="4 6" strokeWidth="1.6" className="animate-dash" />
      {bids.map((b, i) => (
        <g key={b.y}>
          {b.best && <rect x="46" y={b.y - 8} width="294" height="36" rx="10" fill={BR} fillOpacity="0.16" stroke={CY} />}
          <circle cx="68" cy={b.y + 10} r="10" fill={b.best ? BR : "#2b6372"} />
          <circle cx="68" cy={b.y + 7} r="3.4" fill={PALE} />
          <path d={`M61.500 ${b.y + 17}c1-5 4-7 6.500-7s5.500 2 6.500 7z`} fill={PALE} />
          <rect x="90" y={b.y + 3} width="230" height="14" rx="7" fill="#fff" fillOpacity="0.06" />
          <rect x="90" y={b.y + 3} width={b.w} height="14" rx="7" fill={b.flag ? AMBER : b.best ? "url(#sa-cy)" : CY} fillOpacity={b.flag || b.best ? 1 : 0.4 + (i % 2) * 0.12} />
          {b.best && <Tick x={326} y={b.y + 10} r={11} />}
        </g>
      ))}
      {/* outlier flag */}
      <g transform="translate(340 198)">
        <circle r="15" fill={AMBER} opacity="0.35" className="animate-glow" />
        <path d="M-4 9V-9h12l-3 5 3 5H-4" fill={AMBER} stroke={AMBER} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      {/* award flows into the contract */}
      <path d="M340 246C386 246 372 166 404 166" fill="none" stroke={CY} strokeWidth="2.4" strokeDasharray="3 8" strokeLinecap="round" className="animate-dash" />
      <g className="animate-float">
        <g filter="url(#sa-sh)">
          <path d="M390 92h106l32 32v210a12 12 0 01-12 12H390a12 12 0 01-12-12V104a12 12 0 0112-12z" fill="url(#sa-paper)" />
        </g>
        <path d="M496 92v22a10 10 0 0010 10h22" fill="#bfe6ef" />
        <rect x="398" y="118" width="70" height="9" rx="4.5" fill={DEEP} />
        {[148, 164, 180].map((y, i) => <rect key={y} x="398" y={y} width={[108, 96, 110][i]} height="6" rx="3" fill="#a9c8d1" />)}
        {/* an extracted clause */}
        <rect x="392" y="198" width="122" height="38" rx="7" fill={BR} fillOpacity="0.14" stroke={BR} />
        <rect x="402" y="208" width="96" height="6" rx="3" fill="#007d9b" />
        <rect x="402" y="220" width="70" height="6" rx="3" fill="#007d9b" opacity="0.6" />
        {[252, 268].map((y, i) => <rect key={y} x="398" y={y} width={[104, 82][i]} height="6" rx="3" fill="#a9c8d1" />)}
        <path d="M400 312c8-18 13 10 22-4s9 8 18-2 8 2 14 0" fill="none" stroke="#007d9b" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M398 324h82" stroke="#a9c8d1" strokeWidth="1.5" />
        {/* award seal */}
        <g transform="translate(512 324)">
          <path d="M-12 14l-7 30 10-6 8 10 3-30M12 14l7 30-10-6-8 10-3-30" fill="#008fb0" />
          <circle r="25" fill="url(#sa-cy)" stroke={PALE} strokeWidth="3" />
          <path d="M0 -12l3.500 7.500 8 1-6 5.500 1.800 8L0 6l-7.300 4 1.800-8-6-5.500 8-1z" fill="#fff" />
        </g>
      </g>
      {/* RFx drafting */}
      <g filter="url(#sa-sh)">
        <rect x="34" y="358" width="318" height="52" rx="14" fill="url(#sa-panel)" stroke={EDGE} />
      </g>
      <path d="M62 372l3.600 8.400L74 384l-8.400 3.600L62 396l-3.600-8.400L50 384l8.400-3.600z" fill={CY} className="animate-glow" />
      <rect x="88" y="375" width="170" height="6" rx="3" fill={PALE} opacity="0.75" />
      <rect x="88" y="388" width="112" height="6" rx="3" fill={PALE} opacity="0.35" />
      <rect x="268" y="372" width="3" height="24" rx="1.500" fill={CY} className="animate-led" />
    </Frame>
  );
}

/* -------------------------------------------------- procure to pay --- */
function Doc({ x, y, id, scan }: { x: number; y: number; id: string; scan?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g filter={`url(#${id}-sh)`}>
        <path d="M10 0h68l24 24v88a10 10 0 01-10 10H10A10 10 0 010 112V10A10 10 0 0110 0z" fill={`url(#${id}-paper)`} />
      </g>
      <path d="M78 0v16a8 8 0 008 8h16" fill="#bfe6ef" />
      <rect x="14" y="20" width="40" height="8" rx="4" fill={DEEP} />
      {[44, 58, 72].map((v, i) => (
        <g key={v}>
          <rect x="14" y={v} width={[44, 36, 48][i]} height="5" rx="2.500" fill="#a9c8d1" />
          <rect x="72" y={v} width="16" height="5" rx="2.500" fill="#6b9aa8" />
        </g>
      ))}
      <rect x="54" y="94" width="34" height="9" rx="4.500" fill={BR} />
      {scan && (
        <g className="animate-scan">
          <rect x="4" y="30" width="94" height="16" fill={BR} opacity="0.18" />
          <rect x="-6" y="45" width="114" height="2.500" rx="1.250" fill={BR} />
        </g>
      )}
    </g>
  );
}

export function PayArt() {
  const links = ["M91 190C91 236 238 212 258 246", "M280 190V238", "M469 190C469 236 322 212 302 246"];
  return (
    <Frame id="pa" label="Invoice, purchase order and receipt read automatically, matched three ways, then paid">
      <circle cx="280" cy="270" r="165" fill="url(#pa-halo)" />
      {links.map((d) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke={CY} strokeOpacity="0.12" strokeWidth="11" />
          <path d={d} stroke={CY} strokeWidth="2.2" strokeDasharray="3 8" className="animate-dash" />
        </g>
      ))}
      <Doc x={40} y={60} id="pa" scan />
      <Doc x={229} y={60} id="pa" />
      <Doc x={418} y={60} id="pa" />
      {/* a small tag identifies each document by its icon */}
      {[
        [40, "M-6 -8h12v16l-3-2-3 2-3-2-3 2zM-2 -3h4M-2 1h4"],
        [229, "M-8 -5h3l3 9h8l2-7H-4M-1 8h.01M5 8h.01"],
        [418, "M-8 -4l8-4 8 4v9l-8 4-8-4zM-8 -4l8 4 8-4M0 0v9"],
      ].map(([x, d]) => (
        <g key={x} transform={`translate(${Number(x) + 4} 62)`}>
          <circle r="19" fill={DEEP} stroke={CY} strokeWidth="1.6" />
          <path d={d as string} fill="none" stroke={PALE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {/* three-way match hub */}
      <circle cx="280" cy="282" r="62" fill="none" stroke={CY} strokeOpacity="0.25" strokeDasharray="3 7" className="animate-spin-slow" />
      <g filter="url(#pa-sh)">
        <circle cx="280" cy="282" r="46" fill="url(#pa-cy)" stroke={PALE} strokeWidth="2.5" />
      </g>
      <path d="M261 283l13 13 26-28" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <Tick key={i} x={258 + i * 22} y={344} r={8} fill="#1d7487" />)}
      {/* on to payment */}
      <path d="M344 282H388" stroke={CY} strokeWidth="2.4" strokeDasharray="3 8" strokeLinecap="round" className="animate-dash" />
      <g className="animate-float">
        <g filter="url(#pa-sh)">
          <rect x="392" y="236" width="132" height="90" rx="13" fill="url(#pa-cy)" stroke={PALE} strokeOpacity="0.6" />
        </g>
        <rect x="392" y="253" width="132" height="17" fill={DEEP} />
        <rect x="408" y="283" width="24" height="18" rx="4" fill="#ecd28c" />
        <path d="M408 292h24M420 283v18" stroke="#c9a24a" strokeWidth="1.4" />
        <rect x="442" y="296" width="62" height="6" rx="3" fill={PALE} opacity="0.85" />
        <Tick x={522} y={238} r={15} fill="#0e9f79" />
      </g>
      {/* the straight-through lane */}
      <g filter="url(#pa-sh)">
        <rect x="40" y="372" width="480" height="38" rx="19" fill="url(#pa-panel)" stroke={EDGE} />
      </g>
      <path d="M64 391H496" stroke={CY} strokeOpacity="0.3" strokeWidth="2" />
      {[64, 208, 352, 496].map((x, i) => (
        <circle key={x} cx={x} cy="391" r="7" fill={i === 3 ? BR : DEEP} stroke={CY} strokeWidth="2" />
      ))}
      <circle r="5" fill="#fff" className="animate-travel" style={{ offsetPath: 'path("M64 391H496")' }} />
      {/* an exception, explained */}
      <g filter="url(#pa-sh)">
        <rect x="40" y="224" width="130" height="68" rx="13" fill="url(#pa-panel)" stroke={EDGE} />
      </g>
      <circle cx="62" cy="244" r="9" fill={AMBER} />
      <path d="M62 239v6M62 249h.01" stroke={DEEP} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="78" y="241" width="74" height="6" rx="3" fill={PALE} opacity="0.8" />
      <rect x="54" y="262" width="102" height="5" rx="2.500" fill={PALE} opacity="0.4" />
      <rect x="54" y="274" width="72" height="5" rx="2.500" fill={PALE} opacity="0.4" />
    </Frame>
  );
}

/* --------------------------------------------- risk and compliance --- */
export function RiskArt() {
  const cx = 206;
  const cy = 200;
  return (
    <Frame id="ra" label="A radar scanning suppliers and contracts, flagging a risk, with renewals tracked and reminders raised">
      <circle cx={cx} cy={cy} r="190" fill="url(#ra-halo)" />
      <g fill="none" stroke={CY}>
        {[52, 96, 140].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} strokeOpacity={0.34 - i * 0.07} />)}
        <circle cx={cx} cy={cy} r="162" strokeOpacity="0.18" strokeDasharray="2 9" />
        <path d={`M${cx - 162} ${cy}H${cx + 162}M${cx} ${cy - 162}V${cy + 162}`} strokeOpacity="0.14" />
      </g>
      {/* sweep: the invisible circle keeps the rotating group centred on the radar */}
      <g className="animate-spin-slow" style={{ animationDuration: "7s" }}>
        <circle cx={cx} cy={cy} r="140" fill="none" />
        <path d={`M${cx} ${cy}L${cx} ${cy - 140}A140 140 0 0 1 ${cx + 121.2} ${cy - 70}Z`} fill={BR} opacity="0.2" />
        <path d={`M${cx} ${cy}L${cx + 121.2} ${cy - 70}`} stroke={CY} strokeWidth="2" />
      </g>
      {[[116, 138], [150, 292], [282, 270], [102, 232]].map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="11" fill={CY} opacity="0.22" className="animate-glow" style={{ animationDelay: `${i * 0.7}s` }} />
          <circle cx={x} cy={y} r="5" fill={CY} />
        </g>
      ))}
      <circle cx="292" cy="118" r="21" fill={AMBER} opacity="0.3" className="animate-glow" />
      <circle cx="292" cy="118" r="8" fill={AMBER} />
      <path d="M300 112L350 84H382" fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="3 5" />
      {/* the shield at the centre */}
      <g filter="url(#ra-sh)">
        <path d={`M${cx} ${cy - 50}l40 15v31c0 26-16 44-40 54-24-10-40-28-40-54v-31z`} fill="url(#ra-paper)" />
      </g>
      <path d={`M${cx} ${cy - 37}l28 11v22c0 18-11 31-28 39-17-8-28-21-28-39v-22z`} fill="url(#ra-cy)" />
      <path d={`M${cx - 13} ${cy}l9 9 18-19`} fill="none" stroke="#fff" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" />
      {/* risk alert card */}
      <g className="animate-float">
        <g filter="url(#ra-sh)">
          <rect x="382" y="52" width="146" height="92" rx="13" fill="url(#ra-paper)" />
        </g>
        <path d="M408 66l15 26h-30z" fill={AMBER} stroke={AMBER} strokeWidth="3" strokeLinejoin="round" />
        <path d="M408 75v8M408 87.500h.01" stroke={DEEP} strokeWidth="2.600" strokeLinecap="round" />
        <rect x="434" y="73" width="76" height="7" rx="3.500" fill={DEEP} />
        <rect x="434" y="87" width="52" height="6" rx="3" fill="#a9c8d1" />
        {/* concise risk bands */}
        {["#0e9f79", AMBER, "#dfe6e9"].map((f, i) => <rect key={i} x={396 + i * 40} y="116" width="36" height="9" rx="4.500" fill={f} />)}
      </g>
      {/* rate leak check on invoice lines */}
      <g filter="url(#ra-sh)">
        <rect x="396" y="170" width="132" height="132" rx="13" fill="url(#ra-panel)" stroke={EDGE} />
      </g>
      {[192, 218, 244, 270].map((y, i) => (
        <g key={y}>
          {i === 2 && <rect x="404" y={y - 9} width="116" height="24" rx="7" fill={AMBER} fillOpacity="0.16" stroke={AMBER} />}
          <rect x="414" y={y} width="52" height="6" rx="3" fill={PALE} opacity="0.55" />
          <rect x="474" y={y} width="20" height="6" rx="3" fill={PALE} opacity="0.3" />
          <circle cx="509" cy={y + 3} r="5" fill={i === 2 ? AMBER : BR} />
        </g>
      ))}
      {/* renewal timeline with a reminder */}
      <g filter="url(#ra-sh)">
        <rect x="34" y="366" width="494" height="48" rx="14" fill="url(#ra-panel)" stroke={EDGE} />
      </g>
      <path d="M60 390H460" stroke={CY} strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 390H340" stroke={CY} strokeWidth="3" strokeLinecap="round" />
      {[60, 154, 248, 342].map((x) => <circle key={x} cx={x} cy="390" r="7" fill={BR} stroke={PALE} strokeWidth="2" />)}
      <circle cx="458" cy="390" r="7" fill={DEEP} stroke={AMBER} strokeWidth="2.400" />
      <g transform="translate(498 390)">
        <circle r="17" fill={AMBER} opacity="0.22" className="animate-glow" />
        <path d="M-9 5c3-3 2-14 9-14s6 11 9 14zM-3 9a3.200 3.200 0 006 0M0 -9v-3" fill="none" stroke={AMBER} strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}
