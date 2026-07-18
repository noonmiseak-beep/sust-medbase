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
  Scale,
  Scissors,
  Syringe,
  Users,
} from "lucide-react";

export type ClinicalTheme =
  | "medicine"
  | "surgery"
  | "pediatrics"
  | "obgyn"
  | "psychiatry"
  | "emergency"
  | "radiology"
  | "ophthalmology"
  | "ent"
  | "orthopedics"
  | "oncology"
  | "dermatology"
  | "family"
  | "anesthesia"
  | "forensic";

export type ClinicalThemeConfig = {
  iconComponent: LucideIcon;

  text: string;
  icon: string;
  border: string;
  background: string;
  glow: string;
  badge: string;
};

export const clinicalThemes: Record<
  ClinicalTheme,
  ClinicalThemeConfig
> = {
  medicine: {
    iconComponent: HeartPulse,

    text: "text-cyan-400",
    icon: "bg-cyan-500/15 text-cyan-400",
    border: "border-cyan-500/20",
    background: "hover:bg-cyan-500/5",
    glow: "hover:shadow-cyan-500/20",
    badge: "bg-cyan-500/15 text-cyan-300",
  },

  surgery: {
    iconComponent: Scissors,

    text: "text-purple-400",
    icon: "bg-purple-500/15 text-purple-400",
    border: "border-purple-500/20",
    background: "hover:bg-purple-500/5",
    glow: "hover:shadow-purple-500/20",
    badge: "bg-purple-500/15 text-purple-300",
  },

  pediatrics: {
    iconComponent: Baby,

    text: "text-amber-400",
    icon: "bg-amber-500/15 text-amber-400",
    border: "border-amber-500/20",
    background: "hover:bg-amber-500/5",
    glow: "hover:shadow-amber-500/20",
    badge: "bg-amber-500/15 text-amber-300",
  },

  obgyn: {
    iconComponent: HeartHandshake,

    text: "text-pink-400",
    icon: "bg-pink-500/15 text-pink-400",
    border: "border-pink-500/20",
    background: "hover:bg-pink-500/5",
    glow: "hover:shadow-pink-500/20",
    badge: "bg-pink-500/15 text-pink-300",
  },

  psychiatry: {
    iconComponent: Brain,

    text: "text-indigo-400",
    icon: "bg-indigo-500/15 text-indigo-400",
    border: "border-indigo-500/20",
    background: "hover:bg-indigo-500/5",
    glow: "hover:shadow-indigo-500/20",
    badge: "bg-indigo-500/15 text-indigo-300",
  },

  emergency: {
    iconComponent: Ambulance,

    text: "text-red-400",
    icon: "bg-red-500/15 text-red-400",
    border: "border-red-500/20",
    background: "hover:bg-red-500/5",
    glow: "hover:shadow-red-500/20",
    badge: "bg-red-500/15 text-red-300",
  },

  radiology: {
    iconComponent: Scan,

    text: "text-sky-400",
    icon: "bg-sky-500/15 text-sky-400",
    border: "border-sky-500/20",
    background: "hover:bg-sky-500/5",
    glow: "hover:shadow-sky-500/20",
    badge: "bg-sky-500/15 text-sky-300",
  },

  ophthalmology: {
    iconComponent: Eye,

    text: "text-emerald-400",
    icon: "bg-emerald-500/15 text-emerald-400",
    border: "border-emerald-500/20",
    background: "hover:bg-emerald-500/5",
    glow: "hover:shadow-emerald-500/20",
    badge: "bg-emerald-500/15 text-emerald-300",
  },

  ent: {
    iconComponent: Ear,

    text: "text-blue-400",
    icon: "bg-blue-500/15 text-blue-400",
    border: "border-blue-500/20",
    background: "hover:bg-blue-500/5",
    glow: "hover:shadow-blue-500/20",
    badge: "bg-blue-500/15 text-blue-300",
  },

  orthopedics: {
    iconComponent: Bone,

    text: "text-orange-400",
    icon: "bg-orange-500/15 text-orange-400",
    border: "border-orange-500/20",
    background: "hover:bg-orange-500/5",
    glow: "hover:shadow-orange-500/20",
    badge: "bg-orange-500/15 text-orange-300",
  },

  oncology: {
    iconComponent: Microscope,

    text: "text-violet-400",
    icon: "bg-violet-500/15 text-violet-400",
    border: "border-violet-500/20",
    background: "hover:bg-violet-500/5",
    glow: "hover:shadow-violet-500/20",
    badge: "bg-violet-500/15 text-violet-300",
  },

  dermatology: {
    iconComponent: Hand,

    text: "text-rose-400",
    icon: "bg-rose-500/15 text-rose-400",
    border: "border-rose-500/20",
    background: "hover:bg-rose-500/5",
    glow: "hover:shadow-rose-500/20",
    badge: "bg-rose-500/15 text-rose-300",
  },

  family: {
    iconComponent: Users,

    text: "text-teal-400",
    icon: "bg-teal-500/15 text-teal-400",
    border: "border-teal-500/20",
    background: "hover:bg-teal-500/5",
    glow: "hover:shadow-teal-500/20",
    badge: "bg-teal-500/15 text-teal-300",
  },

  anesthesia: {
    iconComponent: Syringe,

    text: "text-lime-400",
    icon: "bg-lime-500/15 text-lime-400",
    border: "border-lime-500/20",
    background: "hover:bg-lime-500/5",
    glow: "hover:shadow-lime-500/20",
    badge: "bg-lime-500/15 text-lime-300",
  },

  forensic: {
    iconComponent: Scale,

    text: "text-slate-300",
    icon: "bg-slate-500/15 text-slate-300",
    border: "border-slate-500/20",
    background: "hover:bg-slate-500/5",
    glow: "hover:shadow-slate-500/20",
    badge: "bg-slate-500/15 text-slate-200",
  },
};

export const getClinicalTheme = (theme: ClinicalTheme) => {
  return clinicalThemes[theme];
};

export default clinicalThemes;