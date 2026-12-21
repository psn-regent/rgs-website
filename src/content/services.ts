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
    title: "Student Management Systems & Integration",
    description:
      "Develop, integrate and support your student record system, applicant portals and reporting workflows with an education technology team.",
    summary:
      "Connect applications, enrolment and reporting so staff can follow a student’s journey in one place.",
    overview:
      "We configure the system your registry team already uses, build portals and link student data to finance, teaching and reporting tools. Start with a single troublesome handover or a wider change programme.",
    h1: "Student management systems & integration",
    intro:
      "A student changes programme once. How many times does someone have to type it in? We help your teams make one approved change flow through the systems that rely on it.",
    example: [
      "A transfer that reaches the timetable",
      "A programme transfer can leave a student registered on the right course but looking at last term’s classes. Together with registry, we trace the change through the student record, teaching groups and timetable. Then we test a transfer in both directions, including what happens if one update fails.",
    ],
    scope: [
      [
        "Student records and workflows",
        "Configure fields, approval rules and staff permissions for applications, registration, attendance, progression and assessment. Replace repeat data entry with checked forms and scheduled tasks.",
      ],
      [
        "Applicant, student and staff portals",
        "Build dashboards that show outstanding tasks and clear next steps. Give each user access to the actions their role allows, including staff review and agent submissions.",
      ],
      [
        "Connections between systems",
        "Map the identifiers shared by your student system, learning platform, finance software and sign-in service. Monitor scheduled transfers and make failed records visible to the team that can fix them.",
      ],
      [
        "Reporting and ongoing support",
        "Prepare data extracts, check totals against source records and investigate discrepancies before internal or statutory reporting deadlines. Test upgrades away from the live system and document release steps.",
      ],
    ],
    handover:
      "Bring one process diagram or a fictional example of a record that goes wrong. We’ll map which system owns each field, agree test cases with your registry lead and propose a small first release.",
    faq: [
      [
        "Do we need to replace our student system?",
        "We start with its existing configuration and integration options. Where a change needs the software supplier, we document that dependency and work with your nominated contact.",
      ],
      [
        "Can you support UK reporting cycles?",
        "Your team defines the return, reporting date and sign-off rules. We can prepare extracts, run agreed checks and return exceptions for review. Your institution approves and submits the figures.",
      ],
    ],
    related: "student-records",
  },
  {
    slug: "digital-learning",
    layout: "learning",
    image: "learning",
    name: "Digital learning platforms",
    title: "LMS & Virtual Learning Environment Support",
    description:
      "Get practical learning platform support for UK colleges and universities, from course setup and enrolment to assessments, gradebooks and staff training.",
    summary:
      "Give every learner access to the right modules, teaching materials and assessments from day one.",
    overview:
      "We manage the day-to-day work inside a learning management system (LMS), also called a virtual learning environment (VLE). That includes building course spaces, checking class lists and supporting tutors through assessment periods.",
    h1: "Learning platform support for colleges and universities",
    intro:
      "On the morning of the first lecture, a tutor should be able to teach. We prepare courses, check access and work through the details that get in the way of a smooth start.",
    example: [
      "The seminar that disappeared",
      "A late enrolment shows up in the student system but the student cannot see their seminar. We check when the change was sent, how the module code maps to the course and whether group permissions hide the activity. We test the fix from the learner’s view.",
    ],
    scope: [
      [
        "Courses ready for term",
        "Set up templates, organise weekly content, check links and make course navigation consistent. Roll modules forward while keeping previous submissions separate.",
      ],
      [
        "Class lists and permissions",
        "Process bulk enrolments, assign tutors and groups, and investigate differences between the student record and the learning platform. Check what each role can see.",
      ],
      [
        "Assessment and marks",
        "Configure assignments, quizzes, marking criteria and grade calculations to the academic team’s instructions. Rehearse submission, marking and publication using test accounts.",
      ],
      [
        "Support for teaching teams",
        "Investigate access problems, maintain approved learning tools, prepare activity reports and run practical refresher sessions. Document common fixes so tutors can reuse them.",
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
    ],
    related: "student-management-systems",
  },
  {
    slug: "admissions-support",
    layout: "admissions",
    image: "admissions",
    name: "Admissions support",
    title: "Outsourced Admissions Support for UK Colleges",
    description:
      "Extend your admissions team during busy intakes with application processing, document checks, applicant portal help and offer administration.",
    summary:
      "Keep applications moving through document checks, offer preparation and applicant queries.",
    overview:
      "Our team works inside your admissions process. We check applications against your instructions, follow up missing evidence and bring exceptions to the right decision-maker with the history attached.",
    h1: "Admissions support for UK education providers",
    intro:
      "For an applicant, waiting for an answer can feel longer than filling in the form. For your team, it might be one missing document among hundreds of files. We help both sides see the next step.",
    example: [
      "A deadline is close and the queue is growing",
      "Take an intake where applicants have uploaded evidence but some files are unreadable. We separate complete cases from those needing attention, send approved requests for replacements and flag deadline-sensitive cases. Your admissions lead can focus on the decisions that need judgement.",
    ],
    scope: [
      [
        "Application processing",
        "Check submissions for completeness, match supporting documents to your checklist and update statuses in the admissions system. Record the reason behind every referral.",
      ],
      [
        "Applicant support",
        "Help with sign-in, uploads and incomplete forms. Use your templates to explain what is missing, where to send it and how to check progress.",
      ],
      [
        "Offers and decisions",
        "Prepare conditional or unconditional offer communications following your team’s decision. Track outstanding conditions and route unusual evidence to authorised staff.",
      ],
      [
        "Daily oversight",
        "Summarise open cases, time in queue and exceptions awaiting a decision. Agree a handover that works across UK working hours, intake deadlines and campus closures.",
      ],
    ],
    handover:
      "Share estimated volumes by week, a blank application form and a sample checklist. We’ll define a pilot queue, the cases we must refer to you and the measures you’ll use to review quality.",
    faq: [
      [
        "Can we keep admissions decisions in-house?",
        "Yes. You set the policy and retain decision authority. We can limit our work to document checks, applicant follow-up and preparation for review.",
      ],
      [
        "How would remote access work?",
        "Before live processing, we agree which records and actions staff need, who approves access and how concerns are escalated. Your team reviews data handling arrangements and grants access through approved systems.",
      ],
    ],
    related: "student-records",
  },
  {
    slug: "student-records",
    layout: "records",
    image: "records",
    name: "Student records & registry",
    title: "Student Records & Registry Support",
    description:
      "Support registration, programme changes, module records and reporting with a remote registry team working to your institution’s rules.",
    summary:
      "Keep enrolment, attendance and progression records accurate as students move through their course.",
    overview:
      "We support registry teams with registration, changes of status and data checks ahead of reporting deadlines. Each update follows your approval process and includes a record of what changed.",
    h1: "Student records and registry support",
    intro:
      "A student takes a break from study. Their attendance, module access and next registration date all need to reflect that decision. We help registry teams keep those details together.",
    example: [
      "A return from a break in study",
      "A returning student may belong to a different cohort with a revised module list. We check the approved return date, compare the new programme structure against the record and refer uncertain module choices to the academic team before updating enrolments.",
    ],
    scope: [
      [
        "Registration and re-registration",
        "Check required details, identify missing fields and process approved registration changes. Bring unresolved discrepancies back to the team responsible for the source information.",
      ],
      [
        "Changes during study",
        "Record programme transfers, deferrals, withdrawals and module changes. Match updates to the effective date and check the impact on attendance lists.",
      ],
      [
        "Results and progression",
        "Enter authorised results, prepare records for progression checks and flag inconsistencies for review. Academic judgements stay with your institution.",
      ],
      [
        "Reporting preparation",
        "Prepare permitted extracts, compare totals and track corrections. Help registry teams investigate why a record appears in one report and is missing from another.",
      ],
    ],
    handover:
      "Select one recurring task and describe the evidence needed to authorise a change. We’ll agree a checking process and an exception report with your registry lead.",
    faq: [
      [
        "Can you work around an assessment board?",
        "We can plan an agreed period for results entry and record checks around your board dates, with a named route for urgent corrections.",
      ],
      [
        "Can you work with our existing software?",
        "We review your system, role permissions and written procedures first. Where a task needs an internal approval, it remains in your queue until that approval is recorded.",
      ],
    ],
    related: "admissions-support",
  },
  {
    slug: "managed-it",
    layout: "it",
    image: "it",
    name: "Managed IT & infrastructure",
    title: "Remote IT Support & Infrastructure Services",
    description:
      "Extend your campus IT team with remote troubleshooting, user account support, network monitoring, server maintenance and planned upgrades.",
    summary:
      "Help staff and students get connected, and keep the systems they depend on running.",
    overview:
      "We take on agreed service desk work and more complex incidents, from account problems to network outages. We also support planned changes to servers, hosting and student platforms with your local IT team.",
    h1: "Remote IT support and infrastructure services",
    intro:
      "When a whole class cannot sign in, the difference between an account issue and a wider outage matters. We help your service desk spot the pattern and get the right team involved.",
    example: [
      "One incident, several classrooms",
      "Three tickets arrive about missing Wi-Fi. We compare locations, check the network status and record the affected rooms. If a physical repair is needed, your campus technician receives one incident history with the tests already completed.",
    ],
    scope: [
      [
        "Remote service desk",
        "Troubleshoot approved devices, applications, printers and connections. Take escalated cases from your first-line team and record both the resolution and follow-up work.",
      ],
      [
        "Identity and access",
        "Support account setup and removal, access changes, password resets and sign-in verification problems through your approved identity checks.",
      ],
      [
        "Networks, servers and hosting",
        "Monitor agreed network equipment and server health, check backup reports and storage, and coordinate hosting, domain record and certificate changes.",
      ],
      [
        "Planned maintenance",
        "Prepare patch and upgrade steps, agree a maintenance window and test critical functions afterwards. Coordinate with suppliers when an incident needs specialist help.",
      ],
    ],
    handover:
      "Start with a breakdown of ticket categories and the hours your local team covers. We’ll agree a support boundary, escalation contacts and the checks required before each type of change.",
    faq: [
      [
        "Do you replace our on-site support?",
        "We can work alongside campus technicians. Hardware repairs and physical access stay with local staff or suppliers, with remote investigation and coordination from us.",
      ],
      [
        "What response times can we expect?",
        "We agree hours, priority levels and escalation times with you before service starts. Teaching interruptions and routine requests can follow different paths.",
      ],
    ],
    related: "campus-support",
  },
  {
    slug: "campus-support",
    layout: "campus-support",
    image: "campus-support",
    name: "Campus & switchboard support",
    title: "Virtual Switchboard & Campus Administration",
    description:
      "Route student enquiries, log calls and coordinate follow-up across campus teams with remote switchboard and administrative support.",
    summary:
      "Give callers a clear answer or a direct route to the campus team that can help.",
    overview:
      "We operate your digital switchboard using agreed guidance, record outcomes and coordinate follow-up between admissions, finance, student support, facilities and other campus teams.",
    h1: "Virtual switchboard and campus administration",
    intro:
      "A caller should not need to understand your organisation chart to get help. We make the first conversation count by recording what they need and finding the right person to act.",
    example: [
      "An urgent call before an exam",
      "A student calls about a room change just before an assessment. We check the approved information, follow the urgent contact path if the answer is unclear and log the outcome. Repeated calls about the same room can highlight a notice that needs updating.",
    ],
    scope: [
      [
        "Incoming calls and messages",
        "Answer routine questions using current scripts, log requests in your system and check what can be shared before discussing an individual case.",
      ],
      [
        "Department handovers",
        "Route each enquiry with a short summary and a clear action. Follow agreed steps if a department is unavailable or the matter is urgent.",
      ],
      [
        "Administrative coordination",
        "Log facilities and procurement tasks, update shared records and track internal requests across departments.",
      ],
      [
        "Service reviews",
        "Summarise call reasons, unresolved cases and recurring questions. Feed gaps in scripts and public information back to your service owner.",
      ],
    ],
    handover:
      "Bring a sample call guide, office hours and a directory of department contacts. We’ll rehearse common calls and exceptions together before taking live enquiries.",
    faq: [
      [
        "Can we begin with one department?",
        "Yes. A single queue such as admissions can establish the scripts, handover process and cover needed before you extend the service.",
      ],
      [
        "What if a caller needs specialist advice?",
        "We document the question and refer it to your designated specialist. We only give information that you have approved for the switchboard.",
      ],
    ],
    related: "managed-it",
  },
  {
    slug: "web-development",
    layout: "web",
    image: "web",
    name: "Website design & development",
    title: "Education Website Design & Development",
    description:
      "Plan, design, build and maintain responsive education websites, campaign pages and course directories with clear routes to enquiry and application.",
    summary:
      "Turn a course search into a clear path from the first visit to a completed application.",
    overview:
      "We design and build websites around what visitors need to do. We plan the structure, create reusable page layouts, prepare search metadata and keep information current as programmes and intakes change.",
    h1: "Website design and development for education",
    intro:
      "Prospective students often land on a course page before they see your homepage. We help that page answer their first questions and make the next step easy to find.",
    example: [
      "One course, three different start dates",
      "A campaign, course page and application form can drift out of step. We trace the journey from search result to form, identify who owns the dates and design a repeatable way to update them before each intake.",
    ],
    scope: [
      [
        "Planning the journey",
        "Map the routes students, applicants and partners take. Organise navigation and agree what belongs on each course, campus and campaign page.",
      ],
      [
        "Design and build",
        "Create responsive layouts, accessible navigation and reusable content sections in your brand. Connect calls to action to the agreed enquiry or application route.",
      ],
      [
        "Search and launch",
        "Write clear page titles and descriptions, map old links to new destinations, and check forms and links on different devices before release.",
      ],
      [
        "Ongoing publishing",
        "Prepare new pages, fix broken layouts, update course information and publish signed-off campaigns. Review how visitors move through the site and suggest changes.",
      ],
    ],
    handover:
      "Choose one high-priority journey and share the public links. We’ll identify points of confusion, sketch a revised page structure and agree what to test with prospective students.",
    faq: [
      [
        "Can you work on our current website?",
        "We can review the platform and start with maintenance, content or individual landing pages where access and templates allow.",
      ],
      [
        "How do we keep control of content?",
        "We agree who writes, checks and publishes each type of page. Course facts and institutional statements go to your nominated owners for approval.",
      ],
    ],
    related: "digital-marketing",
  },
  {
    slug: "digital-marketing",
    layout: "marketing",
    image: "marketing",
    name: "Digital marketing & creative",
    title: "Education Marketing, CRM & Creative Services",
    description:
      "Plan student recruitment campaigns with creative design, email, social media, contact management and reporting across the applicant journey.",
    summary:
      "Connect creative work, campaigns and follow-up so each message fits the applicant’s next step.",
    overview:
      "We bring campaign design, contact management and reporting into one workflow. Your team sets the recruitment priorities and approves the message. We prepare the assets, organise audiences and track what happens next.",
    h1: "Digital marketing and creative services",
    intro:
      "Someone who has already applied needs a different email from someone still comparing courses. We help recruitment teams recognise the difference and plan the next conversation.",
    example: [
      "After an open day",
      "An attendee wants the course guide. Another visitor has already started an application. We organise the approved contact list, prepare the two follow-ups and check where each link lands. The report separates visits to the guide from progress towards applying.",
    ],
    scope: [
      [
        "Campaign operations",
        "Prepare email journeys, social schedules and landing page content. Check dates, links, audiences and approvals together before publication.",
      ],
      [
        "Contact management",
        "Organise contacts and audience groups in your customer relationship management (CRM) system. Apply your contact preferences and exclusion rules when building lists.",
      ],
      [
        "Creative and brand design",
        "Design digital and print-ready course guides, event materials, newsletters and social assets. Build templates that internal teams can use consistently.",
      ],
      [
        "Search and reporting",
        "Improve page structure and search descriptions. Review performance by channel and trace the steps between a campaign visit, an enquiry and an application where data allows.",
      ],
    ],
    handover:
      "Share one campaign brief, key dates and the action you want people to take. We’ll build a sample journey with the messages, sign-offs and reporting points it needs.",
    faq: [
      [
        "Can our team keep creative direction?",
        "Yes. We can work from existing guidelines and prepare options for review, with your team retaining final approval.",
      ],
      [
        "Can we start with design work alone?",
        "A single guide, event kit or set of templates can be scoped separately. We agree formats and handover files before design begins.",
      ],
    ],
    related: "web-development",
  },
  {
    slug: "business-process-outsourcing",
    layout: "bpo",
    image: "bpo",
    name: "Business process outsourcing (BPO)",
    title: "Business Process Outsourcing (BPO) for Education",
    description:
      "Outsource document checks, data entry, enquiry follow-up and reporting to a team in Kochi that works around UK college and university deadlines.",
    summary:
      "Hand over a recurring queue of checks, updates or follow-ups and keep decisions with your team.",
    overview:
      "We run an agreed part of your back office from Kochi. Start with an admissions inbox, a weekly records check or a follow-up list. Your team sets the rules and receives a handover showing completed work, exceptions and approaching deadlines.",
    h1: "Business process outsourcing for education",
    intro:
      "It’s Monday morning and the weekend’s applications are waiting. What if your first task was to review the few that need your judgement? Our team can check the files, update the queue and flag the decisions for you.",
    example: [
      "One inbox, two different deadlines",
      "Suppose a UK college needs to confirm places on Friday while next term’s enquiries are still coming in. We sort the inbox by intake, check the urgent files first and send agreed reminders. At the London handover, the admissions lead sees which files are ready and which need a decision before Friday.",
    ],
    scope: [
      [
        "Define the queue",
        "Choose a process with a clear start and finish. Agree which cases belong in the queue, who assigns them and what makes an item urgent.",
      ],
      [
        "Check and update",
        "Use your checklist to review documents, enter agreed fields and reconcile totals with the source. Record the action against the case so the next colleague can pick it up.",
      ],
      [
        "Follow up on gaps",
        "Send an approved message for missing information. Route conflicting evidence, sensitive enquiries and policy questions to your named lead.",
      ],
      [
        "Review the handover",
        "Track completed cases, the age of open items and the reasons work comes back. Review a sample together and adjust the checklist before widening the scope.",
      ],
    ],
    handover:
      "Bring a blank checklist, a typical weekly volume and the date of your next peak. We’ll map a handover around your working hours and identify the decisions only your team can make.",
    faq: [
      [
        "How does a Kochi team cover UK hours?",
        "We agree a daily overlap in UK local time, including what happens when the clocks change. A named contact on each side reviews urgent cases before the agreed cut-off.",
      ],
      [
        "Can we outsource just the intake peak?",
        "Yes. We can plan a time-limited queue with a start date, a daily review and a closing handover for any cases still waiting on a response.",
      ],
      [
        "What access would RGS need?",
        "We first walk through invented cases. Before any live work, we agree which fields and systems are necessary, who can use them, how issues are reported and when access ends. Your team reviews the proposed data handling arrangements.",
      ],
      [
        "How would we check quality?",
        "Select a sample and have both teams assess it independently. Compare the outcomes, resolve differences and agree what to measure, such as turnaround time and the share of files returned for correction.",
      ],
    ],
    related: "admissions-support",
  },
];
export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
export const menuServices = services.map(({ name, slug }) => ({ name, slug }));
