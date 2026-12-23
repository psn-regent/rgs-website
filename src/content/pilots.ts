export type Pilot = {
  title: string;
  trial: string;
  review: string;
  priorities: string[];
  guide: string;
};
// Examples for discussion with client teams, never customer results.
export const pilots: Record<string, Pilot> = {
  "student-management-systems": {
    title: "Rehearse enrolment before launch",
    trial:
      "Choose one course and run a trial with registry and teaching staff. Enrol a test student after the teaching groups have closed. Check the class list and online classroom, then ask the helpdesk to investigate a missing module.",
    review:
      "Can registry confirm the enrolment, the lecturer find the student and the helpdesk explain what went wrong? We record the test results, agree which issues must be fixed before launch and leave staff with a short troubleshooting guide.",
    priorities: [
      "Plan an implementation or data migration",
      "Develop a portal or approval workflow",
      "Connect student records to other systems",
      "Arrange ongoing helpdesk support",
    ],
    guide: "programme-transfer",
  },
  "digital-learning": {
    title: "One module before the term begins",
    trial:
      "Take a core module with two seminar groups. Run a learner through the first resource, a group activity and a test submission. Then switch the learner’s group and check what changes.",
    review:
      "The module lead can use a readiness list organised by student view, tutor view and release date. Each hidden resource or incorrect permission has a named owner and a retest step.",
    priorities: [
      "Prepare course spaces for a new term",
      "Resolve missing modules and group access",
      "Test assessment settings with a learner account",
    ],
    guide: "first-week-access",
  },
  "admissions-support": {
    title: "One queue before the September rush",
    trial:
      "Choose a single UK intake. Agree how to handle a complete file, an unreadable certificate and a qualification outside the checklist. Rehearse each route with fictional applications before assigning live work.",
    review:
      "Review a sample handover with your admissions lead. Separate time spent waiting for evidence from time spent waiting for review. Check for repeated requests and decisions sent to the wrong queue.",
    priorities: [
      "Clear a backlog of document checks",
      "Improve requests for missing evidence",
      "Prepare decision files for campus approval",
    ],
    guide: "admissions-queues",
  },

  "data-management": {
    title: "Two lists, one supplier",
    trial:
      "Use sample supplier exports from purchasing and finance. Include a branch office, a changed trading name and a duplicate with a different spelling.",
    review:
      "Compare the totals and the proposed matches. Check whether a colleague can explain every difference and reverse an incorrect match.",
    priorities: [
      "Clean duplicate records",
      "Reconcile reports across systems",
      "Prepare a recurring management report",
    ],
    guide: "clean-records",
  },
  "managed-it": {
    title: "A branch goes offline",
    trial:
      "Rehearse a connectivity fault using a single workstation and then a whole branch. Check the support desk can spot the change in scope.",
    review:
      "Review the timeline, what the local technician received and which normal business task confirmed recovery.",
    priorities: [
      "Improve front-line IT support",
      "Coordinate incidents across locations",
      "Plan account and device changes",
    ],
    guide: "service-interruption",
  },
  "customer-support": {
    title: "A callback before closing time",
    trial:
      "Try a routine enquiry, a transfer to a busy line and an urgent delivery change. Give the call notes to a colleague who missed the original conversation.",
    review:
      "Can they call back with the right information before the promised time? Check what they still have to ask the customer to repeat.",
    priorities: [
      "Manage calls during peak hours",
      "Improve transfers and callbacks",
      "Reduce repeat enquiries",
    ],
    guide: "service-interruption",
  },
  "web-development": {
    title: "A quote request on a phone",
    trial:
      "Choose one product and build a short journey from search to a sample quote request. Try it on a phone and with a keyboard, including a missing field.",
    review:
      "Review the confirmation and the sales inbox together. Check the product, location and reply details reach the correct person.",
    priorities: [
      "Redesign a website",
      "Improve a booking or enquiry form",
      "Connect a website to business software",
    ],
    guide: "campaign-handover",
  },
  "digital-marketing": {
    title: "One launch, three replies",
    trial:
      "Draft an invitation and a landing page for a product demonstration. Prepare different follow-ups for people who attended, missed the session or already booked a call.",
    review:
      "Check whether the promise in the invitation survives the entire journey. Agree how the sales team will report the quality of enquiries.",
    priorities: [
      "Plan a product launch",
      "Create digital campaign assets",
      "Improve the quality of sales enquiries",
    ],
    guide: "campaign-handover",
  },
  "business-process-outsourcing": {
    title: "One morning’s order queue",
    trial:
      "Prepare a fictional set of orders, including a duplicate, a missing reference and a disputed date. Have both teams apply the same instructions independently.",
    review:
      "Compare exceptions. Check whether a manager can act on the handover without reopening every order.",
    priorities: [
      "Prepare for a busy period",
      "Agree UK handover times",
      "Review accuracy and repeat work",
    ],
    guide: "clean-records",
  },
};
