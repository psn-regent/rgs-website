import { menuServices } from "./services";

export const topics = [
  "General enquiry",
  ...menuServices.map((service) => service.name),
  "EmpSure",
  "Careers",
  "Website accessibility",
];

export const messageLimit = 2000;

export const starters = [
  {
    id: "project",
    title: "Plan a project",
    hint: "Outline the change, the people involved and your target date.",
    text: "We’re planning [project]. Our goal is [outcome] and our target date is [date]. How would you approach this?",
  },
  {
    id: "problem",
    title: "Solve a problem",
    hint: "Describe what went wrong and who felt the impact.",
    text: "Our team is having trouble with [problem]. It affects [people or process]. Could you help us [desired change]?",
  },
  {
    id: "quote",
    title: "Request a quote",
    hint: "Give us a sense of volume, frequency and start date.",
    text: "Could you estimate the cost of [service or project]? We need support with [scope and volume] from [start date].",
  },
  {
    id: "call",
    title: "Arrange a call",
    hint: "Suggest a time, your time zone and a question to discuss.",
    text: "Could we arrange a call to discuss [subject]? We’re available [dates and times, including time zone].",
  },
] as const;

const prompts = starters.flatMap(({ text }) => text.match(/\[[^\]]+\]/g) ?? []);

export function firstPrompt(message: string) {
  return prompts.find((prompt) => message.includes(prompt));
}
