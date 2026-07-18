import type { LucideIcon } from "lucide-react";

import {
  Ambulance,
  Baby,
  Bone,
  Brain,
  Ear,
  Eye,
  Hand,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Scan,
  Scissors,
  Scale,
  Syringe,
  Users,
} from "lucide-react";

import type { ClinicalTheme } from "@/lib/clinical-theme";

export type ClinicalSubject = {
  id: number;
  name: string;
  slug: string;
  semester: 7 | 8 | 9 | 10;
  creditHours: number;
  icon: LucideIcon;
  theme: ClinicalTheme;
};

export const clinicalSubjects: ClinicalSubject[] = [
  {
    id: 1,
    name: "Internal Medicine",
    slug: "internal-medicine",
    semester: 7,
    creditHours: 15,
    icon: HeartPulse,
    theme: "medicine",
  },
  {
    id: 2,
    name: "Radiology",
    slug: "radiology",
    semester: 7,
    creditHours: 2,
    icon: Scan,
    theme: "radiology",
  },
  {
    id: 3,
    name: "Dermatology",
    slug: "dermatology",
    semester: 7,
    creditHours: 2,
    icon: Hand,
    theme: "dermatology",
  },
  {
    id: 4,
    name: "Family Medicine",
    slug: "family-medicine",
    semester: 7,
    creditHours: 2,
    icon: Users,
    theme: "family",
  },
  {
    id: 5,
    name: "Pediatrics",
    slug: "pediatrics",
    semester: 8,
    creditHours: 10,
    icon: Baby,
    theme: "pediatrics",
  },
  {
    id: 6,
    name: "Psychiatry",
    slug: "psychiatry",
    semester: 8,
    creditHours: 3,
    icon: Brain,
    theme: "psychiatry",
  },
  {
    id: 7,
    name: "General Surgery",
    slug: "general-surgery",
    semester: 9,
    creditHours: 15,
    icon: Scissors,
    theme: "surgery",
  },
  {
    id: 8,
    name: "Orthopedics",
    slug: "orthopedics",
    semester: 9,
    creditHours: 3,
    icon: Bone,
    theme: "orthopedics",
  },
  {
    id: 9,
    name: "ENT",
    slug: "ent",
    semester: 9,
    creditHours: 2,
    icon: Ear,
    theme: "ent",
  },
  {
    id: 10,
    name: "Ophthalmology",
    slug: "ophthalmology",
    semester: 9,
    creditHours: 2,
    icon: Eye,
    theme: "ophthalmology",
  },
  {
    id: 11,
    name: "Anesthesiology",
    slug: "anesthesiology",
    semester: 9,
    creditHours: 2,
    icon: Syringe,
    theme: "anesthesia",
  },
  {
    id: 12,
    name: "Obstetrics & Gynecology",
    slug: "obgyn",
    semester: 10,
    creditHours: 10,
    icon: HeartHandshake,
    theme: "obgyn",
  },
  {
    id: 13,
    name: "Emergency Medicine",
    slug: "emergency-medicine",
    semester: 10,
    creditHours: 2,
    icon: Ambulance,
    theme: "emergency",
  },
  {
    id: 14,
    name: "Oncology",
    slug: "oncology",
    semester: 10,
    creditHours: 2,
    icon: Microscope,
    theme: "oncology",
  },
  {
    id: 15,
    name: "Forensic Medicine",
    slug: "forensic-medicine",
    semester: 10,
    creditHours: 2,
    icon: Scale,
    theme: "forensic",
  },
];