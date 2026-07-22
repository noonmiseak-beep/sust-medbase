import {
  BookOpen,
  FileText,
  GraduationCap,
  NotebookPen,
  Video,
} from "lucide-react";

export const subjectTabs = [
  {
    id: "lecture",
    name: "Lectures",
    icon: BookOpen,
  },
  {
    id: "summary",
    name: "Summaries & Notes",
    icon: NotebookPen,
  },
  {
    id: "past_exam",
    name: "Past Exams Papers",
    icon: FileText,
  },
  {
    id: "reference",
    name: "Recommended References",
    icon: GraduationCap,
  },
  {
    id: "video",
    name: "Recommended Videos & Channels",
    icon: Video,
  },
];