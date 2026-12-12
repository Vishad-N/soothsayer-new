/**
 * The text of the pages carried over from the old site (the "portable text" shape in content/*.json):
 * headings, paragraphs, lists, links, pictures and tables. Links are checked here, so an old address
 * inside the content is held to the same rule as any other.
 */
import { createElement, type ReactNode } from "react";
import { cleanHref, youTubeId } from "@/lib/content/links";
import type { Block, TextBlock } from "@/lib/content/types";
import { SmartLink } from "../ui/SmartLink";
import { Picture } from "./Picture";
import { VideoCard } from "./VideoCard";

function spans(block: TextBlock): ReactNode[] {
  return block.children.map((span) => {
    /* a line break inside a paragraph is kept */
    let node: ReactNode = span.text.split("\n").flatMap((line, i) => (i ? [<br key={i} />, line] : [line]));
    for (const mark of span.marks ?? []) {
      if (mark === "strong") node = <strong>{node}</strong>;
      else if (mark === "em") node = <em>{node}</em>;
      else if (mark === "underline") node = <u>{node}</u>;
      else {
        const href = cleanHref(block.markDefs.find((d) => d._key === mark)?.href);
        if (href) node = <SmartLink href={href}>{node}</SmartLink>;
      }
    }
    return <span key={span._key}>{node}</span>;
  });
}

const asItem = (b: Block | undefined) => (b?._type === "block" && b.listItem ? b : null);

/** A run of list items, with deeper levels nested inside the item above them. */
function list(items: TextBlock[]): ReactNode {
  const level = items[0].level ?? 1;
  const rows: { item: TextBlock; inside: TextBlock[] }[] = [];
  for (const item of items) {
    if ((item.level ?? 1) > level && rows.length) rows[rows.length - 1].inside.push(item);
    else rows.push({ item, inside: [] });
  }
  return createElement(
    items[0].listItem === "number" ? "ol" : "ul",
    { key: items[0]._key },
    rows.map(({ item, inside }) => <li key={item._key}>{spans(item)}{inside.length > 0 && list(inside)}</li>),
  );
}

function other(block: Exclude<Block, TextBlock>): ReactNode {
  switch (block._type) {
    case "image":
      return block.src ? <figure key={block._key}><Picture image={block} /></figure> : null;
    case "youtube": {
      /* the whole link may have been pasted */
      const id = youTubeId(block.videoId ?? "") ?? block.videoId;
      return /^[A-Za-z0-9_-]{11}$/.test(id ?? "") ? <VideoCard key={block._key} video={{ kind: "youtube", id, title: block.title ?? "", date: "" }} /> : null;
    }
    case "dataTable":
      return (
        <div key={block._key} className="table-scroll" role="region" aria-label="Table" tabIndex={0}>
          <table>
            <tbody>{block.rows?.map((r) => <tr key={r._key}>{r.cells?.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

function render(blocks: readonly Block[]): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const first = asItem(b);
    if (first) {
      const run = [first];
      /* a list ends where the next block is not an item, or a new list of the other kind starts */
      for (let next = asItem(blocks[i + 1]); next && ((next.level ?? 1) > 1 || next.listItem === first.listItem); next = asItem(blocks[++i + 1])) run.push(next);
      out.push(list(run));
    } else if (b._type === "block") {
      out.push(createElement(b.style === "normal" ? "p" : b.style, { key: b._key }, spans(b)));
    } else out.push(other(b));
  }
  return out;
}

/** Headings are moved up or down so the first level under the page title is always an h2. */
function level(blocks: readonly Block[], top: 2 | 3) {
  const used = [...new Set(blocks.flatMap((b) => (b._type === "block" && /^h\d$/.test(b.style) ? [Number(b.style[1])] : [])))].sort();
  return blocks.map((b) =>
    b._type === "block" && /^h\d$/.test(b.style) ? { ...b, style: `h${Math.min(4, top + used.indexOf(Number(b.style[1])))}` as TextBlock["style"] } : b);
}

export function RichText({ blocks, top = 2, className = "" }: { blocks: readonly Block[]; top?: 2 | 3; className?: string }) {
  return <div className={`prose ${className}`.trim()}>{render(level(blocks, top))}</div>;
}
