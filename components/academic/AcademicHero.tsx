"use client";

import RecentlyStudied from "@/components/academic/cards/RecentlyStudied";
import StudyProgress from "@/components/academic/cards/StudyProgress";
import StudyYearsCard from "@/components/academic/cards/StudyYearsCard";
import ClinicalSubjectsCard from "@/components/academic/cards/ClinicalSubjectsCard";

import AcademicSearch from "@/components/search/AcademicSearch";

export default function AcademicHero() {
  return (
    <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-16 lg:grid-cols-[48%_52%] lg:items-center lg:gap-10">
        
        {/* Left Column */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7AF8EA] shadow-[0_0_20px_rgba(0,191,166,0.25)] backdrop-blur-xl">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.1 2.7 3 6 3s6-1.9 6-3v-5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Academic Hub
          </span>

          <h1 className="mt-8 text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            Your Medical
            <br />
            <span className="bg-gradient-to-r from-[#00BFA6] via-[#5FEBD6] to-[#00BFA6] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,191,166,0.35)]">
              Learning Space
            </span>
          </h1>

          <p className="mt-6 max-w-[620px] text-lg leading-8 text-white/80">
            Access lecture notes, books, summaries, videos, quizzes and academic resources in one organized platform.
          </p>

          <AcademicSearch />

        </div>


        {/* Right Column - Main Cards */}
        <div className="relative flex w-full max-w-xl flex-col gap-4.5 mx-auto lg:mx-0 lg:ml-auto z-20">

          <StudyYearsCard />

          <ClinicalSubjectsCard />

        </div>

      </div>


      {/* Bottom Statistics */}
      <div className="mt-20 grid gap-6 md:grid-cols-[1fr_300px] lg:items-start">
        <RecentlyStudied />
        <StudyProgress />
      </div>

    </section>
  );
}