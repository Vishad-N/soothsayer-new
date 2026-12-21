/**
 * "The missing AI brief": the client's copy, verbatim from "The Missing AI Brief_DetailsForWebinarv2.docx".
 * Do not reword it.
 *
 * To add the presenter's photo: put it in public/images/webinars/ and set `speaker.photo` to its path,
 * e.g. "/images/webinars/anuradha-sharma.jpg". The placeholder goes away by itself. A portrait crop
 * (4:5) fits best.
 */
export const BRIEF_WEBINAR = {
  href: "/webinars/the-missing-ai-brief",
  label: "Webinar",
  title: "The missing AI brief: Why requirements matter more than the model",
  titleLead: "The missing AI brief:",
  titleRest: "Why requirements matter more than the model",
  subtitle: "From business ambition to buildable AI",

  date: "Wednesday, January 27, 2027",
  hubDate: "January 27, 2027",
  time: "10:00 am EST",
  startDate: "2027-01-27T10:00:00-05:00",
  format: "Live online",

  abstract: {
    heading: "Abstract",
    paras: [
      "Most AI initiatives begin with an ambition to improve forecasts, automate decisions or deploy intelligent agents but not a clear definition of the business decision or workflow the solution must improve. The gaps emerge later as changing requirements, scope expansion, delivery delays and disappointing adoption.",
      "This webinar explores what leaders should clarify before development begins: the problem and decision owner, available data, output reliability, workflow integration and measures of success. Using practical examples from predictive analytics, Generative AI and Agentic AI, it shows how a concise AI brief can align business and technical teams, reduce delivery risk and turn promising ideas into buildable solutions.",
    ],
  },

  takeaways: {
    heading: "Key Takeaways",
    items: [
      { title: "Define the business problem", text: "Identify the specific decision, action or operational outcome AI should improve." },
      { title: "Make requirements AI-ready", text: "Consider data quality, model uncertainty, output reliability, human oversight and workflow fit." },
      { title: "Define success before building", text: "Agree on business measures, acceptance criteria and who will validate the results." },
      { title: "Spot risks early", text: "Surface feasibility, integration, governance and scope risks before they disrupt delivery." },
      { title: "Align everyone on delivery", text: "Clarify ownership, deliverables and adoption expectations before committing resources." },
    ],
  },

  who: {
    heading: "Who Should Attend",
    items: [
      "Business sponsors and executives",
      "CIOs, CTOs and CDAOs",
      "AI and digital transformation leaders",
      "Product, operations and project managers",
      "Technology and solution architecture teams",
    ],
  },

  closing: {
    heading: "An AI solution is only as good as the problem it is designed to solve.",
    text: "If you are planning an AI initiative or struggling with changing requirements during delivery, join us to learn how better problem definition and early alignment can make AI investments more focused and actionable.",
  },

  speaker: {
    heading: "Speaker",
    name: "Anuradha Sharma",
    designation: "Delivery Head and Advisor, Soothsayer Analytics",
    photo: null as string | null,
    bio: "Anuradha is an AI, Analytics and Data Science leader with over 25 years of experience in consulting, analytics leadership, AI strategy and executive education. She has led international analytics teams, held senior leadership responsibilities at Marketics (WNS), and worked across retail, e-commerce and financial services. She has taught master’s and doctoral learners, executives and professionals through INSOFE/upGrad and ATLAS SkillTech University. At Soothsayer, she supports AI consulting, presales solutioning, delivery oversight and technical capability development, connecting business expectations with technical feasibility and practical execution.",
  },
};
