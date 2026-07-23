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
    text: "text-cyan-300",
    icon: "bg-cyan-500/20 text-cyan-300",
    border: "border-cyan-400/30",
    background: "hover:bg-cyan-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(34,211,238,0.35)]",
    badge: "bg-cyan-500/20 text-cyan-200",
  },

  surgery: {
    iconComponent: Scissors,
    text: "text-purple-300",
    icon: "bg-purple-500/20 text-purple-300",
    border: "border-purple-400/30",
    background: "hover:bg-purple-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(168,85,247,0.35)]",
    badge: "bg-purple-500/20 text-purple-200",
  },

  pediatrics: {
    iconComponent: Baby,
    text: "text-amber-300",
    icon: "bg-amber-500/20 text-amber-300",
    border: "border-amber-400/30",
    background: "hover:bg-amber-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(251,191,36,0.35)]",
    badge: "bg-amber-500/20 text-amber-200",
  },

  obgyn: {
    iconComponent: HeartHandshake,
    text: "text-pink-300",
    icon: "bg-pink-500/20 text-pink-300",
    border: "border-pink-400/30",
    background: "hover:bg-pink-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(244,114,182,0.35)]",
    badge: "bg-pink-500/20 text-pink-200",
  },

  psychiatry: {
    iconComponent: Brain,
    text: "text-indigo-300",
    icon: "bg-indigo-500/20 text-indigo-300",
    border: "border-indigo-400/30",
    background: "hover:bg-indigo-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(129,140,248,0.35)]",
    badge: "bg-indigo-500/20 text-indigo-200",
  },

  emergency: {
    iconComponent: Ambulance,
    text: "text-red-300",
    icon: "bg-red-500/20 text-red-300",
    border: "border-red-400/30",
    background: "hover:bg-red-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(248,113,113,0.35)]",
    badge: "bg-red-500/20 text-red-200",
  },

  radiology: {
    iconComponent: Scan,
    text: "text-sky-300",
    icon: "bg-sky-500/20 text-sky-300",
    border: "border-sky-400/30",
    background: "hover:bg-sky-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(56,189,248,0.35)]",
    badge: "bg-sky-500/20 text-sky-200",
  },

  ophthalmology: {
    iconComponent: Eye,
    text: "text-emerald-300",
    icon: "bg-emerald-500/20 text-emerald-300",
    border: "border-emerald-400/30",
    background: "hover:bg-emerald-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(52,211,153,0.35)]",
    badge: "bg-emerald-500/20 text-emerald-200",
  },

  ent: {
    iconComponent: Ear,
    text: "text-blue-300",
    icon: "bg-blue-500/20 text-blue-300",
    border: "border-blue-400/30",
    background: "hover:bg-blue-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(96,165,250,0.35)]",
    badge: "bg-blue-500/20 text-blue-200",
  },

  orthopedics: {
    iconComponent: Bone,
    text: "text-orange-300",
    icon: "bg-orange-500/20 text-orange-300",
    border: "border-orange-400/30",
    background: "hover:bg-orange-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(251,146,60,0.35)]",
    badge: "bg-orange-500/20 text-orange-200",
  },

  oncology: {
    iconComponent: Microscope,
    text: "text-violet-300",
    icon: "bg-violet-500/20 text-violet-300",
    border: "border-violet-400/30",
    background: "hover:bg-violet-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(167,139,250,0.35)]",
    badge: "bg-violet-500/20 text-violet-200",
  },

  dermatology: {
    iconComponent: Hand,
    text: "text-rose-300",
    icon: "bg-rose-500/20 text-rose-300",
    border: "border-rose-400/30",
    background: "hover:bg-rose-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(251,113,133,0.35)]",
    badge: "bg-rose-500/20 text-rose-200",
  },

  family: {
    iconComponent: Users,
    text: "text-teal-300",
    icon: "bg-teal-500/20 text-teal-300",
    border: "border-teal-400/30",
    background: "hover:bg-teal-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(45,212,191,0.35)]",
    badge: "bg-teal-500/20 text-teal-200",
  },

  anesthesia: {
    iconComponent: Syringe,
    text: "text-lime-300",
    icon: "bg-lime-500/20 text-lime-300",
    border: "border-lime-400/30",
    background: "hover:bg-lime-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(163,230,53,0.35)]",
    badge: "bg-lime-500/20 text-lime-200",
  },

  forensic: {
    iconComponent: Scale,
    text: "text-slate-300",
    icon: "bg-slate-500/20 text-slate-300",
    border: "border-slate-400/30",
    background: "hover:bg-slate-500/10",
    glow: "hover:shadow-[0_25px_45px_rgba(148,163,184,0.35)]",
    badge: "bg-slate-500/20 text-slate-200",
  },
};

export const getClinicalTheme = (theme: ClinicalTheme) =>
  clinicalThemes[theme];

export default clinicalThemes;