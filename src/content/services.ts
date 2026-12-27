// Ordered as on the homepage. Keep each slug stable, or add a permanent redirect.
export type Service = {
  slug: string;
  image: string;
  layout:
    | "platforms"
    | "learning"
    | "admissions"
    | "records"
    | "it"
    | "campus-support"
    | "web"
    | "bpo"
    | "marketing";
  name: string;
  title: string;
  description: string;
  summary: string;
  overview: string;
  h1: string;
  intro: string;
  example: [string, string];
  nextCheck: string;
  highlights?: string[];
  scope: [string, string][];
  handover: string;
  faq: [string, string][];
  related: string;
};

export const services: Service[] = [
  {
    slug: "student-management-systems",
    layout: "platforms",
    image: "platforms",
    name: "Student management systems",
    title: "Student Management Systems & SIS Support",
    description:
      "Student management system (SMS) and student information system (SIS) development, implementation and helpdesk support, including SITS:Vision and e:Vision.",
    summary:
      "Set up your student system, develop online services and give staff and students a helpdesk they can turn to.",
    overview:
      "We implement and extend student information systems for colleges and universities. Our developers build application forms, portals and integrations. Our helpdesk handles day-to-day queries and works directly with developers to resolve recurring issues.",
    h1: "Student management systems",
    intro:
      "We implement student information systems (SIS) for colleges and universities. Our developers build portals and workflows, and our helpdesk supports staff and students from application to assessment.",
    nextCheck:
      "Try the same form with an applicant who does need that field. The form should still ask them for the evidence, and a second click on Submit should never create a second application.",
    example: [
      "An application that won’t submit",
      "An applicant selects Submit and lands back on the same form. Our helpdesk checks whether the application arrived before asking them to try again. A developer repeats the steps with a test account and finds a required field hidden from this type of applicant. We correct the rule, then check that the applicant gets a receipt and admissions staff can open the application.",
    ],
    scope: [
      [
        "Implementation and migration",
        "We map your courses, modules and student records to the new system, configure permissions and rehearse the migration. Registry staff check sample records and totals before they approve the move.",
      ],
      [
        "Portal and workflow development",
        "We build online applications, enrolment forms and assessment workflows. We test each step as an applicant, a student and a member of staff to check who can see, edit and approve a record.",
      ],
      [
        "Integration with campus systems",
        "We connect student records to timetabling, finance, sign-in and learning platforms. When a transfer fails, staff can identify the affected record and retry it without resending the whole class list.",
      ],
      [
        "Reporting and ongoing support",
        "We build Power BI dashboards for management teams and check reports against the source records. If a student is missing from a report, our helpdesk can trace the discrepancy back to the enrolment or course rule that excluded them.",
      ],
    ],
    handover:
      "Tell us which student system you use, what you want to change and the next deadline in your academic calendar. A blank form or a fictional support ticket is enough for us to explore the work with your team.",
    faq: [
      [
        "Can you work with a system other than SITS:Vision?",
        "Yes. We start with your student management system (SMS), the changes its supplier allows and the skills you already have in-house. We agree which work RGS can take on and where you’ll need the supplier’s involvement.",
      ],
      [
        "How would your helpdesk work with ours?",
        "We agree which requests your team will handle and which to pass to us by email or ticket. For a recurring issue, we document how to reproduce it, involve a developer where needed and give your team a tested resolution to use next time.",
      ],
      [
        "What happens before a new system goes live?",
        "We rehearse the move with test records and ask staff to try everyday tasks and exceptions. We document the configuration, train the people who will support it and agree with your team which checks must pass before launch.",
      ],
      [
        "Can you support UK reporting cycles?",
        "Your team defines the return, reporting date and sign-off rules. We can prepare extracts, run agreed checks and return exceptions for review. Your institution approves and submits the figures.",
      ],
      [
        "How do you test a change to student records?",
        "We select a few fictional student histories, including a withdrawal and a return to study. Registry staff check both the current status and the history that must remain visible after the change.",
      ],
    ],
    related: "data-management",
  },
  {
    slug: "digital-learning",
    layout: "learning",
    image: "learning",
    name: "Learning management systems (LMS)",
    title: "Learning Management Systems | Moodle & Blackboard Support",
    description:
      "Moodle and Blackboard support for UK colleges and universities. Get help with course setup, enrolment, assessments, gradebooks and day-to-day LMS queries.",
    summary:
      "Give every learner access to the right modules, teaching materials and assessments from day one.",
    overview:
      "We help colleges and universities run their learning management system (LMS), also known as a virtual learning environment (VLE). Our work includes setting up courses in Moodle and Blackboard, checking class lists and supporting tutors through assessment periods.",
    h1: "Learning platform support for colleges and universities",
    intro:
      "On the morning of the first lecture, a tutor should be able to teach. We prepare courses in Moodle and Blackboard, check that students can get in and help teaching teams throughout the term.",
    nextCheck:
      "Ask the tutor to open the same seminar roster. If the learner can see the session but the tutor cannot see the learner, attendance and feedback may still go to the wrong group.",
    example: [
      "The seminar that disappeared",
      "A late enrolment shows up in the student system but the student cannot see their seminar. We check when the change was sent, how the module code maps to the course and whether group permissions hide the activity. We test the fix from the learner’s view.",
    ],
    scope: [
      [
        "Courses ready for term",
        "We build each module from the course template and check the weekly materials, dates and links. Students can find their first reading and seminar in the same place across modules.",
      ],
      [
        "Class lists and permissions",
        "We check bulk enrolments against student records, assign tutors and confirm group access. If a student joins late, we make sure they can find materials from the weeks they missed.",
      ],
      [
        "Assessment and marks",
        "We set up assignments and quizzes using the module lead’s marking criteria. A test submission lets the tutor check that work reaches the right marker and carries the agreed weight in the final grade.",
      ],
      [
        "Support for teaching teams",
        "If tutors can open a recording that students can’t, we test the link with a student account and correct the permissions. We use cases like this in short refresher sessions for staff.",
      ],
      [
        "Feedback and resubmissions",
        "We check that students can see their own feedback when marks are released. For a resubmission, we test who can upload a new attempt and whether the marker can still open the original.",
      ],
      [
        "Review before the next intake",
        "We review activity reports and recurring helpdesk questions with the course team. If several groups struggled to find an assignment brief, we give it a clearer place in the next course template.",
      ],
    ],
    handover:
      "Choose one module and share its structure, teaching dates and assessment rules without student data. We’ll prepare a sample course and walk it through with a tutor before scaling up.",
    faq: [
      [
        "Can you help for a single term start?",
        "Yes. We can scope a defined period around course rollover, enrolment or assessments and agree who handles unresolved issues afterwards.",
      ],
      [
        "Who controls academic decisions?",
        "Your academic team sets assessment rules, confirms marks and authorises publication. We configure the tools and test that they reflect those instructions.",
      ],
      [
        "Can you investigate a missing module?",
        "We compare the student’s enrolment dates, the last update from the student system and the visibility settings on the course. The result tells us which team can restore access.",
      ],
      [
        "How do you protect work from a previous term?",
        "We agree what tutors need to carry forward and test a rollover on a copy. We check that the new cohort sees the learning materials and that earlier submissions stay with the right group.",
      ],
      [
        "What can tutors check before an assessment opens?",
        "We can rehearse the submission from a learner’s view, then check how a marker receives it. We include an agreed extension so the team can see which deadline each learner gets.",
      ],
    ],
    related: "student-management-systems",
  },
  {
    slug: "admissions-support",
    layout: "admissions",
    image: "admissions",
    name: "Admissions support",
    title: "Admissions Support, Interviews & Assessments",
    description:
      "Support for UK admissions teams, from identity and document verification to interviews, assessment invigilation, applicant queries and offer letters.",
    summary:
      "Take applicants from their first document check through interviews, assessments and offers, with a clear update at each step.",
    overview:
      "We review incoming applications, verify documents and identity, and help applicants resolve missing evidence. We release eligible files for interview, run interviews and invigilate assessments under your procedures. Your team makes the admissions decision.",
    highlights: [
      "Application review & verification",
      "Interviews & assessment invigilation",
      "Offers & intake reporting",
    ],
    h1: "Admissions support for UK education providers",
    intro:
      "An applicant has uploaded the last document. Who checks it, releases the file for interview and confirms the assessment date? We manage those steps with your team, from first review to offer.",
    nextCheck:
      "Check the queue again before sending reminders. An applicant who has already supplied a replacement should receive an acknowledgement, even if the team has yet to review it.",
    example: [
      "A deadline is close and the queue is growing",
      "Take an intake where applicants have uploaded evidence but some files are unreadable. We separate complete cases from those needing attention, send approved requests for replacements and flag deadline-sensitive cases. Your admissions lead can focus on the decisions that need judgement.",
    ],
    scope: [
      [
        "Initial review & verification",
        "We check each incoming application against the requirements for its course and intake. We verify supporting documents and identity using your procedures, record the checks and flag discrepancies for review.",
      ],
      [
        "Applicant support",
        "If a document is missing or a scan is unclear, we explain what the applicant needs to send, where to upload it and when it is due. We help with sign-in and incomplete forms, then check the new evidence before sending another reminder.",
      ],
      [
        "Release & interview",
        "Once the required checks are complete, we release the application for interview. We schedule the appointment, send joining instructions and conduct the interview using your agreed questions and criteria. We record the responses for your admissions team.",
      ],
      [
        "Admissions assessments",
        "We schedule the assessment, confirm the applicant’s session and share the instructions in advance. We invigilate the session under your rules, record attendance and refer any interruption or irregularity to the designated lead.",
      ],
      [
        "Decisions & offers",
        "Your institution makes the decision. We prepare conditional or unconditional offer correspondence using your templates, check the course and intake details, and track any outstanding conditions through to review.",
      ],
      [
        "Daily oversight",
        "We hand over open cases, time in each queue and upcoming deadlines. The next shift can see who needs a new interview slot, which assessments are complete and which decisions need attention before an intake closes.",
      ],
    ],
    handover:
      "Bring your intake dates, expected volumes and a blank checklist. We’ll map the checks that release a file to interview, agree how assessment sessions should run and confirm which decisions stay with your team.",
    faq: [
      [
        "Can we keep admissions decisions in-house?",
        "Yes. You set the policy and retain decision authority. We can handle individual stages or follow a file through to the preparation of your decision letter.",
      ],
      [
        "Who conducts the interviews and assessments?",
        "Our team can schedule and conduct admissions interviews, then schedule and invigilate assessments. You specify the criteria, permitted materials, recording requirements and who reviews exceptions.",
      ],
      [
        "Does every applicant follow the same sequence?",
        "You decide which programmes require an interview or assessment and in what order. We follow those rules and record the next step on each file.",
      ],
      [
        "What if an application is incomplete?",
        "We compare the evidence with your checklist and send one clear request for what’s missing. When the applicant replies, we update the existing case so a colleague can pick it up.",
      ],
      [
        "How do you handle an unusual qualification?",
        "We record the evidence provided and refer the entry requirement in question to your designated reviewer. Your admissions team makes the judgement.",
      ],
      [
        "How would remote access work?",
        "Before live processing, we agree which records and actions staff need, who approves access and how concerns are escalated. Your team grants access through approved systems.",
      ],
    ],
    related: "data-management",
  },
  {
    slug: "data-management",
    layout: "records",
    image: "records",
    name: "Data management & reporting",
    title: "Business Data Management & Reporting Services",
    description:
      "Get help cleaning records, reconciling spreadsheets and preparing management reports across teams, branches and business systems.",
    summary:
      "Keep customer and supplier records consistent and give managers reports they can trace back to source.",
    overview:
      "We compare the records your teams use, check for duplicates and prepare updates for approval. From a supplier list to a monthly sales report, we help you see which figures agree, where they differ and what needs a closer look.",
    h1: "Data management & reporting",
    intro:
      "Sales sees two customers. Finance sees one. Before a business review, someone has to explain the gap. We trace each figure back to the record that produced it and help your teams agree what to count.",
    nextCheck:
      "Run the next import with both trading names. If a duplicate reappears, the matching rule at the point of entry still needs attention.",
    example: [
      "One supplier, two trading names",
      "A purchasing team receives the same supplier’s new details from two branches. We compare identifiers, mark possible duplicates for review and check outstanding orders before an approved change. The next report shows a single supplier and preserves the order history.",
    ],
    scope: [
      [
        "Agree the source",
        "We agree with your teams which system to trust for each field. Sales may maintain the customer’s trading name, while finance holds the billing account number.",
      ],
      [
        "Check the records",
        "We flag missing account numbers, inconsistent dates and possible duplicates. Two branches can share a trading name, so we check their billing details before proposing a match.",
      ],
      [
        "Prepare updates",
        "We test approved changes on a small batch and check that each order still belongs to the right account. We list any rejected records and explain what needs fixing before the full update.",
      ],
      [
        "Reconcile the totals",
        "We compare order counts and values with the original records, branch by branch. A missing order at one branch and a duplicate at another can cancel each other out in the overall count.",
      ],
      [
        "Explain the numbers",
        "A rise in orders can come from existing customers buying more often. We show order volumes alongside active customer counts and trace changes back to the transactions behind them.",
      ],
      [
        "Prepare for the next reporting cycle",
        "We document the source files, cut-off dates and checks. A colleague then uses those instructions to run the report for a different month and flag any steps that need clarification.",
      ],
    ],
    handover:
      "Bring two blank report templates and one fictional row that would appear differently in each. We’ll map the fields and agree how to verify a correction.",
    faq: [
      [
        "Can we keep our existing software?",
        "We can start with an agreed export and document what each field means. Where your software supports it, we can also scope a repeatable import.",
      ],
      [
        "Do you merge duplicate entries automatically?",
        "We agree which matches are safe to process. If the evidence is incomplete, the two records stay separate until your nominated owner decides.",
      ],
      [
        "Why might two reports show different totals?",
        "A monthly sales report may count invoices issued while finance counts payments received. We agree the date, unit and exclusions, then trace a small sample back to source.",
      ],
      [
        "How can we test a report before it replaces ours?",
        "Run both versions for the same closed period. We list differences by cause and ask the report owner to approve the figures and definitions before the team switches.",
      ],
      [
        "What happens when a source file changes?",
        "We check the incoming columns and formats against the agreed structure. A changed field goes back for review before it can silently alter a published total.",
      ],
    ],
    related: "customer-support",
  },
  {
    slug: "managed-it",
    layout: "it",
    image: "it",
    name: "Managed IT & infrastructure",
    title: "Managed IT Support, Networks & Infrastructure",
    description:
      "Support people in the office, at branches and working remotely with IT helpdesk, device, account, network and infrastructure services.",
    summary:
      "Keep people connected with help for devices, accounts, networks and the systems your organisation runs on.",
    overview:
      "We help your staff get back to work when a device fails or a shared service goes offline. Your local team gets a clear record of the checks completed, the impact on users and the next step for each incident.",
    h1: "Managed IT & infrastructure",
    intro:
      "The first person to report a connection problem may be the only one affected, or the first of fifty. We help your team tell the difference and coordinate the response across locations.",
    nextCheck:
      "Compare the failed transactions with the orders that reached the central system. Give the branch a list of the ones to retry so customers avoid duplicate orders.",
    example: [
      "When a branch loses its connection",
      "A branch reports failed logins while other locations are working normally. We group the tickets, check the affected services and pass the local team a focused list of checks. Once access returns, someone at the branch confirms that a normal transaction goes through.",
    ],
    scope: [
      [
        "Helpdesk & triage",
        "Log requests, confirm who is affected and agree priority around business impact. Keep users informed through to resolution.",
      ],
      [
        "Devices & accounts",
        "Prepare account changes, troubleshoot everyday software and coordinate device setup for new starters, moves and departures.",
      ],
      [
        "Networks & shared services",
        "Check connectivity across sites and remote teams. Escalate faults to the right on-site colleague or supplier with a record of the investigation.",
      ],
      [
        "Maintenance & review",
        "Plan routine checks around operating hours. Review recurring issues and agree which fixes to test before a wider rollout.",
      ],
    ],
    handover:
      "Tell us which systems your people rely on, where they work and what happens when one of those systems is unavailable. Leave credentials and network details out of your enquiry.",
    faq: [
      [
        "Can you work alongside an internal IT team?",
        "Yes. We can handle the agreed first response while your own specialists manage infrastructure decisions, changes and escalations.",
      ],
      [
        "What if someone needs to be on site?",
        "Before support starts, we identify your local contacts and suppliers. We record what has already been checked and coordinate the next visit with them.",
      ],
      [
        "How do you decide what needs attention first?",
        "We agree priorities with you. A fault that stops a whole branch trading needs a different response from a printer issue with a working alternative. We also take time-critical work into account.",
      ],
      [
        "Who keeps colleagues informed during an outage?",
        "We agree who sends updates and when the next one is due. Each update covers the impact, any safe workaround and when people can expect to hear more.",
      ],
      [
        "How do you confirm a fix has worked?",
        "We ask someone affected to repeat the original task, such as opening a shared file from a branch office. We record the result and any follow-up work in the ticket.",
      ],
    ],
    related: "customer-support",
  },
  {
    slug: "customer-support",
    layout: "campus-support",
    image: "campus-support",
    name: "Customer & switchboard support",
    title: "Customer Service & Switchboard Support",
    description:
      "Give customers a clear next step with call handling, switchboard routing, enquiry management and follow-up support across business locations.",
    summary:
      "Answer calls, route enquiries and follow up so customers know what happens next.",
    overview:
      "We handle first contact using your approved information and tone of voice. Whether a caller is chasing a delivery or booking a visit, we can answer routine questions, organise a callback and keep a record for the next colleague.",
    h1: "Customer & switchboard support",
    intro:
      "A customer has already explained the problem once. When the right colleague calls back, they should know the question, what’s been tried and what the caller was promised.",
    nextCheck:
      "Check whether the revised time still works for the site visit. If the customer has to rearrange access, agree when dispatch will call them back before closing the case.",
    example: [
      "A rescheduled delivery",
      "A customer needs an order before a site visit. We check the latest approved delivery update, log the deadline and send the question to dispatch. If the delivery time changes, the colleague making the callback has the original request and the new information together.",
    ],
    scope: [
      [
        "Call answering & routing",
        "Agree greetings, opening hours and a directory for each location. Check where the call belongs before transferring it.",
      ],
      [
        "Routine enquiries",
        "Use current service information for pricing queries, availability and appointments. Flag gaps where the guidance leaves a question unanswered.",
      ],
      [
        "Callbacks & escalations",
        "Capture the reason for the call and the promised response time. Route sensitive requests through your agreed verification process.",
      ],
      [
        "Service reviews",
        "Look at missed callbacks, repeat contacts and common questions. Feed the findings back to the people who own the process or website.",
      ],
    ],
    handover:
      "Bring a typical call, a difficult one and a short list of teams that receive transfers. We’ll sketch how each conversation should end.",
    faq: [
      [
        "Can you cover just the busy periods?",
        "We can scope overflow calls around a campaign, holiday or change in opening hours. Agree the trigger and the return to your normal service in advance.",
      ],
      [
        "What happens when the answer is unclear?",
        "The colleague checks the approved guidance, records the unresolved point and refers it to the person you nominate. The caller gets a realistic time for the next update.",
      ],
      [
        "How do you prepare for calls about our services?",
        "We turn your common enquiries, opening hours and referral rules into a call guide. We rehearse a few difficult examples with your team before taking calls.",
      ],
      [
        "What if the person a caller needs is unavailable?",
        "We follow your callback procedure, check the best way to respond and record the reason for the call. We only offer a timescale your team has agreed to meet.",
      ],
      [
        "Can we learn from repeat enquiries?",
        "Yes. We can group calls by topic and look for patterns, such as customers ringing to clarify a delivery message. Your team can then update that message and compare subsequent calls.",
      ],
    ],
    related: "data-management",
  },
  {
    slug: "web-development",
    layout: "web",
    image: "web",
    name: "Web design & app development",
    title: "Website Design, Web Apps & PWA Development",
    description:
      "RGS designs websites, CMS platforms, employee portals and progressive web apps. Explore our work with WordPress, Strapi, React, Next.js and Node.js.",
    summary:
      "Build a website your editors can manage, a portal your team can work in or a web app people can install on their phones.",
    overview:
      "From a simple HTML and CSS website to a multi-role business application, we design the interface and build the software behind it. Our experience spans hundreds of websites and 20+ web apps and progressive web apps (PWAs) combined, including our own employee portal, EmpSure.",
    highlights: [
      "Website design & content management",
      "Web apps, portals & PWAs",
      "APIs, databases & integrations",
    ],
    h1: "Websites, portals & web apps",
    intro:
      "A website helps a customer book a service. A portal gives your team the tools to deliver it. We design both sides of that experience, from the first screen to the software that keeps each booking up to date.",
    nextCheck:
      "Try the same journey after switching models and using the browser’s Back button. The product shown to the buyer should match the one in the sales inbox.",
    example: [
      "A quote request that arrives with context",
      "A parts supplier receives enquiries with no model number. We add a quote action to the product page, carry the selected model into the form and route it to the relevant sales team. A confirmation tells the buyer when to expect a reply.",
    ],
    scope: [
      [
        "Research & structure",
        "Follow a booking from a search result to the team’s calendar. Map the information a customer needs and the decisions a colleague makes when they receive the request.",
      ],
      [
        "Design & accessibility",
        "Turn the key screens into a working prototype. Try it on a phone, navigate with a keyboard and correct an error. Carry the approved type, spacing, controls and feedback into a reusable interface library.",
      ],
      [
        "Development & integrations",
        "Build the interface, API and data model together. Connect the calendar, check who can change a booking and handle two people trying to reserve the last slot.",
      ],
      [
        "Launch & improvement",
        "Test permissions, redirects, analytics and recovery from a failed connection. After launch, check where visitors abandon a booking and whether staff have to re-enter any details.",
      ],
    ],
    handover:
      "Bring a page, a spreadsheet or a task your team repeats every day. Tell us who starts it and who needs the result. We’ll suggest a first prototype and identify the systems it needs to connect to.",
    faq: [
      [
        "Do we need a website, a portal or a PWA?",
        "For content and enquiries, start with a website. A portal makes sense when people sign in to review records, make decisions or return to work in progress. A progressive web app can add installation and features such as saving a draft when a connection drops.",
      ],
      [
        "Can our team maintain the content?",
        "Yes. We can use WordPress for a site your editors manage directly or Strapi when a website and an app need the same content. We agree what editors can change, what needs approval and which parts of the design stay consistent.",
      ],
      [
        "Can you work with our existing software?",
        "We start with one exchange, such as passing a booking to your scheduling system. We map the fields and permissions, then test a successful update, a duplicate and a failed request.",
      ],
      [
        "What happens to links when we move to a new site?",
        "We match existing addresses to their new destinations and test redirects, including links in campaigns and documents. We flag any pages that need a decision before launch.",
      ],
      [
        "How do you test the interface?",
        "We check the reading order, contrast and keyboard journey in the prototype. Before launch, we test complete tasks on agreed devices and assistive technologies, including mistakes and recovery.",
      ],
    ],
    related: "digital-marketing",
  },
  {
    slug: "digital-marketing",
    layout: "marketing",
    image: "marketing",
    name: "Digital marketing & creative",
    title: "Branding, Logo Design & Digital Marketing",
    description:
      "Brand strategy, logo and graphic design, social media management, SEO and paid campaigns on Google, Meta and LinkedIn from Regent Global Services.",
    summary:
      "Create a recognisable identity and put it to work through graphic design, social media management, search and paid advertising.",
    overview:
      "Our designers create logos, visual identities and artwork for print and digital channels. Our marketing team plans what to publish, manages social accounts and runs search and advertising campaigns. You can brief either team on its own or bring them together for a launch.",
    highlights: [
      "Brand identity, logos & graphic design",
      "SEO & social media management",
      "Google, Meta & LinkedIn ads",
    ],
    h1: "Branding, design & digital marketing",
    intro:
      "A customer might first see your logo on a small social post, then find your website through search. We shape the identity they recognise across both, create the artwork and manage the campaigns that bring them to you.",
    nextCheck:
      "Ask sales to record why they decline enquiries for a week. Compare those reasons with the advert people saw before deciding which message to change.",
    example: [
      "A better question for a launch review",
      "A sales team has plenty of enquiries for a new product, yet few suitable buyers. We compare the advert with the sales team’s first questions. Adding the intended use and service area to the landing page gives visitors a chance to decide whether the product fits.",
    ],
    scope: [
      [
        "Logo design & brand identity",
        "We explore what sets your organisation apart, develop logo concepts and test the preferred direction in full colour, in one colour and at small sizes. We document typography, spacing and colour choices so your team can use the identity consistently.",
      ],
      [
        "Graphic design & campaign artwork",
        "Turn one concept into layouts for web pages, social posts, adverts, presentations and print. We prepare the right crops and formats for each placement, with reusable templates for recurring content.",
      ],
      [
        "Search engine optimisation (SEO)",
        "Find the questions people ask before they buy. We map search intent to pages, improve headings, copy and internal links, and work with developers on indexing and page speed. We track the enquiries those visits lead to.",
      ],
      [
        "Social media management",
        "Build an editorial calendar around your audience. Our designers produce platform-specific graphics and our team writes captions, coordinates approvals, schedules posts and uses audience responses to plan the next round.",
      ],
      [
        "Google, Meta & LinkedIn ads",
        "We run Google Ads for people actively searching, develop image and video concepts for Meta, and reach relevant professional audiences on LinkedIn. We test different messages, manage budgets and compare the quality of enquiries by channel.",
      ],
      [
        "Email & performance reporting",
        "Connect landing pages and email follow-ups to the offer people saw. Compare clicks, enquiries, meetings and sales where data is available, then use feedback from your sales team to decide which creative work to develop next.",
      ],
    ],
    handover:
      "Bring an existing logo, a brief for a new identity or a campaign you want to improve. Tell us who needs to recognise the brand and what you want them to do next. We’ll agree the first creative direction and how to review it.",
    faq: [
      [
        "Can we commission just a logo or visual identity?",
        "Yes. We can start with a logo, refresh an existing mark or develop a wider identity. We agree the file formats, colour variants, usage guidance and templates you need at the outset.",
      ],
      [
        "Can you work within our existing brand guidelines?",
        "We use your approved colours, typography, tone and asset library. Where a new format needs a design decision, we show it in context for approval.",
      ],
      [
        "Can you design and manage our social posts?",
        "Yes. We can take a post from a content plan through copy, graphic design, approval and publishing, then review how the audience responded.",
      ],
      [
        "Who signs off advertising spend?",
        "You approve the channels, budget and creative before launch. We agree which changes need a fresh sign-off and how you want to review performance.",
      ],
      [
        "Can you work with our in-house team?",
        "Yes. For example, your marketing team might own the calendar while our designers prepare the creative assets, or your team might supply the artwork and brief us on media buying and SEO.",
      ],
    ],
    related: "web-development",
  },
  {
    slug: "business-process-outsourcing",
    layout: "bpo",
    image: "bpo",
    name: "Business process outsourcing (BPO)",
    title: "Business Process Outsourcing & Back-office Support",
    description:
      "Outsource routine document checks, order updates, data entry and follow-up work to a team in Kochi that works around your business hours.",
    summary:
      "Hand over recurring document checks, order updates and follow-ups while your team handles exceptions.",
    overview:
      "We take on a defined part of your back office. That could be a daily order queue, a supplier onboarding checklist or a batch of service requests. You set the rules and receive a handover of completed work, exceptions and deadlines.",
    h1: "Business process outsourcing",
    intro:
      "A new order arrives with a delivery date that differs from the purchase order. Who checks the paperwork, and who can agree a change? We handle the routine steps and flag the decisions that need your authority.",
    nextCheck:
      "Look back at the orders that missed collection. Separate late arrivals from orders that were ready but waiting for approval. Each delay calls for a different change.",
    example: [
      "One inbox, two deadlines",
      "A UK distributor needs to release orders before the afternoon collection. Our team in Kochi can sort incoming requests by dispatch time, check the documents and prepare routine updates. The UK lead receives the exceptions while there is still time to resolve them.",
    ],
    scope: [
      [
        "Define the work",
        "Agree which cases belong in the queue, where each item starts and ends, and how a colleague can recognise an urgent request.",
      ],
      [
        "Check and update",
        "Review documents against a checklist, enter agreed fields and reconcile totals with the source. Record each completed action.",
      ],
      [
        "Follow up on gaps",
        "Send approved requests for missing information. Refer conflicting instructions and policy decisions to the appropriate person.",
      ],
      [
        "Review the handover",
        "Compare turnaround times, outstanding items and the reasons work comes back. Review a sample together and update the instructions.",
      ],
    ],
    handover:
      "Bring a blank checklist, a typical weekly volume and the deadline for a busy day. We’ll map the work around your hours and identify where a decision needs to stay with you.",
    faq: [
      [
        "How do you cover UK working hours?",
        "We agree an overlap in UK local time, including clock changes, and a named contact for urgent decisions before each cut-off.",
      ],
      [
        "Can we trial one process?",
        "Yes. Start with fictional cases, agree the access needed and review a small batch together before committing to a wider scope.",
      ],
      [
        "Which decisions stay with our team?",
        "You set the approval limits. We document examples on either side of each limit and agree who can decide an exception before work begins.",
      ],
      [
        "How do you check the quality of completed work?",
        "We review a sample against the same checklist your team uses. If reviewers disagree, we look at the original instructions together and add a worked example for the next person.",
      ],
      [
        "How can we change the process later?",
        "We test the revised instructions against recent examples and agree an effective date. We also decide how to finish cases already in progress so they follow a consistent set of rules.",
      ],
    ],
    related: "data-management",
  },
];
export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
export const menuServices = services.map(({ name, slug }) => ({ name, slug }));
