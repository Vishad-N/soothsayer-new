"use client";

import { useId, useState } from "react";
import { FORM } from "@/data/webinars";
import { LINKS } from "@/data/links";
import { cn } from "@/lib/cn";
import { Chevron } from "../ui/Icons";
import { TOKEN_FIELD, Turnstile, turnstileToken } from "./Turnstile";

type Status = "idle" | "sending" | "done" | "error";
type Required = "name" | "email" | "company" | "jobTitle" | "mobile" | "industry" | "goal" | "consent";
type Errors = Partial<Record<Required, string>>;

export type LeadFormProps = {
  /** Which form this is, as it should appear in Formspree. */
  form: string;
  /** "event" adds the three qualifying questions and makes the mobile number required. */
  variant?: "contact" | "event" | "write";
  /** Extra context sent with the lead, e.g. the webinar title. */
  topic?: string;
  heading?: string;
  submitLabel?: string;
  /** No surrounding card, for use inside the pop-up. */
  bare?: boolean;
  /** Called once the lead has been accepted, e.g. to hand over a download. */
  onSuccess?: () => void;
  /** Puts * after the required fields, for pages whose text refers to it. */
  starRequired?: boolean;
};

const field = "w-full rounded-[8px] border border-white/15 bg-white/[0.06] px-4 py-3 text-[16px] text-white placeholder:text-white/40 transition-colors focus:border-brand-300 focus:bg-white/[0.09] focus:outline-none aria-[invalid=true]:border-[#ffb4a8]";
const labelCls = "mb-2 block text-[14px] font-medium text-white/85";

const MESSAGES: Record<Required, string> = {
  name: "Please enter your name.",
  email: "Please enter a valid e-mail address.",
  company: "Please enter your company.",
  jobTitle: "Please enter your job title.",
  mobile: "Please enter your mobile number.",
  industry: "Please enter your industry.",
  goal: "Please tell us what you want to achieve.",
  consent: "Please confirm you agree to continue.",
};

/**
 * The site's one lead form. It sends to /api/lead, which forwards to Formspree; if delivery fails
 * the visitor is told so and given an email address instead, never a false "received".
 */
