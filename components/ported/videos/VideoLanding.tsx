"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type { PageSection, VideoItem } from "@/lib/content/page-types";
import { videoUrl } from "@/lib/video";
import { imageSrc } from "@/components/ported/content/Picture";
import "./videos.css";

type Tabs = Extract<PageSection, { type: "tabs" }>["tabs"];

/* A video's topic is read from its title. The first rule that matches wins. */
const TOPICS: [string, RegExp][] = [
  ["Healthcare", /\b(healthcare|cardiovascular|medical)\b/i],
  ["Finance & insurance", /insurance|claims?\b|financial|fintech|lending|fraud|receivable|underwriting|proof of purchase/i],
  ["Supply chain & procurement", /supply chain|procurement|supplier\b|inventory|spare parts|price prediction|savings|raw material/i],
  ["Energy & utilities", /energy|\bgrid\b|electricity|\boil\b|utilit|renewable|environmental|\besg\b|adipec/i],
  ["Manufacturing", /manufactur|maintenance|asset health|inspection|defect|quality|straighten|\bplant\b|vehicle|auto ?glass|aftermarket|material development/i],
];
const OTHER = "GenAI & machine learning";

/* Places in the "Latest" list that always show one chosen video, by position from 0. */
const PINNED: Record<number, string> = {
  1: "GenAI Agent to Automate Insurance Claim Processing | AuGENT",
  3: "Industrial Grid Stabilization",
};

interface Entry { key: string; video: VideoItem; tab: string; label: string; topic: string; time: number }

function address(v: VideoItem) {
  if (v.kind === "youtube") return `https://www.youtube.com/watch?v=${v.id}`;
  if (v.kind === "file") return videoUrl(v.file);
  return v.href;
}

function poster(v: VideoItem) {
  if (v.kind !== "link" && v.thumb) return imageSrc(v.thumb.src, 800);
  return v.kind === "youtube" ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : undefined;
}

function Play() {
  return (
    <span className="vl-play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>
    </span>
  );
}

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>
);

function Picture({ video }: { video: VideoItem }) {
  const src = poster(video);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt="" loading="lazy" decoding="async" width={480} height={270} /> : <span className="vl-blank" />;
}

