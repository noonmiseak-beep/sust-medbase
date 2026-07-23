"use client";

import { useRouter } from "next/navigation";

export default function StudyYearsCard() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/academic/years")}
      className="
        group
        relative
        overflow-hidden
        z-[50]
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
              d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5ZM6 6h10M6 10h10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">
          Study Years
        </h3>

        <p className="mt-1 text-sm leading-relaxed text-white/60">
          Navigate seamlessly through Pre-Clinical phases (Years 1-3) and
          advanced Clinical curriculum blocks (Years 4-6).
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