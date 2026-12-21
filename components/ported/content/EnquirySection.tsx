import type { ReactNode } from "react";
import { LINKS } from "@/data/links";
import { LeadForm } from "../../forms/LeadForm";
import { SignalEdge } from "../../ui/SignalEdge";

const link = "text-brand-300 underline underline-offset-4 transition-colors hover:text-white";

/* The three verbs of the introduction on the predictive analytics page, each as a prompt. */
const ASKS = [
  ["Predict", "What you need to know ahead of time."],
  ["Explain", "What keeps happening, and you want to know why."],
  ["Improve", "The decision or result you want to change."],
];

/** The enquiry form on the pages that offered the contact form on the old site. */
export function EnquirySection({ from, asks }: { from: string; asks?: boolean }) {
  let extra: ReactNode = (
    <ul className="mt-8 space-y-3 text-[17px]">
      <li><a href={LINKS.email} className={link}>{LINKS.email.replace("mailto:", "")}</a></li>
      <li><a href={LINKS.phone} className={link}>{LINKS.phone.replace("tel:", "")}</a></li>
    </ul>
  );
  if (asks) {
    extra = (
      <>
        <dl className="mt-8 space-y-5">
          {ASKS.map(([verb, ask]) => (
            <div key={verb} className="border-l-2 border-brand pl-4">
              <dt className="font-display text-xl font-semibold">{verb}</dt>
              <dd className="mt-1 text-white/75">{ask}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-white/80">Prefer email? <a href={LINKS.email} className={link}>{LINKS.email.replace("mailto:", "")}</a></p>
      </>
    );
  }
  return (
    <section id="enquire" aria-labelledby="enquire-h" className="relative bg-deep py-20 text-white sm:py-24 lg:py-28">
      <SignalEdge color="var(--color-deep)" />
      <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="enquire-h" className="h-section">Reach Out To Us</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-[1.6] text-white/80">Tell us what you want to predict, explain or improve.</p>
          {extra}
        </div>
        <LeadForm form={`${from} inquiry`} topic={from} submitLabel="Send inquiry" />
      </div>
    </section>
  );
}
