import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { KeycapButton } from "@/components/ui/KeycapButton";

export const metadata: Metadata = { title: "Page not found" };

const LINKS = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Services", href: "/services" },
  { label: "Webinars", href: "/webinars" },
  { label: "Predictive Procurement", href: "/procurement" },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden bg-abyss px-4 pb-24 pt-36 text-center text-white sm:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(80%_80%_at_50%_30%,#0b3a44_0%,#061f26_55%,#04141a_90%)]" />
        {/* a search that comes up empty: the 404 inside a lens, with orbits around it */}
        <svg aria-hidden viewBox="0 0 420 240" className="mx-auto h-auto w-full max-w-[420px]">
          <g fill="none" stroke="#6fdcf0">
            <ellipse cx="210" cy="116" rx="196" ry="74" strokeOpacity="0.16" strokeDasharray="2 9" />
            <ellipse cx="210" cy="116" rx="150" ry="104" strokeOpacity="0.1" />
          </g>
          <g className="animate-float">
            <circle cx="198" cy="108" r="84" fill="#0b2f38" stroke="#6fdcf0" strokeWidth="5" />
            <circle cx="198" cy="108" r="70" fill="none" stroke="#6fdcf0" strokeOpacity="0.3" strokeDasharray="4 8" />
            <path d="M259 169l52 52" stroke="#00b4d8" strokeWidth="18" strokeLinecap="round" />
            <text x="198" y="130" textAnchor="middle" fontSize="62" fontWeight="600" fill="#d9f5fb" fontFamily="var(--font-display)">404</text>
          </g>
          {[[48, 70], [372, 92], [92, 200], [338, 34]].map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#6fdcf0" className="animate-glow" style={{ animationDelay: `${i * 0.6}s` }} />
          ))}
        </svg>
        <h1 className="mt-8 text-[34px] font-semibold leading-tight sm:text-[48px]">We could not find that page.</h1>
        <p className="mx-auto mt-4 max-w-[520px] text-lg leading-[1.6] text-white/75">The address may have changed, or the page is no longer published.</p>
        <KeycapButton href="/" fullWidthMobile className="mt-9">Back to the homepage</KeycapButton>
        <ul className="mx-auto mt-6 flex max-w-[640px] flex-wrap justify-center gap-x-7">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-11 items-center text-[15px] text-brand-300 underline underline-offset-4 transition-colors hover:text-white">{l.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
