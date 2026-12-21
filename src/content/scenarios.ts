export const journey = [
  {
    stage: "The brief",
    label: "The client asks",
    title: "Start with a missed enquiry",
    note: "We’re paying for search ads. Why are people calling to chase a reply?",
    behind:
      "On our first call, we ask the sales team to walk us through one missed quote request. We agree on a simple goal. Every request should reach someone who can reply.",
    service: "customer-support",
  },
  {
    stage: "Trace",
    label: "What we find",
    title: "Follow a test request",
    note: "The customer sees a confirmation, but the sales team has no record of the request.",
    behind:
      "We follow the advert to the quote form and submit a test enquiry. The form sends it to an old inbox. The advertising report counts a lead, but nobody in sales gets an alert.",
    service: "digital-marketing",
  },
  {
    stage: "Fix",
    label: "What changes",
    title: "Give each request an owner",
    note: "A new request now goes straight to the sales queue with a name and a reply deadline.",
    behind:
      "We connect the form to the client’s sales system. Together we set a rule for assigning each request and agree who picks it up if the usual contact is away.",
    service: "web-development",
  },
  {
    stage: "Review",
    label: "The outcome",
    title: "Check that the customer gets a reply",
    note: "The team can see which requests still need a reply and who will follow up.",
    behind:
      "We try the same enquiry again with the usual contact away. A colleague receives it instead. At the first review, we compare submissions with replies and show the client how to spot a missed request.",
  },
];

export const situations = [
  {
    label: "Enquiries go quiet",
    action: "Follow the promise in the advert",
    intro:
      "Trace the journey from a search result to the first reply. Check that the service, location and price match at every step, then find out who receives the request.",
    recommendation: ["digital-marketing", "web-development"],
    check:
      "Would a customer know when to expect an answer after pressing submit?",
  },
  {
    label: "Records disagree",
    action: "Follow one change across systems",
    intro:
      "Pick an order with a new delivery date. Compare the time of the change with the warehouse schedule and the confirmation email. Identify which team can resolve any difference.",
    recommendation: ["data-management", "business-process-outsourcing"],
    check: "Which date should the dispatch team use on Monday morning?",
  },
  {
    label: "A branch is offline",
    action: "Find the first point of failure",
    intro:
      "Check whether the problem affects one employee, a whole branch or everyone using the same service. Give the people answering calls a time for the next update.",
    recommendation: ["managed-it", "customer-support"],
    check: "Who can confirm that the branch can serve customers again?",
  },
  {
    label: "The intake is growing",
    action: "Prepare for a larger intake",
    intro:
      "Applications arrive in bursts. Separate files waiting on evidence from those ready for a decision. Agree how each decision reaches the student record.",
    recommendation: ["admissions-support", "student-management-systems"],
    check: "Can two colleagues look at the same case and agree who acts next?",
  },
  {
    label: "Students can’t see a course",
    action: "Trace one enrolment",
    intro:
      "Use a test account to compare the student record with the online classroom. Check the teaching group, start date and release settings.",
    recommendation: ["digital-learning", "student-management-systems"],
    check: "Does the learner see no courses at all or just one missing module?",
  },
];

export const teams = [
  {
    label: "Engineering",
    action: "A booking changes overnight",
    intro:
      "Recreate a date change with a sample order. Check the website, dispatch schedule and customer notification all show the same time.",
    check:
      "Show how you found a fault that appeared when two systems exchanged data.",
  },
  {
    label: "Operations",
    action: "Two files, one decision",
    intro:
      "Review a sample supplier application against a checklist. The company name differs between documents. Explain which details you could verify and what needs a decision.",
    check:
      "Bring an example of explaining a complicated next step in plain English.",
  },
  {
    label: "IT support",
    action: "The meeting starts in ten minutes",
    intro:
      "A room loses its connection before a client presentation. Check the extent of the problem, help the presenter find a fallback and capture enough detail for the local team to investigate.",
    check:
      "Explain how you kept someone informed while working through a technical issue.",
  },
  {
    label: "Design & marketing",
    action: "A product launch on a small screen",
    intro:
      "Take a campaign from an advert to a demo booking. Work with sales to keep the time, venue and accessibility information consistent through the whole journey.",
    check:
      "Walk us through a piece of work you changed after watching someone use it.",
  },
  {
    label: "Education services",
    action: "An applicant is missing one document",
    intro:
      "Look at an admissions checklist and draft a message asking for the one piece of evidence still outstanding. Show how you would flag an unfamiliar qualification for review.",
    check:
      "Describe how you helped someone meet a deadline when the instructions were unclear.",
  },
];
