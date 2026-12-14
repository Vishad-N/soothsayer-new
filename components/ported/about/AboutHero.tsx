"use client";

import { useState } from "react";
import { OFFICES } from "@/lib/data";
import { OfficePostcards } from "./OfficePostcards";

/* the cards show the countries on the footer's map, which has no Qatar or Kuwait */
const PLACES = OFFICES.filter((o) => o.name !== "Al-Khor" && o.name !== "Salmiya");

/** The introduction beside a postcard of whichever office is chosen. */
export function AboutHero() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="wrap ha-grid">
      <div>
        <h1>An AI company working from Michigan to Hyderabad since 2014</h1>
        <p className="lede">We bring data science, predictive analytics, machine learning, deep learning and language processing to problems that matter to the business.</p>
        <div className="places" role="group" aria-label="Choose an office">
          {PLACES.map((o, i) => (
            <button key={o.name} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>{o.name}</button>
          ))}
        </div>
        <p className="where" aria-live="polite" id="where">{PLACES[selected].region}</p>
      </div>
      <OfficePostcards places={PLACES} selected={selected} onSelect={setSelected} />
    </div>
  );
}
