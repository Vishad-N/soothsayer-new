import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand } from "@/components/page/Shared";
import { Divider } from "@/components/ported/Divider";
import { KINDS } from "@/components/ported/content/Articles";
import { PageHero } from "@/components/ported/content/PageHero";
import { Picture } from "@/components/ported/content/Picture";
import { Head } from "@/components/ported/ui/Head";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { HUB, WEBINARS } from "@/data/webinars";
import { LINKS } from "@/data/links";
import { getArticleList, getCaseStudyList } from "@/lib/content";
import { formatDate } from "@/lib/content/format";
import { pageAt } from "@/lib/content/pages";
import { featuredCases } from "@/lib/featured-cases";
import { featuredVideos } from "@/lib/featured-videos";
import "../ported.css";
import "../../components/ported/content/content.css";
import "./resources.css";

const TITLE = "Resources | Soothsayer Analytics";
const DESCRIPTION = "Case studies, webinars, articles, news, videos and podcasts from Soothsayer Analytics, in one place.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/resources" },
};

interface Latest { title: string; meta?: string; image?: { src: string; width?: number; height?: number } }
interface Tile {
  id: string; name: string; href: string; text: string; count?: string; latest?: Latest;
  /** how the tile is set out in the grid */
  size: "lead" | "wide" | "std" | "plain";
  /** named parts of the library, with how many each holds */
  groups?: { label: string; n: number }[];
}

type Video = { title: string; date?: string };

/* the video and podcast libraries are read from the pages that show them */
const videoTabs = (pageAt("/videos")?.sections as unknown as { tabs?: { label: string; videos: Video[] }[] }[] | undefined)?.find((s) => s.tabs)?.tabs ?? [];
const episodes = (pageAt("/podcasts")?.sections as unknown as { videos?: Video[] }[] | undefined)?.find((s) => s.videos)?.videos ?? [];

