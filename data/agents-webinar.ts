/**
 * "Agents That Click, Call and Buy": the client's copy, verbatim. Do not reword it.
 *
 * The client confirmed the start time on 31 December 2026. If the date or time changes, change `date`,
 * `time` and `startDate` together, do the same in worker/src/webinars.ts and its check in
 * worker/src/self-check.ts, and add the page to WEBINARS once it becomes a past session.
 */
export const AGENTS_WEBINAR = {
  href: "/webinars/agents-that-click-call-and-buy",
  label: "Webinar",
  title: "Agents That Click, Call and Buy",
  subtitle: "When AI stops advising and starts acting on your behalf",

  date: "Wednesday, February 17, 2027",
  time: "10:00 am EST",
  startDate: "2027-02-17T10:00:00-05:00" as string | null,
  duration: "1 hour",
  format: "Live online, fireside chat",

  abstract: {
    heading: "Abstract",
    lead: "AI agents are moving from giving advice to taking action, and leaders now have to decide where to let them act.",
    paras: [
      "For most of the past decade, AI has worked like a sat-nav: it suggests the route, and a person still drives. Agents change that. They can now book, pay, negotiate and finish tasks across systems with little human involvement, and many organizations are trying them before deciding who is accountable when an agent gets it wrong.",
      "This session looks at where agents already do real work in customer service, procurement, finance and operations, and where they still fall short. Through a live demo and current examples, it separates what is ready today from what is still hype.",
      "Attendees will leave with a clear view of which tasks to hand to agents first, and the controls to put in place before an agent is allowed to act.",
    ],
  },

  detailsHeading: "Webinar details",

  speaker: {
    heading: "Speaker",
    name: "Dr. Ravi Shankar",
    designation: "Advisor, Soothsayer Analytics",
    role: "Visiting Professor and AI Leadership Educator",
    bio: "Dr. Ravi Shankar has spent over two decades in data science leadership roles at AMEX, Blackstone, Dell, GE and PwC, and now teaches strategic AI leadership as a visiting professor at leading business schools in India and abroad. Over the last seven years he has designed and delivered more than 1,800 hours of AI programs and masterclasses for senior executives in banking, healthcare, retail and technology, and he advises Fortune 1000 firms on AI-driven transformation.",
  },

  takeaways: {
    heading: "Key takeaways",
    intro: "Leave with a practical plan for putting AI agents to work safely.",
    items: [
      { title: "Know the shift", text: "Understand how agents differ from chatbots and copilots, and why that changes the risk." },
      { title: "Spot the ready tasks", text: "Identify where agents can act today and where a person should stay in the loop." },
      { title: "Set the guardrails", text: "Learn the controls that matter before an agent can spend, sign or send on your behalf." },
      { title: "Own the decision", text: "Decide who is accountable when an agent acts, and how to review what it did." },
      { title: "Start small", text: "Choose a first agent use case that builds trust and shows value quickly." },
    ],
  },

  who: {
    heading: "Who should attend",
    items: [
      { title: "Business leaders", text: "CXOs and business heads deciding where AI should act on the company's behalf." },
      { title: "Technology and data leaders", text: "CIOs, CTOs and heads of AI who will build, buy or govern agents." },
      { title: "Risk and compliance leaders", text: "Those accountable for controls, audit and trust when systems act on their own." },
      { title: "Operations and customer leaders", text: "Heads of service, procurement and finance whose teams will work alongside agents." },
    ],
  },

  closing: {
    heading: "For leaders who want AI to do more than answer questions",
    text: "Join us to see where agents can act for your business today, and how to stay in control when they do.",
  },
};
