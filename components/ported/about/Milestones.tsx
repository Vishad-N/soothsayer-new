import { formatDate } from "@/lib/content/format";
import type { Picture as Image } from "@/lib/content/types";
import { ArrowIcon } from "../../ui/ArrowIcon";
import { Picture } from "../content/Picture";
import { SmartLink } from "../ui/SmartLink";
import "./sections.css";

export type Milestone = { slug: string; title: string; date: string; cover?: Image };

/** Announcements on a timeline, newest first, each with its picture and date. */
export function Milestones({ items }: { items: Milestone[] }) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <ol className="miles">
      {sorted.map((m, i) => {
        const year = m.date.slice(0, 4);
        /* the year is written once, beside the first announcement of that year */
        const opens = year !== sorted[i - 1]?.date.slice(0, 4);
        return (
          <li key={m.slug} className={opens ? "opens" : undefined}>
            <span className="miles-year" aria-hidden="true">{opens ? year : ""}</span>
            <SmartLink href={`/media/${m.slug}`}>
              <span className="miles-shot">{m.cover && <Picture image={{ ...m.cover, alt: "" }} />}</span>
              <span className="miles-text">
                <time dateTime={m.date}>{formatDate(m.date)}</time>
                <strong>{m.title}</strong>
              </span>
              <ArrowIcon />
            </SmartLink>
          </li>
        );
      })}
    </ol>
  );
}
