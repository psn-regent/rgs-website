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
    image: "learning",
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

Record where the link broke and who can repair it. Before the next intake, rehearse one late registration and one group change alongside a standard enrolment. Those two exceptions often reveal more than a list of successful imports.`,
  },
  {
    slug: "admissions-queues",
    title: "Three questions to ask before an admissions peak",
    category: "Admissions",
    image: "admissions",
    description:
      "A practical way to separate cases your team can progress today from those waiting on evidence or a decision.",
    body: `A queue of two hundred applications tells you how much work is waiting. It tells you very little about what to do first. A short discussion before the next intake can make the morning handover much clearer.

## Who owns the next action?

Take ten sample applications. For each one, ask who can move it forward today. Is someone checking a document, is the applicant sending evidence or is an admissions officer making a decision? Give each state an owner and a review date.

## What does complete mean?

Ask two colleagues to review the same fictional file independently. If one passes it on and the other requests another document, compare the instructions they used. Add a worked example to the checklist and agree where exceptions go.

## What will the next shift see?

A useful note says which item was checked, what remains open and when the applicant was last contacted. It gives the next person enough context to continue without repeating a request.

At the end of the first busy week, review a few cases that moved backwards. If applicants keep uploading the wrong document, changing a single sentence on the upload page may save more time than drafting another reminder.`,
  },
  {
    slug: "programme-transfer",
    title: "What changes when a student changes course?",
    category: "Student systems",
    image: "platforms",
    description:
      "Use a programme transfer to test the connections between registry, timetabling and digital learning.",
    body: `A transfer is a useful test of how well campus systems work together. The programme name might update immediately while a student continues to receive attendance reminders for a class they left.

## Agree the date that matters

An approval date and a transfer date can be different. Ask which date controls the timetable, module access and attendance. Write those choices down before looking at how each system handles the change.

## Test the old course too

Create a fictional transfer in a test environment. Check both lists. Does the new class show the student? Has the student left future sessions of the previous class? Can authorised staff still see earlier results?

## Plan for a partial update

One system might accept a change while another rejects the module code. Agree who will see that failure and how they will know when it has been corrected. Replaying the entire update may create a second record, so check the destination before retrying.

Finish by asking someone outside the project to follow the student’s timetable and open the next class. That final check connects a technically successful update to what the learner actually needs.`,
  },
];
