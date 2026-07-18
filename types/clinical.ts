import type { LucideIcon } from "lucide-react";
import type { ClinicalTheme } from "@/lib/clinical-theme";

export type ClinicalSemester = 7 | 8 | 9 | 10;

export interface ClinicalSubject {
  id: number;
  name: string;
  slug: string;
  semester: ClinicalSemester;
  creditHours: number;
  icon: LucideIcon;
  theme: ClinicalTheme;
}