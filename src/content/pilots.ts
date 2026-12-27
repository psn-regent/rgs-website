export type Pilot = {
  title: string;
  trial: string;
  review: string;
  challenge: string;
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
    challenge:
      "Have a second helpdesk colleague use the guide on a different course. If they can locate the missing enrolment without the developer, the guide is ready to share.",
    priorities: [
      "Plan an implementation or data migration",
      "Develop a portal, workflow or integration",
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
    challenge:
      "Use a test account from the original group. It should still reach its own activities and have no access to the new group’s private discussion.",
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
    challenge:
      "Change the deadline on one test file. Watch whether the urgent case reaches an authorised reviewer before the next set of routine reminders goes out.",
    priorities: [
      "Clear a backlog of document checks",
      "Improve requests for missing evidence",
      "Prepare decision files for campus approval",
      "Schedule and conduct interviews",
      "Schedule and invigilate assessments",
    ],
    guide: "admissions-queues",
  },

  "data-management": {
    title: "Two lists, one supplier",
    trial:
      "Use sample supplier exports from purchasing and finance. Include a branch office, a changed trading name and a duplicate with a different spelling.",
    review:
      "Compare the totals and the proposed matches. Check whether a colleague can explain every difference and reverse an incorrect match.",
    challenge:
      "Ask finance to trace a payment back to the original supplier entry. The record should retain the reference used on the day the invoice was paid.",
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
    challenge:
      "Introduce a second fault while the branch is offline. The local team should be able to identify a printer problem that still needs attention when connectivity returns.",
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
    challenge:
      "Move the promised callback across a shift change. Ask the incoming team to pick it up from the queue and tell you who will call and when.",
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
    challenge:
      "Take the phone offline at the last step. The buyer should be able to recover their entries and establish whether the request already reached sales.",
    priorities: [
      "Redesign a website",
      "Improve a booking or enquiry form",
      "Connect a website to business software",
      "Build a web app, portal or PWA",
      "Set up or migrate a CMS",
    ],
    guide: "campaign-handover",
  },
  "digital-marketing": {
    title: "An identity for a new product",
    trial:
      "Choose one product and one audience. Develop a logo direction, a colour palette and a headline, then try them on a LinkedIn post, an invitation and a mobile landing page.",
    review:
      "Review the three designs side by side. Check that the mark reads at a small size, that the invitation is clear and that the landing page delivers what the post promised.",
    challenge:
      "Remove the colour and reduce the logo to the size of a profile picture. Can someone still recognise the product?",
    priorities: [
      "Plan a product launch",
      "Create digital campaign assets",
      "Improve the quality of sales enquiries",
      "Design a logo or brand identity",
      "Manage social media, SEO or paid ads",
    ],
    guide: "campaign-handover",
  },
  "business-process-outsourcing": {
    title: "One morning’s order queue",
    trial:
      "Prepare a fictional set of orders, including a duplicate, a missing reference and a disputed date. Have both teams apply the same instructions independently.",
    review:
      "Compare exceptions. Check whether a manager can act on the handover without reopening every order.",
    challenge:
      "Add a late correction to an order already marked ready. Check who can pause dispatch, how the change is recorded and which version the warehouse receives.",
    priorities: [
      "Prepare for a busy period",
      "Agree UK handover times",
      "Review accuracy and repeat work",
    ],
    guide: "clean-records",
  },
};
