export const socialProfiles = [
  {
    name: "LinkedIn",
    handle: "Regent Global Services",
    href: "https://www.linkedin.com/company/regent-global-services",
  },
  {
    name: "Instagram",
    handle: "@regentglobal",
    href: "https://www.instagram.com/regentglobal",
  },
  {
    name: "Facebook",
    handle: "RegentGlobalServices",
    href: "https://www.facebook.com/RegentGlobalServices",
  },
  {
    name: "X (Twitter)",
    handle: "@Regent_Global",
    href: "https://x.com/Regent_Global",
  },
] as const;

export const site = {
  name: "Regent Global Services",
  origin: "https://www.rgsin.com",
  email: "hello@rgsin.com",
  phone: "+91 484 298 2150",
  office: ["Jyothirmaya Building", "Infopark Phase II", "Kochi, Kerala, India"],
};

export const home = {
  title: "Technology, Digital Marketing & Business Operations",
  description:
    "Regent Global Services provides managed IT, web development, digital marketing, data and customer support across industries, plus specialist education services.",
  slides: [
    {
      label: "Technology, digital & operations",
      h1: ["The engine", "behind your", "business."],
      description:
        "Regent Global Services brings IT, web, marketing and operations together for organisations across industries, with specialist support for education.",
      action: "Explore our services",
      href: "#services",
      image: "globe",
    },
    {
      label: "Student admissions",
      h1: ["From the first", "enquiry to", "enrolment."],
      description:
        "Give applicants a clear next step. We help admissions teams check documents, follow up on missing details and prepare offers.",
      action: "Explore admissions",
      href: "/services/admissions-support",
      image: "lightbook",
    },
    {
      label: "Web design & app development",
      h1: ["From first", "click to", "daily use."],
      description:
        "From a public website to a staff portal, we design the screens and build the systems that connect customers with your team.",
      action: "Explore websites & apps",
      href: "/services/web-development",
      image: "web",
    },
  ],
  servicesHeading: "Nine ways we can help.",
  serviceStatement: {
    heading: "Your customers should only have to tell their story once.",
    body: "We connect your teams and systems so every conversation picks up",
    emphasis: "where it left off.",
  },
};

export const pages = {
  services: {
    introduction:
      "Start with a problem, such as an enquiry that goes unanswered. The service finder suggests where to look first. You can also browse all nine services by name.",
    title: "Technology, Digital & Business Support Services",
    h1: "Our services",
    description:
      "Explore our services for organisations in any sector, alongside specialist student management systems, learning platforms and admissions support.",
  },
  about: {
    title: "About RGS",
    h1: "The people behind the systems.",
    description:
      "Meet the people in Kochi who connect IT, web development, digital marketing and operations for clients across industries.",
  },
  team: {
    title: "Our Team & Leadership",
    h1: "Meet the team.",
    description:
      "Meet the people behind Regent Global Services, see how our teams work together and read CEO Manoj George’s vision for RGS and EmpSure.",
  },
  sustainability: {
    title: "Sustainability & Responsible Business",
    h1: "Everyday choices, lasting impact.",
    description:
      "Explore how RGS approaches environmental responsibility, accessible technology, workplace culture and partnerships in the community.",
  },
  "products/empsure": {
    title: "EmpSure HR & People Management Software",
    h1: "EmpSure",
    description:
      "Explore EmpSure, the people management platform from Regent Global Services for hiring, onboarding, attendance, leave and payroll.",
  },
  insights: {
    introduction: "Choose a guide and try its checks with a colleague.",
    title: "Technology, Business & Education Insights",
    h1: "Insights",
    description:
      "Practical guides to technology, customer service, business operations and the systems behind education.",
  },
  careers: {
    introduction:
      "Try a task from one of our teams, see how colleagues learn from each other and find out what to ask about a role before you apply.",
    title: "Careers at RGS",
    h1: "Work with us.",
    description:
      "Explore careers at Regent Global Services in Kochi, from software development and IT support to design, digital marketing and business operations.",
  },
  contact: {
    title: "Contact RGS",
    h1: "Let’s talk.",
    description:
      "Tell us where your team needs support. We can start with a single process, a platform issue or a busy season.",
  },
  accessibility: {
    introduction:
      "Reading preferences are available from the header on every page. You can combine larger text, extra spacing, high contrast and reduced motion.",
    title: "Accessibility & Reading Preferences",
    h1: "Accessibility",
    description:
      "Adjust how you read and navigate this website, learn about our accessibility work and report a barrier.",
  },
  privacy: {
    introduction:
      "If you’re planning to send an example, use fictional details. You can describe the problem without sharing customer records, passwords or personal documents.",
    title: "Website Privacy",
    h1: "Website privacy",
    description:
      "How this site uses local preferences and what happens when you contact Regent Global Services.",
  },
} as const;
export const number = (i: number) => String(i + 1).padStart(2, "0");
