/**
 * Copy for the AuGENT, AvantiQ and ArcFolios pages, from "Solutions Page: AuGENT",
 * "Solutions Page: AvantiQ" and "Solutions Page: ArcFolios" (12-10-2026). Text is verbatim, except the product name below.
 * The earlier versions of the first two pages live on at /solutions/d-augent and
 * /solutions/d-avantiq and read data/solutions.ts.
 *
 * The AuGENT and AvantiQ documents call the third product GOAL. All three pages say ArcFolios,
 * as the user decided.
 */
export const augentHref = "/solutions/augent";
export const avantiqHref = "/solutions/avantiq";
export const arcfoliosHref = "/solutions/arcfolios";

/* ------------------------------------------------- which product fits --- */

export type ProductKey = "augent" | "avantiq" | "arcfolios";

/** The strip all three pages share. */
export const productFit = () => ({
  heading: "Which product fits.",
  items: [
    { key: "augent" as ProductKey, name: "AuGENT", href: augentHref, text: "We deploy it, build your use cases on it and run them." },
    { key: "avantiq" as ProductKey, name: "AvantiQ", href: avantiqHref, text: "Your developers build and run agents on a foundation you own." },
    { key: "arcfolios" as ProductKey, name: "ArcFolios", href: arcfoliosHref, text: "Every employee idea becomes an evidence-backed case." },
  ],
});

/* ------------------------------------------------------------- AuGENT --- */

export const AUGENT = {
  metaTitle: "AuGENT: Enterprise Agentic AI Platform | Soothsayer Analytics",
  metaDescription:
    "AuGENT is Soothsayer's enterprise agentic AI platform: one governed, multi-tenant, multi-LLM foundation for agents, document automation and analytics, in your infrastructure.",
  links: {
    suite: "https://live.augent.ai",
    site: "https://www.augent.ai",
    channel: "https://youtube.com/@soothsayeranalytics",
  },
  hero: {
    eyebrow: "AuGENT: Enterprise Agentic AI Platform",
    h1: ["Retrieve knowledge.", "Automate decisions.", "Execute with confidence."],
    subhead:
      "The enterprise platform for agentic AI. One governed foundation for every AI application you run, on your infrastructure and your choice of models.",
    body: "Most companies get one AI use case into production. The second starts again from nothing, with its own stack and security review. AuGENT is the foundation under all of them, so each use case builds on the last.",
    primary: "Schedule a demo",
    secondary: "Explore the application suite",
    stats: [
      { icon: "docs", prefix: "Up to ", value: 90, suffix: "%", label: "less manual document handling" },
      { icon: "globe", prefix: "", value: 16, suffix: "", label: "industries deployed into" },
      { icon: "swap", prefix: "", value: 3, suffix: "", label: "LLM providers, swappable per use case" },
      { icon: "clock", prefix: "", value: 2, suffix: " minutes", label: "from a prospect's name to a meeting brief" },
    ],
  },
  why: {
    heading: "Enterprise AI stalls on the second use case. AuGENT is built so it does not.",
    without: "Without a platform",
    with: "With AuGENT",
    rows: [
      ["A separate stack for every use case", "One multi-tenant foundation for every business unit"],
      ["Security, identity and audit rebuilt each time", "Security, evaluation and observability already in place"],
      ["Pilots prove feasibility, then stall", "A new use case is configuration rather than a new build"],
    ],
  },
  run: {
    heading: "One platform. Many kinds of AI application.",
    apps: [
      { art: "document", title: "Document automation", text: "Validated, ERP-ready data from documents, with no templates.", link: { label: "See AuGENT IDP", href: "#idp" } },
      { art: "analytics", title: "Conversational analytics", text: "Plain-language questions answered from your live database, with a chart." },
      { art: "knowledge", title: "Knowledge assistants", text: "Answers grounded in your own documents, tables, images and audio." },
      { art: "agents", title: "Agents that act", text: "Agents that plan, call tools and finish multi-step work, with human checkpoints." },
      { art: "research", title: "Sales research", text: "A prospect's name to a meeting brief in about two minutes." },
      { art: "ideas", title: "Idea intake and validation", text: "ArcFolios turns employee ideas into evidence-backed cases.", link: { label: "Explore ArcFolios", href: arcfoliosHref } },
    ],
    note: "Also running: plant operations monitoring, medical coding and transaction fraud.",
  },
  planes: {
    heading: "Three planes, kept apart on purpose.",
    intro: "Reasoning, governance and infrastructure sit apart, so each can be audited or replaced on its own.",
    items: [
      { name: "Intelligent Plane", text: "Retrieval, reasoning and agents that call tools." },
      { name: "Control Plane", text: "Validation, policy rules, groundedness checks, redaction and human review." },
      { name: "Core Functional Plane", text: "Identity, security and observability, shared by every application." },
    ],
  },
  idp: {
    heading: "AuGENT IDP: documents in, audit-ready data out.",
    steps: [
      { title: "Ingest", text: "From inboxes, cloud storage and drop points, in real time or batches." },
      { title: "Classify", text: "By layout and content, with no templates." },
      { title: "Extract and validate", text: "Checked against business rules, master data and regulations." },
      { title: "Format", text: "Mapped to your internal schemas, ready for the ERP." },
      { title: "Deliver", text: "Into systems of record such as SAP, Oracle and Microsoft Dynamics." },
    ],
    results: "Up to 90% less manual document handling, with optional human review.",
  },
  enterprise: {
    heading: "Your infrastructure, your models, your platform.",
    items: [
      { icon: "deploy", title: "Deploy where you need it", text: "Your cloud or on premises, under your security controls." },
      { icon: "swap", title: "Choose your models", text: "Azure OpenAI, Anthropic Claude or Google Gemini, swapped per use case without a rewrite." },
      { icon: "teams", title: "One platform, many teams", text: "An isolated environment for each business unit." },
      { icon: "gauge", title: "Quality you can measure", text: "Groundedness and retrieval precision tracked by default." },
    ],
  },
  videos: {
    heading: "See it working.",
    items: [
      { id: "ehLOV7lgFrs", length: "2:45", title: "Platform: AI agent that queries a SQL database and visualizes the answer" },
      { id: "xLJSwBIu14o", length: "4:45", title: "AuGENT IDP: automating warranty claims" },
    ],
  },
  together: {
    heading: "We build it and we run it.",
    // the paragraph is split where the document asks for links
    text: [
      { t: "AuGENT comes with the team that built it. We deploy it, " },
      { t: "build your use cases", href: "/services/embedded-delivery-team" },
      { t: " on it, and " },
      { t: "run and improve them", href: "/services/ai-managed-services" },
      { t: " after go-live." },
    ] as { t: string; href?: string }[],
    steps: ["We deploy it", "We build your use cases on it", "We run and improve them after go-live"],
  },
  fit: productFit(),
  related: {
    services: ["proof-of-value", "embedded-delivery-team", "ai-managed-services"],
    capabilities: ["agentic-ai", "generative-ai-solutions", "responsible-ai-governance"],
    solutions: [{ label: "ArcFolios", href: arcfoliosHref }, { label: "AvantiQ", href: avantiqHref }],
  },
  closing: { heading: "Bring your use cases. We will show you which ones AuGENT can run.", button: "Schedule a demo" },
};

