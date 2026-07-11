"use client";

import {
  Activity,
  BookOpen,
  Pill,
  Dna,
  FlaskConical,
  HeartPulse,
  Microscope,
  Stethoscope,
  Syringe,
  Thermometer,
} from "lucide-react";

const icons = [
  {
    Icon: Stethoscope,
    className: "top-16 left-12 animate-float-slow",
    size: 46,
  },
  {
    Icon: Dna,
    className: "top-32 right-24 animate-float-medium",
    size: 54,
  },
  {
    Icon: Microscope,
    className: "bottom-28 left-24 animate-float-fast",
    size: 50,
  },
  {
    Icon: FlaskConical,
    className: "bottom-16 right-20 animate-float-slow",
    size: 44,
  },
  {
    Icon: Pill,
    className: "top-1/2 left-[8%] animate-float-medium",
    size: 40,
  },
  {
    Icon: Syringe,
    className: "top-[20%] right-[12%] animate-float-fast",
    size: 40,
  },
  {
    Icon: HeartPulse,
    className: "bottom-[35%] right-[40%] animate-float-slow",
    size: 42,
  },
  {
    Icon: Thermometer,
    className: "top-[60%] left-[45%] animate-float-medium",
    size: 38,
  },
  {
    Icon: BookOpen,
    className: "top-[12%] left-[42%] animate-float-fast",
    size: 42,
  },
  {
    Icon: Activity,
    className: "bottom-[12%] left-[65%] animate-float-slow",
    size: 40,
  },
];

export default function FloatingMedicalIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {icons.map(({ Icon, className, size }, index) => (
        <div
          key={index}
          className={`absolute ${className} text-cyan-300/10 blur-[0.3px]`}
        >
          <Icon
            size={size}
            strokeWidth={1.2}
            className="drop-shadow-[0_0_12px_rgba(34,211,238,0.25)]"
          />
        </div>
      ))}
    </div>
  );
}