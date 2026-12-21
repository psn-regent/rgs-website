import { services } from "./services";
export const covers = [
  { id: "story-mobile", name: "Mobile experience" },
  { id: "story-network", name: "Network operations" },
  { id: "story-paperwork", name: "Office documents" },
  { id: "story-atrium", name: "Atrium" },
  { id: "story-lecture", name: "Lecture theatre" },
  { id: "story-open-day", name: "Open day" },
  ...services.map((s) => ({ id: s.image, name: s.name })),
];
