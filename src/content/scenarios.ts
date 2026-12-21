export const journey = [
  {
    stage: "Apply",
    title: "Which document is missing?",
    note: "We’ve received your results. Please upload the certificate showing your award date.",
    behind:
      "An admissions colleague checks the file against the entry checklist and asks for the one piece of evidence still needed. The applicant can act on a single message.",
    service: "admissions-support",
  },
  {
    stage: "Enrol",
    title: "Has my place been confirmed?",
    note: "Your registration is complete. Your timetable is ready to view.",
    behind:
      "Registry confirms the start date and teaching group. We check the same student identifier reaches the timetable and learning platform before pointing the student to their first session.",
    service: "student-records",
  },
  {
    stage: "Learn",
    title: "Where do I join my seminar?",
    note: "Your Tuesday seminar is now in your course space. Open Week 1 to join.",
    behind:
      "A tutor can see the link while a new student cannot. We check group membership, release dates and the view from a learner account, then confirm the link works on a phone.",
    service: "digital-learning",
  },
  {
    stage: "Transfer",
    title: "Am I still on the old register?",
    note: "Your course change is complete. Your next class is with Group B.",
    behind:
      "We trace one approved change through the student record, timetable and attendance register. The old group stops issuing reminders while earlier attendance stays on record.",
    service: "student-management-systems",
  },
];

export const situations = [
  {
    label: "The intake is growing",
    action: "Prepare for a larger intake",
    intro:
      "Applications arrive in bursts. Before the first deadline, separate the files waiting for evidence from those ready for an academic decision. Agree where a caller can get an update without starting a second enquiry.",
    recommendation: ["admissions-support", "campus-support"],
    check: "Can two colleagues open the same case and agree who acts next?",
  },
  {
    label: "Records disagree",
    action: "Follow one change across systems",
    intro:
      "Pick a transfer with a future start date. Compare when the new course appears on the student record, the timetable and the next register. Name the person who can correct a mismatch in each system.",
    recommendation: ["student-management-systems", "student-records"],
    check:
      "Which date should determine where the student appears on Monday morning?",
  },
  {
    label: "Students can’t get online",
    action: "Find the first point of failure",
    intro:
      "Start with a test account. Can it sign in, open the course space and see the right group? Separate a network or account problem from a missing enrolment so the first support request reaches the right team.",
    recommendation: ["managed-it", "digital-learning"],
    check:
      "Does an affected learner see no courses at all or just one missing module?",
  },
  {
    label: "Enquiries go quiet",
    action: "Follow the promise in the advert",
    intro:
      "Trace a prospective student’s path from a course advert to the first reply. Match the campus, start date and study mode on each screen, then check who receives a request for a call.",
    recommendation: ["digital-marketing", "web-development"],
    check:
      "Could a prospective student explain what will happen after pressing submit?",
  },
  {
    label: "The backlog keeps growing",
    action: "Separate routine checks from decisions",
    intro:
      "Take one day’s incoming work and group it by the next action. Which items could a colleague finish with a checklist, and which need a decision from someone on campus?",
    recommendation: ["business-process-outsourcing", "admissions-support"],
    check: "Could your team pick up the exceptions from a single handover?",
  },
];

export const teams = [
  {
    label: "Engineering",
    action: "A timetable changes overnight",
    intro:
      "Recreate a course move with fictional records and trace the data between systems. Work with a registry colleague to test both the new class and the one the student left.",
    check:
      "Show how you found a fault that only appeared when two systems exchanged data.",
  },
  {
    label: "Education operations",
    action: "Two files, one decision",
    intro:
      "Review a sample application against a checklist. A qualification is listed under an unfamiliar name. Write a handover that explains what you could verify and what needs an admissions officer’s judgement.",
    check:
      "Bring an example of explaining a complicated next step in plain English.",
  },
  {
    label: "IT support",
    action: "The lecture starts in ten minutes",
    intro:
      "A room loses its connection before a hybrid class. Check the extent of the problem, help the tutor find a fallback and capture enough detail for the local team to investigate.",
    check:
      "Explain how you kept someone informed while working through a technical issue.",
  },
  {
    label: "Design & marketing",
    action: "An open day on a small screen",
    intro:
      "Take a campaign from an advert to a booking confirmation. Work with admissions to keep the time, venue and accessibility information consistent through the whole journey.",
    check:
      "Walk us through a piece of work you changed after watching someone use it.",
  },
];
