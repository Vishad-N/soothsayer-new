/** Mentors, advisors, partners and client testimonials for the About page, from soothsayeranalytics.com/about-us. */
import type { Testimonial } from "./content";

type Person = { name: string; photo?: string };

const photo = (file: string) => `/images/about/people/${file}.png`;

export const MENTORS: readonly Person[] = [
  { name: "Dr. Anand Jayaraman", photo: photo("anand-jayaraman") },
  { name: "Dr. Anand Narasimhamurthy" },
  { name: "Dr. Gnana Bharathy", photo: photo("gnana-bharathy") },
  { name: "Dr. Haritima Chauhan" },
  { name: "Dr. Manoj Duse" },
  { name: "Dr. Ravi Sankar" },
  { name: "Dr. Srinivasa Varadharajan" },
  { name: "Dr. Thejus R Kartha" },
  { name: "Dr. Venkat Sunkad" },
];

export const ADVISORS: readonly Person[] = [
  { name: "Ali Alkhatib" },
  { name: "Andrew Tasker" },
  { name: "Ashok Faujdar", photo: photo("ashok-faujdar") },
  { name: "Dr. Dong Li" },
  { name: "Alan Demers" },
  { name: "Jay Aho", photo: photo("jay-aho") },
  { name: "John Willis" },
  { name: "Dr. Lloyd Colegrove" },
  { name: "Mark Goodmanson" },
  { name: "Matt Pulliam" },
  { name: "Ryan DeShazer" },
  { name: "Sumit Fogla" },
  { name: "Zain Khandwala" },
];

/** [name, logo file in /images/about/partners] */
export const PARTNERS: readonly (readonly [string, string])[] = [
  ["Altair, part of Siemens", "altair-siemens.png"],
  ["Automation Alley", "automation-alley.png"],
  ["Axis Inspection", "axis-inspection.png"],
  ["Centrepolis Accelerator", "centrepolis.png"],
  ["Go Prodigii", "go-prodigii.jpg"],
  ["Lawrence Technological University", "lawrence-tech.png"],
  ["Mazrui Energy Services", "mazrui.jpg"],
  ["Microsoft", "microsoft.png"],
  ["uData", "udata.png"],
];

