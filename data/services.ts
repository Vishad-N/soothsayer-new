/**
 * Copy for the Services hub and its eight service pages, from
 * "Soothsayer Website - Services Pages: Copy and Layout" (Services-Edited.docx).
 * Text is verbatim; layout lives in components/services/. Section order follows the document.
 */

export type Card = { title: string; text: string; href?: string };
export type Step = { label: string; text: string };
export type Faq = { q: string; a: string };
export type Story = { name: string; text: string };
export type Quote = { role: string; company: string; quote: string };

export type ArtKey =
  | "hub" | "strategy" | "leadership" | "pilot" | "proof" | "embedded" | "managed" | "capability" | "research";

export type ServicePage = {
  slug: string;
  nav: string;
  name: string;
  icon: string;
  art: ArtKey;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subhead: string;
  body: string;
  cta: string;
  when: string[];
  /** Heading of the "what you get" block differs per page ("Roles we fill", "Programs"). */
  getHeading: string;
  /** One line under the heading, where the document gives one. */
  getIntro?: string;
  get: Card[];
  how: {
    heading: string;
    intro?: { before: string; link: { text: string; href: string }; after: string };
    steps: Step[];
    closing?: string;
  };
  options?: { heading: string; items: Card[] };
  stories: Story[];
  quotes?: Quote[];
  faqs: Faq[];
  related: { services: string[]; capabilities: string[] };
  closing: { heading: string; button: string };
};

export const SERVICES_BASE = "/services";
export const serviceHref = (slug: string) => `${SERVICES_BASE}/${slug}`;

/** Capability slugs by the display names the document uses in its "Related" lines. */
export const CAPABILITY_BY_NAME: Record<string, string> = {
  "AI Strategy & Transformation": "ai-strategy-transformation",
  "Data & AI Foundations": "data-ai-foundations",
  "GenAI Solutions": "generative-ai-solutions",
  "Agentic AI & Multi-Agent Systems": "agentic-ai",
  "AI Reliability Engineering & LLMOps": "ai-reliability-llmops",
  "Responsible AI & Governance": "responsible-ai-governance",
};
const cap = (...names: string[]) => names.map((n) => CAPABILITY_BY_NAME[n]);

/* ------------------------------------------------------------- hub --- */

