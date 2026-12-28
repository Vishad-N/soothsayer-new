export type Env = {
  /** The R2 bucket the videos are served from. */
  VIDEOS: R2Bucket;
  /** The private R2 bucket the resumes and cover letters are kept in. Nothing serves it. */
  APPLICATIONS: R2Bucket;
  /** The D1 database for leads and applications. */
  DB: D1Database;
  LEADS_API_SECRET: string;
  RESEND_API_KEY: string;
  HASH_SALT: string;
  ASSET_ORIGIN: string;
  /** Tried for case-study PDFs when ASSET_ORIGIN does not have the file. */
  ASSET_FALLBACK_ORIGIN?: string;
  MAIL_FROM: string;
  /** The sender of the email a candidate gets. MAIL_FROM when it is not set. */
  JOBS_FROM?: string;
  LEADS_TO: string;
  JOBS_TO: string;
  LEADS_CC?: string;
  /** Also told of every job application, comma-separated. */
  JOBS_CC?: string;
  /** Join links for the upcoming webinars, sent in the registration confirmation. */
  JOIN_LINK_MISSING_AI_BRIEF?: string;
  JOIN_LINK_AGENTS?: string;
};