export const ABOUT_TESTIMONIALS: readonly Testimonial[] = [
  {
    role: "CIO",
    company: "Fortune 1000 Insurance Co.",
    quote:
      "I had the opportunity to work with the Soothsayer team on multiple Artificial Intelligence (AI) projects. The experience was a remarkable success, transforming operations and creating alternative pricing models. The initiatives created a simplified and more flexible operating environment and provided crucial insight and predictive pricing capabilities. Soothsayer’s ability to build data science solutions tailored to our needs and goals was impressive, and exploring and delivering value together was vital in achieving successful outcomes. The collaboration demonstrates Soothsayer’s commitment to excellence and ability to exceed client expectations.",
  },
  {
    role: "Head of Advanced Analytics",
    company: "Gesellschaft für Entstaubungsanlagen (GEA)",
    quote:
      "I have had the opportunity to partner with Soothsayer Analytics on designing and implementing a variety of Data Science, AI, and cloud computing projects over the past years. These projects include cloud architecture design and system implementation for delivering big data solutions as well as a plethora of ML based use cases ranging from sales and order intake forecasting, A/R late payment prediction, & customer segmentation. The Soothsayer team has always been able to deliver superior results on time and within budget and we have worked many times within dynamic timelines and evolving scopes. My favorite aspect of working with the team is that I have been able to rely on them to go above and beyond with each engagement to ensure that we have been highly satisfied with the results and they are certainly a trusted development and strategic partner for GEA. I highly recommend working with them.",
  },
  {
    role: "Automation Engineer",
    company: "Major Business Technology Provider",
    quote:
      "I've been to many similar training seminars in my time and this is the first time it felt like I was hearing from someone with tangible experience. Typically these presentations are done from the PowerPoint without any real passion or knowledge but this was not the case yesterday. Dr. Murthy speaks from years of experience and with passion that helps fuel these AI/ML initiatives for companies that come to this seminar.",
  },
  {
    role: "Chief Research Information Officer",
    company: "Nationwide Children’s Hospital",
    quote:
      "Visionary, transformational yet practical; Dr. Murthy is the best teacher of deep learning I have encountered. Worth every minute of my time. He and Soothsayer Analytics inspired the data science team at Nationwide Children's Hospital to transform from good to great!",
  },
  {
    role: "Innovation Consultant",
    company: "Major Insurance Co.",
    quote:
      "Dr. Murthy's depth of knowledge, clarity of thought and ideas, and how relatable his examples were. His ability to convey information to the audience was outstanding; never arrogant - which can happen with data scientists at times. He was honest, humble, and insightful.",
  },
  {
    role: "Founder & Chief Strategist",
    company: "Prodigii",
    quote:
      "Everyone is saying that artificial intelligence (AI) and advanced analytics are the next frontiers in modern business. The Artificial Intelligence & Deep Learning Leadership Seminar provided set aside all the hype surrounding AI. The program began by summarizing the basics, in an easy to follow, understandable way and then quickly accelerated to an interactive discussion of how AI can be applied to solve business problems identified by the attendees. This seminar was one of the most interesting, productive, and informative that I have invested in for quite some time. Very worthwhile. Highly recommended. You won’t be disappointed.",
  },
  {
    role: "Sr. Business Intelligence Manager",
    company: "Ingram Content Group",
    quote:
      "An amazing program that Dr. Murthy and the entire Soothsayer INSOFE team have developed. Truly groundbreaking in revolutionizing the way organizations approach traditional Data Science problems by leveraging the deep learning principles presented by this team.",
  },
  {
    role: "CIO",
    company: "Fortune 1000 Insurance Co.",
    quote:
      "I would highly recommend this session based on my experience at the last session that was conducted in Cleveland. A very informative and actionable day spent on deep learning technology.",
  },
  {
    role: "Senior Analytics Leader",
    company: "Express",
    quote:
      "I’ve attended training that they’ve put on in the past and it’s really top-notch stuff. You walk away with both a conceptual and mathematical understanding of data science techniques, as well as code examples for how to apply them in your work. Highly recommended.",
  },
  {
    role: "Chief Data & Analytics Officer",
    company: "Fortune 1000 Co.",
    quote:
      "A worthwhile (productive, informational, and thought-provoking) working session for me a few months ago. I would recommend it to other leaders in BI and data science functions, as well as in IT, strategy, marketing, sales, finance, and operations.",
  },
  {
    role: "President",
    company: "Advanced RPO",
    quote:
      "If you are a business leader interested in better understanding AI and Deep Learning, I would recommend attending this session. After attending a session in Columbus, I now have a much clearer understanding of its value to our business and have developed a road map to guide the business.",
  },
  {
    role: "CIO",
    company: "Fortune 1000 Manufacturer",
    quote:
      "The session was my gateway into understanding more about the advancement of analytics and its relevance to our industry. The session was enlightening and brought plenty of practical examples to solidify the concepts being presented. Dr. Murthy did a great job of orienting the subject to the industries represented in the room. In addition, he was passionate about the subject. The session attracted industry leaders at varying levels of implementation maturity which further enriched the conversation.",
  },
  {
    role: "Vice President",
    company: "Fortune 1000 Automotive Parts Manufacturer",
    quote:
      "Spent a fascinating day at an AI training class with Soothsayer Analytics. Professor Murthy Kolluru took us into a deep dive on how algorithms work and the immense power of these calculations. AI will change the world and how we interact with it. If you are not exploring AI, you should start now. At our company, we have been piloting robotic process automation, assisted decision making, and machine learning. Getting a deeper look into how the new technologies actually work and how they are able to achieve the results that they do is more tangible now and will allow me to be more confident in leading projects to roll out these capabilities.",
  },
  {
    role: "R&D Director",
    company: "Fortune 1000 Manufacturer",
    quote:
      "Soothsayer’s executive overview of the current state of deep learning, what it is, how it works, what can be done with it and where is it headed is excellent. I highly recommend this for anyone who is interested in Artificial Intelligence and understanding the implications for their business.",
  },
  {
    role: "VP, Marketing",
    company: "Safelite AutoGlass",
    quote:
      "I had the good fortune to work with Chris and his team at Soothsayer while I was at Safelite. They helped us to address two very high-profile problems, part selection, and fraud detection. In both cases, they took the time to get an in-depth understanding of the business problem and then develop thoughtful, practical, AI/ML solutions that addressed the core issues. Given the opportunity, I would love to work with Chris and his team again!",
  },
  {
    role: "Sr. Architect, Innovation & Strategy",
    company: "Grange Insurance",
    quote:
      "Sometimes it’s the little things that make one partner stand out among the crowd. It’s been fun watching Soothsayer Analytics grow over the years. When I first met Christopher Dole, they were just a small startup among many in the data analytics and artificial intelligence space; now they are over 100+ people. But something drew me to them: possibly it was the sizable group of Ph.D. pioneers they’d assembled that crafted actual, and not just theoretical, solutions. Perhaps it was the customization of each of those solutions, and the willingness to adjust and be flexible, as my innovation roles have often demanded. But I think mostly it was the way they build relationships. I’ve never felt pressured to buy NOW, and it feels like they trust me. I really appreciate that; trust is so important in a partner relationship.",
  },
  {
    role: "Head of Data Science",
    company: "Abercrombie & Fitch",
    quote:
      "From day one, Soothsayer’s intellectual ability was obvious, but we have been most impressed with their uncanny ability to provide context to problems. Our client engagement has been a very positive experience in which Soothsayer has met and/or exceeded our expectations. We have subsequently started working with them on a few Data Science projects, and this has also been a positive experience. I would recommend them to any company looking for a strong intellectual Data Science partner.",
  },
  {
    role: "Chief Data Scientist",
    company: "Dun & Bradstreet",
    quote:
      "Soothsayer has the rare capacity to bring together people from disparate backgrounds and to help them find the common ground that allows magic to happen. I have benefited greatly from their ability to stay on a difficult problem and to drive teams of experts to the problem and opportunity formulation that allows for great collaboration. He and his team are patient, extremely responsive, and impressively eclectic in their skills and their thirst for data science. It is my great good fortune to work with Chris and the fine folks at Soothsayer Analytics.",
  },
];
