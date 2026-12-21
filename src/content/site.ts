export const site = {
  name: "Regent Global Services",
  origin: "https://www.rgsin.com",
  email: "hello@rgsin.com",
  phone: "+91 484 298 2150",
  office: ["Jyothirmaya Building", "Infopark Phase II", "Kochi, Kerala, India"],
};

export const home = {
  title: "Education Technology & Operations",
  description:
    "Regent Global Services supports colleges and universities with student systems, digital learning, admissions, records, IT and student recruitment.",
  slides: [
    {
      label: "Education technology & operations",
      h1: ["The engine", "behind better", "education."],
      description:
        "Regent Global Services helps colleges and universities run the systems and services students rely on every day.",
      action: "Explore our services",
      href: "#services",
      image: "lightbook",
    },
    {
      label: "Student admissions",
      h1: ["From the first", "enquiry to", "enrolment."],
      description:
        "Give applicants a clear next step. We help admissions teams check documents, follow up on missing details and prepare offers.",
      action: "Explore admissions",
      href: "/services/admissions-support",
      image: "admissions",
    },
    {
      label: "Digital learning",
      h1: ["Every course", "ready for", "day one."],
      description:
        "We connect enrolments, course materials and assessments so students can start learning as soon as they sign in.",
      action: "Explore digital learning",
      href: "/services/digital-learning",
      image: "learning",
    },
  ],
  servicesHeading: "Nine ways we can help.",
};

export const pages = {
  services: {
    title: "Services for Colleges & Universities",
    h1: "Our services",
    description:
      "Explore nine ways we support higher education teams, from student systems and admissions to IT, marketing and business process outsourcing.",
  },
  about: {
    title: "About RGS",
    h1: "The people behind the systems.",
    description:
      "Meet Regent Global Services, a team in Kochi bringing education technology and day-to-day student services together.",
  },
  team: {
    title: "Our Team & Leadership",
    h1: "Meet the team.",
    description:
      "Meet the people behind Regent Global Services in Kochi and see how our education, technology and creative teams work together.",
  },
  sustainability: {
    title: "Sustainability in Education Operations",
    h1: "Small changes, every intake.",
    description:
      "Explore how education teams can cut repeat printing, design lighter digital services and keep essential information accessible to students.",
  },
  "products/empsure": {
    title: "EmpSure HR & People Management Software",
    h1: "EmpSure",
    description:
      "Explore EmpSure, the people management platform from Regent Global Services for hiring, onboarding, attendance, leave and payroll.",
  },
  insights: {
    title: "Education Insights",
    h1: "Insights",
    description:
      "Practical guides for the people who run student systems, manage admissions and look after digital learning.",
  },
  careers: {
    title: "Careers at RGS",
    h1: "Work with us.",
    description:
      "Explore opportunities at Regent Global Services in Kochi across software development, education operations, IT and creative services.",
  },
  contact: {
    title: "Contact RGS",
    h1: "Let’s talk.",
    description:
      "Tell us where your team needs support. We can start with a single process, a platform issue or a busy intake.",
  },
  accessibility: {
    title: "Accessibility & Reading Preferences",
    h1: "Accessibility",
    description:
      "Adjust how you read and navigate this website, learn about our accessibility work and report a barrier.",
  },
  privacy: {
    title: "Website Privacy",
    h1: "Website privacy",
    description:
      "How this site uses local preferences and what happens when you contact Regent Global Services.",
  },
} as const;
export const number = (i: number) => String(i + 1).padStart(2, "0");
