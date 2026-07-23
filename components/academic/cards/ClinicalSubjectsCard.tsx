"use client";

import { useRouter } from "next/navigation";

export default function ClinicalSubjectsCard() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/academic/clinical")}
      className="
        group
        relative
        overflow-hidden
        w-full
        cursor-pointer
        rounded-[24px]
        border
        border-white/12
        bg-white/[0.06]
        px-6
        py-5.5
        shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)]
        backdrop-blur-2xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#00BFA6]/40
        hover:shadow-[0_0_40px_rgba(255,255,255,0.12)]
      "
    >
      {/* Glass reflection */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[24px]
          shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]
        "
      />

      {/* White edge glow */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-10
          bg-white/20
          blur-[45px]
          opacity-30
        "
      />

      <div className="relative z-10">
        <div className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-[#00BFA6]/15 text-[#7AF8EA]">
          <svg
            viewBox="0 0 24 24"
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">
          Clinical Subjects
        </h3>

        <p className="mt-1 text-sm leading-relaxed text-white/60">
          Prepare for ward rounds and hospital rotations with curated files
          for Internal Medicine, Surgery, Pediatrics, and OBGYN.
        </p>

        <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7AF8EA]">
          Explore
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </div>
  );
}