export const HUB = {
  metaTitle: "AI Consulting Services | Soothsayer Analytics",
  metaDescription:
    "AI strategy and roadmaps, proof of value, pilot to production, embedded engineering teams, AI enablement, fractional AI leadership and managed AI services, from one team that builds and runs AI in production.",
  h1: "Enterprise AI that reaches production.",
  subhead: "From strategy and proof of value to production, scale and the skills your people need, with senior leaders who stay through the handover.",
  body: "Most AI pilots never reach production or show up in the P&L. The usual causes are ownership, data, workflow change and support after launch. Most advisory work ends at the roadmap, and most build work ends at go-live. We stay through the handover, until your team runs it. More than 100 AI solutions we delivered are in daily use, run by teams we trained.",
  cta: "Book a 30-minute call",
  secondaryCta: "See where to start",
  stages: {
    heading: "From strategy to scale.",
    intro: "Each service maps to a stage of an AI program. A fractional AI leader can own the work across every stage.",
    items: [
      { stage: "Discover", line: "Decide where AI pays off and in what order.", services: ["ai-strategy-roadmap"] },
      { stage: "Build", line: "Prove value on your own data.", services: ["proof-of-value"] },
      { stage: "Deploy and Automate", line: "Put systems and agents into daily use.", services: ["pilot-to-production", "embedded-delivery-team"] },
      { stage: "Scale", line: "Keep systems working and bring your people with you.", services: ["ai-managed-services", "ai-enablement"] },
    ],
    across: {
      stage: "Across every stage",
      line: "A senior leader who owns AI from start to finish.",
      services: ["ai-leadership"],
    },
    note: "Applied AI R&D sits outside this path and is the last card under Ways to work with us.",
  },
  ways: {
    heading: "Ways to work with us.",
    intro:
      "Plan where AI will pay off, prove it, put it into production, and keep it running, with senior leadership and training for your people along the way. Each service works on its own or alongside the others.",
    items: [
      { slug: "ai-strategy-roadmap", stage: "Discover", line: "Decide where AI will pay off and what to do first.", points: ["Ranked use case portfolio", "Data readiness review", "AI use and risk inventory", "Roadmap and business cases"] },
      { slug: "proof-of-value", stage: "Build", line: "A working system on your data, measured against a baseline you agree up front.", points: ["Agreed success criteria", "Working build on real data", "Measured results", "Costed production plan"] },
      { slug: "pilot-to-production", stage: "Deploy", line: "Take a pilot that worked in testing into daily use, then scale it.", points: ["Production readiness review", "Production engineering", "Staged scale-out", "Adoption and handover"] },
      { slug: "embedded-delivery-team", stage: "Deploy", line: "Our engineers and data scientists working inside your teams to build and ship AI.", points: ["Team shaped to the work", "Agile delivery", "Built on your cloud and tools", "Knowledge transfer"] },
      { slug: "ai-enablement", stage: "Every stage", line: "Training and adoption support so your people use AI well and safely.", points: ["Executive and board sessions", "Role-based upskilling", "Technical programs", "Adoption support"] },
      { slug: "ai-leadership", stage: "Every stage", line: "A fractional Chief AI Officer, CTO or Chief Data Officer on your leadership team.", points: ["AI roadmap and portfolio", "Governance and policy", "Build, buy and vendor calls", "Value tracking and board reporting"] },
      { slug: "ai-managed-services", stage: "Scale", line: "Hypercare, support, monitoring and improvement for AI systems after go-live.", points: ["Hypercare after launch", "Support and maintenance", "Accuracy and cost monitoring", "Continuous improvement"] },
      { slug: "applied-ai-research", stage: "Innovate", line: "Co-development of new AI products and IP, with ownership agreed up front.", points: ["Feasibility studies", "Prototypes", "Product engineering", "IP and ownership terms"] },
    ],
  },
  start: {
    heading: "Three ways to start",
    items: [
      { title: "A 30-minute call", text: "Talk through your priorities with a senior AI lead. No preparation needed.", button: "Book a call", href: "booking" },
      { title: "An AI Opportunity Assessment", text: "A fixed-scope review that ends with a ranked plan and a clear first step.", button: "Scope an assessment", href: "/services/ai-strategy-roadmap" },
      { title: "A fractional leadership conversation", text: "For companies that need a senior leader to own AI or technology at the leadership table.", button: "Talk about AI leadership", href: "/services/ai-leadership" },
    ],
  },
  proof: {
    heading: "Proof",
    figures: [
      { value: "12+", label: "years in AI" },
      { value: "75+", label: "global clients" },
      { value: "100+", label: "AI solutions deployed" },
      { value: "25,000+", label: "leaders and professionals trained" },
    ],
    stories: [
      { name: "Trailer axle and chassis manufacturer.", text: "99% less manual work on 1,500 supplier invoices a week." },
      { name: "Large medical insurer.", text: "98% precision in finding duplicate health claims, and an $8M rules engine retired." },
      { name: "UAE port operator.", text: "Financial data refreshed in 3 hours, down from an 8 to 12 day monthly close." },
    ] as Story[],
    note: "Each result comes from a single client engagement. Results for a new project depend on its data.",
  },
  split: {
    services: { title: "Services: how we engage.", text: "The ways to work with us, from a first assessment to ongoing support." },
    capabilities: { title: "Capabilities: what we build.", text: "The systems we design and run, from data foundations to agentic AI.", link: "Explore capabilities" },
  },
  faqs: [
    {
      q: "We do not have an AI strategy yet. Where should we start?",
      a: "Most companies in that position start with the AI Opportunity Assessment, the first step of our AI Strategy and Roadmap service. You get a ranked list of opportunities, a view of your data and a 90-day plan. If you also need someone to own AI going forward, it can be the first step of a Fractional AI Leadership mandate.",
    },
    {
      q: "Can we use you for only part of the journey?",
      a: "Yes. Each service stands on its own. Some clients bring us in only to plan, some to get a stalled pilot into production, and some to support a system their own team built.",
    },
    {
      q: "What size of company do you work with?",
      a: "Our clients range from Fortune 500 manufacturers to mid-sized lenders and distributors. We size each engagement to the problem and the budget.",
    },
    {
      q: "Will our data leave our environment?",
      a: "Not unless you choose that. By default we work inside your own cloud tenancy on Azure, AWS or Google Cloud, under your security and access rules. If you prefer, we can host systems in Soothsayer's Azure environment.",
    },
  ] as Faq[],
  closing: { heading: "Tell us where AI is stuck in your business.", button: "Book a 30-minute call" },
};

/* ----------------------------------------------------------- pages --- */

