import {
  Database,
  BookOpen,
  FileCheck2,
  Files,
  Network,
  Headset,
  PanelsTopLeft,
  Megaphone,
  Workflow,
} from "lucide-react";

export const categories = {
  "business-process-outsourcing": [
    Workflow,
    "Document checks, updates & handovers",
  ],
  "student-management-systems": [
    Database,
    "Student portals, data & integrations",
  ],
  "digital-learning": [BookOpen, "Course spaces, assessments & access"],
  "admissions-support": [FileCheck2, "Applications, evidence & offers"],
  "data-management": [Files, "Record checks, updates & reporting"],
  "managed-it": [Network, "Devices, networks & user support"],
  "customer-support": [Headset, "Calls, enquiries & follow-up"],
  "web-development": [PanelsTopLeft, "Accessible websites, portals & forms"],
  "digital-marketing": [Megaphone, "Brand campaigns, content & design"],
} as const;
