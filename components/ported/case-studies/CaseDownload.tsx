"use client";

import { useState } from "react";
import { LINKS } from "@/data/links";
import { LeadForm } from "../../forms/LeadForm";
import { SignalEdge } from "../../ui/SignalEdge";

const link = "text-brand-300 underline underline-offset-4 transition-colors hover:text-white";

/**
 * The download button appears once the details have been accepted. This asks for details; it does not
 * protect the file, which stays at its public address so that old links keep working.
 */
export function CaseDownload({ study, pdf }: { study: string; pdf: string }) {
  const [ready, setReady] = useState(false);

  return (
    <section id="download" aria-labelledby="download-h" className="relative bg-deep py-20 text-white sm:py-24 lg:py-28">
      <SignalEdge color="var(--color-deep)" />
      <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="download-h" className="h-section">Interested to see the complete case study?</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-[1.6] text-white/80">Fill in your details and the download appears here. Fields marked * are required.</p>
          <ul className="mt-8 space-y-3 text-[17px]">
            <li><a href={LINKS.email} className={link}>{LINKS.email.replace("mailto:", "")}</a></li>
            <li><a href={LINKS.phone} className={link}>{LINKS.phone.replace("tel:", "")}</a></li>
          </ul>
        </div>
        {ready ? (
          <div role="status" className="grid min-h-[320px] place-items-center rounded-[14px] border border-brand-300/30 bg-[#0b2b35] p-8 text-center">
            <div>
              <p className="text-2xl font-semibold">Your case study is ready</p>
              <p className="mt-2 text-white/75">Thank you. Download it below.</p>
              <a href={pdf} target="_blank" rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-[6px] bg-brand px-6 py-2 font-medium text-on-brand transition-colors hover:bg-brand-300">
                Download the PDF
              </a>
            </div>
          </div>
        ) : (
          <LeadForm form="Case study download" topic={study} submitLabel="Get the case study" starRequired onSuccess={() => setReady(true)} />
        )}
      </div>
    </section>
  );
}
