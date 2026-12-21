export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  body: string;
};
export const articles: Article[] = [
  {
    slug: "first-week-access",
    title: "Why a registered student can still miss their first class",
    category: "Digital learning",
    image: "story-lecture",
    description:
      "Follow a single enrolment from the student record to the online classroom and find where access breaks down.",
    body: `A student signs in successfully. Their welcome email says they are enrolled. The course dashboard is empty. A password reset will take time and leave them with exactly the same problem.

## Start with what the student can see

Ask whether the whole course is missing or just one activity. If the student can open last year’s module but cannot see this year’s, look at the course link and teaching period. If only one seminar is missing, start with group membership.

## Trace one enrolment

Follow the module code, academic year and group from the student record into the learning platform. Check the effective date of the change against the last successful transfer. A registration entered just after a scheduled update can look like a failed transfer.

Look for a second account before manually enrolling anyone. A temporary applicant identity and a permanent student identity can leave the enrolment attached to an account the student no longer uses.

## Test the experience after the fix

Use an approved test account with a matching role and group. Check the dashboard, the first activity and the submission area. An administrator can often see hidden course material that a learner cannot.

Record where the link broke and who can repair it. Before the next intake, rehearse one late registration and one group change alongside a standard enrolment. Those two exceptions often reveal more than a list of successful imports.

## Write the reply before closing the ticket

Give the learner a direct route back. For example, “Sign in with your student account, open the autumn teaching block and choose Week 1. If the seminar is still missing, reply with the module title and the time you last checked.” This tells the student exactly what should have changed and gives the next colleague a useful starting point.

A closed ticket and a student joining a class are two different measures. At the end of the week, sample the cases that reopened and check where the original reply fell short.`,
  },
  {
    slug: "admissions-queues",
    title: "Three questions to ask before an admissions peak",
    category: "Admissions",
    image: "story-paperwork",
    description:
      "A practical way to separate cases your team can progress today from those waiting on evidence or a decision.",
    body: `A queue of two hundred applications tells you how much work is waiting. It tells you very little about what to do first. A short discussion before the next intake can make the morning handover much clearer.

## Who owns the next action?

Take ten sample applications. For each one, ask who can move it forward today. Is someone checking a document, is the applicant sending evidence or is an admissions officer making a decision? Give each state an owner and a review date.

## What does complete mean?

Ask two colleagues to review the same fictional file independently. If one passes it on and the other requests another document, compare the instructions they used. Add a worked example to the checklist and agree where exceptions go.

## What will the next shift see?

A useful note says which item was checked, what remains open and when the applicant was last contacted. It gives the next person enough context to continue without repeating a request.

At the end of the first busy week, review a few cases that moved backwards. If applicants keep uploading the wrong document, changing a single sentence on the upload page may save more time than drafting another reminder.

## Try a ten-minute handover

Start with three fictional applications for the same September intake. One has every document but needs an academic review. The second contains a blurred image of a certificate. The third has an offer deadline today and an unanswered question about the start date.

Ask each colleague to write down their first action. Compare the order they chose and the reasons behind it. If everyone chose the blurred image because it was easiest to resolve, ask how the applicant with the deadline would appear in tomorrow’s queue. Agree a visible flag and a time to check it.`,
  },
  {
    slug: "programme-transfer",
    title: "What changes when a student changes course?",
    category: "Student systems",
    image: "story-atrium",
    description:
      "Use a programme transfer to test the connections between registry, timetabling and digital learning.",
    body: `A transfer is a useful test of how well campus systems work together. The programme name might update immediately while a student continues to receive attendance reminders for a class they left.

## Agree the date that matters

An approval date and a transfer date can be different. Ask which date controls the timetable, module access and attendance. Write those choices down before looking at how each system handles the change.

## Test the old course too

Create a fictional transfer in a test environment. Check both lists. Does the new class show the student? Has the student left future sessions of the previous class? Can authorised staff still see earlier results?

## Plan for a partial update

One system might accept a change while another rejects the module code. Agree who will see that failure and how they will know when it has been corrected. Replaying the entire update may create a second record, so check the destination before retrying.

Finish by asking someone outside the project to follow the student’s timetable and open the next class. That final check connects a technically successful update to what the learner actually needs.

## Check the first week on the new course

After the next attendance run, compare the expected sessions with the messages the test learner received. A reminder for an old class can arrive long after the timetable looks correct. Check whether a scheduled mailing used a copy of the register taken before the transfer.

Keep that delayed message in the test plan. When the next academic year begins, run the same example with the new module codes and confirm that the course team knows where to report a mismatch.`,
  },
  {
    slug: "course-page",
    category: "Web design",
    title: "Can someone choose the right intake on a phone?",
    image: "story-mobile",
    description:
      "A short test for a course page, from the search result to the first screen of an application.",
    body: `Imagine you are comparing two part-time courses on the train home. One page says September. The prospectus says October. The application form offers a list of codes. Which one do you choose?

## Give the reader a specific goal

Ask a colleague who did not write the page to find the next part-time start at a particular campus. Give them the search phrase a prospective student might use and a phone. Watch the route they take before offering any directions.

Note the first place they pause. They might read a course overview carefully, then scroll straight past a small link marked “Additional information”. If the attendance pattern lives behind that link, move a plain explanation closer to the course title.

## Follow the selection into the form

Choose a campus and intake, then start the application. Compare the course name, location, mode and year on both screens. If the form requires a second choice, check whether the words and order match the page the applicant just left.

Try the same route with a keyboard. Can you tell which option has focus? Leave one required field blank and see whether the message explains how to fix it without losing the course selection.

## Close an intake in rehearsal

Use a test page and imagine the September places have filled. Change the status and check the result in search listings, paid landing pages and the application form. A student following an older link still needs a useful next step.

Finish with a small table for the course owner. Give each changing fact a source, an editor and a review date. That gives colleagues a practical way to keep the route accurate through the next recruitment cycle.`,
  },
  {
    slug: "campus-incident",
    category: "IT & campus support",
    title: "When three classroom calls describe one incident",
    image: "story-network",
    description:
      "Connect the switchboard and the service desk so tutors hear one clear update during a disruption.",
    body: `One tutor reports that the classroom display has stopped working. A second says a video will not load. A third cannot open the register. The first person to hear all three descriptions may be the colleague answering the phone.

## Capture the common details

Ask which room is affected, when the issue started and which part of the lesson is blocked. Record what the caller can still do. A working display showing an offline message points to a different first check from a display with no power.

Ask the service desk to compare reports by building and time. If the signs suggest a shared fault, link the calls to one incident while retaining the room-specific details. Leave room for a separate fault to emerge.

## Give the next update a time

A useful message might read, “We’re checking connectivity on the second floor. The ground-floor teaching rooms are available. We’ll update reception at 10.30.” Only include alternatives the campus team has confirmed.

Agree who will update the switchboard if the investigation continues past that time. A brief message explaining what is still under investigation helps the next caller decide whether to move rooms.

## Confirm recovery where teaching happens

When the connection returns, ask a tutor to open the register and start the material they needed. Check a second room before closing the shared incident. If a display is still blank, keep that request assigned to a technician.

Afterwards, compare the first report with the final diagnosis. Add any useful question to the call guide so a new colleague can recognise the same pattern next time.`,
  },
  {
    slug: "open-day-follow-up",
    category: "Student recruitment",
    title: "Three different emails after the same open day",
    image: "story-open-day",
    description:
      "Plan useful follow-up for visitors, people who missed the event and prospective students who have already applied.",
    body: `The day after a campus event, a recruitment team may have a booking list, an attendance sheet and a set of new applications. Sending everyone the same “Apply now” message can confuse the people who took that step yesterday.

## Start with what changed

Create three fictional contacts in a test campaign. One attended a course talk. One booked but missed the event. One attended and has since submitted an application. Check which information reaches the contact record and when it arrives.

Use the institution’s approved contact rules and preferences. If an attendance file is late, hold the message that assumes a visit. A booking on its own tells you very little about what happened on the day.

## Give each reader one next step

For the visitor, link to the course information promised during the talk. Check that it opens at the correct campus and study mode. For the person who missed the day, offer the next visit date or an online alternative without assuming why they were away.

For the applicant, check the admissions team’s confirmation message first. If it already explains the next step, suppress the generic recruitment reminder. Agree who answers replies about missing evidence or upcoming deadlines.

## Measure the action you asked for

Count a new booking against invitations to visit again. Check course guide visits against the people who received that guide. Keep completed applications separate from application starts and from people who applied before the event.

Read a sample of replies alongside the totals. A repeated question about evening teaching can be a reason to change the course page before the next open day.`,
  },
];
