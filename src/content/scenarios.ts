export const journey = [
  {
    stage: "Discover",
    title: "Is this available near me?",
    note: "We cover your postcode. Choose a time for a visit.",
    behind:
      "A search advert promises a local service. Our campaign team checks that the landing page names the same area and takes people straight to the availability check.",
    service: "digital-marketing",
  },
  {
    stage: "Book",
    title: "Did the booking go through?",
    note: "Your visit is booked for Tuesday, 10 to 11 am.",
    behind:
      "A visitor chooses a slot on a phone. We carry the location into the booking form, check the time is still free and show a confirmation the customer can keep.",
    service: "web-development",
  },
  {
    stage: "Change",
    title: "Can I change the address?",
    note: "We’ve updated the visit address. Your billing details are unchanged.",
    behind:
      "The customer wants the engineer to visit a different address this time. We check which fields belong to the booking and which belong to the account, then confirm the change reaches the schedule.",
    service: "data-management",
  },
  {
    stage: "Follow up",
    title: "When will the engineer arrive?",
    note: "Your engineer is on the way. We’ll call if the time changes.",
    behind:
      "The colleague answering the call can see the revised address and the agreed time. They check the latest update with dispatch and take responsibility for the next call.",
    service: "customer-support",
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
