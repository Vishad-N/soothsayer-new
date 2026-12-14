import type { CSSProperties } from "react";
import { CLIENT_WALL_LOGOS } from "@/data/client-logos";
import "./sections.css";

type Region = readonly [title: string, names: readonly string[]];

/** The company's logo, or its name where the project has no logo for it. */
function Mark({ name }: { name: string }) {
  const logo = CLIENT_WALL_LOGOS[name];
  return logo ? <img src={logo.src} width={logo.width} height={logo.height} alt={name} loading="lazy" decoding="async" /> : <>{name}</>;
}

/**
 * The clients: the best-known names as tiles, every other name running past underneath, and the
 * full list by region behind a button. The running rows are decoration, so screen readers skip them
 * and read the full list instead.
 */
export function ClientWall({ featured, regions }: { featured: readonly string[]; regions: readonly Region[] }) {
  const total = regions.reduce((n, [, names]) => n + names.length, 0);
  const others = regions.flatMap(([, names]) => names).filter((name) => !featured.includes(name));
  const rows = [0, 1].map((row) => others.filter((_, i) => i % 2 === row));

  return (
    <div className="clients">
      <ul className="clienttiles">
        {featured.map((name) => <li key={name}><Mark name={name} /></li>)}
      </ul>

      <div className="belts" aria-hidden="true">
        {rows.map((names, i) => (
          <div className="belt" key={i}>
            {/* the names twice over, so the row can loop without a gap */}
            <ul style={{ "--time": `${names.length * 3.5}s` } as CSSProperties}>
              {[...names, ...names].map((name, j) => <li key={j}><Mark name={name} /></li>)}
            </ul>
          </div>
        ))}
      </div>

      <details className="roster">
        <summary>Show all {total} companies</summary>
        <div className="rolls">
          {regions.map(([title, names]) => (
            <div key={title}>
              <h3>{title}, {names.length}</h3>
              <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