export function LeadForm({ form, variant = "contact", topic, heading, submitLabel = "Submit", bare, onSuccess, starRequired }: LeadFormProps) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const isEvent = variant === "event";
  const isWrite = variant === "write";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = Object.fromEntries(new FormData(el).entries()) as Record<string, string>;
    const required: Required[] = ["name", "email", "company", "jobTitle", ...(isEvent ? (["mobile"] as const) : []), ...(isWrite ? (["industry", "goal"] as const) : []), "consent"];
    const next: Errors = {};
    for (const k of required) {
      const v = data[k]?.trim() ?? "";
      if (k === "email" ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v) next[k] = MESSAGES[k];
    }
    setErrors(next);
    if (Object.keys(next).length) {
      // wait one tick so the invalid state has rendered, then move focus to the first problem
      setTimeout(() => (el.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus(), 0);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, [TOKEN_FIELD]: await turnstileToken(el), form, topic, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      el.reset();
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  }

  const id = (n: string) => `${uid}-${n}`;
  const aria = (k: Required) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? id(k + "-err") : undefined });
  const error = (k: Required) => (errors[k] ? <p id={id(k + "-err")} className="mt-1.5 text-[14px] text-[#ffb4a8]">{errors[k]}</p> : null);

  const input = (name: Required | "mobile", text: string, autoComplete: string, type = "text", isRequired = true) => (
    <div>
      <label htmlFor={id(name)} className={labelCls}>
        {text}
        {isRequired && starRequired && <span aria-hidden> *</span>}
        {!isRequired && <span className="font-normal text-white/55"> (optional)</span>}
      </label>
      <input id={id(name)} name={name} type={type} autoComplete={autoComplete} required={isRequired} className={field} {...(isRequired ? aria(name) : {})} />
      {isRequired && error(name)}
    </div>
  );

  const select = (name: string, text: string, options: string[]) => (
    <div className="flex flex-col justify-end">
      <label htmlFor={id(name)} className={labelCls}>{text}</label>
      <div className="relative">
        <select id={id(name)} name={name} defaultValue="" className={cn(field, "appearance-none pr-11")}>
          <option value="" className="text-ink">Select one...</option>
          {options.map((o) => <option key={o} value={o} className="text-ink">{o}</option>)}
        </select>
        <Chevron aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/60" />
      </div>
    </div>
  );

  if (status === "done") {
    return (
      <div role="status" className="grid min-h-[320px] place-items-center rounded-[14px] border border-brand-300/30 bg-[#0b2b35] p-8 text-center">
        <div>
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_10px_rgb(0_180_216/0.2)]">
            <svg aria-hidden viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <p className="mt-6 text-2xl font-semibold text-white">{FORM.success}</p>
          <p className="mt-2 text-white/75">{FORM.formSub}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("text-left", !bare && "rounded-[14px] border border-white/10 bg-[#0a1d24]/85 p-6 backdrop-blur-md sm:p-8")}>
      {heading && (
        <>
          <h3 className="text-[24px] font-semibold leading-tight text-white">{heading}</h3>
          <p className="mb-7 mt-1 text-white/70">{FORM.formSub}</p>
        </>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {input("name", "Name", "name")}
        {input("email", "E-mail", "email", "email")}
        {input("company", "Company", "organization")}
        {input("jobTitle", "Job Title", "organization-title")}
        {isWrite ? input("industry", "Industry", "off") : <div className={cn(!isEvent && "md:col-span-2")}>{input("mobile", "Mobile Number", "tel", "tel", isEvent)}</div>}
        {isEvent && (
          <>
            {select("maturity", "What is your Digital / AI Maturity Level", FORM.maturity)}
            {select("hear", "How did you hear about us?", FORM.hear)}
            {select("projects", "AI/Analytics projects are in-house/outsourced?", FORM.projects)}
          </>
        )}
        {isWrite ? (
          <div className="md:col-span-2">
            <label htmlFor={id("goal")} className={labelCls}>What do you want to achieve?</label>
            <textarea id={id("goal")} name="goal" rows={4} required className={field} {...aria("goal")} />
            {error("goal")}
          </div>
        ) : (
        <div className="md:col-span-2">
          <label htmlFor={id("comments")} className={labelCls}>
            {isEvent ? "Comments / your expectations" : "Questions or comments"}
            <span className="font-normal text-white/55"> (optional)</span>
          </label>
          <textarea id={id("comments")} name="comments" rows={4} className={field} />
        </div>
        )}
        {/* spam trap: real visitors never see or fill this */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug text-white/80">
          <input type="checkbox" name="consent" value="yes" className="mt-0.5 size-5 shrink-0 accent-[#00b4d8]" {...aria("consent")} />
          <span>
            I have read and agree to the{" "}
            <a href={LINKS.privacy} target="_blank" rel="noopener noreferrer" className="text-brand-300 underline underline-offset-2 hover:text-white">Privacy Policy</a> and{" "}
            <a href={LINKS.terms} target="_blank" rel="noopener noreferrer" className="text-brand-300 underline underline-offset-2 hover:text-white">Terms &amp; Conditions</a>.
          </span>
        </label>
        {error("consent")}
      </div>

      <Turnstile failed={status === "error"} className="mt-4 empty:hidden" />

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-brand px-6 py-2 text-[16px] font-medium text-on-brand shadow-[0_8px_20px_-10px_rgb(0_180_216/0.8)] transition-[background-color,transform] duration-150 ease-out hover:bg-brand-300 active:scale-[0.97] disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[220px]"
        >
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
        <div aria-live="polite" className="min-h-6 text-[15px]">
          {status === "error" && (
            <p className="text-[#ffb4a8]">
              {FORM.error}{" "}
              <a href={`${LINKS.email}?subject=${encodeURIComponent(topic ? `${form}: ${topic}` : form)}`} className="underline underline-offset-2 hover:text-white">E-mail us instead</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
