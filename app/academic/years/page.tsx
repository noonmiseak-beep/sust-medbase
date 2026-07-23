// app/academic/years/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import { CourseBadge } from "@/components/academic/CourseBadge";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface AcademicYear {
  id: string;
  name: string;
  slug: string;
  display_order: number;
}

interface Semester {
  id: string;
  curriculum_year_id: string;
  name: string;
  slug: string;
  semester_number: number;
  display_order: number;
}

interface SubjectItem {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  semester_id: string;
}

export default function AcademicYearsComponent() {
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [selectedYear, setSelectedYear] = useState<AcademicYear | null>(null);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [activeSemester, setActiveSemester] = useState("");
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [isYearsLoading, setIsYearsLoading] = useState(true);
  const [isSemestersLoading, setIsSemestersLoading] = useState(false);
  const [isSubjectsLoading, setIsSubjectsLoading] = useState(false);

  useEffect(() => {
    const fetchYears = async () => {
      setIsYearsLoading(true);

      try {
            const { data, error } = await supabase
            .from("curriculum_years")
            .select("*");
        if (error) throw error;

        const loadedYears = (data ?? []).map((year) => ({
          id: String(year.id),
          name: String(year.name ?? ""),
          slug: String(year.slug ?? ""),
          display_order: Number(year.display_order ?? 0),
        }));
          console.log("Years from Supabase:", data);
          console.log("Loaded Years:", loadedYears);

        setYears(loadedYears);

        if (loadedYears.length > 0) {
          setSelectedYear(loadedYears[0]);
        } else {
          setSelectedYear(null);
          setSemesters([]);
          setActiveSemester("");
        }
      } catch (error) {
        console.error("Failed to load academic years:", error);
      } finally {
        setIsYearsLoading(false);
      }
    };

    fetchYears();
  }, []);

  useEffect(() => {
    if (!selectedYear?.id) {
      setSemesters([]);
      setSubjects([]);
      setActiveSemester("");
      return;
    }

    const fetchSemesters = async () => {
      setIsSemestersLoading(true);

      try {
        const { data, error } = await supabase
          .from("semesters")
          .select("id, curriculum_year_id, name, slug, semester_number, display_order")
          .eq("curriculum_year_id", selectedYear.id)
          .order("display_order", { ascending: true });

        if (error) throw error;

        const loadedSemesters = (data ?? []).map((semester) => ({
          id: String(semester.id),
          curriculum_year_id: String(semester.curriculum_year_id ?? ""),
          name: String(semester.name ?? ""),
          slug: String(semester.slug ?? ""),
          semester_number: Number(semester.semester_number ?? 0),
          display_order: Number(semester.display_order ?? 0),
        }));

        setSemesters(loadedSemesters);
        setSubjects([]);
        setActiveSemester(loadedSemesters[0]?.name ?? "");
      } catch (error) {
        console.error("Failed to load semesters:", error);
        setSemesters([]);
        setSubjects([]);
        setActiveSemester("");
      } finally {
        setIsSemestersLoading(false);
      }
    };

    fetchSemesters();
  }, [selectedYear?.id]);

  useEffect(() => {
    if (!selectedYear?.id || !activeSemester) {
      setSubjects([]);
      return;
    }

    const selectedSemester = semesters.find((semester) => semester.name === activeSemester);

    if (!selectedSemester?.id) {
      setSubjects([]);
      return;
    }

    const fetchSubjects = async () => {
      setIsSubjectsLoading(true);

      try {
        const { data, error } = await supabase
          .from("curriculum_subjects")
          .select("id, name, slug, display_order, semester_id")
          .eq("semester_id", selectedSemester.id)
          .order("display_order", { ascending: true });
          console.log("Selected Year:", selectedYear);
          console.log("Semesters:", data);
          console.log("Error:", error);

        if (error) throw error;

        const loadedSubjects = (data ?? []).map((subject) => ({
          id: String(subject.id),
          name: String(subject.name ?? ""),
          slug: String(subject.slug ?? ""),
          display_order: Number(subject.display_order ?? 0),
          semester_id: String(subject.semester_id ?? ""),
        }));

        setSubjects(loadedSubjects);
      } catch (error) {
        console.error("Failed to load subjects:", error);
        setSubjects([]);
      } finally {
        setIsSubjectsLoading(false);
      }
    };

    fetchSubjects();
  }, [selectedYear?.id, activeSemester, semesters]);


  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/academic-library-bg.png')" }}
      />
      <div className="absolute inset-0 bg-[#071722]/80" />

      <div className="relative z-10 mx-auto max-w-7xl">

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

            {isYearsLoading ? (
              <span className="text-sm text-white/60">Loading years...</span>
            ) : (
              years.map((year) => (
                <button
                  key={year.id}
                  onClick={() => {
                    setSelectedYear(year);
                    setActiveSemester("");
                    setSubjects([]);
                  }}
                  className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    selectedYear?.id === year.id
                      ? "bg-[#00BFA6]/20 text-[#7AF8EA] border border-[#00BFA6]/40 shadow-[0_0_20px_rgba(0,191,166,0.2)]"
                      : "bg-white/[0.03] text-white/60 border border-white/10 hover:text-white"
                  }`}
                >
                  {year.name}
                </button>
              ))
            )}

          </div>



          {/* Semesters */}
          <div className="p-6">

            <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">

              {isSemestersLoading ? (
                <span className="rounded-lg px-5 py-2 text-sm text-white/60">Loading semesters...</span>
              ) : semesters.length > 0 ? (
                semesters.map((semester) => (
                  <button
                    key={semester.id}
                    onClick={() => setActiveSemester(semester.name)}
                    className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                      activeSemester === semester.name
                        ? "bg-[#00BFA6] text-[#071722]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {semester.name}
                  </button>
                ))
              ) : (
                <span className="rounded-lg px-5 py-2 text-sm text-white/60">No semesters available</span>
              )}

            </div>


            <h2 className="mt-8 text-2xl font-bold">
              {selectedYear?.name ?? "Loading..."} — {activeSemester || "Loading..."}
            </h2>


            {/* Subjects */}

<div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

  {isSubjectsLoading ? (
    <div className="col-span-full text-sm text-white/60">Loading subjects...</div>
  ) : subjects.length > 0 ? (
    subjects.map((subject) => (
      <Link
        key={subject.slug}
        href={`/academic/years/${selectedYear?.id ?? "loading"}/${(activeSemester || "loading")
          .toLowerCase()
          .replace(" ", "-")}/${subject.slug}`}
        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA6]/40 hover:bg-white/[0.07]"
      >

        <div className="flex items-center gap-4">

          <CourseBadge hours={0} />

          <div>
            <h3 className="font-bold text-white group-hover:text-[#7AF8EA]">
              {subject.name}
            </h3>
          </div>

        </div>

        <span className="text-[#7AF8EA] text-lg">
          →
        </span>

      </Link>
    ))
  ) : (
    <div className="col-span-full text-sm text-white/60">No subjects available</div>
  )}

</div>


          </div>

        </div>

      </div>

    </main>
  );
}