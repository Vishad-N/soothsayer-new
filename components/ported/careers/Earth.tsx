"use client";

import { useEffect, useRef } from "react";
import { createEarth } from "@/lib/canvas/earth";
import { useRoleFilter } from "./RoleFilter";
import "./career-backdrop.css";

/** The globe turned to one office, or slowly turning when no city is given. */
export function Earth({ city }: { city: string | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const earth = useRef<ReturnType<typeof createEarth>>(null);
  const first = useRef(city);

  useEffect(() => {
    const e = createEarth(canvas.current!, first.current);
    earth.current = e;
    return () => { e.destroy(); earth.current = null; };
  }, []);
  useEffect(() => { earth.current?.face(city); }, [city]);

  return (
    <div className="earth" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}

const GROUP_CITY: Record<string, string> = { Michigan: "Livonia", Ohio: "Dublin", India: "Hyderabad", UAE: "Abu Dhabi" };

/** On the careers page the globe follows the location filter. */
export function BoardEarth() {
  const { group } = useRoleFilter();
  return <Earth city={GROUP_CITY[group] ?? null} />;
}
