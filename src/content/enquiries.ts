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
    title: "Plan a project",
    text: "We’re planning [project]. Our goal is [outcome] and our target date is [date]. How would you approach this?",
  },
  {
    title: "Solve a problem",
    text: "Our team is having trouble with [problem]. It affects [people or process]. Could you help us [desired change]?",
  },
  {
    title: "Request a quote",
    text: "Could you estimate the cost of [service or project]? We need support with [scope and volume] from [start date].",
  },
  {
    title: "Arrange a call",
    text: "Could we arrange a call to discuss [subject]? We’re available [dates and times, including time zone].",
  },
];

const prompts = starters.flatMap(({ text }) => text.match(/\[[^\]]+\]/g) ?? []);

export function firstPrompt(message: string) {
  return prompts.find((prompt) => message.includes(prompt));
}
