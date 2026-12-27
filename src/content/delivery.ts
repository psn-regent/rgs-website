import type { Service } from "./services";

// Examples are fictional. Both views of each review use the same population.
type Entry = [label: string, detail: string];
type View = [label: string, count: number, explanation: string, next: string];
export type Delivery = {
  title: string;
  lead: string;
  checks: [Entry, Entry, Entry];
  sample: {
    kind: "record" | "timeline" | "checklist";
    title: string;
    rows: [Entry, Entry, Entry];
    decision: string;
  };
  review: {
    title: string;
    population: string;
    total: number;
    views: [View, View];
  };
};

export const delivery: Record<Service["layout"], Delivery> = {
  platforms: {
    title: "Who can change a student record?",
    lead: "A correction to a leaving date can affect fees, attendance and access to teaching materials. We map the consequences with registry before anyone changes a live rule.",
    checks: [
      [
        "Authority",
        "Registry identifies the team that approves the change. We check that other roles can see only the fields they need.",
      ],
      [
        "Effective date",
        "We test a future withdrawal alongside a correction to last term. Each destination needs to apply the date agreed for its own process.",
      ],
      [
        "Recovery",
        "We rehearse a failed update and a repeat transfer. The receiving system should apply the correction once and retain the original history.",
      ],
    ],
    sample: {
      kind: "record",
      title: "Withdrawal date correction",
      rows: [
        ["Authoritative record", "Registry · approved end date 18 June"],
        [
          "Attendance",
          "Cancel future sessions and preserve attendance through 18 June.",
        ],
        [
          "Finance",
          "Send the amended date for a fee review. Leave the balance unchanged pending approval.",
        ],
      ],
      decision:
        "Registry checks the class list and the finance acknowledgement before closing the correction.",
    },
    review: {
      title: "Did the records actually arrive?",
      population: "approved enrolment changes",
      total: 80,
      views: [
        [
          "Sent",
          80,
          "The student system sent every change. Its export log alone would suggest that the job is complete.",
          "Match each outgoing reference with a receipt from the learning platform. Look for missing and repeated references, even when the totals agree.",
        ],
        [
          "Confirmed",
          76,
          "Four changes lack a matching acknowledgement in the learning platform. Those students could still be missing from a class.",
          "Compare the four identifiers with the destination roster before resending anything. A missing receipt can also mean the change arrived but the reply failed.",
        ],
      ],
    },
  },
  learning: {
    title: "A rehearsal for assessment day",
    lead: "A published assignment can still be impossible to submit. We walk through the assessment with the module lead using test accounts and the dates learners will see.",
    checks: [
      [
        "Before the deadline",
        "Check the time zone, accepted file types and submission instructions on a phone. Make the route to support visible from the activity.",
      ],
      [
        "An individual extension",
        "Give one test learner a later deadline. Compare their view with a classmate’s and confirm that the exception stays private.",
      ],
      [
        "After submission",
        "Check the receipt, marker access and feedback release separately. A learner should be able to tell which attempt the tutor will mark.",
      ],
    ],
    sample: {
      kind: "checklist",
      title: "Assignment release check",
      rows: [
        [
          "Learner view",
          "A replacement file receives a new receipt and the latest attempt is clear.",
        ],
        [
          "Tutor view",
          "The marker can open that file and save feedback privately.",
        ],
        [
          "Release check",
          "Both test learners see their own feedback only after the agreed release time.",
        ],
      ],
      decision:
        "The module lead reviews the test receipts and confirms the release settings before the assignment opens.",
    },
    review: {
      title: "Can every group start the task?",
      population: "teaching groups tested",
      total: 12,
      views: [
        [
          "Activity visible",
          12,
          "Every test learner sees the assignment in their course. That checks the publication setting.",
          "Submit a sample file from each group and check for a receipt. Learners need permission to upload as well as permission to view.",
        ],
        [
          "Submission complete",
          10,
          "Two groups can read the brief but cannot upload a file. Both use the same group restriction.",
          "Check the group rule with the tutor, repeat a submission for both groups and keep the receipts with the module checks.",
        ],
      ],
    },
  },
  admissions: {
    title: "A file ready for an admissions decision",
    lead: "When evidence is unusual, a reviewer needs to see what the applicant supplied, which rule applies and where professional judgement is needed. The institution retains the decision.",
    checks: [
      [
        "Use the right criteria",
        "Match the programme, entry route and intake to the approved checklist. Keep the version with the review so later changes are easy to trace.",
      ],
      [
        "Ask once for evidence",
        "Compare new uploads with earlier correspondence before requesting a document. Group outstanding items in one clear message with a deadline.",
      ],
      [
        "Separate checks from decisions",
        "Record the facts and the unresolved question. Refer unfamiliar qualifications and exceptions to the authorised admissions officer.",
      ],
    ],
    sample: {
      kind: "record",
      title: "Referral to admissions",
      rows: [
        ["Application route", "September intake · advanced entry"],
        [
          "Evidence received",
          "Final transcript and module descriptions. All pages are legible.",
        ],
        [
          "Decision needed",
          "The qualification is absent from the approved list. Can the academic lead assess equivalence?",
        ],
      ],
      decision:
        "Keep the application open for review. Tell the applicant that the documents arrived and when to expect an update.",
    },
    review: {
      title: "Where is the queue waiting?",
      population: "open applications at noon",
      total: 60,
      views: [
        [
          "Awaiting evidence",
          42,
          "These applicants have a specific request outstanding. A second reviewer cannot move those files forward yet.",
          "Check which evidence requests are due for follow-up today. Set aside recent uploads for review before contacting applicants again.",
        ],
        [
          "Ready for review",
          18,
          "These files are ready for an authorised decision. The oldest cases and approaching deadlines should be visible to the admissions lead.",
          "Agree time for the 18 decisions with the institution. Check outstanding evidence against response deadlines before sending any reminders.",
        ],
      ],
    },
  },
  records: {
    title: "A number your board can question",
    lead: "If two departments use different definitions of an active customer, even an accurate calculation can mislead. We document the definition beside the report so the next analyst can reproduce it.",
    checks: [
      [
        "Define the unit",
        "Agree whether a customer means a billing account, a branch or a parent company. Decide how to handle accounts that change ownership mid-month.",
      ],
      [
        "Fix the reporting window",
        "Record the cut-off, time zone and source extract. Agree whether a late correction changes the published period or appears in the next one.",
      ],
      [
        "Explain every adjustment",
        "Keep excluded rows and the reason for each exclusion. Reconcile the published total against the original extract with the report owner.",
      ],
    ],
    sample: {
      kind: "record",
      title: "Metric definition",
      rows: [
        ["Measure", "Active billing accounts · monthly"],
        [
          "Include",
          "One account per billing ID with at least one completed order in the period.",
        ],
        [
          "Exclude",
          "Test accounts, cancelled orders and repeat orders against an ID already counted.",
        ],
      ],
      decision:
        "The finance owner checks a sample against the order register and approves the definition for the next reporting cycle.",
    },
    review: {
      title: "Why did the total fall?",
      population: "rows in the order export",
      total: 250,
      views: [
        [
          "Eligible orders",
          235,
          "Ten cancellations and five test orders account for the first 15 exclusions. Every remaining row represents a completed order.",
          "Reconcile the 235 orders with the order register. Retain the exclusion list so a reviewer can account for all 250 source rows.",
        ],
        [
          "Active accounts",
          210,
          "A further 25 orders belong to billing IDs already counted. They still contribute to sales, but they do not add another customer.",
          "Show both totals with their definitions. The sales team can use order volume while finance can reproduce the account count.",
        ],
      ],
    },
  },
  it: {
    title: "A change window with a way back",
    lead: "A routine network update can interrupt a branch at its busiest hour. We work backwards from the time staff need to sign in and agree when to stop if a critical check fails.",
    checks: [
      [
        "Scope the impact",
        "Identify the sites, business tasks and suppliers involved. Confirm who can authorise the change and who can test locally.",
      ],
      [
        "Agree a stopping point",
        "Allow time to restore the previous configuration and repeat the checks. Name the person who can call for that decision during the window.",
      ],
      [
        "Confirm service",
        "Ask a local colleague to complete a normal task, such as printing a dispatch label. Record any remaining issues before sending the all-clear.",
      ],
    ],
    sample: {
      kind: "timeline",
      title: "Branch update · UK time",
      rows: [
        [
          "07:00",
          "Site lead confirms the desk is clear. The engineer records the working configuration.",
        ],
        [
          "07:20",
          "Sign-in succeeds, but a dispatch label will not print. Pause the next site.",
        ],
        [
          "07:30",
          "The agreed deadline arrives. Restore the previous settings and repeat the print test.",
        ],
      ],
      decision:
        "The site lead confirms dispatch is working. Keep the wider rollout on hold until the cause is understood.",
    },
    review: {
      title: "When is an incident over?",
      population: "branches affected",
      total: 15,
      views: [
        [
          "Back online",
          15,
          "Monitoring shows a connection at every branch. Central systems can reach each site again.",
          "Ask one colleague at each site to run the task interrupted by the outage and report the outcome to the incident lead.",
        ],
        [
          "Work confirmed",
          13,
          "Thirteen branches have completed a normal transaction. Two still need an on-site check before the incident lead can confirm recovery.",
          "Contact the remaining branches directly. Include the unconfirmed sites and the next update time in the service notice.",
        ],
      ],
    },
  },

  "campus-support": {
    title: "When the right person is unavailable",
    lead: "A switchboard earns trust when a transfer fails. We agree a second route with each department and give the caller a clear choice about what happens next.",
    checks: [
      [
        "Before a transfer",
        "Confirm the reason for the call and check which details the receiving team needs. Keep sensitive information out of general switchboard notes.",
      ],
      [
        "When the line is busy",
        "Offer an agreed callback window or an alternative contact. Check whether it is safe to leave a message on the number provided.",
      ],
      [
        "Before a promise expires",
        "Flag callbacks that have no owner. The shift lead can reassign a call or update the customer before the agreed time passes.",
      ],
    ],
    sample: {
      kind: "timeline",
      title: "Callback record · UK time",
      rows: [
        [
          "14:10",
          "A customer wants to change a service appointment. The scheduling line is busy.",
        ],
        [
          "14:14",
          "Customer chooses a return call by 16:00. No voicemail. The scheduling desk accepts the request.",
        ],
        [
          "15:35",
          "The scheduler reaches the caller and agrees a new slot. The customer requests confirmation by email.",
        ],
      ],
      decision:
        "The scheduler sends the confirmation and records the outcome. The next colleague can see why the case closed.",
    },
    review: {
      title: "Did we keep the promise to call back?",
      population: "callbacks due today",
      total: 40,
      views: [
        [
          "Attempted on time",
          38,
          "Two calls missed the agreed window. An attempt counts here even when the customer is unable to answer.",
          "Contact the two customers whose calls were late. Check staffing and transfer times during the missed windows before changing the callback promise.",
        ],
        [
          "Reached on time",
          31,
          "Seven of those 38 attempts went unanswered. They still need an agreed next step, even though the team placed the call on time.",
          "Review the two missed commitments with the shift lead. For the seven unanswered calls, follow the customer’s contact preferences before trying again.",
        ],
      ],
    },
  },
  web: {
    title: "What happens to the old website?",
    lead: "Customers arrive through search results, saved links and proposals sent months ago. We plan the move to a new site around those existing routes into your business.",
    checks: [
      [
        "Trace valuable links",
        "Compare the current site map with landing pages and links used in campaigns. Identify pages that still generate enquiries even if they are absent from the menu.",
      ],
      [
        "Choose a destination",
        "Map each old address to the closest useful replacement. When an offer has ended, agree how to explain that change and guide returning customers.",
      ],
      [
        "Test the complete journey",
        "Open the original link on a phone, navigate with a keyboard and send a test enquiry. Confirm the right team receives the product and campaign details.",
      ],
    ],
    sample: {
      kind: "checklist",
      title: "Migration sign-off",
      rows: [
        [
          "Saved link",
          "A link from an old brochure opens the replacement product page in one redirect.",
        ],
        [
          "Page content",
          "The model, specification and quote action are available at narrow screen widths.",
        ],
        [
          "Enquiry route",
          "Sales receives the correct model reference. The customer sees the expected response time.",
        ],
      ],
      decision:
        "Keep the original address in the launch checks and review broken links after the switch.",
    },
    review: {
      title: "Can returning visitors still find you?",
      population: "priority addresses from the previous site",
      total: 50,
      views: [
        [
          "Pages that open",
          49,
          "One address produces a missing-page error. The other 49 reach a working page.",
          "Repair the broken link, then compare the page title and product on each working route with the original destination.",
        ],
        [
          "Correct destination",
          45,
          "Four working links land on the homepage instead of the product the visitor selected. A basic error report would miss them.",
          "Correct the five routes, then revisit the original links and test the enquiry action on each destination.",
        ],
      ],
    },
  },
  marketing: {
    title: "One campaign across different markets",
    lead: "A campaign can keep a consistent identity while reflecting how buyers in each market make decisions. We agree what stays fixed and what local teams can adapt.",
    checks: [
      [
        "Protect the promise",
        "Start with the approved offer, audience and evidence behind each claim. Give writers and designers the same source material.",
      ],
      [
        "Adapt the artwork",
        "A translated headline may need two lines on a phone. We adjust the type, image crop and spacing in each layout, then check the language and local event times with your team.",
      ],
      [
        "Keep approvals clear",
        "Record the version, market and approver for each asset. If an offer changes, identify the live adverts, landing pages and follow-up emails affected.",
      ],
    ],
    sample: {
      kind: "checklist",
      title: "Creative approval sheet",
      rows: [
        [
          "Core offer",
          "A live demonstration for operations managers, with time for questions.",
        ],
        [
          "UK edition",
          "The printed invitation and social post show the same local start time. Both lead to the correct session on the booking page.",
        ],
        [
          "Sales follow-up",
          "The confirmation names the host. The sales team can distinguish first-time enquiries from existing conversations.",
        ],
      ],
      decision:
        "The market owner approves the complete journey before the media team schedules the campaign.",
    },
    review: {
      title: "Which enquiries are worth pursuing?",
      population: "enquiries from one campaign",
      total: 60,
      views: [
        [
          "Audience fit",
          36,
          "Sales confirms that 36 enquiries come from organisations the offer was designed for. The rest help identify where the targeting was too broad.",
          "Compare the channels bringing in suitable and unsuitable enquiries. Check whether the advert makes the intended buyer clear before widening its reach.",
        ],
        [
          "Meeting agreed",
          15,
          "Fifteen of those prospects have agreed to a conversation. The others may need different information or a later follow-up.",
          "Compare buyers’ reasons for declining a meeting with the promise in the advert before changing the media budget.",
        ],
      ],
    },
  },
  bpo: {
    title: "When a routine request needs approval",
    lead: "A clear agreement about decision rights lets a processing team work independently while your managers retain control of exceptions. We test those boundaries before taking on live work.",
    checks: [
      [
        "Define routine work",
        "Start with a list of permitted updates, the evidence required for each and the fields that must remain unchanged.",
      ],
      [
        "Make exceptions visible",
        "Agree which differences require a second check and which must go back to your team. Set a review time ahead of the operational deadline.",
      ],
      [
        "Keep the decision traceable",
        "Record the request, the authorising role and the change made. Use a sample of completed cases to check whether colleagues apply the same rule.",
      ],
    ],
    sample: {
      kind: "timeline",
      title: "Order exception · UK time",
      rows: [
        [
          "09:15",
          "An amended order increases the quantity after the price was agreed. Processing pauses.",
        ],
        [
          "09:25",
          "The team sends the original and revised quantities to the commercial lead for a pricing decision.",
        ],
        [
          "10:40",
          "The lead approves a revised quotation. The team records the approval and updates the order.",
        ],
      ],
      decision:
        "A second colleague matches the order to the approved quotation before it goes to dispatch.",
    },
    review: {
      title: "What did the queue clear first time?",
      population: "orders received",
      total: 120,
      views: [
        [
          "Completed",
          114,
          "Six orders still need approval. The completed count includes any order that needed a correction before release.",
          "Give the client lead the six open orders with the release deadlines and the precise approval each one needs.",
        ],
        [
          "Right first time",
          108,
          "Six completed orders required rework. Distinguishing those corrections from the six open approvals helps identify where staff need support.",
          "Refer the pending decisions to the client lead and review the corrected orders separately for a common instruction that needs clarification.",
        ],
      ],
    },
  },
};
