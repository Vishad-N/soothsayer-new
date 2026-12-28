"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type ChangeEvent } from "react";
import { TOKEN_FIELD, turnstileToken } from "@/components/forms/Turnstile";

export type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
export type Status = "idle" | "sending" | "sent" | "failed";
/** What to say about each field that needs it, by field name. */
export type Messages = Record<string, string>;

/* the browser checks the format; these check what it lets through */
function problem(el: Control, message: string): string | undefined {
  if (el instanceof HTMLInputElement && el.type === "checkbox") return el.required && !el.checked ? message : undefined;
  if (el instanceof HTMLInputElement && el.type === "file") {
    const file = el.files?.[0];
    if (!file) return el.required ? message : undefined;
    return /\.pdf$/i.test(file.name) && file.size > 0 && file.size <= Number(el.dataset.maxBytes ?? Infinity) ? undefined : message;
  }
  const value = el.value.trim();
  if (el.required && !value) return message;
  if (!value) return undefined;
  if (el.type === "tel" && value.replace(/\D/g, "").length < 7) return message;
  if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return message;
  if (el.type === "url" && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(value)) return message;
  return el.validity.valid ? undefined : message;
}

/** Where the form was sent from, and what the browser volunteers: no address, no cookies, no ids. */
function visitFields() {
  let referrer = "";
  try {
    /* the page it came from, without its query string, which can carry tokens */
    if (document.referrer) {
      const r = new URL(document.referrer);
      referrer = `${r.origin}${r.pathname}`;
    }
  } catch {
    /* an unreadable referrer is left out */
  }
  return {
    page: `${window.location.pathname}${window.location.search}`,
    referrer,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

/**
 * Sends a form to one of this site's endpoints without leaving the page. A field is checked when the
 * visitor leaves it having typed in it, its error goes as soon as it is put right, and a failed send
 * keeps every value. `payload` shapes the fields into what the endpoint expects.
 */
export function useSiteForm(endpoint: string, payload: (data: Record<string, string>) => Record<string, string>, messages: Messages) {
  const form = useRef<HTMLFormElement>(null);
  const edited = useRef(new Set<string>());
  const sending = useRef(false);
  const [errors, setErrors] = useState<Messages>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reason, setReason] = useState("");
  /* one polite message for screen readers when leaving a field turns up a problem */
  const [announcement, setAnnouncement] = useState("");
  const announcing = useRef<number>(undefined);

  /* set here, so that without JavaScript the browser still checks the fields before an ordinary post */
  useEffect(() => { if (form.current) form.current.noValidate = true; }, []);
  useEffect(() => () => clearTimeout(announcing.current), []);

  const controls = () => Array.from(form.current?.elements ?? []).filter((el): el is Control => Boolean((el as Control).name && messages[(el as Control).name]));

  const check = (el: Control) => {
    const found = problem(el, messages[el.name]);
    setErrors((all) => {
      if (found === all[el.name]) return all;
      const next = { ...all };
      if (found) next[el.name] = found;
      else delete next[el.name];
      return next;
    });
    clearTimeout(announcing.current);
    setAnnouncement("");
    return found;
  };

  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const el = e.target as unknown as Control;
    if (!messages[el.name] || !edited.current.has(el.name)) return;
    const found = check(el);
    /* a short wait, so it does not talk over the name of the field that has just taken focus */
    if (found) announcing.current = window.setTimeout(() => setAnnouncement(found), 500);
  };

  const onChange = (e: ChangeEvent<HTMLFormElement> | FormEvent<HTMLFormElement>) => {
    const el = e.target as unknown as Control;
    if (!messages[el.name]) return;
    edited.current.add(el.name);
    /* a file is chosen in one go, so say at once if it cannot be sent */
    if (el.type === "file") return void check(el);
    /* while typing, only ever take an error away */
    if (errors[el.name] && !problem(el, messages[el.name])) check(el);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    const element = e.currentTarget;
    const found: Messages = {};
    let first: Control | undefined;
    for (const el of controls()) {
      const message = problem(el, messages[el.name]);
      if (message) {
        found[el.name] = message;
        first ??= el;
      }
    }
    setErrors(found);
    if (first) {
      setStatus("idle");
      first.focus();
      return;
    }

    const data: Record<string, string> = {};
    const files: [string, File][] = [];
    for (const [name, value] of new FormData(element)) {
      if (typeof value === "string") data[name] = value;
      else if (value.size) files.push([name, value]);
    }

    sending.current = true;
    setStatus("sending");
    try {
      const token = await turnstileToken(element);
      const fields = { ...payload(data), ...visitFields(), [TOKEN_FIELD]: token };
      let body: string | FormData = JSON.stringify(fields);
      if (files.length) {
        body = new FormData();
        for (const [name, value] of Object.entries(fields)) body.set(name, value ?? "");
        for (const [name, file] of files) body.set(name, file);
      }
      const res = await fetch(endpoint, {
        method: "POST",
        /* the browser writes the type of a form itself, with its boundary */
        headers: files.length ? undefined : { "Content-Type": "application/json" },
        body,
        /* files on a slow phone connection need longer */
        signal: AbortSignal.timeout(files.length ? 120_000 : 30_000),
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setReason("The form service did not accept your message.");
        setStatus("failed");
      }
    } catch {
      setReason("The form service could not be reached.");
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  return {
    errors, status, reason, announcement,
    formProps: {
      ref: form, method: "post" as const, onSubmit, onBlur, onChange,
    },
  };
}
