/**
 * Every shared destination on the site lives here. Pages of this site are paths;
 * only other sites (social profiles, augent.ai) are full addresses.
 * When a page moves, change its constant and every link follows.
 */
export const LINKS = {
  // Contact
  phone: "tel:844-44-76684",
  email: "mailto:info@soothsayeranalytics.com",

  // Top bar / Company
  about: "/about",
  contact: "/contact",
  // TODO: replace with the booking calendar link that accompanies the Services content document.
  // Every main button on the Services pages uses this; until the real link is set it opens the contact form.
  booking: "/contact",
  careers: "/careers",

  // Capabilities
  generativeAI: "/generative-ai",
  patternRecognition: "/pattern-recognition",
  predictiveAnalytics: "/predictive-analytics",
  optimization: "/optimization",
  unstructuredData: "/unstructured-data",
  textAnalyticsNLP: "/text-analytics-nlp",
  computerVision: "/computer-vision",
  iotBigData: "/iot-big-data",
  dataScienceConsulting: "/services",
  strategyBlueprint: "/services/ai-strategy-roadmap",
  researchDevelopment: "/services/applied-ai-research",
  corporateTraining: "/services/ai-enablement",
  aiDlCourse: "/services/ai-enablement",
  advancedCertificate: "/services/ai-enablement",
  blockchainWorkshop: "/services/ai-enablement",
  iotLeadership: "/services/ai-enablement",

  // Industries
  manufacturing: "/industries/manufacturing",
  supplyChainRetail: "/industries/retail",
  insurance: "/industries/insurance",
  utilities: "/industries/energy",
  healthcare: "/industries/healthcare",
  finance: "/industries/finance",

  // Solutions
  augent: "/solutions/augent",
  esgAnalytics: "/solutions/esg-analytics",
  genAIBusiness: "/gen-ai-for-business-transformation",
  multilingualVA: "/multilingual-virtual-assistant",

  // Resources
  media: "/media",
  videos: "/videos",
  blog: "/blog",
  caseStudies: "/case-studies",
  podcasts: "/podcasts",
  webinars: "/webinars",
  philanthropy: "/philanthropy",

  // Homepage CTAs
  services: "/services",
  bespokeAI: "/bespoke-ai",
  digitalCompetency: "/services/ai-enablement",
  responsibleAI: "/responsible-ai",
  augentExternal: "https://www.augent.ai/",
  idp: "https://www.augent.ai/intelligent-document-processing",

  // Case study cards
  caseStudy1: "/case-studies/ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer",
  caseStudy2: "/case-studies/ai-based-underwriting-model-forecasting-claim-expenses-for-a-leading-healthcare-insurance-provider",
  caseStudy3: "/case-studies/artificial-intelligence-ai-driven-multivariate-revenue-forecasting-for-a-very-large-fiber-composites-manufacturer",
  caseStudy4: "/case-studies/ship-from-store-optimization-for-a-leading-retailer",
  caseStudy5: "/case-studies/ai-powered-invoice-processing-for-a-large-manufacturing-group",
  caseStudy6: "/case-studies/increasing-efficiency-of-furnaces-and-quench-towers-for-a-fortune-500-chemical-manufacturer",

  // Legal
  privacy: "/privacy-policy",
  terms: "/terms-conditions",
  employeeReferral: "/employee-referral-program",

  // Social
  facebook: "https://www.facebook.com/SoothsayerAnalytics",
  instagram: "https://www.instagram.com/soothsayeranalytics",
  twitter: "https://twitter.com/RealDataScience",
  linkedin: "https://www.linkedin.com/company/soothsayer-analytics/",
  youtube: "https://www.youtube.com/@SoothsayerAnalytics",
} as const;

export type LinkKey = keyof typeof LINKS;