function Player({ video, autoPlay }: { video: VideoItem; autoPlay?: boolean }) {
  if (video.kind === "youtube") {
    return <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0${autoPlay ? "&autoplay=1" : ""}`} title={video.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />;
  }
  return <video src={address(video)} controls autoPlay={autoPlay} playsInline poster={poster(video)} />;
}

function Card({ entry, onOpen, kind }: { entry: Entry; onOpen: () => void; kind?: boolean }) {
  const { video } = entry;
  const open = (e: MouseEvent) => {
    /* a modified click still opens the video in its own tab, as a link should */
    if (video.kind === "link" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen();
  };
  return (
    <a className="vl-card" href={address(video)} target="_blank" rel="noopener noreferrer" onClick={open}>
      <span className="vl-shot"><Picture video={video} /><Play /></span>
      <strong>{video.title}</strong>
      {(kind || video.date) && (
        <span className="vl-meta">
          {kind && <span className="vl-kind">{entry.label}</span>}
          {video.date && <span className="vl-date">{video.date}</span>}
        </span>
      )}
    </a>
  );
}

function Shelf({ id, label, entries, onOpen, onAll }: {
  id: string; label: string; entries: Entry[]; onOpen: (list: Entry[], i: number) => void; onAll: () => void;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const read = () => {
      const start = el.scrollLeft < 8, end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    const size = new ResizeObserver(read);
    size.observe(el);
    return () => { el.removeEventListener("scroll", read); size.disconnect(); };
  }, []);

  const move = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.85, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <section className={`vl-shelf${id === "shorts" ? " vl-tall" : ""}`} aria-labelledby={`vl-${id}`}>
      <div className="vl-shelf-head">
        <h2 id={`vl-${id}`}>{label}<span className="vl-n">{entries.length}</span></h2>
        <div className="vl-shelf-ctl">
          <button type="button" className="vl-link" onClick={onAll}>See all<span className="sr"> {label}</span></button>
          <button type="button" className="vl-round" aria-label={`Scroll ${label} back`} disabled={edge.start} onClick={() => move(-1)}><Chevron back /></button>
          <button type="button" className="vl-round" aria-label={`Scroll ${label} forward`} disabled={edge.end} onClick={() => move(1)}><Chevron /></button>
        </div>
      </div>
      <ul className="vl-rail" ref={rail}>
        {entries.map((e, i) => <li key={e.key}><Card entry={e} onOpen={() => onOpen(entries, i)} /></li>)}
      </ul>
    </section>
  );
}

export function VideoLanding({ tabs }: { tabs: Tabs }) {
  const all = useMemo<Entry[]>(() => tabs.flatMap((t) => t.videos.map((video, i) => ({
    key: `${t.id}-${i}`, video, tab: t.id, label: t.label,
    topic: TOPICS.find(([, re]) => re.test(video.title.replace(/animal health/gi, "")))?.[0] ?? OTHER,
    time: Date.parse(video.date) || 0,
  }))), [tabs]);

  /* the newest video of each kind that has dates, newest first, except the places in PINNED */
  const latest = useMemo(() => {
    const pinned = Object.values(PINNED);
    const list = tabs
      .flatMap((t) => all.filter((e) => e.tab === t.id && e.time).sort((a, b) => b.time - a.time).slice(0, 1))
      .sort((a, b) => b.time - a.time);
    return list
      .map((e, i) => all.find((x) => x.video.title === PINNED[i]) ?? e)
      .filter((e, i) => PINNED[i] === e.video.title || !pinned.includes(e.video.title));
  }, [all, tabs]);

  const [picked, setPicked] = useState(0);
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState("all");
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<{ list: Entry[]; i: number } | null>(null);
  const browse = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (id: string) => {
    setTab(id);
    browse.current?.scrollIntoView({ block: "start" });
  };

  /* a link can open the page on one tab, such as /videos?tab=shorts */
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tab");
    if (id && tabs.some((t) => t.id === id)) show(id);
  }, [tabs]);

  /* fewer results make a shorter page: keep them in view when a filter is used from further down */
  useEffect(() => {
    const el = browse.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [tab, topic, query]);

  const isOpen = open !== null;
  useEffect(() => {
    const d = dialog.current;
    if (!d || !isOpen) return;
    if (!d.open) d.showModal();
    const root = document.documentElement, was = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = was; };
  }, [isOpen]);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searched = all.filter((e) => {
    const hay = `${e.video.title} ${e.label} ${e.topic}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
  /* each count says what choosing that option would give, with the other choices kept */
  const inTopic = searched.filter((e) => !topic || e.topic === topic);
  const inTab = searched.filter((e) => tab === "all" || e.tab === tab);
  const results = inTopic.filter((e) => tab === "all" || e.tab === tab);
  const topics = [...TOPICS.map(([name]) => name), OTHER];
  const filtered = tab !== "all" || topic !== "" || words.length > 0;
  const reset = () => { setTab("all"); setTopic(""); setQuery(""); };
  const openAt = (list: Entry[], i: number) => { setStarted(false); setOpen({ list, i }); };
  const step = (dir: 1 | -1) => setOpen((o) => o && { ...o, i: (o.i + dir + o.list.length) % o.list.length });

  const hero = latest[picked];
  const current = open ? open.list[open.i] : null;

  return (
    <div className="vl">
      {hero && (
        <section className="vl-stage" aria-label="Latest videos">
          <div className="wrap vl-stage-in">
            <div className="vl-main">
              <div className="vl-screen">
                {started && !open ? <Player key={hero.key} video={hero.video} autoPlay /> : (
                  <button type="button" className="vl-open" aria-label={`Play video: ${hero.video.title}`} onClick={() => setStarted(true)}>
                    <Picture video={hero.video} /><Play />
                  </button>
                )}
              </div>
              <div className="vl-now" aria-live="polite">
                <h2>{hero.video.title}</h2>
                <p className="vl-meta"><span className="vl-kind">{hero.label}</span><span className="vl-date">{hero.video.date}</span></p>
              </div>
            </div>
            <div className="vl-queue">
              <h3>Latest</h3>
              <ul>
                {latest.map((e, i) => (
                  <li key={e.key}>
                    <button type="button" aria-current={i === picked || undefined} onClick={() => { setPicked(i); setStarted(false); }}>
                      <span className="vl-shot"><Picture video={e.video} /></span>
                      <span className="vl-q-text"><strong>{e.video.title}</strong><span className="vl-meta"><span className="vl-kind">{e.label}</span></span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="vl-browse" ref={browse} aria-label="All videos">
        <div className="vl-bar">
          <div className="wrap">
            <div className="vl-bar-top">
              <div className="vl-types" role="group" aria-label="Type">
                {[{ id: "all", label: "All" }, ...tabs].map((t) => (
                  <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
                    {t.label}<span className="vl-n">{t.id === "all" ? inTopic.length : inTopic.filter((e) => e.tab === t.id).length}</span>
                  </button>
                ))}
              </div>
              <label className="vl-search">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                <span className="sr">Search videos</span>
                <input type="search" value={query} placeholder="Search videos" onChange={(e) => setQuery(e.target.value)} />
              </label>
            </div>
            <div className="vl-topics" role="group" aria-label="Topic">
              {topics.map((name) => {
                const n = inTab.filter((e) => e.topic === name).length;
                return (
                  <button key={name} type="button" aria-pressed={topic === name} disabled={!n && topic !== name} onClick={() => setTopic(topic === name ? "" : name)}>
                    {name}<span className="vl-n">{n}</span>
                  </button>
                );
              })}
              {filtered && <button type="button" className="vl-clear" onClick={reset}>Clear filters</button>}
            </div>
          </div>
        </div>

        <div className="wrap vl-body">
          <p className="sr" role="status">{filtered ? `${results.length} videos` : ""}</p>
          {!filtered ? tabs.map((t) => (
            <Shelf key={t.id} id={t.id} label={t.label} entries={all.filter((e) => e.tab === t.id)} onOpen={openAt} onAll={() => show(t.id)} />
          )) : results.length ? (
            <ul className={`vl-grid${tab === "shorts" ? " vl-tall" : ""}`}>
              {results.map((e, i) => <li key={e.key}><Card entry={e} kind={tab === "all"} onOpen={() => openAt(results, i)} /></li>)}
            </ul>
          ) : (
            <div className="vl-empty">
              <p>No videos match these filters.</p>
              <button type="button" onClick={reset}>Clear filters</button>
            </div>
          )}
        </div>
      </section>

      <dialog ref={dialog} className={`vl-dialog${current?.tab === "shorts" ? " vl-dialog-tall" : ""}`} aria-labelledby="vl-dialog-t" data-lenis-prevent
        onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        {open && current && (
          <div className="vl-dialog-in">
            <div className="vl-screen"><Player key={current.key} video={current.video} autoPlay /></div>
            <div className="vl-dialog-foot">
              <div>
                <h2 id="vl-dialog-t">{current.video.title}</h2>
                <p className="vl-meta"><span className="vl-kind">{current.label}</span>{current.video.date && <span className="vl-date">{current.video.date}</span>}</p>
              </div>
              <div className="vl-dialog-ctl">
                {open.list.length > 1 && <>
                  <button type="button" className="vl-round" aria-label="Previous video" onClick={() => step(-1)}><Chevron back /></button>
                  <button type="button" className="vl-round" aria-label="Next video" onClick={() => step(1)}><Chevron /></button>
                </>}
                <button type="button" className="vl-round" aria-label="Close" onClick={() => dialog.current?.close()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
