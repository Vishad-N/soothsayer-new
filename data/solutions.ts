/**
 * Copy for the Solutions pages, from "Solutions Page: AuGENT" and "Solutions Page: AvantiQ"
 * (11-25-2026). Text is verbatim; layout lives in components/solutions/. Section order
 * follows the documents.
 */
import type { Faq } from "./services";

export const augentHref = "/solutions/augent";
export const avantiqHref = "/solutions/avantiq";
/** The documents link to a GOAL page that has not been written yet. Set this when it exists. */
export const goalHref: string | null = null;

/* ------------------------------------------------------------ AuGENT --- */

export const AUGENT_PAGE = {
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
      "AuGENT is the enterprise platform for agentic AI. One governed, multi-tenant foundation for every AI application your business runs, on your infrastructure and your choice of models.",
    body:
      "Most companies get a first AI use case into production. The second arrives with its own stack, its own security review and its own audit story, and starts again from nothing. AuGENT is the foundation underneath all of them, so each new use case builds on the last.",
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
      ["Model upgrades mean application rewrites", "Models swapped per use case, with no rewrite"],
      ["No shared evaluation, so quality is anecdotal", "Retrieval precision and faithfulness tracked by default"],
      ["Pilots prove feasibility, then stall", "A new use case is configuration rather than a new build"],
    ],
  },
  run: {
    heading: "One platform. Many kinds of AI application.",
    apps: [
      { art: "document", title: "Document automation", text: "AuGENT IDP reads documents without templates and delivers validated, ERP-ready data.", link: { label: "See AuGENT IDP", href: "#idp" } },
      { art: "analytics", title: "Conversational analytics", text: "Ask a question in plain language. An agent resolves it against your live database and returns the answer with a chart, with no report built in advance." },
      { art: "knowledge", title: "Knowledge assistants", text: "Hybrid keyword and vector search across text, tables, images and audio, with answers grounded in your own content." },
      { art: "agents", title: "Agents that act", text: "Agents that plan, call tools and carry multi-step processes through, with human checkpoints where you need them." },
      { art: "research", title: "Sales research", text: "From a prospect's name to a meeting brief in about two minutes." },
      { art: "ideas", title: "Idea intake and validation", text: "GOAL turns employee ideas into evidence-backed cases for reviewers.", link: goalHref ? { label: "Explore GOAL", href: goalHref } : undefined },
    ],
    note: "Working AuGENT applications also cover plant operations monitoring, medical coding and transaction fraud.",
  },
  planes: {
    heading: "Three planes, kept apart on purpose.",
    intro: "Most AI stacks fold reasoning, governance and infrastructure into a single layer, so nothing can be audited or replaced on its own. AuGENT separates them.",
    items: [
      {
        name: "Intelligent Plane", role: "creativity and context",
        text: "Retrieval, reasoning and generation. Hybrid search over text, tables, images and audio, with agents that plan and call tools. Runs on Azure OpenAI, Anthropic Claude and Google Gemini, with Weaviate, Azure AI Search and LangGraph.",
      },
      {
        name: "Control Plane", role: "safety and compliance",
        text: "Deterministic validation, policy rules, scoped tool execution, groundedness checks, redaction of personal data and human-in-the-loop review. This is the plane that lets AI output reach a regulated process.",
      },
      {
        name: "Core Functional Plane", role: "foundation and scale",
        text: "Identity, security, observability and lifecycle, shared by every application. Entra ID single sign-on, role-based access, Key Vault, network isolation, Azure Monitor and Terraform. The twentieth use case inherits the same security posture as the first.",
      },
    ],
    closing: "Keeping the planes apart is what lets governance be applied and audited on its own.",
  },
  idp: {
    heading: "AuGENT IDP: documents in, audit-ready data out.",
    intro: "Intelligent Document Processing runs on the AuGENT framework. Goal-driven agents ingest, classify, extract, validate and deliver data without templates.",
    steps: [
      { title: "Intelligent ingestion", text: "Agents monitor inboxes, cloud storage and drop points, in real time or in batches." },
      { title: "Smart classification", text: "Documents are identified by type from their layout and content, with no templates." },
      { title: "Extraction and validation", text: "Fields are extracted and checked against business rules, master data and regulations." },
      { title: "ERP-ready output", text: "Data is reformatted to your internal schemas, so no post-processing is needed." },
      { title: "Secure integration", text: "Delivered into your systems of record, such as SAP, Oracle and Microsoft Dynamics." },
    ],
    features: [
      { icon: "template", title: "No templates", text: "New document formats are absorbed automatically." },
      { icon: "volume", title: "Built for volume", text: "Scalable and self-improving, handling thousands of documents a day." },
      { icon: "audit", title: "Audit-ready", text: "Validation and traceability are built in." },
      { icon: "human", title: "Human in the loop", text: "Optional review on sensitive data." },
    ],
    where: {
      title: "Where it runs",
      items: [
        { icon: "factory", name: "Manufacturing", docs: ["quality reports", "bills of materials", "compliance certificates"] },
        { icon: "health", name: "Healthcare", docs: ["patient records", "lab results", "trial data"] },
        { icon: "bank", name: "Banking and finance", docs: ["KYC packets", "loan files", "trade documents"] },
        { icon: "cart", name: "Procurement", docs: ["purchase orders", "vendor contracts", "delivery receipts"] },
      ],
    },
    results: {
      title: "Results",
      text: "Up to 90% less manual document handling and data entry time, and over 5x return reported on document-intensive workflows.",
      figures: ["90%", "5x"],
    },
  },
  enterprise: {
    heading: "Your infrastructure, your models, your platform.",
    items: [
      { icon: "deploy", title: "Deploy where you need it", text: "In your own cloud environment or on premises, under your own security controls." },
      { icon: "swap", title: "Choose your models", text: "Azure OpenAI, Anthropic Claude or Google Gemini, chosen per use case on cost or performance and swapped without rewriting the application." },
      { icon: "teams", title: "One platform, many teams", text: "Each business unit gets an isolated environment on one foundation." },
      { icon: "gauge", title: "Quality you can measure", text: "An evaluation module tracks groundedness, retrieval precision (Precision@k, MRR) and faithfulness by default." },
      { icon: "seat", title: "No per-seat pricing", text: "Usage is managed by team, domain or cost center." },
      { icon: "plug", title: "Connected to your systems", text: "Integrates with your existing ERP, CRM and compliance systems." },
    ],
  },
  videos: {
    heading: "See it working.",
    items: [
      { id: "ehLOV7lgFrs", length: "2:45", title: "Platform: GenAI agent that queries a SQL database and visualizes the answer" },
      { id: "xLJSwBIu14o", length: "4:45", title: "AuGENT IDP: automating warranty claims" },
      { id: "vD5tIK1Yb5w", length: "2:10", title: "AuGENT IDP: supplier documentation and QA" },
      { id: "auLtFMCatHQ", length: "2:07", title: "AuGENT IDP: supply chain documents" },
    ],
  },
  together: {
    heading: "We build it and we run it.",
    // the paragraph is split where the document asks for links
    text: [
      { t: "AuGENT comes with the team that built it. We deploy it in your environment, " },
      { t: "build your use cases", href: "/services/embedded-delivery-team" },
      { t: " on it, and " },
      { t: "run and improve them", href: "/services/ai-managed-services" },
      { t: " after go-live, so you are not paying twice for the same foundation." },
    ] as { t: string; href?: string }[],
    steps: ["We deploy it in your environment", "We build your use cases on it", "We run and improve them after go-live"],
  },
  faqs: [
    { q: "Is AuGENT only for document processing?", a: "No. Document processing is one workload on the platform. AuGENT also runs conversational analytics, knowledge assistants, agentic workflows and applications such as plant operations monitoring, medical coding and transaction fraud." },
    { q: "Where does AuGENT run?", a: "AuGENT is built on Microsoft Azure and can be deployed in your own cloud environment or on premises." },
    { q: "Can several business units share it?", a: "Yes. Each business unit gets an isolated environment on one foundation, with shared security, evaluation and observability." },
    { q: "How is AuGENT priced?", a: "Not per seat. Usage is managed by team, domain or cost center." },
    { q: "How is AuGENT different from AvantiQ?", a: "AuGENT is the enterprise platform Soothsayer deploys, builds on and runs for you. AvantiQ is for companies whose own developers want to build, govern and operate many agent applications on a foundation they own." },
  ] satisfies Faq[],
  related: {
    services: ["proof-of-value", "embedded-delivery-team", "ai-managed-services"],
    capabilities: ["agentic-ai", "generative-ai-solutions", "responsible-ai-governance"],
    solutions: [{ label: "GOAL", href: goalHref }, { label: "AvantiQ", href: avantiqHref }],
  },
  closing: { heading: "Bring your use cases. We will show you which ones AuGENT can run.", button: "Schedule a demo" },
};

