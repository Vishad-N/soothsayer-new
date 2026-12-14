import type { Faq } from "./services";
import { shown } from "@/lib/hidden";
import { LINKS } from "./links";

/** The /solutions index. Descriptions are condensed from each solution's own page. */
export const solutionsHref = "/solutions";

export type SolutionKey = "augent" | "avantiq" | "prismai" | "soothmarket" | "soothcrm" | "esg" | "arcfolios";

export type Solution = {
  key: SolutionKey;
  name: string;
  href: string;
  kind: string;
  summary: string;
  points: string[];
  /** The job a buyer arrives with, used in the "which one" list. */
  need: string;
};

/** The products' own logos: `dark` is for dark surfaces, `light` for white ones. Sizes are the files' own. */
export const SOLUTION_LOGOS: Partial<Record<SolutionKey, { light: string; dark: string; width: number; height: number }>> = {
  arcfolios: { light: "/images/solutions/arcfolios-logo.svg", dark: "/images/solutions/arcfolios-logo-reverse.svg", width: 2252, height: 527 },
  augent: { light: "/images/solutions/augent-logo.png", dark: "/images/solutions/augent-logo-light.png", width: 898, height: 140 },
  avantiq: { light: "/images/solutions/avantiq-logo.svg", dark: "/images/solutions/avantiq-logo-reverse.svg", width: 1489, height: 271 },
};

export const SOLUTIONS_HUB = {
  metaTitle: "Enterprise AI Solutions and Platforms | Soothsayer Analytics",
  metaDescription:
    "Explore Soothsayer's enterprise AI solutions: AuGENT agentic AI platform, AvantiQ for building AI agents, PrismAI for cybersecurity, SoothMarket, SoothCRM and ESG Analytics.",
  h1: "Enterprise AI solutions, ready to put to work",
  intro: "Platforms and applications for agentic AI, cybersecurity, marketing, sales and ESG, built and governed for enterprise teams.",
  listHeading: "Our AI solutions",
  listIntro: "Pick a solution to see what it does and how to get started.",
  needHeading: "Which solution fits your problem?",
  closing: { heading: "See a solution working on your problem", button: "Book a walkthrough" },
  items: shown([
    {
      key: "arcfolios",
      name: "ArcFolios",
      href: "/solutions/arcfolios",
      kind: "AI Idea Intake and Validation",
      summary: "ArcFolios researches every employee idea against your own documents, the outside market and your strategy, then hands reviewers an evidence-backed dossier.",
      points: ["Internal check", "External check", "Strategy check"],
      need: "From a first conversation to a case a reviewer can act on",
    },
    {
      key: "augent",
      name: "AuGENT",
      href: "/solutions/augent",
      kind: "Enterprise agentic AI platform",
      summary: "One governed, multi-tenant foundation for every AI application your business runs, on your infrastructure and your choice of models.",
      points: ["Document automation", "Conversational analytics", "Knowledge assistants"],
      need: "Run many AI applications on one governed platform",
    },
    {
      key: "avantiq",
      name: "AvantiQ",
      href: "/solutions/avantiq",
      kind: "Build, govern and operate AI agents",
      summary: "The foundation your developers use to build every AI agent application, with one view of runs, cost and controls across all of them.",
      points: ["Starter projects", "Approved models", "Cost and traces"],
      need: "Give developers a shared foundation for building agents",
    },
    {
      key: "prismai",
      name: "PrismAI",
      href: "/solutions/prismai",
      kind: "AI cybersecurity operations",
      summary: "Detect, investigate and prevent cloud, database and SOC threats with multi-agent workflows and human approval before any containment action.",
      points: ["Threat investigation", "Pre-deployment checks", "Human approval"],
      need: "Investigate security threats faster and keep analysts in control",
    },
    {
      key: "soothmarket",
      name: "SoothMarket",
      href: "/solutions/soothmarket",
      kind: "AI marketing workspace",
      summary: "Plan campaigns, govern approvals, create or upload content and publish across Instagram, Facebook, LinkedIn and YouTube from one place.",
      points: ["Campaign planning", "AI content creation", "Four-channel publishing"],
      need: "Plan, approve and publish marketing campaigns in one workspace",
    },
    {
      key: "soothcrm",
      name: "SoothCRM",
      href: "/solutions/soothcrm",
      kind: "Governed sales and pre-sales CRM",
      summary: "Qualify leads, govern proposals and closing evidence, manage multi-currency deals and act faster with grounded Ask AI answers.",
      points: ["Lead validation", "Closing controls", "Ask AI"],
      need: "Run a disciplined B2B sales pipeline from lead to delivery",
    },
    {
      key: "esg",
      name: "ESG Analytics",
      href: LINKS.esgAnalytics,
      kind: "Environmental, social and governance analytics",
      summary: "Analytics that help your teams work with environmental, social and governance data.",
      points: ["Environmental", "Social", "Governance"],
      need: "Make sense of environmental, social and governance data",
    },
  ] satisfies Solution[]),
  faqs: [
    {
      q: "What AI solutions does Soothsayer Analytics offer?",
      a: "AuGENT, an enterprise agentic AI platform; AvantiQ, a foundation for building, governing and operating AI agents; PrismAI for cybersecurity operations; SoothMarket for AI-assisted marketing campaigns; SoothCRM for sales and pre-sales; and ESG Analytics.",
    },
    {
      q: "What is the difference between AuGENT and AvantiQ?",
      a: "AuGENT is the platform that runs your agentic AI applications on one governed, multi-tenant foundation. AvantiQ is the foundation your developers use to build, govern and operate their own AI agent applications, while each application keeps its own code, data and release cycle.",
    },
    {
      q: "Do people stay in control of what the AI does?",
      a: "Yes. PrismAI requires an analyst to approve or reject containment actions, SoothMarket sends campaigns to a manager for approval before publishing, and SoothCRM asks users to confirm reviewed actions before they are saved.",
    },
    {
      q: "Can we choose which AI models are used?",
      a: "AuGENT works with Azure OpenAI, Anthropic Claude and Google Gemini, chosen per use case. AvantiQ routes requests through a provider-neutral model gateway with an approved model list.",
    },
    {
      q: "How can we see a solution in action?",
      a: "Book a walkthrough and tell us the problem you want to solve. We will show the solution that fits it.",
    },
  ] satisfies Faq[],
};
