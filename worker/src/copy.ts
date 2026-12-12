/** Visitor mail, in the wording the live site uses. The role is filled in; the live site left it blank. */

const SIGN_OFF = "Contact: +1-844-44-SOOTH\nwww.SoothsayerAnalytics.com";

export function caseStudyMail(name: string, title: string, attached: boolean) {
  const fileLine = attached
    ? "The case study PDF is attached to this email."
    : "Use the download button on the page where you requested this case study.";
  return {
    subject: "Your Case Study from Soothsayer Analytics",
    text: [
      `Hello ${name},`,
      "",
      `Thank you for your interest in our case study, "${title}". ${fileLine}`,
      "",
      "If you have any questions or would like to explore how these insights could apply to your business, feel free to contact gaurav@soothsayeranalytics.com",
      "",
      "Download PDF",
      "",
      "Best regards,",
      "The Soothsayer Analytics Team",
      SIGN_OFF,
    ].join("\n"),
  };
}

export function contactMail(name: string) {
  return {
    subject: "Acknowledgement from Soothsayer Analytics",
    text: [
      `Greetings ${name},`,
      "",
      "Thank you for the inquiry. Someone from Soothsayer Analytics will be in contact with you soon.",
      "",
      "Best Wishes from Soothsayer Analytics.",
      SIGN_OFF,
    ].join("\n"),
  };
}

export function careerMail(first: string, last: string, role: string) {
  return {
    subject: "Thank You for Your Application!",
    text: [
      `Greetings ${first} ${last},`,
      "",
      `Thank you for applying for the role of ${role}. If you are shortlisted, someone from Soothsayer Analytics will contact you soon.`,
      "",
      "Best Wishes from Soothsayer Analytics.",
      SIGN_OFF,
    ].join("\n"),
  };
}

export function teamLeadText(fields: [string, string][]) {
  return fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
}