export const SERVICE_PAGES: ServicePage[] = [
  /* ------------------------------------------------------------ 1 --- */
  {
    slug: "ai-strategy-roadmap",
    nav: "AI Strategy and Roadmap",
    name: "AI Strategy and Roadmap",
    icon: "map",
    art: "strategy",
    metaTitle: "AI Strategy and Roadmap Consulting | Soothsayer Analytics",
    metaDescription:
      "Decide where AI will pay off and in what order. Start with a fixed-scope, 3 to 4 week AI Opportunity Assessment or a full AI strategy and roadmap engagement.",
    h1: "Know where AI will pay off before you invest.",
    subhead: "An AI strategy and roadmap built on your processes, your data and your numbers, starting with a fixed-scope assessment.",
    body: "We interview the people who own the decisions, review the data behind each idea and take stock of the AI tools already in use. You get a ranked portfolio of use cases, a view of data readiness and a roadmap with owners, business cases and decision points.",
    cta: "Scope an assessment",
    when: [
      "The board has asked for an AI plan and nobody owns the answer",
      "You have a long list of AI ideas and no shared way to rank them",
      "Teams are buying AI tools on their own and nobody has the full picture",
      "A vendor is pitching a platform and you want an independent view first",
      "You are not sure your data can support what is being proposed",
    ],
    getHeading: "What you get",
    get: [
      { title: "Ranked opportunity portfolio", text: "Each candidate use case is scored on business value, data readiness, delivery effort and how much work changes for the people involved. Value is tied to a revenue, cost or risk line your finance team recognizes." },
      { title: "Data and systems readiness", text: "For the top candidates, we profile the data they depend on, check quality and access, and list the foundation work needed before a build can start." },
      { title: "AI use and risk inventory", text: "A list of the AI tools and models already in use across the business, who uses them, what data they touch and where the risks sit." },
      { title: "Roadmap and business cases", text: "A sequenced roadmap with owners, business cases and decision points, a recommended first Proof of Value with success criteria, and a working session with your leadership team." },
    ],
    how: {
      heading: "How the assessment works",
      intro: {
        before: "Idea intake and scoring use the same AI-assisted method described on our ",
        link: { text: "AI Strategy & Transformation", href: "/capabilities/ai-strategy-transformation" },
        after: " page, so our team spends its time on judgment and data.",
      },
      steps: [
        { label: "Week 1: Discover", text: "Leadership and process-owner interviews, idea intake, access to data and systems." },
        { label: "Week 2: Assess", text: "Data profiling for the top candidates, inventory of current AI use, value sizing." },
        { label: "Week 3: Prioritize", text: "Scoring, sequencing and a draft plan reviewed with your sponsor." },
        { label: "Week 4: Decide", text: "Executive readout and agreement on the first Proof of Value." },
      ],
    },
    options: {
      heading: "Engagement options",
      items: [
        { title: "AI Opportunity Assessment", text: "3 to 4 weeks, fixed scope. Ranked portfolio, data readiness review, AI use inventory, 90-day plan and an executive readout. The usual first step." },
        { title: "Full AI Strategy and Roadmap", text: "For companies that need a complete strategy: business cases for each priority, AI operating model and governance, funding plan and a multi-year roadmap." },
        { title: "Ongoing roadmap ownership", text: "A fractional AI leader who owns the roadmap after it is written, keeps it current and reports progress to leadership.", href: "/services/ai-leadership" },
      ],
    },
    stories: [
      { name: "Trailer axle and chassis manufacturer.", text: "A use case portfolio across customer churn, invoice processing and tariff exposure, sequenced into a multi-year program." },
      { name: "Global chemicals manufacturer.", text: "An opportunity assessment across furnace and quench tower operations, sequenced into an optimization program." },
      { name: "Global industrial manufacturer.", text: "AI-guided idea intake, so improvement ideas from every plant are scored on the same criteria." },
    ],
    faqs: [
      { q: "How is this different from your AI Strategy & Transformation capability?", a: "The capability page describes how we do strategy work. This page describes how you can buy it, starting with a fixed-scope assessment." },
      { q: "What do you need from us?", a: "A sponsor, short interviews with the people who own the main processes, and read access to the data behind the top candidates. We keep the time asked of your team low and agree the schedule in week one." },
      { q: "Are the scope and fee fixed?", a: "For the assessment, yes. Scope, fee and timeline are agreed before we start. A full strategy engagement is scoped after the assessment, based on what it finds." },
      { q: "Do we have to use you for the build?", a: "No. The roadmap is written so your own team or another firm can carry it out." },
      { q: "What if AI is not the right answer yet?", a: "Then the roadmap says so, and lists what needs to be in place first. That is a useful result." },
    ],
    related: { services: ["proof-of-value", "ai-leadership", "ai-enablement"], capabilities: cap("AI Strategy & Transformation", "Data & AI Foundations") },
    closing: { heading: "Find out which AI ideas are worth funding.", button: "Scope an assessment" },
  },

  /* ------------------------------------------------------------ 2 --- */
  {
    slug: "proof-of-value",
    nav: "Proof of Value",
    name: "Proof of Value",
    icon: "target",
    art: "proof",
    metaTitle: "AI Proof of Value: Test AI on Your Own Data | Soothsayer Analytics",
    metaDescription:
      "An engagement of 12 weeks or more that builds a working AI system on your data, measures it in real use against an agreed baseline and ends with a production plan.",
    h1: "Prove AI value on your own data and workflow.",
    subhead: "A build of 12 weeks or more that tests one use case on real data with real users, measured against a baseline you agree up front.",
    body: "Many pilots run on clean samples, impress in a demo and then stall. A Proof of Value runs on your actual data and inside your workflow, with success criteria agreed before we start. At the end you have measured results, a working system and a costed plan for production.",
    cta: "Scope a Proof of Value",
    when: [
      "You have a promising use case and need evidence before funding a full rollout",
      "Leadership wants a measured result before approving more AI spend",
      "A vendor demo looks good and you want to see it work on your own data",
      "You need to compare a custom build with an off-the-shelf product",
    ],
    getHeading: "What you get",
    get: [
      { title: "Agreed success criteria", text: "Baseline, target and how results will be measured, signed off by the business owner before the build starts." },
      { title: "Working system", text: "Built on your data, connected to the systems the workflow depends on where access allows, and used by a small group of real users." },
      { title: "Measured results", text: "Accuracy, time saved or cost impact against the baseline, reported with the test cases so your team can check them." },
      { title: "Production plan", text: "What it takes to run the system at scale, covering integration, security, support, running cost and timeline, with a clear recommendation to scale, adjust or stop." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Weeks 1 to 3: Scope, access and baseline", text: "Confirm the use case, users and success criteria. Secure data access and security approvals. Measure the current process." },
        { label: "Weeks 4 to 9: Build and test", text: "Short build cycles with regular demos. Real users try it on real cases, and their feedback shapes each release." },
        { label: "Weeks 10 to 12: Measure in real use and decide", text: "The system runs on live work. Results against the baseline, production plan and a decision meeting with your sponsor." },
      ],
    },
    stories: [
      { name: "Major insurer.", text: "96% accuracy in flagging claims headed for litigation." },
      { name: "US school meal distributor.", text: "Demand forecasts twice as accurate for every menu item." },
      { name: "Global manufacturing group.", text: "Invoice processing automated from inbound document to ERP entry, with low-confidence extractions routed to a person for review." },
    ],
    faqs: [
      { q: "Why does it take at least 12 weeks?", a: "Getting data access and security approvals, building on real data and measuring results in real use each take time. Shorter pilots usually show that a demo works, not that the business benefits. More complex use cases can take longer, and we agree the timeline in the first weeks." },
      { q: "Which use cases suit a Proof of Value?", a: "Ones with a clear business owner, a measurable baseline and data you can give us access to. Document processing, forecasting, agent-assisted workflows and knowledge assistants are common examples." },
      { q: "Will the work be thrown away afterwards?", a: "We build on the architecture we would use in production, so most of what we build carries forward if the result is positive." },
      { q: "What if the results fall short?", a: "You get the measured results and the reasons. Sometimes the fix is data, sometimes scope, and sometimes the right call is to stop. Either way, the decision rests on evidence." },
      { q: "Does our data leave our environment?", a: "No. We deploy in your cloud tenancy and model calls route through your own endpoints." },
    ],
    related: { services: ["ai-strategy-roadmap", "pilot-to-production", "embedded-delivery-team"], capabilities: cap("GenAI Solutions", "Agentic AI & Multi-Agent Systems", "Data & AI Foundations") },
    closing: { heading: "Pick one use case and test it on your own data.", button: "Scope a Proof of Value" },
  },

  /* ------------------------------------------------------------ 3 --- */
  {
    slug: "pilot-to-production",
    nav: "Pilot to Production",
    name: "Pilot to Production",
    icon: "layers",
    art: "pilot",
    metaTitle: "AI Pilot to Production: Scale What Works | Soothsayer Analytics",
    metaDescription:
      "Take an AI proof of concept or pilot that worked in testing into daily use, then scale it across teams, sites and regions.",
    h1: "Get your AI pilot into daily use, then scale it.",
    subhead: "For companies with a proof of concept that worked in testing but has not reached production, or a pilot that has not grown beyond one team.",
    body: "Pilots usually stall for practical reasons. The data pipeline was manual, the model was never tested on messy inputs, security and integration were left for later, or nobody owns the system once the project team moves on. We take an existing proof of concept or pilot, whether we built it or someone else did, fix what blocks production and scale it across the business.",
    cta: "Talk to us about your pilot",
    when: [
      "A proof of concept worked in a demo and has not been used since",
      "A pilot works for one team or site and needs to reach the rest",
      "IT or security has not approved the pilot for production",
      "Accuracy drops on real data or at higher volumes",
      "Nobody owns the system once the project team moves on",
    ],
    getHeading: "What you get",
    get: [
      { title: "Production readiness review", text: "A review of the existing pilot covering architecture, data pipelines, accuracy on real data, security, integration and running cost, with a clear list of what must change before go-live." },
      { title: "Production engineering", text: "Automated data pipelines, integration with your systems of record, identity and access controls, testing, monitoring and deployment through your release process." },
      { title: "Staged scale-out", text: "Rollout to further teams, sites or regions in stages, with the accuracy, cost and adoption checks each stage must pass before the next." },
      { title: "Adoption and handover", text: "User onboarding, a named business owner, a support model and handover to your team or to AI Managed Services." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Assess", text: "Review the pilot, its results and what blocks production. Agree the criteria for go-live." },
        { label: "Harden", text: "Rebuild what production needs: data pipelines, integrations, security, testing and monitoring. Keep what already works." },
        { label: "Launch", text: "Go live with a first group of users, with hypercare and results measured against the baseline." },
        { label: "Scale", text: "Roll out in stages to further teams, sites or regions, with checks at each stage." },
      ],
    },
    stories: [
      { name: "HUD-insured healthcare lender.", text: "AI drafting of third-party review reports moved from testing on sample properties into use by analysts on live deals, then extended vendor by vendor." },
      { name: "Trailer axle and chassis manufacturer.", text: "Invoice processing in production at volume: 99% less manual work on 1,500 supplier invoices a week." },
    ],
    faqs: [
      { q: "How is this different from Proof of Value?", a: "A Proof of Value tests whether a use case is worth doing. Pilot to Production takes a use case that has already shown value and gets it into daily use at scale." },
      { q: "Can you take over a pilot another firm built?", a: "Yes. We start with a readiness review so we know what we are taking on, then agree what to keep and what to rebuild." },
      { q: "Will you rebuild everything?", a: "No. We keep what works and change what blocks production. The readiness review shows which is which." },
      { q: "What happens after go-live?", a: "Hypercare first, then ongoing support through AI Managed Services, or a planned handover to your team." },
    ],
    related: { services: ["proof-of-value", "embedded-delivery-team", "ai-managed-services"], capabilities: cap("AI Reliability Engineering & LLMOps", "Data & AI Foundations") },
    closing: { heading: "Tell us about the pilot that stalled.", button: "Talk to us about your pilot" },
  },

  /* ------------------------------------------------------------ 4 --- */
  {
    slug: "embedded-delivery-team",
    nav: "Embedded Delivery Team",
    name: "Embedded Delivery Team",
    icon: "users",
    art: "embedded",
    metaTitle: "Embedded AI Engineering Teams | Soothsayer Analytics",
    metaDescription:
      "AI engineers and data scientists who work inside your teams to build, ship and improve AI systems on your data and cloud.",
    h1: "AI engineers who work inside your business.",
    subhead: "A cross-functional Soothsayer team that joins your business and technology teams to build, ship and improve AI systems on your data and cloud.",
    body: "AI systems often struggle after the demo, when they meet messy data, undocumented workflows and real users. Our engineers sit close to the people doing the work, learn the process first-hand and ship in short cycles. Your team learns alongside them, so the capability stays when we step back.",
    cta: "Talk to an engineering lead",
    when: [
      "You have an AI roadmap and not enough people to deliver it",
      "Your data team is strong on reporting and new to production AI",
      "Several use cases share the same data, platform and integration work",
      "You need a team that can start quickly",
    ],
    getHeading: "What you get",
    get: [
      { title: "A team shaped to the work", text: "An engagement lead with data scientists, AI and data engineers and a solution architect as needed, adjusted as the work changes." },
      { title: "Agile delivery", text: "Sprints, or the delivery method your teams already use, with regular demos and a backlog that your product owner controls." },
      { title: "Built on your stack", text: "Work runs in your cloud and tools under your security and access rules. Where it speeds things up, we deploy the AuGENT platform inside your environment." },
      { title: "Knowledge transfer", text: "Documentation, pairing with your engineers and a planned handover, so your team can run and extend what we build." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Mobilize", text: "Agree the backlog, access and team shape, and ship a first small release." },
        { label: "Deliver", text: "Short delivery cycles against the roadmap, with progress and value reported regularly." },
        { label: "Transition", text: "Handover to your team, or a move into AI Managed Services." },
      ],
    },
    stories: [
      { name: "Global chemicals manufacturer.", text: "Reviewer precision raised from 6% to 90% across 1.7 million spare parts." },
      { name: "Hospitality finance firm.", text: "Financial evaluation of each hotel in under 10 minutes, instead of days." },
      { name: "Auto glass repair and replacement company.", text: "Training pipeline automated so part prediction models retrain on new data without manual work." },
    ],
    faqs: [
      { q: "How is this different from staff augmentation?", a: "We take responsibility for the delivery outcomes agreed in the backlog, bring our own engineering standards and leadership, and work as one team with yours." },
      { q: "Can you work with our existing vendors and platforms?", a: "Yes. We work with the cloud, data platform and model licenses you already have." },
      { q: "How large is a typical team?", a: "We size the team to the backlog. A small team with a clear first release is usually the best start, and it can grow once the work is proven." },
      { q: "Who owns the code?", a: "Ownership is set out in the agreement before work starts." },
    ],
    related: { services: ["proof-of-value", "pilot-to-production", "ai-managed-services"], capabilities: cap("Data & AI Foundations", "GenAI Solutions", "Agentic AI & Multi-Agent Systems") },
    closing: { heading: "Add a team that has shipped AI in production.", button: "Talk to an engineering lead" },
  },

  /* ------------------------------------------------------------ 5 --- */
  {
    slug: "ai-enablement",
    nav: "AI Enablement",
    name: "AI Enablement",
    icon: "cap",
    art: "capability",
    metaTitle: "AI Enablement and Training for Executives and Teams | Soothsayer Analytics",
    metaDescription:
      "Executive AI sessions, role-based training, technical courses and adoption support for business and technical teams. 25,000+ leaders and professionals trained.",
    h1: "Help your people use AI well and safely.",
    subhead: "Executive sessions, role-based programs, technical courses and adoption support, taught by practitioners who build AI systems.",
    body: "Much of the value of AI depends on whether people change how they work. We help leaders make sound AI decisions, teach teams to use AI in their own roles, and support adoption when a new system goes live. More than 25,000 leaders and professionals have trained with us.",
    cta: "Plan a session",
    when: [
      "Leadership needs a shared understanding of AI before setting priorities",
      "Staff use public AI tools at work without guidance",
      "A new AI system is going live and you need people to trust and use it",
      "Your technical team needs to move from analytics to GenAI and agents",
      "You want your own people to rely less on outside firms over time",
    ],
    getHeading: "Programs",
    get: [
      { title: "Executive and board sessions", text: "What AI can do in your industry, how to pick use cases, what governance boards should expect and how to measure value." },
      { title: "Role-based upskilling", text: "Practical programs for finance, operations, sales, HR and other teams, using AI on their own tasks with your approved tools and policy." },
      { title: "Technical programs", text: "Hands-on courses for data and engineering teams on GenAI, retrieval, agents, evaluation and running AI in production." },
      { title: "Adoption support", text: "Champions networks, guides and floor support when a new AI system launches, plus usage reporting to show where help is needed." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Assess", text: "Agree goals and audience, and check current skills and the tools people already use." },
        { label: "Design", text: "Tailor content to your tools, policies and examples from your own business." },
        { label: "Deliver", text: "In person or virtual, as single sessions or cohort programs." },
        { label: "Reinforce", text: "Follow-up clinics, before and after assessments and usage measures." },
      ],
    },
    options: {
      heading: "Engagement options",
      items: [
        { title: "Single session", text: "An executive, board or team session." },
        { title: "Cohort program", text: "A program for a defined group, with practical assignments on real work." },
        { title: "Launch support", text: "Training and adoption support tied to the go-live of a specific AI system." },
      ],
    },
    // The document asks for two testimonials here instead of success stories.
    stories: [],
    quotes: [
      {
        role: "CIO",
        company: "Fortune 1000 Manufacturer",
        quote:
          "The session was my gateway into understanding more about the advancement of analytics and the relevance to our industry. The session was enlightening and brought plenty of practical examples to solidify the concepts being presented. Dr. Murthy did a great job of orienting the subject to the industries represented in the room. In addition, he was passionate about the subject. The session attracted industry leaders at varying levels of implementation maturity which further enriched the conversation.",
      },
      {
        role: "Head of Analytics",
        company: "Fortune 1000 Retailer",
        quote:
          "The training was amazing and extremely well received across the board. This speaks to Soothsayer’s ability to tackle complex topics and break them down in a way that people at every level can understand and appreciate. Many participants reported that it was the best training that they had ever attended. Multiple use cases, tactical improvements, and the ability to leverage state-of-the-art Analytic techniques have come out of it.",
      },
    ],
    faqs: [
      { q: "Can you tailor training to our tools and policies?", a: "Yes. Every program uses your approved tools, your AI policy and examples from your own business." },
      { q: "Do you train in person or online?", a: "Both. Executive sessions usually work best in person, and cohort programs often mix the two." },
      { q: "Who teaches the programs?", a: "Practitioners who design and build AI systems for clients, so examples come from real projects." },
      { q: "How do you measure the impact of training?", a: "Before and after assessments for skills programs, and usage data for adoption programs, reported back to the sponsor." },
    ],
    related: { services: ["ai-strategy-roadmap", "ai-leadership", "embedded-delivery-team"], capabilities: cap("AI Strategy & Transformation", "Responsible AI & Governance") },
    closing: { heading: "Give your teams the skills to use AI well.", button: "Plan a session" },
  },

  /* ------------------------------------------------------------ 6 --- */
  {
    slug: "ai-leadership",
    nav: "Fractional AI Leadership",
    name: "Fractional AI Leadership",
    icon: "flag",
    art: "leadership",
    metaTitle: "Fractional AI Leadership: Chief AI Officer, CTO and CDO | Soothsayer Analytics",
    metaDescription:
      "Fractional Chief AI Officer, CTO, Chief Data Officer and other AI leadership roles for companies that need senior leadership without a full-time executive hire.",
    h1: "Senior AI leadership, part time.",
    subhead: "A fractional Chief AI Officer, CTO, Chief Data Officer or other AI leader joins your leadership team for a defined mandate, backed by a team that can build what they recommend.",
    body: "A full-time AI executive is a large commitment, and many companies do not yet know what the role should cover. Our leaders join for a defined mandate, own clear outcomes and report to your leadership and board. When something needs building, our engineers are already in place.",
    cta: "Talk about AI leadership",
    when: [
      "AI is on the board agenda and nobody on the leadership team owns it",
      "AI sits with the CIO or CTO on top of everything else",
      "Pilots keep starting and none reach production",
      "Several AI efforts are running with no common priorities, budget or tracking",
      "You want to define the role before hiring a full-time executive",
    ],
    getHeading: "Roles we fill",
    getIntro: "One role or several, depending on the gap in your leadership team.",
    get: [
      { title: "Fractional Chief AI Officer", text: "Owns the AI roadmap, governance, vendor decisions and value tracking as part of your leadership team, and reports progress to the board." },
      { title: "Fractional CTO", text: "For companies without a technology leader where AI is becoming central to operations. Sets technology direction, manages vendors and directs delivery." },
      { title: "Fractional Chief Data Officer", text: "Owns data strategy, quality and ownership, so data stops blocking AI progress." },
      { title: "AI Transformation Office Lead", text: "Runs the AI program across business units, with one intake, one set of priorities and one way of tracking value." },
      { title: "AI Governance Lead", text: "Sets AI policy, runs risk reviews and puts in place the inventory and controls described on our Responsible AI & Governance page." },
      { title: "Independent AI Advisor", text: "Vendor-neutral judgment on platform and vendor choices, or on the AI claims of a company you plan to acquire." },
    ],
    how: {
      heading: "How a mandate works",
      steps: [
        { label: "Defined mandate", text: "Every role starts with a written mandate: the outcomes, the decisions the role owns, the time commitment and how success is measured." },
        { label: "Discover", text: "Leadership interviews, process and data review, an inventory of current AI use and early quick wins." },
        { label: "Plan", text: "A prioritized roadmap with business cases, AI policy and governance, and the first Proof of Value scoped." },
        { label: "Deliver", text: "First use case in build, KPI tracking live, and a team and hiring plan agreed." },
        { label: "Renew or hand over", text: "The mandate renews, steps down to an advisory role, or hands over to a permanent hire we help you define and interview." },
      ],
    },
    options: {
      heading: "Engagement options",
      items: [
        { title: "Advisor", text: "A few days a month. Strategy, governance and board reporting." },
        { title: "Embedded", text: "One to two days a week. Owns roadmap, governance and vendor decisions with your leadership team." },
        { title: "Embedded plus delivery", text: "The embedded leader plus a Soothsayer build team, for companies that want leadership and execution together." },
      ],
    },
    stories: [
      { name: "HUD-insured healthcare lender.", text: "As fractional CTO, Soothsayer mapped the loan origination workflow, led AI drafting of third-party review reports now used by analysts on live deals, built structured capture of deal data and offered vendor-neutral input on a competing platform." },
    ],
    faqs: [
      { q: "What does fractional mean in practice?", a: "A set number of days a month, agreed in the mandate. Your leader joins your meetings and messaging channels and is accountable for the outcomes in the mandate." },
      { q: "How is this different from hiring a consultant?", a: "A consultant delivers recommendations. A fractional leader owns decisions and results over time, sits in your leadership meetings and is measured against agreed KPIs." },
      { q: "Will you push us to buy Soothsayer services?", a: "The mandate states which decisions the leader owns. On build and vendor choices, we set out the options, including ones that do not involve us, and you decide." },
      { q: "How is it priced?", a: "A fixed monthly fee for each option, agreed up front. Build work is scoped separately or included in the Embedded plus delivery option." },
      { q: "Can the role become permanent?", a: "A fractional mandate is a good way to learn what a permanent role should cover. When you are ready to hire, we help write the job description, interview candidates and hand over." },
    ],
    related: { services: ["ai-strategy-roadmap", "pilot-to-production", "ai-enablement"], capabilities: cap("AI Strategy & Transformation", "Responsible AI & Governance") },
    closing: { heading: "Tell us where AI leadership is missing.", button: "Talk about AI leadership" },
  },

  /* ------------------------------------------------------------ 7 --- */
  {
    slug: "ai-managed-services",
    nav: "AI Managed Services",
    name: "AI Managed Services",
    icon: "refresh",
    art: "managed",
    metaTitle: "AI Managed Services and Support | Soothsayer Analytics",
    metaDescription:
      "Hypercare, support, monitoring and continuous improvement for AI systems in production, covering accuracy, drift, usage and cost.",
    h1: "Keep your AI systems accurate after go-live.",
    subhead: "Hypercare, support, monitoring and steady improvement for AI systems in production, whether we built them or someone else did.",
    body: "AI systems change after launch. Documents change format, prompts drift, models are updated and costs move with usage. We watch accuracy, cost and usage, fix what breaks and keep improving the system against the KPIs agreed at launch. You get a monthly report on how it performed.",
    cta: "Talk to us about support",
    when: [
      "A system is live and nobody is clearly responsible for its accuracy",
      "Model or token costs are growing faster than usage",
      "A model update changed outputs and you found out from users",
      "Your team built a pilot and does not have the capacity to run it",
    ],
    getHeading: "What you get",
    get: [
      { title: "Hypercare", text: "Close support for the first three months after go-live, with fast fixes, tuning on real usage and weekly check-ins." },
      { title: "Support and maintenance", text: "A support plan, typically for 12 months, with a monthly hours allowance, agreed response times and a single point of contact." },
      { title: "Monitoring", text: "Accuracy, drift, usage, response time and cost tracked against thresholds, with alerts before users notice a problem." },
      { title: "Continuous improvement", text: "Prompt, model and data updates, new document types or vendors, and small enhancements from the backlog." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Onboard", text: "For systems we did not build, a short review of architecture, code, data and current performance before support starts." },
        { label: "Run", text: "Monitoring, fixes and improvements within the monthly allowance." },
        { label: "Review", text: "A monthly report and a quarterly review of KPIs, cost and the improvement backlog." },
      ],
    },
    stories: [
      { name: "HUD-insured healthcare lender.", text: "Ongoing support and refinement after go-live, extending AI report drafting to additional appraisal and property-condition report vendors." },
    ],
    faqs: [
      { q: "Do you support systems built by other firms?", a: "Yes. We start with a short review so we know what we are taking on, then agree the support plan." },
      { q: "Can you host the system for us?", a: "Yes. We can run it in your cloud or host it in Soothsayer's Azure environment." },
      { q: "How is support priced?", a: "A monthly fee with an hours allowance, and an agreed rate for work beyond it." },
      { q: "What does the monthly report show?", a: "Accuracy against target, usage, cost, incidents and the changes made that month." },
    ],
    related: { services: ["pilot-to-production", "embedded-delivery-team", "ai-leadership"], capabilities: cap("AI Reliability Engineering & LLMOps", "Responsible AI & Governance") },
    closing: { heading: "Make sure your AI systems keep working.", button: "Talk to us about support" },
  },

  /* ------------------------------------------------------------ 8 --- */
  {
    slug: "applied-ai-research",
    nav: "Applied AI R&D",
    name: "Applied AI R&D",
    icon: "rocket",
    art: "research",
    metaTitle: "Applied AI Research and Product Development | Soothsayer Analytics",
    metaDescription:
      "Co-develop new AI products, features and IP with a team that has taken AI from research to production. IP terms agreed before work starts.",
    h1: "Turn an AI product idea into a working product.",
    subhead: "Co-development of new AI products, features and intellectual property for companies building AI into what they sell or how they engineer.",
    body: "Some problems have no off-the-shelf answer. We work with product and R&D teams to test feasibility, build prototypes and take the strongest into production. Ownership of the IP is agreed before work starts. We built our own AuGENT platform the same way.",
    cta: "Discuss a project",
    when: [
      "You want to add AI features to a product you sell",
      "An engineering problem needs research-grade methods rather than an existing tool",
      "You need to know whether an idea is technically feasible before funding it",
      "Simulation, testing or inspection cycles take too long",
    ],
    getHeading: "What you get",
    get: [
      { title: "Feasibility studies", text: "Short, focused research to test whether an approach can meet the required accuracy, speed or cost, ending in a clear recommendation." },
      { title: "Prototypes", text: "Working prototypes on your data that product teams and customers can try." },
      { title: "Product engineering", text: "Hardening, integration and scaling of a prototype into a product feature or a standalone product." },
      { title: "IP and ownership", text: "Ownership, licensing and publication terms agreed in writing before work starts." },
    ],
    how: {
      heading: "How it works",
      steps: [
        { label: "Feasibility", text: "Test the core idea against the accuracy, speed or cost it needs to hit." },
        { label: "Prototype", text: "Build a working version on real data and put it in front of users." },
        { label: "Product", text: "Engineer it for production, with a decision gate before each stage." },
      ],
    },
    stories: [
      { name: "Engineering simulation.", text: "AI used to reduce the cost and time of simulation runs." },
      { name: "Automotive testing.", text: "Deep learning used to detect cracks in brake rotors during testing." },
      { name: "Appliance manufacturer.", text: "Deep learning vision system for quality inspection." },
    ],
    faqs: [
      { q: "Who owns the IP?", a: "It is agreed in writing before work starts. Options range from full client ownership to shared or licensed models, depending on what each side brings." },
      { q: "Can you work alongside our R&D team?", a: "Yes. Projects run as one joint team, with your engineers and ours working from the same backlog." },
      { q: "What if the feasibility study says no?", a: "You find out early and at low cost, with a clear explanation of why and what would need to change." },
    ],
    related: { services: ["proof-of-value", "embedded-delivery-team"], capabilities: cap("Data & AI Foundations", "Agentic AI & Multi-Agent Systems") },
    closing: { heading: "Test whether your AI product idea will work.", button: "Discuss a project" },
  },
];

export const getService = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