/* ------------------------------------------------------------ AvantiQ --- */

export const AVANTIQ = {
  metaTitle: "AvantiQ: Build, Govern and Operate Enterprise AI Agents | Soothsayer Analytics",
  metaDescription:
    "AvantiQ is the foundation your developers use to build, govern and operate every AI agent application, with one view of runs, cost and controls across all of them.",
  hero: {
    eyebrow: "AvantiQ: Build. Govern. Operate.",
    h1: ["Build AI agents.", "Own your platform."],
    subhead: "The foundation your developers use to build, govern and operate every AI agent application, with one view of runs, cost and controls.",
    body: "As agents spread, each arrives with its own models, tools, security and monitoring. AvantiQ gives every team one foundation and gives you governance across all of them.",
    primary: "Book a walkthrough",
    secondary: "See how it works",
    pillars: [
      { key: "Build", icon: "build", text: "a reviewable starter project in minutes" },
      { key: "Govern", icon: "shield", text: "approved models, scoped data and guardrails" },
      { key: "Operate", icon: "gauge", text: "runs, tokens and cost for every application in one view" },
    ],
  },
  why: {
    heading: "Build once. Reuse the foundation.",
    items: [
      { icon: "bolt", title: "Faster starts", text: "A reviewable starter with API, tests and deployment files." },
      { icon: "contract", title: "Consistent engineering", text: "Every team builds to the same contracts." },
      { icon: "eye", title: "Visibility across the estate", text: "Runs, tokens and cost for every application." },
      { icon: "plug", title: "Controlled extension", text: "Add logic and domain expertise without forking the core." },
    ],
    closing: "Each team keeps its own code, data and release cycle.",
  },
  how: {
    heading: "From an idea to an application you can observe.",
    steps: [
      { icon: "target", title: "Define", text: "The problem, inputs, evidence and acceptance criteria." },
      { icon: "spark", title: "Generate", text: "A starter project in a General, Finance or Manufacturing domain." },
      { icon: "code", title: "Implement", text: "Your developers build the agents, tools and screens." },
      { icon: "audit", title: "Verify", text: "Deterministic tests, policy checks and integration tests." },
      { icon: "eye", title: "Deploy and observe", text: "Through your own pipeline, with runs and traces monitored." },
    ],
  },
  pillars: {
    heading: "Build. Govern. Operate.",
    columns: [
      {
        key: "build" as const,
        name: "Build",
        points: [
          "Starter projects from a form or the command line",
          "Agents and workflows as explicit, reviewable code",
          "Domain Studio turns documents into knowledge agents can cite",
        ],
      },
      {
        key: "govern" as const,
        name: "Govern",
        points: [
          "Approved models, with routing and fallback",
          "Identity, roles and scoped data for every tool",
          "Guardrails on inputs and outputs, with traceable answers",
        ],
      },
      {
        key: "operate" as const,
        name: "Operate",
        points: [
          "One dashboard for runs, health, tokens and cost",
          "Catalogs of every application and workflow",
          "Traces and audit events for every failure",
        ],
      },
    ],
  },
  references: {
    heading: "Independent applications. One familiar pattern.",
    items: [
      { name: "Financial research", flow: ["Evidence collection", "analysis", "research report"] },
      { name: "Customer support", flow: ["Customer context", "support reasoning", "response"] },
      { name: "Red-flag detection", flow: ["Case inputs", "risk analysis", "findings"] },
      { name: "Production disruption", flow: ["Operational evidence", "impact", "response guidance"] },
      { name: "Dealership finance", flow: ["Business question", "guarded data query", "answer"] },
    ],
  },
  ownership: {
    heading: "A foundation you own, on technology your team already knows.",
    items: [
      { icon: "lock", title: "No core fork", text: "Applications build on public APIs and extension points, and keep their own logic and data." },
      { icon: "code", title: "Mainstream technology", text: "Python, LangGraph, React and PostgreSQL, deployed on Azure as a reference." },
    ],
    stack: ["Python", "LangGraph", "React", "PostgreSQL", "Azure"],
  },
  enablement: {
    heading: "Your team builds the next application.",
    // the document asks for a link on the first phrase
    intro: {
      link: { label: "Two working sessions and a hands-on lab", href: "/services/ai-enablement" },
      rest: ", where your developers build and trace an application of their own.",
    },
    sessions: [
      { title: "Working session" },
      { title: "Working session" },
      { title: "Hands-on lab" },
    ],
  },
  start: {
    heading: "Start with one valuable workflow.",
    steps: [
      { title: "Select", text: "One business problem and its users." },
      { title: "Map", text: "The data, permissions, policies and human decisions involved." },
      { title: "Demonstrate", text: "A working application, with its traces and analytics." },
      { title: "Enable", text: "Developer training, adoption and readiness checks." },
    ],
    note: "Each production rollout is qualified with your team for accuracy, security, load and support.",
  },
  fit: productFit(),
  related: {
    services: ["ai-enablement", "embedded-delivery-team", "ai-leadership"],
    // "AI Capability Building" is the document's name for the page now called AI Enablement
    serviceLabels: { "ai-enablement": "AI Capability Building" },
    capabilities: ["agentic-ai", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "AuGENT", href: augentHref }, { label: "ArcFolios", href: arcfoliosHref }],
  },
  closing: { heading: "Pick your first workflow. We will build it with your team on AvantiQ.", button: "Book a walkthrough" },
};