/* ----------------------------------------------------------- AvantiQ --- */

export const AVANTIQ_PAGE = {
  metaTitle: "AvantiQ: Build, Govern and Operate Enterprise AI Agents | Soothsayer Analytics",
  metaDescription:
    "AvantiQ is the foundation your developers use to build, govern and operate every AI agent application, with one view of runs, cost and controls across all of them.",
  hero: {
    eyebrow: "AvantiQ: Build. Govern. Operate.",
    h1: ["Build AI agents.", "Own your platform."],
    subhead:
      "AvantiQ is the foundation your developers use to build, govern and operate every AI agent application across the business, with one view of runs, cost and controls.",
    body:
      "As agents spread across teams, each one tends to arrive with its own models, prompts, tools, security and monitoring. AvantiQ gives every team the same foundation and gives you governance across all of them, while each application keeps its own code, data and release cycle.",
    primary: "Book a walkthrough",
    secondary: "See how it works",
    pillars: [
      { key: "Build", icon: "build", text: "a reviewable starter project, generated from a form or the command line" },
      { key: "Govern", icon: "shield", text: "approved models, scoped data and guardrails across every agent" },
      { key: "Operate", icon: "gauge", text: "runs, health, tokens and model cost for every application in one view" },
    ],
  },
  why: {
    heading: "Build once. Reuse the foundation.",
    items: [
      { icon: "bolt", title: "Faster project starts", text: "Generate a reviewable starter with API, tests, packaging and deployment files." },
      { icon: "contract", title: "Consistent engineering", text: "Every team builds agents, tools, prompts and workflows to the same contracts." },
      { icon: "eye", title: "Visibility across the estate", text: "Run outcomes, token usage, model routes, costs and trace links for every application." },
      { icon: "plug", title: "Controlled extension", text: "Add application logic and domain expertise without forking the core engine." },
    ],
    closing: "A common foundation is not a common application. Each team keeps its own code, data and release cycle.",
  },
  how: {
    heading: "From an idea to an application you can observe.",
    steps: [
      { icon: "target", title: "Define", text: "The problem, inputs, evidence and acceptance criteria." },
      { icon: "spark", title: "Generate", text: "Choose a starting domain (General, Finance or Manufacturing), validate the manifest and preview the project." },
      { icon: "code", title: "Implement", text: "Your developers build the agents, tools, prompts, workflow and application screens." },
      { icon: "audit", title: "Verify", text: "Deterministic tests, policy checks and integration tests." },
      { icon: "eye", title: "Deploy and observe", text: "Deploy through your own pipeline, register the application and monitor its runs and traces." },
    ],
  },
  build: {
    heading: "Build: a disciplined starting point for every agent.",
    initializr: {
      title: "AvantiQ Initializr",
      text: "A web form and command line that share one validated generation contract. Developers receive agent, tool and workflow stubs, API, CLI, tests, Docker and CI files, an admin client and observability settings.",
      inputs: ["Web form", "Command line"],
      contract: "One validated generation contract",
      outputs: ["Agent stubs", "Tool stubs", "Workflow stubs", "API", "CLI", "Tests", "Docker files", "CI files", "Admin client", "Observability settings"],
    },
    blocks: {
      title: "Four building blocks",
      text: "Agents, tools, prompts and workflows, written as explicit code and configuration that is easy to review, test and hand over.",
      items: [{ icon: "agent", name: "Agents" }, { icon: "tool", name: "Tools" }, { icon: "prompt", name: "Prompts" }, { icon: "flow", name: "Workflows" }],
    },
    orchestrate: {
      title: "Two ways to orchestrate",
      text: "Simple step-by-step execution, or graph-based execution with LangGraph for parallel branches, behind the same request and response contracts.",
    },
    studio: {
      title: "Domain expertise you can reuse",
      text: "Domain Studio turns your documents into reviewed knowledge and versioned skills that agents can cite. Share it across applications or keep it private to one.",
    },
  },
  govern: {
    heading: "Govern: guard the boundaries, not just the prompt.",
    items: [
      { icon: "model", title: "Approved models only", text: "A provider-neutral Model Gateway with model allowlists, routing per agent or per request, timeouts, retries and ordered fallback across Azure OpenAI, OpenAI, OpenRouter and Ollama." },
      { icon: "identity", title: "Identity and roles", text: "Token validation, Entra-backed admin access, and authorization for every workflow and tool." },
      { icon: "scope", title: "Scoped data", text: "Trusted context, scoped queries, least-privilege credentials and separate data stores. A tool listed in the catalog never grants execution rights on its own." },
      { icon: "filter", title: "Input and output controls", text: "Configurable guardrails, common checks for personal data, output validation and optional Azure AI content safety." },
      { icon: "trace", title: "Traceable answers", text: "Originals, versions and citations are kept, so every answer can be traced back to a reviewed source." },
    ],
    closing: "Security is configured, tested and qualified for each environment.",
  },
  operate: {
    heading: "Operate: every agent application in one view.",
    items: [
      { art: "dashboard", title: "Admin Dashboard", text: "Your whole application estate in one place: use cases, workflow runs, platform health, token usage and model cost. Business reports and approvals stay in each application." },
      { art: "catalog", title: "Catalogs", text: "Every application, workflow and tool, organized by domain, with details, workflow diagrams and links to each dashboard." },
      { art: "cost", title: "Cost and usage", text: "Input and output tokens, cost by model and application, and daily trends, so you can see what your agents consume." },
      { art: "traces", title: "Traces and reliability", text: "Langfuse and OpenTelemetry traces, retries, timeouts, approved fallback routes and audit events, so every failure has a diagnosable path." },
    ],
  },
  references: {
    heading: "Independent applications. One familiar pattern.",
    intro: "Reference applications built on AvantiQ show how the same foundation is reused.",
    items: [
      { name: "Financial research", flow: ["Evidence collection", "analysis", "research report"] },
      { name: "Customer support", flow: ["Customer context", "support reasoning", "response"] },
      { name: "Red-flag detection", flow: ["Case inputs", "risk analysis", "findings"] },
      { name: "Production disruption", flow: ["Operational evidence", "impact", "response guidance"] },
      { name: "Dealership finance", flow: ["Business question", "guarded data query", "answer"] },
    ],
    extra: { name: "Domain-aware research", text: "Selected finance skills combined with scoped, published knowledge." },
  },
  ownership: {
    heading: "A foundation you own, on technology your team already knows.",
    items: [
      { icon: "lock", title: "No core fork", text: "Applications build on pinned public APIs and registered extension points." },
      { icon: "key", title: "Business stays yours", text: "Each application owns its business logic, outputs, data access and approvals." },
      { icon: "code", title: "Mainstream technology", text: "Python, FastAPI, LangGraph, React, TypeScript, PostgreSQL, Redis and Docker." },
      { icon: "deploy", title: "Reference deployment on Azure", text: "Azure Kubernetes Service, Key Vault and Terraform, packaged independently and validated with your team. A reference, not a forced lock-in." },
    ],
    stack: ["Python", "FastAPI", "LangGraph", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  enablement: {
    heading: "Your team builds the next application.",
    sessions: [
      { tag: "Session 1", title: "Foundations", text: "Architecture and ownership, Initializr, agents, tools, prompts and workflows, and local tests." },
      { tag: "Session 2", title: "Integration", text: "APIs and persistence, identity and guardrails, models, tracing and usage, and your own CI/CD." },
      { tag: "Implementation lab", title: "Your own application", text: "Your developers generate their own application, connect approved data, run and test it, inspect a trace and review readiness." },
    ],
    link: { label: "AI Enablement", href: "/services/ai-enablement" },
  },
  start: {
    heading: "Start with one valuable workflow.",
    steps: [
      { title: "Select", text: "One business problem and its named users." },
      { title: "Map", text: "The data, permissions, policies and human decisions involved." },
      { title: "Demonstrate", text: "From Initializr to a working application, a trace and the admin analytics." },
      { title: "Enable", text: "Agree developer training, adoption and readiness checks." },
    ],
  },
  faqs: [
    { q: "Who is AvantiQ for?", a: "Companies with their own development team that want to build, govern and operate AI agent applications on a foundation they own." },
    { q: "Are we tied to one model provider?", a: "No. You decide which providers and models are approved. The gateway handles routing and fallback." },
    { q: "Do we need a domain pack?", a: "No. General applications need no domain pack. Finance and Manufacturing are optional starting domains." },
    { q: "Is AvantiQ ready for production?", a: "The platform foundations are ready to use. Each production rollout is qualified with your team, covering business accuracy and failure tests, security, privacy and load, approval rules, and support and recovery." },
    { q: "How is AvantiQ different from AuGENT?", a: "AuGENT is the enterprise platform Soothsayer deploys, builds on and runs for you. AvantiQ is for companies whose own developers want to build, govern and operate many agent applications on a foundation they own." },
  ] satisfies Faq[],
  related: {
    services: ["ai-enablement", "embedded-delivery-team", "ai-leadership"],
    capabilities: ["agentic-ai", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "AuGENT", href: augentHref }],
  },
  closing: { heading: "Pick your first workflow. We will build it with your team on AvantiQ.", button: "Book a walkthrough" },
};

/* -------------------------------------------------------- SoothMarket --- */
/* From "Solutions Page: SoothMarket" (12-03-2026). */

export const soothmarketHref = "/solutions/soothmarket";

export const SOOTHMARKET_PAGE = {
  metaTitle: "SoothMarket: Plan, Create and Publish AI-Powered Marketing Campaigns | Soothsayer Analytics",
  metaDescription:
    "SoothMarket is the standalone AI marketing workspace your team uses to plan campaigns, govern approvals, generate or upload creatives, and publish across Instagram, Facebook, LinkedIn and YouTube from one place.",
  channels: ["Instagram", "Facebook", "LinkedIn", "YouTube"],
  hero: {
    eyebrow: "SoothMarket: Plan. Create. Publish.",
    h1: ["Run AI-assisted campaigns.", "Own your marketing workflow."],
    subhead:
      "SoothMarket is the standalone marketing workspace your team uses to plan campaigns, govern approvals, create or upload social content, and publish across every channel from one place.",
    body: "As marketing spreads across more social platforms, teams end up juggling chat tools for copy, design apps for graphics, spreadsheets for schedules, and separate logins for every channel. SoothMarket brings campaign planning, manager approvals, AI content creation, and live four-channel publishing into one governed workspace.",
    primary: "Book a walkthrough",
    secondary: "See how it works",
    pillars: [
      { key: "Plan", icon: "calendar", text: "product catalog, campaign setup, date windows, channels and manager approval" },
      { key: "Create", icon: "spark", text: "AI-generated videos, graphics and captions, or custom PC uploads with automatic AI captioning" },
      { key: "Publish", icon: "deploy", text: "live four-channel API publishing, exact-time auto-scheduling, social calendar and trace logs" },
    ],
  },
  why: {
    heading: "Plan once. Publish everywhere.",
    items: [
      { art: "speed", title: "Faster campaign execution.", text: "Move from a product description to approved, ready-to-publish videos, images and captions in minutes instead of hours." },
      { art: "governance", title: "Consistent brand governance.", text: "Every campaign passes through clear roles, maker-checker manager approvals, date window checks and pre-publish confirmation." },
      { art: "visibility", title: "Visibility across every channel.", text: "Track planned, scheduled and live posts across Instagram, Facebook, LinkedIn and YouTube from one visual Social Calendar." },
      { art: "control", title: "Flexible creative control.", text: "Use AI-generated media customized with a single prompt, or upload your own creative team's images and videos with automatic AI captions." },
    ],
    closing: "One governed workspace replaces manual copy-pasting across platforms, while keeping full human review before anything goes live.",
  },
  how: {
    heading: "From a product idea to a live published campaign.",
    steps: [
      { icon: "docs", title: "Define", text: "Add your product or service with a clear description, optional audience notes and call to action." },
      { icon: "calendar", title: "Plan", text: "Create a campaign, choose channels (Instagram, Facebook, LinkedIn, YouTube), set start and end dates, and set budget ($0 for organic posts)." },
      { icon: "human", title: "Approve", text: "Submit to a Marketing Manager for structured review and approval in My Approvals." },
      { icon: "spark", title: "Create", text: "Generate AI videos, reels, images and captions in AI Assistant, customize with one prompt, or upload custom media from your PC." },
      { icon: "deploy", title: "Publish and track", text: "Inspect in the Preview drawer, publish live with confirmation or schedule for an exact future time, and track live links on Social Calendar." },
    ],
  },
  govern: {
    heading: "Plan and govern: clear controls before anything goes live.",
    items: [
      { art: "catalog", title: "Product and service catalog.", text: "Maintain verified product descriptions, calls to action and optional target audience notes that feed directly into campaign planning and AI copywriting." },
      { art: "roles", title: "Role-based access and approvals.", text: "Separate permissions for Marketing Administrators, Marketing Managers, Marketing Executives and Analysts, with maker-checker campaign approval before publishing unlocks." },
      { art: "guards", title: "Built-in schedule and safety guards.", text: "Blocks past dates, enforces campaign start and end date windows, disables immediate Publish Live when a future time is selected, and requires explicit confirmation before posting live." },
      { art: "audit", title: "Complete audit trail.", text: "Every product edit, campaign submission, manager decision and live publish action is recorded in Audit History." },
    ],
    roles: ["Marketing Administrators", "Marketing Managers", "Marketing Executives", "Analysts"],
    closing: "Human review stays in control at every step, with guardrails enforced in both the UI and API.",
  },
  create: {
    heading: "Create: AI studio and custom uploads in one place.",
    items: [
      { icon: "flow", title: "Dual-mode media pipeline.", text: "Generate playable vertical reels, landscape videos and branded graphics in one click, or upload custom images and videos up to 150 MB directly from your computer." },
      { icon: "prompt", title: "One-prompt visual customizer.", text: "Update colors, typography, headlines and messaging using natural language without leaving the studio." },
      { icon: "eye", title: "Vision-powered auto-captioning.", text: "When an executive uploads a custom image or video from their PC, AI analyzes the visual frames and automatically writes a relevant, natural caption and hashtags." },
      { icon: "image", title: "Edit, copy and 70% Preview drawer.", text: "Refine captions inline with dedicated Edit and Copy controls, then inspect the full playable post in a wide Preview drawer before scheduling or publishing." },
    ],
  },
  publish: {
    heading: "Publish and operate: four live channels in one view.",
    items: [
      { icon: "plug", title: "Live four-channel API integration.", text: "Publishes directly to Instagram, Facebook, LinkedIn and YouTube using official APIs, returning clickable live post, reel and video URLs immediately." },
      { icon: "clock", title: "Exact-time background auto-scheduler.", text: "Queued posts stay scheduled in PostgreSQL and never publish early; a background scheduler publishes automatically at the exact selected date and time." },
      { icon: "calendar", title: "Visual Social Calendar.", text: "View planned, scheduled and published counts at a glance, auto-refresh status from Scheduled to Published live, and open live posts in one click." },
      { icon: "trace", title: "Observability and traces.", text: "Langfuse tracing captures every AI generation and live or scheduled publishing run, giving teams a clear diagnostic path." },
    ],
  },
  workflows: {
    heading: "Everyday marketing workflows. One familiar workspace.",
    intro: "SoothMarket supports both quick daily organic posting and structured multi-channel campaigns.",
    columns: ["Workflow", "Flow"],
    items: [
      { icon: "bolt", name: "Daily organic social posts", flow: ["Product", "$0 campaign", "manager approval", "AI or PC creative", "live publish"] },
      { icon: "calendar", name: "Scheduled content calendar", flow: ["Campaign date window", "future date and time", "background auto-publish"] },
      { icon: "image", name: "Custom creative publishing", flow: ["PC image or video upload", "AI vision auto-caption", "preview", "publish"] },
      { icon: "spark", name: "AI-customized promotions", flow: ["Generated visual", "natural-language prompt edit", "regenerated post and copy"] },
      { icon: "mail", name: "Email and enquiry follow-up", flow: ["CRM contacts", "smart audience lists", "AI email drafts", "consent tracking"] },
      { icon: "target", name: "Landing pages and lead capture", flow: ["Published UTM landing page", "tracked social link", "CRM lead scoring"] },
    ],
  },
  ownership: {
    heading: "A standalone workspace you own, on technology your team already knows.",
    items: [
      { icon: "lock", title: "Independent marketing workspace.", text: "Runs cleanly as a standalone CRM and social publishing platform with your own database, users and audit history." },
      { icon: "key", title: "Your accounts and credentials.", text: "Connects directly to your organization's LinkedIn, Facebook, Instagram and YouTube credentials and your approved Azure OpenAI models." },
      { icon: "code", title: "Mainstream technology.", text: "Python, FastAPI, React, TypeScript, PostgreSQL, Nginx and Docker." },
      { icon: "deploy", title: "Azure-ready delivery.", text: "Automated Azure DevOps CI/CD pipeline with disposable PostgreSQL integration tests, container builds and Langfuse observability." },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Nginx", "Docker"],
  },
  enablement: {
    heading: "Your marketing team runs daily publishing from day one.",
    sessions: [
      { art: "setup", title: "Session 1: Setup and governance.", text: "User roles, product catalog, campaign setup, manager approval workflow, built-in Visual User Guide and social channel API credentials." },
      { art: "studio", title: "Session 2: AI Studio and scheduling.", text: "AI media and caption generation, one-prompt customization, PC uploads with Vision auto-captioning, Preview checks and Social Calendar auto-scheduling." },
      { art: "rollout", title: "Live channel rollout.", text: "Start with one live channel such as LinkedIn, validate real posts and scheduled runs with your team, then expand across Facebook, Instagram and YouTube." },
    ],
    // the document gives the address /services/ai-capability-building, which now redirects here
    link: { label: "AI Capability Building", href: "/services/ai-enablement" },
  },
  start: {
    heading: "Start with one live channel.",
    steps: [
      { icon: "target", title: "Select", text: "Choose your first social channel (for example, LinkedIn) and the team members who will draft and approve posts." },
      { icon: "plug", title: "Connect", text: "Configure your company channel API credentials and verify live publishing permissions." },
      { icon: "eye", title: "Demonstrate", text: "Run an end-to-end campaign from product creation to approval, preview, live publish and scheduled auto-publish." },
      { icon: "bolt", title: "Expand", text: "Roll out daily organic scheduling across all four channels, then layer in paid campaigns and analytics." },
    ],
  },
  faqs: [
    { q: "Who is SoothMarket for?", a: "Marketing and growth teams that want one governed workspace to plan campaigns, generate or upload creatives with AI, and schedule or publish across LinkedIn, Instagram, Facebook and YouTube." },
    { q: "Do we need a paid ad budget to use SoothMarket?", a: "No. You can run $0 organic daily posts and scheduled calendars right away, and keep buyer personas and budgets ready for paid campaigns." },
    { q: "Can our team upload videos and graphics made by our own designers?", a: "Yes. Upload custom images or videos up to 150 MB from your computer, and SoothMarket's AI Vision automatically writes a matching caption that you can edit before publishing." },
    { q: "Can a scheduled post publish accidentally or early?", a: "No. When a future date and time is selected, immediate Publish Live is disabled, past dates and out-of-window dates are blocked, and the background scheduler only publishes at or after the exact scheduled minute." },
    { q: "Do we have to roll out all four channels on day one?", a: "No. You can enable channels one at a time—starting with LinkedIn—and turn on Facebook, Instagram and YouTube as your team is ready." },
  ] satisfies Faq[],
  related: {
    // "AI Capability Building" is the document's name for the page now called AI Enablement
    services: ["ai-enablement", "embedded-delivery-team", "ai-leadership"],
    capabilities: ["agentic-ai", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "AvantiQ", href: avantiqHref }, { label: "AuGENT", href: augentHref }],
  },
  closing: { heading: "Pick your first channel. We will launch your team on SoothMarket.", button: "Book a walkthrough" },
};

/* ------------------------------------------------------------ PrismAI --- */
/* From "Solutions Page: PrismAI" (12-03-2026). */

export const prismaiHref = "/solutions/prismai";

export const PRISMAI_PAGE = {
  metaTitle: "PrismAI: Governed Multi-Agent Cybersecurity Operations Platform | Soothsayer Analytics",
  metaDescription:
    "PrismAI is the governed AI cybersecurity platform built on AvantiQ Core to detect, investigate, and prevent cloud, database, and SOC threats with human-in-the-loop control and unified observability.",
  hero: {
    eyebrow: "PrismAI: Detect. Investigate. Govern.",
    h1: ["Governed AI for cybersecurity.", "Built for the SOC."],
    subhead:
      "PrismAI is the enterprise cybersecurity AI platform your security and engineering teams use to detect, investigate, and prevent threats across cloud, database, and SOC operations—with one view of runs, risk, cost, and human approvals.",
    body: "Security teams are overwhelmed by noisy alerts, fragmented point tools, and risky infrastructure changes reaching production before anyone reviews them. PrismAI unifies multi-agent threat investigation and proactive pre-deployment security on a governed foundation, while each security application keeps its own telemetry, policies, human-in-the-loop approvals, and release cycle.",
    primary: "Book a walkthrough",
    secondary: "See how it works",
    pillars: [
      { key: "Detect & Prevent", icon: "target", text: "Dual-mode defense combining real-time threat detection (Reactive) with pre-deployment IaC change firewalling (Proactive)" },
      { key: "Govern", icon: "shield", text: "Enterprise security policies, MITRE ATT&CK mapping, least-privilege agents, and mandatory human approval before any containment action" },
      { key: "Operate", icon: "gauge", text: "Workflow runs, platform health, token usage, model cost, and Langfuse work traces for every security application in one Admin view" },
    ],
  },
  why: {
    heading: "Stop chasing alerts. Govern every investigation and cloud change.",
    items: [
      { art: "triage", title: "Faster SOC triage.", text: "Multi-agent workflows correlate telemetry, threat intelligence, and blast radius in seconds instead of hours." },
      { art: "shift", title: "Shift-left cloud protection.", text: "Intercept risky Terraform and Bicep plans before deployment and automatically generate safer Infrastructure-as-Code alternatives." },
      { art: "human", title: "Human-in-the-loop by design.", text: "AI investigates, scores risk, and recommends containment—named SOC analysts explicitly Approve, Reject, or Review every impactful action." },
      { art: "unified", title: "Unified visibility across security domains.", text: "One Admin control plane tracks health, workflow runs, token consumption, model routes, costs, and distributed Langfuse traces across every security use case." },
    ],
    closing: "Automation accelerates the analyst; governance keeps humans in command.",
  },
  how: {
    heading: "From raw security telemetry to verified, human-approved defense.",
    steps: [
      { icon: "tray", title: "Ingest & Intercept", text: "Capture live security signals (Azure Activity Logs, Event Hub, Cosmos DB, SQL telemetry, SIEM/EDR signals) or intercept planned Terraform/Bicep changes before deployment." },
      { icon: "filter", title: "Evaluate & Correlate", text: "Normalize events against versioned Enterprise Security Policies (POL-AZ-001 to POL-AZ-015), MITRE ATT&CK techniques, and identity/asset baselines." },
      { icon: "agent", title: "Investigate", text: "Specialized multi-agent workflows (LangGraph / AvantiQ Core) analyze logs, predict attack paths and blast radius, compute dynamic risk scores, and draft safer remediation plans." },
      { icon: "human", title: "Approve", text: "Route high-risk incidents and pre-flight changes to interactive SOC Human Approval drawers (Approve, Reject, Review)—approved precedents dynamically strengthen future policy checks." },
      { icon: "eye", title: "Audit & Observe", text: "Persist verified decisions to immutable historical audit trails, inspect full multi-agent spans in Langfuse Cloud, and monitor platform health and cost in PrismAI Admin." },
    ],
  },
  build: {
    heading: "Build: add new cybersecurity use cases on a proven core.",
    items: [
      { icon: "template", title: "PrismAI Initializr & Use Case Templates.", text: "Generate a reviewable, production-structured security application from a web form or CLI—complete with FastAPI, LangGraph/Core workflow stubs, Docker, CI/CD, Admin client, and observability settings." },
      { icon: "build", title: "Standardized security building blocks.", text: "Agents, tools, security policies (YAML), prompts, and multi-stage workflows written as explicit, testable code that is easy to audit and hand over." },
      { icon: "tool", title: "Shared Tools Library.", text: "Discover and reuse platform-owned and use-case-owned security integrations with clear ownership, capability tags, and documentation." },
      { icon: "plug", title: "Self-registering services.", text: "Onboard new security applications via usecase-manifest.yaml with automated secret scanning and zero changes required to the core platform." },
    ],
  },
  govern: {
    heading: "Govern: strict security boundaries around every agent and action.",
    items: [
      { icon: "human", title: "Human-in-the-loop containment.", text: "High-risk remediations (account quarantine, permission revocation, firewall blocking, IaC overrides) never execute silently—every decision is explicitly approved or rejected by an authorized SOC analyst." },
      { icon: "docs", title: "Enterprise Policy Engine.", text: "Evaluate runtime activity and proposed infrastructure changes against 15+ baseline enterprise policies (POL-AZ-001 through POL-AZ-015) plus dynamically learned approval policies." },
      { icon: "identity", title: "Identity & perimeter security.", text: "Microsoft Entra ID / OAuth2 Proxy perimeter, group-based access control, least-privilege Kubernetes pods, and Azure Key Vault secret synchronization via workload identity." },
      { icon: "model", title: "Approved models & guardrails.", text: "Provider-neutral model routing via AvantiQ Core (Azure OpenAI, OpenAI, OpenRouter, Ollama) with PII redaction, strict manifest validation, and deterministic fallback modes." },
      { icon: "trace", title: "Traceable verdicts.", text: "Every risk score, MITRE mapping, blast-radius finding, and recommendation links back to raw evidence and distributed Langfuse agent spans." },
    ],
    closing: "Every security decision is explainable, auditable, and qualified for your environment.",
  },
  operate: {
    heading: "Operate: every cybersecurity agent in one control plane.",
    items: [
      { icon: "gauge", title: "PrismAI Admin Dashboard.", text: "Monitor your entire security AI estate in one place: active use cases, workflow runs, readiness health (3/3), token usage, and provider-reported model cost. Security triage and human approvals stay inside each dedicated SOC dashboard." },
      { icon: "target", title: "Dual-Mode SOC Analytics.", text: "High-density 3-row visual analytics across both Reactive and Proactive modes—30-day event/change volume, highest-risk assets, risk speedometers, threat patterns, disposition breakdowns, MITRE ATT&CK radar, Azure service breakdowns, and top policy hits." },
      { icon: "audit", title: "Historical Compliance Audits.", text: "Dedicated month-filtered, searchable Historical Investigations views preserving human-approved containment and pre-flight change decisions." },
      { icon: "trace", title: "Traces & reliability.", text: "Langfuse Cloud distributed traces, Redis Streams real-time state, isolated PostgreSQL databases per use case, and Kubernetes /health/ready probes." },
    ],
  },
  apps: {
    heading: "Independent security applications. One governed platform.",
    intro: "Production-ready cybersecurity applications running on PrismAI show how one platform powers multiple security domains.",
    columns: ["Application", "Flow"],
    items: [
      { icon: "tray", name: "Incident Analysis Assistant", flow: ["Multi-category signal ingestion (Identity, Endpoint, Network, Cloud, Application, Data)", "5-stage LangGraph triage, log analysis, threat intel & risk scoring", "SOC analyst report & PostgreSQL audit."] },
      { icon: "deploy", name: "Cloud Security Monitoring (Reactive)", flow: ["Live Azure Activity Logs & Event Hub ingestion", "15+ Enterprise Policy & MITRE ATT&CK evaluation", "multi-agent blast-radius analysis", "1-click Human Approval containment."] },
      { icon: "shield", name: "Cloud Security Monitoring (Proactive Firewall)", flow: ["Pre-deployment Terraform & Bicep plan interception", "5-agent attack-path & risk verdict (SAFE / NEEDS_APPROVAL / BLOCK)", "AI-generated Safer IaC Alternative & dynamic policy learning."] },
      { icon: "scope", name: "Database Security Monitoring", flow: ["Live SQL & database activity ingestion", "13-stage Core workflow (SQL semantics, user behavior, mass-extraction & exposure analysis)", "approval-gated containment."] },
      { icon: "compass", name: "Extensible Roadmap (Next Blueprints)", flow: ["AI Agent & MCP Supply-Chain Security Gateway, Attack-Path & Exposure Graph Engine (CTEM), and Vulnerability Triage & Auto-Remediation PRs."] },
    ],
  },
  ownership: {
    heading: "A security platform you own, built on mainstream technology.",
    items: [
      { icon: "build", title: "Built on AvantiQ Core—no vendor black box.", text: "Each security application consumes pinned public contracts (avantiq-core) while owning its own domain logic, policies, data stores, and release pipeline." },
      { icon: "scope", title: "Isolated data per use case.", text: "Dedicated PostgreSQL databases, Azure Cosmos DB containers, and Redis Streams keep telemetry, state, and audit records cleanly separated." },
      { icon: "code", title: "Mainstream technology.", text: "Python, FastAPI, LangGraph, React, TypeScript/Vite, PostgreSQL, Azure Cosmos DB, Redis, Langfuse, and Docker." },
      { icon: "deploy", title: "Reference deployment on Azure.", text: "Azure Kubernetes Service (AKS), Azure Container Registry (ACR), Azure Key Vault, Entra ID / OAuth2 Proxy, and Azure DevOps CI/CD—independently deployable per use case." },
    ],
    stack: ["Python", "FastAPI", "LangGraph", "React", "TypeScript/Vite", "PostgreSQL", "Azure Cosmos DB", "Redis", "Langfuse", "Docker"],
  },
  enablement: {
    heading: "Your security and engineering teams own the next defense.",
    sessions: [
      { art: "ops", title: "Session 1: Platform & SOC Operations.", text: "PrismAI Admin control plane, Reactive vs. Proactive workflows, Enterprise Policy customization, Human Approval triage, and Langfuse trace auditing." },
      { art: "agents", title: "Session 2: Building Security Agents.", text: "PrismAI Initializr, adding custom policies and MITRE mappings, connecting live SIEM/Event Hub/DB collectors, testing, and AKS CI/CD deployment." },
      { art: "lab", title: "Implementation Lab.", text: "Your team generates a new cybersecurity use case, connects approved security telemetry, validates policy detections, inspects live Langfuse traces, and completes production readiness checks." },
    ],
    // the document gives the address /services/ai-capability-building, which now redirects here
    link: { label: "AI Capability Building", href: "/services/ai-enablement" },
  },
  start: {
    heading: "Start with one high-impact security workflow.",
    steps: [
      { icon: "target", title: "Select", text: "Pick one priority security domain (SOC Incident Triage, Cloud Pre-Deployment Firewall, or Database Activity Monitoring) and its named SOC owners." },
      { icon: "plug", title: "Connect & Policy-Map", text: "Define approved telemetry sources, Enterprise Security Policies, risk thresholds, and Human-in-the-Loop approval rules." },
      { icon: "eye", title: "Demonstrate", text: "Run end-to-end in Simulator and Live Cloud modes—from alert/IaC interception to multi-agent investigation, Langfuse trace, and Admin analytics." },
      { icon: "bolt", title: "Operationalize", text: "Deploy to your isolated AKS/cloud environment, onboard SOC analysts, and establish continuous policy tuning and audit reviews." },
    ],
  },
  faqs: [
    { q: "Who is PrismAI for?", a: "Enterprise security teams (SOC, Cloud Security, AppSec, Data Security) and platform engineering teams that want multi-agent AI defense on a governed platform they own." },
    { q: "Does PrismAI take automated actions without human approval?", a: "No. By default, every impactful containment or deployment-blocking decision routes through an explicit Human-in-the-Loop approval gate (Approve, Reject, Review) with full audit logging." },
    { q: "Can we test safely before connecting live production cloud accounts?", a: "Yes. Every PrismAI use case includes a deterministic Demo Simulator alongside Live Azure Cloud mode so teams can validate policies, workflows, and analyst training with zero production risk." },
    { q: "Are we locked into one LLM provider or cloud?", a: "No. PrismAI uses AvantiQ Core's provider-neutral model gateway (Azure OpenAI, OpenAI, OpenRouter, or local Ollama) and runs in standard Docker/Kubernetes environments." },
    { q: "How is PrismAI related to AvantiQ?", a: "AvantiQ is the horizontal enterprise foundation for building, governing, and operating AI agents. PrismAI is the specialized Cybersecurity AI Operations Platform built on AvantiQ Core—delivering ready-to-deploy SOC, Cloud, and Database security applications out of the box." },
  ] satisfies Faq[],
  related: {
    services: ["ai-enablement", "embedded-delivery-team", "ai-leadership"],
    // the second has no page yet, so it is named but not linked
    capabilities: ["agentic-ai", "Cybersecurity AI & SOC Automation", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "AvantiQ", href: avantiqHref }, { label: "AuGENT", href: augentHref }],
  },
  closing: { heading: "Pick your first security workflow. We will deploy it with your team on PrismAI.", button: "Book a walkthrough" },
};

