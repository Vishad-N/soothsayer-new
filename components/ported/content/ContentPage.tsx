/* The template of the pages carried over from the old site. Their wording is in content/pages.json. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCases } from "@/lib/content";
import { isLegal, pageAt, parentOf, STATIC_PAGES } from "@/lib/content/pages";
import type { PageSection } from "@/lib/content/page-types";
import type { Block } from "@/lib/content/types";
import { ASSISTANT_ART } from "@/lib/art/assistant";
import { GEN_AI_ART } from "@/lib/art/gen-ai";
import { CAPABILITIES } from "@/lib/data";
import { PageShell } from "../../page/PageShell";
import { ContactBand } from "../../page/Shared";
import { AssistantSections, readAssistant } from "../assistant/AssistantSections";
import { CapabilityArt } from "../bespoke/CapabilityArt";
import { Divider } from "../Divider";
import { GenAiSections, readGenAi } from "../gen-ai/GenAiSections";
import { OnScreen } from "../OnScreen";
import { Examples } from "../predictive/Examples";
import { OutcomeBoard } from "../predictive/OutcomeBoard";
import { Button } from "../ui/Button";
import { EnquirySection } from "./EnquirySection";
import { PageHero } from "./PageHero";
import { RichText } from "./RichText";
import { Section } from "./Sections";
import { VideoLanding } from "../videos/VideoLanding";
import { robotsFor } from "@/lib/hidden";
import { JsonLd, videoListLd } from "@/lib/schema";
import "../../../app/ported.css";
import "./content.css";
import "../predictive/predictive.css";
import "./feature.css";
import "../gen-ai/gen-ai.css";
import "../assistant/assistant.css";

/** `path` is the page's key in content/pages.json; `address` is where it lives now, if that differs. */
export function contentMetadata(path: string, address = path): Metadata {
  const doc = pageAt(path);
  if (!doc) return {};
  const title = doc.seoTitle || `${doc.title} | Soothsayer Analytics`;
  const description = doc.seoDescription || undefined;
  return { title: { absolute: title }, description, alternates: { canonical: address }, ...robotsFor(address) };
}

/** A short opening paragraph moves up under the page title. */
function lift(sections: PageSection[]): { lede?: string; rest: PageSection[] } {
  const [first, ...others] = sections;
  if (first?.type !== "text") return { rest: sections };
  const at = first.blocks.findIndex((b) => b._type === "block" && b.style === "normal" && !b.listItem);
  const block = first.blocks[at] as Extract<Block, { _type: "block" }> | undefined;
  const text = block?.children.map((c) => c.text).join("") ?? "";
  if (!block || at > 0 || block.markDefs.length || text.length > 320) return { rest: sections };
  const blocks = first.blocks.filter((_, i) => i !== at);
  return { lede: text, rest: blocks.length ? [{ ...first, blocks }, ...others] : others };
}

const plainText = (blocks: Block[]) =>
  blocks.flatMap((b) => (b._type === "block" ? b.children.map((c) => c.text).join("") : [])).join(" ");

export async function ContentPage({ path, parent = parentOf(path) }: { path: string; parent?: { label: string; href: string } | null }) {
  const doc = pageAt(path);
  if (!doc) notFound();

  const cases = await getCases();
  const capability = CAPABILITIES.find((c) => c.path === path);
  /* legal text is set exactly as written: nothing is lifted out of it or rearranged */
  const legal = isLegal(path);
  const { lede, rest } = legal ? { lede: undefined, rest: doc.sections } : lift(doc.sections);
  const seed = STATIC_PAGES.indexOf(doc) * 37 + 2300;
  /* this page has its own hero diagram, and draws the examples in its text in place of the old picture */
  const predictive = path === "/predictive-analytics";
  /* these pages have their own arrangement of the same words, and a drawing in their hero */
  const genai = path === "/gen-ai-for-business-transformation" ? readGenAi(doc) : null;
  const assistant = path === "/multilingual-virtual-assistant" ? readAssistant(doc) : null;
  const feature = genai ?? assistant;
  /* the videos page is a landing page of its own, made from the same tabs */
  const library = path === "/videos" ? doc.sections.find((s) => s.type === "tabs") : undefined;

  return (
    <PageShell>
      {library && <JsonLd data={videoListLd(library.tabs)} />}
      <div className={`sm p-content${legal ? " p-legal" : ""}${predictive ? " p-predictive" : ""}${feature ? " p-feature" : ""}${genai ? " p-genai" : ""}${assistant ? " p-assistant" : ""}`}>
        <PageHero title={doc.title} seed={seed} lede={feature ? feature.lede : lede}
          crumbs={[{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label: doc.title }]}
          art={predictive ? <OutcomeBoard /> : feature ? <OnScreen className={genai ? "feature-stage ga-stage" : "feature-stage"} markup={genai ? GEN_AI_ART : ASSISTANT_ART} /> : capability && <CapabilityArt id={capability.id} />}>
          {(predictive || feature) && <div className="ph-actions"><Button href="#enquire" kind="sky">Talk to us</Button></div>}
        </PageHero>

        {!library && <Divider to="white" />}

        {library ? <VideoLanding tabs={library.tabs} /> : assistant ? <AssistantSections data={assistant} /> : genai ? <GenAiSections data={genai} /> : legal ? (
          <section className="s s-white">
            <div className="wrap">
              {doc.sections.map((s) => (s.type === "text" ? <RichText key={s.blocks[0]?._key} blocks={s.blocks} className="pc-read" /> : null))}
            </div>
          </section>
        ) : (
          rest.map((s, i) => {
            const words = predictive && i === 0 && s.type === "text" ? plainText(s.blocks) : "";
            return words
              ? <Examples key={i} paragraph={words} />
              : <Section key={i} section={s} index={i} cases={cases} path={path} />;
          })
        )}
      </div>

      {doc.hasForm
        ? <EnquirySection from={doc.title} asks={predictive} />
        : !legal && <ContactBand title="Tell us what you want to predict, explain or improve" cta="Talk to us" href="/contact" />}
    </PageShell>
  );
}