/* ---------------------------------------------------------- ArcFolios --- */

export const ARCFOLIOS = {
  metaTitle: "ArcFolios: AI Idea Intake and Validation | Soothsayer Analytics",
  metaDescription:
    "ArcFolios takes an employee idea from a first conversation to an evidence-backed dossier, checked against your own documents, the outside market and your strategy.",
  video: { id: "W2gO7ANpyys", title: "ArcFolios demo" },
  hero: {
    eyebrow: "ArcFolios: AI Idea Intake and Validation",
    h1: "From a first conversation to a case a reviewer can act on.",
    subhead: "ArcFolios researches every employee idea against your own documents, the outside market and your strategy, then hands reviewers an evidence-backed dossier.",
    body: "Collecting ideas is the easy part. Each one still has to be checked for related work inside the company, similar work outside it and fit with your priorities. ArcFolios does that for every idea, so reviewer time goes to judgment.",
    primary: "Book a demo",
    secondary: "Watch the demo",
    stats: [
      { value: 6, label: "stages from first conversation to reviewer dossier" },
      { value: 3, label: "checks run in parallel: internal, external and strategy" },
      { value: 4, label: "scores on every idea: originality, internal overlap, strategy fit and timing" },
    ],
    proof: "In use for idea intake at a global industrial manufacturer since April 2026.",
  },
  problem: {
    heading: "Good ideas come from everywhere. Researching them takes time.",
    points: [
      "Strong ideas often arrive as a single line, not a polished proposal",
      "Each one has to be checked against prior work inside the company, the outside market and the strategy",
      "Reviewers need the reasoning and sources behind every finding before they can trust it",
    ],
  },
  how: {
    heading: "Six guided stages, one clear path.",
    stages: [
      { title: "Capture", text: "A short guided conversation turns a spark into a structured first draft." },
      { title: "Compare", text: "Internal, external and strategy checks run in parallel, each returning findings with sources." },
      { title: "Synthesize", text: "One summary, a novelty verdict and scores for originality, internal overlap, strategy fit and timing." },
      { title: "Close the gaps", text: "The biggest gaps become targeted questions, each shown with its evidence." },
      { title: "Regenerate", text: "The answers produce a second draft. The contributor sees what changed and approves it." },
      { title: "Hand off", text: "The reviewer receives the full dossier, exported to Word and PowerPoint in your branding." },
    ],
    line: "ArcFolios prepares the case. Your reviewers and your existing screening process make the decision.",
  },
  checks: {
    heading: "Every idea, checked three ways at once.",
    items: [
      { key: "internal" as const, name: "Internal check", text: "Prior ideas and your own documents, across plants, programs and functions, so earlier work surfaces before effort is duplicated." },
      { key: "external" as const, name: "External check", text: "Comparable products, published research, public filings and patents. Patent findings support early triage and are not a freedom-to-operate opinion." },
      { key: "strategy" as const, name: "Strategy check", text: "Your stated priorities, AI and data pillars, P&L lines, cost and quality targets, and roadmap items." },
    ],
  },
  examples: {
    label: "Illustrative examples",
    heading: "From the plant floor to R&D.",
    intro: "Every idea gets the same evidence-backed path to a decision.",
    columns: ["Example idea", "What ArcFolios adds"],
    items: [
      { key: "plant" as const, area: "Plant continuous improvement", idea: "Add a vision check at the end of the line to catch missing fasteners.", adds: "Finds whether another plant already trialed it and links the idea to quality targets." },
      { key: "rnd" as const, area: "Engineering and R&D", idea: "A lighter bracket design using a new alloy.", adds: "Prior-art triage across research and patents, before engineering time is spent." },
      { key: "warranty" as const, area: "Warranty and quality", idea: "Use warranty claim text to spot an emerging failure earlier.", adds: "Surfaces existing quality analytics work and names the cost line the idea would move." },
      { key: "duplicate" as const, area: "Duplicates across sites", idea: "Two plants submit the same scheduling idea in the same month.", adds: "Flags the overlap so the sites build one case together." },
    ],
  },
  evidence: {
    heading: "ArcFolios shows its working.",
    items: [
      { title: "Traceable evidence", text: "Every finding shows its source and where it came from." },
      { title: "Uncertainty stated", text: "When strategy documents do not confirm a fit, ArcFolios reports it as unresolved rather than as a rejection." },
      { title: "Scores explained", text: "Each score comes with a plain-language rationale and a confidence level." },
    ],
  },
  changes: {
    heading: "What changes for contributors, reviewers and leadership.",
    columns: [
      { who: "Contributors", points: ["Bring the idea in their own words, with no proposal to write", "Get specific questions and approve every change to their idea"] },
      { who: "Reviewers", points: ["Receive complete, structured cases in one consistent format", "See the evidence behind every finding, with the research already done"] },
      { who: "Leadership", points: ["Every idea is read against the organization's own stated strategy", "Prior work and overlapping ideas across sites surface before effort is duplicated"] },
    ],
  },
  origin: {
    heading: "Built from our strategy work.",
    // the paragraph is split where the document asks for a link
    text: [
      { t: "ArcFolios grew out of Soothsayer's " },
      { t: "AI strategy workshops", href: "/services/ai-strategy-roadmap" },
      { t: ", where ideas from every department are scored on pain versus gain to build a roadmap. It runs on Microsoft Azure, with sign-in through Microsoft Entra ID." },
    ] as { t: string; href?: string }[],
  },
  fit: productFit(),
  related: {
    services: ["ai-strategy-roadmap", "ai-leadership"],
    capabilities: ["ai-strategy-transformation", "agentic-ai"],
    solutions: [{ label: "AuGENT", href: augentHref }, { label: "AvantiQ", href: avantiqHref }],
  },
  closing: { heading: "Send us one idea. See the case ArcFolios builds.", button: "Book a demo" },
};
