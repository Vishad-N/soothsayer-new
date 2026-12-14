"use client";

import { useEffect, useState } from "react";
import type { Office } from "@/lib/data";
import s from "./OfficePostcards.module.css";

/* One landmark for each office, drawn on a 200 x 150 ground. Livonia is part of Detroit's metro area,
   so it shows Detroit's riverfront. `.lit` marks windows that come on after dark. */
const SKYLINES: Record<string, React.ReactNode> = {
  /* the Renaissance Center */
  Livonia: (
    <>
      <path d="M8 150V104h22v46zM34 150V86h16v64zM152 150V92h20v58zM176 150v-34h18v34z" opacity=".55" />
      <path d="M68 150V62q9-8 18 0v88zM114 150V62q9-8 18 0v88zM82 150V34q18-12 36 0v116z" />
      <path d="M97 24h6v10h-6z" />
      <path className={s.lit} d="M90 46h3v92h-3zM99 42h3v96h-3zM108 46h3v92h-3zM75 70h3v68h-3zM121 70h3v68h-3z" />
    </>
  ),
  /* the water tower on the Corniche */
  "Al-Khobar": (
    <>
      <path d="M92 150q6-52-2-78l-26-20q-6-12 8-16h56q14 4 8 16l-26 20q-8 26-2 78z" />
      <path d="M82 36q18-24 36 0zM98 14h4v12h-4z" />
      <path d="M38 150q2-32-1-46h5q-2 20 1 46zM40 104q-16-8-24 6 14-4 24-6 -8-18-22-14 14 4 22 14 4-20 20-18-14 6-20 18 16-10 26 4-14-6-26-4zM162 150q2-26-1-38h5q-2 16 1 38zM164 112q-14-7-21 5 12-3 21-5-7-15-19-12 12 4 19 12 4-17 18-15-13 5-18 15 14-8 22 3-12-5-22-3z" opacity=".75" />
      <path className={s.lit} d="M76 44h6v5h-6zM90 44h6v5h-6zM104 44h6v5h-6zM118 44h6v5h-6z" />
    </>
  ),
  /* the World Trade Center's two sails and three turbines */
  Bahrain: (
    <>
      <path d="M36 150Q44 66 88 14v136zM164 150Q156 66 112 14v136z" />
      <path d="M86 52h28v3H86zM86 84h28v3H86zM86 116h28v3H86z" />
      {[53, 85, 117].map((y) => (
        <g key={y} transform={`translate(100 ${y})`}>
          <g className={s.turbine}>
            <path d="M0 0L-1.6-13h3.2zM0 0L12 5.1 10.400 7.900zM0 0L-10.400 7.900-12 5.1z" />
          </g>
          <circle r="2.2" />
        </g>
      ))}
      <path className={s.lit} d="M62 98h16v3H62zM58 122h20v3H58zM122 98h16v3h-16zM122 122h20v3h-20z" />
    </>
  ),
  /* Etihad Towers */
  "Abu Dhabi": (
    <>
      <path d="M34 150V72q16 2 18 22v56zM60 150V44q20 4 22 30v76zM90 150V16q22 6 24 40v94zM122 150V52q18 4 20 28v70zM150 150V86q14 2 16 18v46z" />
      <path className={s.lit} d="M42 96h3v42h-3zM69 68h3v70h-3zM100 40h3v98h-3zM131 76h3v62h-3zM157 108h3v30h-3z" />
    </>
  ),
  /* the Charminar */
  Hyderabad: (
    <>
      <path d="M56 150V72h88v78h-28v-30q0-20-16-30-16 10-16 30v30z" />
      <path d="M60 72v-8h80v8zM72 64V54h56v10z" />
      {[52, 148].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-7 150V34H7v116zM-10 34h20v5h-20zM-9 72h18v5H-9zM-5 34V22H5v12z" />
          <path d="M-7 22q0-12 7-16 7 4 7 16z" />
          <path d="M-1 0h2v8h-2z" />
        </g>
      ))}
      <path className={s.lit} d="M66 82h7v12h-7zM127 82h7v12h-7zM78 56h6v8h-6zM97 56h6v8h-6zM116 56h6v8h-6z" />
    </>
  ),
};

type Sky = "day" | "dusk" | "night";

/** The office's clock time, where its sun or moon stands (0 to 1), and the sky that goes with it. */
function timeAt(now: Date, timeZone: string) {
  const text = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(now);
  const [h, m] = text.split(":").map(Number);
  const hour = h + m / 60;
  const sky: Sky = hour < 5.5 || hour >= 19.5 ? "night" : hour < 7.5 || hour >= 17 ? "dusk" : "day";
  /* the sun crosses from 6 to 18, the moon from 18 to 6 */
  const across = ((hour + 18) % 12) / 12;
  return { text, sky, across };
}

/**
 * The offices as a fan of postcards, the chosen one in front. Each shows a landmark under the sky as it
 * is there right now.
 */
export function OfficePostcards({ places, selected, onSelect }: { places: readonly Office[]; selected: number; onSelect: (i: number) => void }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const n = places.length;
  const half = Math.floor(n / 2);

  return (
    <div className={s.stage}>
      {places.map((p, i) => {
        /* places to the left are negative, so the fan is even on both sides */
        const at = ((i - selected + n + half) % n) - half;
        const time = now ? timeAt(now, p.timeZone) : null;
        const across = time?.across ?? 0.72;
        return (
          <div
            key={p.name}
            className={s.card}
            data-front={at === 0 || undefined}
            data-sky={time?.sky ?? "day"}
            aria-hidden={at !== 0}
            onClick={() => onSelect(i)}
            style={{ "--at": at, "--far": Math.abs(at) } as React.CSSProperties}
          >
            <div className={s.sky}>
              <span className={s.orb} style={{ left: `${12 + across * 76}%`, top: `${38 - Math.sin(across * Math.PI) * 24}%` }} />
              <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMax meet" className={s.skyline} aria-hidden="true">{SKYLINES[p.name]}</svg>
            </div>
            <div className={s.foot}>
              <p className={s.name}>{p.name}</p>
              <p className={s.region}>{p.region}</p>
              <p className={s.time}>{time?.text ?? "--:--"}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
