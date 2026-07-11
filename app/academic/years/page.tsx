// app/academic/years/page.tsx
"use client";

import React, { useState } from "react";
import { academicPlan } from "@/constants/curriculum";
import { CourseBadge } from "@/components/academic/CourseBadge";

const years = [
  { id: "1", name: "Year 1", semesters: ["Semester 1", "Semester 2"] },
  { id: "2", name: "Year 2", semesters: ["Semester 3", "Semester 4"] },
  { id: "3", name: "Year 3", semesters: ["Semester 5", "Semester 6"] },
  { id: "4", name: "Year 4", semesters: ["Semester 7", "Semester 8"] },
  { id: "5", name: "Year 5", semesters: ["Semester 9", "Semester 10"] },
];

export default function AcademicYearsComponent() {
  const [selectedYear, setSelectedYear] = useState(years[0]);
  const [activeSemester, setActiveSemester] = useState("Semester 1");

  const currentCourses = academicPlan[activeSemester] || [];

  return (
    <main className="min-h-screen bg-[#071722] px-6 py-20 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="text-center mb-12">

          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7AF8EA] backdrop-blur-xl">
            Academic Years
          </span>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-6xl">
            Medical{" "}
            <span className="bg-gradient-to-r from-[#00BFA6] via-[#5FEBD6] to-[#00BFA6] bg-clip-text text-transparent">
              Curriculum
            </span>
          </h1>

          <p className="mt-4 text-white/60">
            Explore subjects organized by academic years and semesters.
          </p>

        </div>


        {/* Main Glass Container */}
        <div className="overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.06] backdrop-blur-2xl">


          {/* Years */}
          <div className="flex flex-wrap gap-3 border-b border-white/10 p-6">

            {years.map((year) => (

              <button
                key={year.id}
                onClick={() => {
                  setSelectedYear(year);
                  setActiveSemester(year.semesters[0]);
                }}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  selectedYear.id === year.id
                    ? "bg-[#00BFA6]/20 text-[#7AF8EA] border border-[#00BFA6]/40 shadow-[0_0_20px_rgba(0,191,166,0.2)]"
                    : "bg-white/[0.03] text-white/60 border border-white/10 hover:text-white"
                }`}
              >
                {year.name}
              </button>

            ))}

          </div>



          {/* Semesters */}
          <div className="p-6">

            <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">

              {selectedYear.semesters.map((sem) => (

                <button
                  key={sem}
                  onClick={() => setActiveSemester(sem)}
                  className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                    activeSemester === sem
                      ? "bg-[#00BFA6] text-[#071722]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {sem}
                </button>

              ))}

            </div>


            <h2 className="mt-8 text-2xl font-bold">
              {selectedYear.name} — {activeSemester}
            </h2>


            {/* Courses */}
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

              {currentCourses.map((course) => (

                <div
                  key={course.code}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA6]/40 hover:bg-white/[0.07]"
                >

                  <div className="flex items-center gap-4">

                    <CourseBadge hours={course.hours} />

                    <div>
                      <h3 className="font-bold text-white group-hover:text-[#7AF8EA]">
                        {course.name}
                      </h3>

                      <p className="text-xs text-white/40">
                        {course.code}
                      </p>
                    </div>

                  </div>

                  <span className="text-[#7AF8EA]">
                    →
                  </span>

                </div>

              ))}

            </div>


          </div>

        </div>

      </div>

    </main>
  );
}