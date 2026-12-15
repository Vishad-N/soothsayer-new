"use client";

import { useState } from "react";
import { WORK_OFFICES } from "@/lib/data";
import { OfficePostcards } from "./OfficePostcards";

/* the same five cities as the footer's map; the partner offices are shown only further down the page */
const PLACES = WORK_OFFICES;

/** The introduction beside a postcard of whichever office is chosen. */
export function AboutHero() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="wrap ha-grid">
      <div>
        <h1>Putting AI into production since 2014.</h1>
        <p className="sub">120+ AI engineers, from Detroit to Hyderabad.</p>
        <p className="lede">We build AI that reaches production: agents that carry work through, document automation, forecasting and optimization, and assistants grounded in your own data, connected to the systems your business already runs.</p>
        <div className="places" role="group" aria-label="Choose an office">
          {PLACES.map((o, i) => (
            <button key={o.name} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>{o.name}</button>
          ))}
        </div>
        <p className="where" aria-live="polite" id="where">{PLACES[selected].hq ? `${PLACES[selected].region} (Headquarters)` : PLACES[selected].region}</p>
      </div>
      <OfficePostcards places={PLACES} selected={selected} onSelect={setSelected} />
    </div>
  );
}
