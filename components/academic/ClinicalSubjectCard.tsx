import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getClinicalTheme, type ClinicalTheme } from "@/lib/clinical-theme";

type Props = {
  subject: {
    id: string | number;
    name: string;
    slug: string;
    semester: number;
    creditHours?: number;
    theme: ClinicalTheme;
  };
};

export default function ClinicalSubjectCard({ subject }: Props) {
  const theme = getClinicalTheme(subject.theme);
  const Icon = theme.iconComponent;

  return (
    <Link
  href={`/academic/clinical/${subject.slug}`}
  className={`
    group
    relative
    overflow-hidden
    flex
    items-center
    justify-between
    rounded-2xl
    border
    ${theme.border}
    ${theme.background}
    bg-white/5
    backdrop-blur-xl
    p-6
    transition-all
    duration-300
    hover:-translate-y-1
    shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_0_25px_rgba(255,255,255,0.08)]
    hover:shadow-[0_0_0_1px_rgba(255,255,255,0.35),0_0_40px_rgba(255,255,255,0.15)]
    ${theme.glow}
  `}
>
  {/* Glass reflection */}
  <div
    className="
      pointer-events-none
      absolute
      inset-0
      rounded-2xl
      shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]
    "
  />

  {/* Top light line */}
  <div
    className="
      pointer-events-none
      absolute
      left-6
      right-6
      top-0
      h-px
      bg-gradient-to-r
      from-transparent
      via-white/60
      to-transparent
      "
      />

        {/* White Edge Glow */}
<div
  className="
    absolute
    -inset-10
    bg-white/30
    blur-[45px]
    opacity-30
    pointer-events-none
    "
/>
        
          <div className="relative z-10 flex items-center gap-5">
            <div
              className={`
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                ${theme.icon}
              `}
            >
          <Icon size={30} />
        </div>

        <div>
          <h3 className={`text-xl font-semibold ${theme.text}`}>
            {subject.name}
          </h3>

          <div className="mt-2 flex items-center gap-3">
            <span
              className={`
                rounded-full
                px-3
                py-1
                text-xs
                font-medium
                ${theme.badge}
              `}
            >
              Semester {subject.semester}
            </span>

            <span className="text-sm text-slate-400">
              {subject.creditHours ?? 0} Credit Hours
            </span>
          </div>
        </div>
      </div>

      <ArrowRight
        className="
          relative z-10
          text-slate-500
          transition-transform
          duration-300
          group-hover:translate-x-1
        "
        size={22}
      />
    </Link>
  );
}