/* ----------------------------------------------------------- SoothCRM --- */
/* From "Solutions Page: SoothCRM" (12-03-2026). */

export const soothcrmHref = "/solutions/soothcrm";

export const SOOTHCRM_PAGE = {
  metaTitle: "SoothCRM: Governed Enterprise Sales, Pre-Sales & AI CRM | Soothsayer Analytics",
  metaDescription:
    "SoothCRM is the enterprise sales and pre-sales CRM built with independent lead validation, commercial closing controls, Microsoft Entra SSO, multi-currency editions and grounded Ask AI intelligence.",
  hero: {
    eyebrow: "SoothCRM: Qualify. Govern. Close.",
    h1: ["Run disciplined B2B sales.", "Own your CRM."],
    subhead:
      "SoothCRM is the enterprise sales and pre-sales CRM your revenue teams use to qualify leads, govern proposals and closing evidence, manage multi-currency deals, and act faster with grounded Ask AI intelligence.",
    body: "Off-the-shelf CRMs either leave commercial governance to spreadsheets or lock your data inside rigid per-seat licenses. SoothCRM gives sales, pre-sales and leadership one governed workspace—complete with independent lead validation, structured closing and delivery handoffs, and an AI assistant that respects every role and permission.",
    primary: "Book a walkthrough",
    secondary: "See how it works",
    pillars: [
      { key: "Qualify", icon: "target", text: "companies, contacts, interactions, working stages and independent lead validation" },
      { key: "Govern", icon: "shield", text: "proposals, SOWs, commercial approvals, closing evidence and delivery acceptance" },
      { key: "Assist", icon: "spark", text: "Ask AI CRM Intelligence with grounded answers and Confirm & Save reviewed actions" },
    ],
  },
  why: {
    heading: "One governed revenue pipeline from lead to delivery.",
    items: [
      { art: "gate", title: "Independent quality gates.", text: "Leads are validated by an independent Administrator, Manager or Executive before conversion—owners cannot self-validate their own leads." },
      { art: "control", title: "End-to-end commercial control.", text: "Proposals, SOW versions, team assignments, closing approvals and separate delivery acceptance stay tied to the same opportunity." },
      { art: "ask", title: "Grounded Ask AI built in.", text: "Teams ask natural-language questions over permitted records and prepare CRM updates through explicit Confirm & Save cards—never silent changes." },
      { art: "editions", title: "Regional editions and full ownership.", text: "Run dedicated International (multi-currency with managed FX rates) and US (USD) editions with your own database, identity provider and API keys." },
    ],
    closing: "Every deal moves through clear human accountability, backed by real audit history and zero vendor lock-in.",
  },
  how: {
    heading: "From first enquiry to accepted delivery.",
    steps: [
      { icon: "identity", title: "Capture", text: "Record companies, customer contacts, stakeholders and incoming leads with clear ownership and interaction logs." },
      { icon: "human", title: "Validate", text: "Work the lead through qualification and route to an independent Manager, Executive or Administrator for validation." },
      { icon: "docs", title: "Convert and scope", text: "Convert validated leads into opportunities, assign sales and pre-sales teams, and track proposals and SOW versions." },
      { icon: "contract", title: "Close with evidence", text: "Complete Closed Won, Lost or Hold workflows with saved agreement, inbound acceptance and required approval checks." },
      { icon: "deploy", title: "Hand off to delivery", text: "Complete separate Delivery Acceptance so project teams start with verified scope, documents and commercial history." },
    ],
  },
  execution: {
    heading: "Execute every pursuit in one unified workspace.",
    items: [
      { art: "accounts", title: "Account and contact management.", text: "Track companies, primary contacts, stakeholders and full interaction timelines in clean right-side panels without losing context." },
      { art: "stages", title: "Structured lead qualification.", text: "Move leads cleanly across working stages with mandatory validation rules and clear separation between submission and independent conversion." },
      { art: "versions", title: "Pre-sales and document tracking.", text: "Attach proposals, SOWs and supporting files directly to opportunities, preserving version history and commercial snapshots." },
      { art: "currency", title: "Multi-currency commercial controls.", text: "International edition supports administrator-managed currencies, approved FX rate sources, deal-level rate snapshots and configurable working weekdays; US edition stays streamlined in USD." },
    ],
  },
  govern: {
    heading: "Govern: role boundaries enforced across every screen and API.",
    items: [
      { icon: "key", title: "Identity and Microsoft Entra SSO.", text: "Supports Microsoft Entra ID single sign-on with manual CRM administrator approval alongside local accounts with temporary-password rotation and profile controls." },
      { icon: "teams", title: "Role-based access control.", text: "Distinct business roles including Sales Executive, Sales Manager, Sales VP, Pre-Sales and Administrator mapped to strict backend permission profiles." },
      { icon: "shield", title: "Closing and delivery guardrails.", text: "Closed Won requires saved agreement evidence, inbound acceptance, assigned teams, approval fields and version checks, followed by independent delivery acceptance." },
      { icon: "table", title: "Admin-managed master data.", text: "Administrators manage nine workspace reference dropdown categories, commercial currencies and user access without rewriting historical records." },
    ],
    roles: ["Sales Executive", "Sales Manager", "Sales VP", "Pre-Sales", "Administrator"],
    closing: "Permissions, validation rules and concurrency checks are enforced identically across the UI, Ask AI and public APIs.",
  },
  ai: {
    heading: "Ask AI CRM Intelligence and governed client APIs.",
    items: [
      { icon: "scope", title: "Grounded CRM Q&A.", text: "Ask natural-language questions using partial company names, contact references or follow-ups; answers are grounded strictly in permitted PostgreSQL records." },
      { icon: "human", title: "Human-confirmed AI actions.", text: "Ask AI prepares lead updates, interactions and stage transitions as reviewable Confirm & Save cards—enforcing native permissions, ambiguity clarification and workflow rules." },
      { icon: "plug", title: "Client APIs platform.", text: "Register external client organizations and applications with 1, 3, 6 or 12-month plans, scoped time-bound API keys, usage tracking, human approvals and public documentation at /api/public/v1/docs." },
      { icon: "trace", title: "Observability and reliability.", text: "Langfuse tracing, automated pytest regression suites (1,100+ backend tests), guarded backup/restore runbooks and health checks keep every edition diagnosable." },
    ],
  },
  workflows: {
    heading: "Every commercial workflow. One consistent pattern.",
    intro: "SoothCRM unifies daily sales execution, executive governance and external integrations.",
    columns: ["Workflow", "Flow"],
    items: [
      { icon: "target", name: "Lead capture and validation", flow: ["Lead creation", "interaction logging", "working stage", "independent validation."] },
      { icon: "teams", name: "Opportunity and pre-sales", flow: ["Validated conversion", "team assignment", "proposal and SOW versioning."] },
      { icon: "contract", name: "Closed Won and handoff", flow: ["Saved agreement", "inbound acceptance", "closing approval", "delivery acceptance."] },
      { icon: "spark", name: "Ask AI CRM assistant", flow: ["Natural-language lookup", "ambiguity check", "Confirm & Save action card."] },
      { icon: "swap", name: "Regional currency management", flow: ["FX rate refresh", "opportunity rate snapshot", "working-day calendar."] },
      { icon: "plug", name: "External client API access", flow: ["Organization registration", "plan activation", "scoped time-bound API key."] },
    ],
  },
  ownership: {
    heading: "A CRM you own, built on mainstream enterprise technology.",
    items: [
      { icon: "scope", title: "Dedicated editions and data isolation.", text: "Run International and US editions with separate PostgreSQL databases, independent backups and preserved historical records." },
      { icon: "seat", title: "No per-seat lock-in.", text: "Extend workflows, dropdown master data, integrations and AI providers without rewriting the core platform." },
      { icon: "code", title: "Mainstream technology.", text: "Python, FastAPI, React, TypeScript, PostgreSQL, Alembic, Docker, Azure OpenAI, Microsoft Entra ID and Langfuse." },
      { icon: "deploy", title: "Guarded Azure CI/CD delivery.", text: "Automated Azure DevOps pipeline with pre-deploy backups, database migration verification, readiness probes and smoke tests across both editions." },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Alembic", "Docker", "Azure OpenAI", "Microsoft Entra ID", "Langfuse"],
  },
  enablement: {
    heading: "Your sales, pre-sales and admin teams run SoothCRM confidently.",
    sessions: [
      { art: "sales", title: "Session 1: Sales and governance workflow.", text: "Accounts, contacts, lead qualification, independent validation, opportunity stages, proposals, SOWs and Closed Won delivery handoff." },
      { art: "admin", title: "Session 2: Ask AI and administration.", text: "Grounded CRM Intelligence, Confirm & Save actions, Microsoft Entra SSO approvals, master-data controls, multi-currency settings and Client APIs." },
      { art: "lab", title: "Guided rollout lab.", text: "Configure your reference data, currencies and roles, rehearse an end-to-end pursuit with your team and verify reporting readiness." },
    ],
    // the document gives the address /services/ai-capability-building, which now redirects here
    link: { label: "AI Capability Building", href: "/services/ai-enablement" },
  },
  start: {
    heading: "Start with one sales team and one edition.",
    steps: [
      { icon: "key", title: "Configure", text: "Set up your edition (International or US), Microsoft Entra SSO, roles, currencies and workspace reference data." },
      { icon: "tray", title: "Import", text: "Onboard your initial companies, contacts, active leads and historical opportunities." },
      { icon: "eye", title: "Demonstrate", text: "Walk your sales, pre-sales and leadership teams through lead validation, closing evidence, delivery acceptance and Ask AI." },
      { icon: "bolt", title: "Roll out", text: "Go live with automated Azure CI/CD, guarded backups and optional Client API integrations." },
    ],
  },
  faqs: [
    { q: "Who is SoothCRM for?", a: "B2B consulting, technology and enterprise sales organizations that need disciplined lead validation, pre-sales scoping, closing governance and grounded AI assistance in a CRM they own." },
    { q: "Can Ask AI change CRM records without human approval?", a: "No. Ask AI prepares proposed changes as explicit Confirm & Save cards, enforces the logged-in user's native permissions and asks for clarification whenever a record reference is ambiguous." },
    { q: "Does SoothCRM support Microsoft SSO and multiple currencies?", a: "Yes. Both editions support Microsoft Entra ID SSO with administrator approval, and the International edition includes managed currencies, FX rates and configurable working weekdays." },
    { q: "Can external applications integrate with SoothCRM?", a: "Yes. Administrators can register client applications through the Client APIs platform with time-bound, scoped API keys and public API documentation at /api/public/v1/docs." },
    { q: "How is SoothCRM related to SoothMarket?", a: "SoothCRM governs your B2B sales, pre-sales and commercial closing pipeline, while SoothMarket is the standalone AI marketing workspace for campaign planning and multi-channel social publishing." },
  ] satisfies Faq[],
  related: {
    services: ["ai-enablement", "embedded-delivery-team", "ai-leadership"],
    capabilities: ["agentic-ai", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "SoothMarket", href: soothmarketHref }, { label: "AvantiQ", href: avantiqHref }, { label: "AuGENT", href: augentHref }],
  },
  closing: { heading: "Bring governance and grounded AI to your sales pipeline on SoothCRM.", button: "Book a walkthrough" },
};