export default async function ResourcesPage() {
  const [cases, blog, media, featured] = await Promise.all([getCaseStudyList(), getArticleList("blogPost"), getArticleList("mediaArticle"), featuredCases()]);
  const newest = (list: typeof blog) => [...list].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  const blogNew = newest(blog);
  const mediaNew = newest(media);
  const web = WEBINARS[0];
  const lead = cases.find((c) => c.slug === featured[0]?.slug) ?? cases[0];

  const tiles: Tile[] = [
    {
      id: "case-studies", name: "Case Studies", href: LINKS.caseStudies, size: "lead", count: `${cases.length} case studies`,
      text: `Browse ${cases.length} AI and data science case studies across manufacturing, retail, insurance, energy and healthcare.`,
      latest: { title: lead.listTitle || lead.title, image: lead.cover },
    },
    {
      id: "webinars", name: "Webinars", href: LINKS.webinars, size: "wide", count: `${WEBINARS.length} webinars`,
      text: HUB.metaDescription,
      latest: { title: web.title, meta: web.date, image: web.hero ? { src: web.hero } : undefined },
    },
    {
      id: "blog", name: "Blog", href: LINKS.blog, size: "wide", count: `${blog.length} articles`,
      text: KINDS.blogPost.intro,
      latest: { title: blogNew[0].title, meta: formatDate(blogNew[0].publishedAt), image: blogNew[0].cover },
    },
    {
      id: "media", name: "Media", href: LINKS.media, size: "std", count: `${media.length} stories`,
      text: KINDS.mediaArticle.intro,
      latest: { title: mediaNew[0].title.replace(/�/g, ""), meta: formatDate(mediaNew[0].publishedAt), image: mediaNew[0].cover },
    },
    {
      id: "videos", name: "Videos", href: LINKS.videos, size: "plain",
      text: "Video resources focused on AI-driven projects from various industries.",
      count: `${videoTabs.reduce((n, t) => n + t.videos.length, 0)} videos`,
      groups: videoTabs.map((t) => ({ label: t.label, n: t.videos.length })),
    },
    {
      id: "podcast", name: "Podcast", href: LINKS.podcasts, size: "plain",
      text: "Explore the world of data science with SoothSight Podcasts by Soothsayer Analytics.",
      count: `${episodes.length} episodes`,
      latest: episodes[0] && { title: episodes[0].title.split(" | ")[0], meta: formatDate(episodes[0].date) ?? episodes[0].date },
    },
  ];

  const recent = [
    ...blogNew.slice(0, 3).map((a) => ({ ...a, kind: "Blog", href: `/blog/${a.slug}` })),
    ...mediaNew.slice(0, 3).map((a) => ({ ...a, kind: "Media", href: `/media/${a.slug}` })),
  ].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")).slice(0, 3);

  return (
    <PageShell>
      <div className="sm p-content p-resources">
        <PageHero title="Resources" lede="Case studies, webinars, articles, news, videos and podcasts from our team." seed={2800}
          crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
        <Divider to="white" />

        <section className="s s-white" aria-labelledby="rs-all">
          <div className="wrap">
            <h2 id="rs-all" className="sr">Everything we publish</h2>
            <ul className="rs-grid">
              {tiles.map((t) => (
                <li key={t.id} className={`rs-tile rs-${t.size}`}>
                  <Link href={t.href} prefetch={false} className="rs-link">
                    {t.latest?.image && (
                      <span className="rs-pic">
                        <Picture image={{ ...t.latest.image, alt: "" }} width={900} />
                      </span>
                    )}
                    <span className="rs-body">
                      <span className="rs-top">
                        <h3>{t.name}</h3>
                        {t.count && <span className="rs-count">{t.count}</span>}
                      </span>
                      <span className="rs-text">{t.text}</span>
                      {t.groups && (
                        <span className="rs-groups">
                          {t.groups.map((g) => <span key={g.label}><span>{g.label}</span><span className="rs-count">{g.n}</span></span>)}
                        </span>
                      )}
                      {t.latest && (
                        <span className="rs-latest">
                          <span className="rs-lab">{t.id === "case-studies" ? "Featured" : "Latest"}</span>
                          <strong>{t.latest.title}</strong>
                          {t.latest.meta && <span className="rs-date">{t.latest.meta}</span>}
                        </span>
                      )}
                      <span className="rs-go">Open {t.name}<ArrowIcon /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Divider to="mist" />

        <section className="s s-mist" aria-label="Featured case studies" id="featured-case-studies">
          <div className="wrap">
            <Head title="Featured case studies" />
            <ul className="art-grid rs-cases">
              {featured.map((c) => (
                <li key={c.slug}>
                  <Link href={c.href} prefetch={false}>
                    <span className="art-pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {c.image && <img src={c.image} alt="" loading="lazy" style={c.focus ? { objectPosition: c.focus } : undefined} />}
                    </span>
                    <span className="art-date">{c.meta}</span>
                    <h3>{c.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s s-mist rs-after" aria-label="Featured videos" id="featured-videos">
          <div className="wrap">
            <Head title="Featured videos" />
            <ul className="art-grid rs-cases">
              {featuredVideos().map((v) => (
                <li key={v.title}>
                  <Link href={v.href} prefetch={false}>
                    <span className="art-pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {v.image && <img src={v.image} alt="" loading="lazy" />}
                    </span>
                    <span className="art-date">{v.meta}</span>
                    <h3>{v.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s s-mist rs-after" aria-labelledby="rs-new">
          <div className="wrap">
            <Head title="Latest from the blog and newsroom" />
            <ul className="art-grid">
              {recent.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} prefetch={false}>
                    <span className="art-pic">{a.cover && <Picture image={{ ...a.cover, alt: "" }} width={720} />}</span>
                    <span className="art-date">{a.kind}{formatDate(a.publishedAt) ? `, ${formatDate(a.publishedAt)}` : ""}</span>
                    <h3>{a.title.replace(/�/g, "")}</h3>
                    {a.excerpt && <p>{a.excerpt}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <ContactBand title="Looking for something specific?" text="Tell us what you are working on and we will point you to the right place."
        cta="Talk to us" href="/contact" secondary={{ label: "All case studies", href: "/case-studies" }} />
    </PageShell>
  );
}
