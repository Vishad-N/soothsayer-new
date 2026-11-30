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
    link: { label: "AI Capability Building", href: "/services/ai-capability-building" },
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
    services: ["ai-capability-building", "embedded-delivery-team", "ai-leadership"],
    capabilities: ["agentic-ai", "ai-reliability-llmops", "responsible-ai-governance"],
    solutions: [{ label: "AuGENT", href: augentHref }],
  },
  closing: { heading: "Pick your first workflow. We will build it with your team on AvantiQ.", button: "Book a walkthrough" },
};
