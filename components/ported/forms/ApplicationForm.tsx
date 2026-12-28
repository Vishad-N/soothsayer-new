"use client";

import { useId } from "react";
import { Announcement, Consent, Failure, Field, Honeypot, Sent, SubmitButton } from "./parts";
import { Turnstile } from "@/components/forms/Turnstile";
import { useSiteForm, type Messages } from "./useSiteForm";

const MESSAGES: Messages = {
  firstName: "Enter your first name.",
  lastName: "Enter your last name.",
  email: "Enter an email address like name@example.com.",
  phone: "Enter a phone number with at least 7 digits.",
  city: "Enter your city.",
  state: "Enter your state or region.",
  country: "Enter your country.",
  resume: "Attach your resume as a PDF of 3 MB or less.",
  coverLetter: "Attach your cover letter as a PDF of 1 MB or less, or leave this empty.",
  linkedin: "Enter the full address of your LinkedIn profile, starting with https://.",
  recentJobTitle: "Enter your most recent job title.",
  source: "Tell us how you heard about this job.",
  consent: "Agree to the Privacy Policy and Terms & Conditions to continue.",
};

export function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const id = useId();
  const { errors, status, reason, announcement, formProps } = useSiteForm("/api/apply", (d) => d, MESSAGES);

  if (status === "sent") {
    return (
      <div className="fx">
        <Sent title="Your application has been sent">
          <p>Thank you for applying for {jobTitle}. If your experience matches the role, we will contact you.</p>
        </Sent>
      </div>
    );
  }

  const field = (name: string) => ({ id: `${id}${name}`, name, error: errors[name] });
  return (
    <form className="fx fx-grid" aria-label={`Apply for ${jobTitle}`} {...formProps}>
      <p className="fx-wide fx-note">
        Fields marked * are required.{" "}
        Attach your resume and cover letter as PDF files.
      </p>
      <Field {...field("firstName")} span="third" label="First name" autoComplete="given-name" required />
      <Field {...field("lastName")} span="third" label="Last name" autoComplete="family-name" required />
      <Field {...field("email")} span="third" label="Email" type="email" autoComplete="email" spellCheck={false} required />
      <Field {...field("phone")} span="third" label="Phone" type="tel" autoComplete="tel" required />
      <Field {...field("city")} span="third" label="City" autoComplete="address-level2" required />
      <Field {...field("state")} span="third" label="State or region" autoComplete="address-level1" required />
      <Field {...field("country")} span="third" label="Country" autoComplete="country-name" required />
      <Field {...field("linkedin")} span="two-thirds" label="LinkedIn profile link" type="url" inputMode="url" autoComplete="url" spellCheck={false} required maxLength={1000} />
      <Field {...field("resume")} label="Resume" hint="PDF, up to 3 MB" type="file" accept=".pdf,application/pdf" data-max-bytes={3 * 1024 * 1024} required />
      <Field {...field("coverLetter")} label="Cover letter" hint="PDF, up to 1 MB" type="file" accept=".pdf,application/pdf" data-max-bytes={1024 * 1024} />
      <Field {...field("recentJobTitle")} label="Most recent job title" autoComplete="organization-title" required />
      <Field {...field("source")} label="How did you hear about this job?" required />
      <input type="hidden" name="jobTitle" value={jobTitle} />
      <Honeypot />
      <Announcement text={announcement} />
      <Consent id={`${id}consent`} error={errors.consent} />
      <Turnstile failed={status === "failed"} className="fx-wide" />
      <Failure status={status} reason={reason} />
      <div className="fx-wide fx-send"><SubmitButton status={status}>Send application</SubmitButton></div>
    </form>
  );
}
