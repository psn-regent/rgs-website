export type Pilot = {
  title: string;
  trial: string;
  review: string;
  priorities: string[];
  guide: string;
};
// Examples for discussion with campus leads, never customer results.
export const pilots: Record<string, Pilot> = {
  "business-process-outsourcing": {
    title: "One morning’s queue",
    trial:
      "Build a small batch of fictional applications, including a duplicate, an incomplete file and one urgent case. Let both teams work through the same checklist before comparing their handovers.",
    review:
      "Check whether both teams flagged the same cases and whether the person receiving the list could act without reopening every file.",
    priorities: [
      "Prepare a queue for a busy intake",
      "Agree UK handover times and escalation routes",
      "Review accuracy and repeat work",
    ],
    guide: "admissions-queues",
  },
  "student-management-systems": {
    title: "A late enrolment, end to end",
    trial:
      "Add a fictional learner after the teaching groups have closed. Trace each update from the student system into the class list and online classroom. Repeat the test with a corrected start date.",
    review:
      "A field map shows which system owns each value. A test log records when the learner appears in each destination, any failed updates and the route for correcting them.",
    priorities: [
      "Map where staff re-enter student data",
      "Connect the timetable and learning platform",
      "Catch failed transfers before teaching starts",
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
  "student-records": {
    title: "A register the course team can trust",
    trial:
      "Compare the module roster with the register for one teaching week. Include a late starter, an approved interruption and a student who moved groups halfway through the week.",
    review:
      "An exception list distinguishes a missing mark from a student who was never due to attend. Your registry lead can trace each proposed amendment to an authorised change and sign off the reconciled list.",
    priorities: [
      "Reconcile attendance and enrolments",
      "Check records before a reporting deadline",
      "Manage changes of group or study status",
    ],
    guide: "programme-transfer",
  },
  "managed-it": {
    title: "A support desk ready for induction",
    trial:
      "Walk through three first-day requests with the campus team. Try a locked account, a single laptop without Wi-Fi and an entire room offline. Mark where remote support ends and a local technician takes over.",
    review:
      "A routing guide shows who responds, what the first contact should record and when to escalate. Review repeat tickets after induction to identify an issue that deserves a wider fix.",
    priorities: [
      "Prepare first-line support for a busy period",
      "Agree a route for classroom incidents",
      "Review repeat connectivity and account issues",
    ],
    guide: "campus-incident",
  },
  "campus-support": {
    title: "A morning on the virtual switchboard",
    trial:
      "Rehearse calls for one campus before the first day of teaching. Include a timetable question, a caller asking for personal information and an urgent request when the usual contact is unavailable.",
    review:
      "Review the call guide, fallback contacts and sample callback log with your campus manager. Check whether every unresolved enquiry has a next action and whether the caller knows when to expect an update.",
    priorities: [
      "Cover busy periods on the switchboard",
      "Improve routing between campus departments",
      "Track outstanding callbacks through to resolution",
    ],
    guide: "campus-incident",
  },
  "web-development": {
    title: "One course page, from search to application",
    trial:
      "Start at the course page on a phone. Find an intake, compare locations, check fees and begin the correct application. Repeat using only a keyboard and try recovering from a form error.",
    review:
      "Review a working page layout alongside a list of content owners. Agree which information must appear before the first application link and how the team will update it next term.",
    priorities: [
      "Simplify the mobile application journey",
      "Improve course discovery and search visibility",
      "Review keyboard access and form errors",
    ],
    guide: "course-page",
  },
  "digital-marketing": {
    title: "A follow-up plan for one open day",
    trial:
      "Choose one course and trace the messages for an attendee, someone who could not attend and someone who applied before the event. Use test contacts to check timing, preferences and links.",
    review:
      "A message plan connects each audience to a next step. Compare bookings, attendance and application starts separately so the next campaign can address the point where people stopped.",
    priorities: [
      "Plan an intake or open-day campaign",
      "Improve enquiry follow-up in the CRM",
      "Connect campaign reporting to applications",
    ],
    guide: "open-day-follow-up",
  },
};
