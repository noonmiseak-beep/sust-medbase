"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

// --- 1. كود النافذة المودال مدمج هنا مباشرة لمنع أي تعليق في الكاش أو المسارات ---
interface StudyYearModalProps {
  open: boolean;
  onClose: () => void;
}

interface AcademicYear {
  id: string;
  title: string;
  badge: string;
  desc: string;
}

function StudyYearModal({ open, onClose }: StudyYearModalProps) {
  const router = useRouter();
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!open) return;

    let isMounted = true;

    const fetchAcademicYears = async () => {
      try {
        setIsLoading(true);

        const { data, error } = await supabase
          .from("curriculum_years")
          .select("id, name, slug, display_order, created_at, updated_at")
          .order("display_order", { ascending: true });

        if (error) {
          throw error;
        }

        if (isMounted) {
          setAcademicYears(
            (data ?? []).map((year) => ({
              id: String(year.slug ?? year.id ?? ""),
              title: String(year.name ?? ""),
              badge: String(year.slug ?? ""),
              desc: "",
            }))
          );
        }
      } catch (error) {
        console.error("Failed to load academic years:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchAcademicYears();

    return () => {
      isMounted = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 pointer-events-auto">
      {/* الخلفية المظلمة والمغبشة */}
      <div 
        className="absolute inset-0 bg-[#071722]/80 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />

      {/* حاوية المودال الزجاجية الكبيرة */}
      <div className="relative w-full max-w-4xl transform overflow-hidden rounded-[24px] border border-white/12 bg-[#12304A]/95 p-6 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 md:p-8 z-[10000]">
        
        {/* إضاءات الخلفية جمالية */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#00BFA6]/15 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#37E8D5]/10 blur-[80px]" />

        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-xl border border-white/8 bg-white/[0.04] p-2 text-white/60 transition-all duration-200 hover:bg-white/[0.08] hover:text-white z-[10001] cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* الهيدر */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#00BFA6]/15 text-[#37E8D5]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c0 2 2 3 6 3s6-1 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Choose Your Study Year</h2>
          <p className="mt-2 max-w-md text-sm text-white/60">Select your academic year to access all available resources.</p>
        </div>

        {/* شبكة السنوات الدراسية */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            <div className="col-span-full rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center text-sm text-white/60">
              Loading academic years...
            </div>
          ) : (
            academicYears.map((year) => (
              <div
                key={year.id}
                onClick={() => {
                  router.push(`/academic/${year.id}`);
                  onClose();
                }}
                className="group relative flex cursor-pointer items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] p-4.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA6]/40 hover:bg-white/[0.07] hover:shadow-[0_0_20px_rgba(0,191,166,0.15)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-[#37E8D5] group-hover:border-[#00BFA6]/30 group-hover:bg-[#00BFA6]/10">
                    {year.badge}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold tracking-tight text-white group-hover:text-[#37E8D5]">{year.title}</span>
                    <span className="text-xs text-white/50 line-clamp-1">{year.desc}</span>
                  </div>
                </div>
                <div className="text-white/40 group-hover:translate-x-0.5 group-hover:text-[#37E8D5]">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-8 border-t border-white/6 pt-4 text-center">
          <p className="text-xs text-white/40">You can change your study year anytime.</p>
        </div>
      </div>
    </div>
  );
}

// --- 2. كود سكشن الـ Hero الأساسي للموقع ---
const subjects = [
  { name: "Anatomy", meta: "12 lectures", icon: <path d="M12 21s-7-4.35-9.5-8.6C.5 8.8 2.3 5 6 5c2 0 3.3 1.1 4 2.2C10.7 6.1 12 5 14 5c3.7 0 5.5 3.8 3.5 7.4C19 16.65 12 21 12 21Z" /> },
  { name: "Physiology", meta: "9 lectures", icon: <path d="M3 12h4l2-7 4 14 2-7h6" /> },
  { name: "Pathology", meta: "15 lectures", icon: <><circle cx="11" cy="11" r="6" /><path d="m20 20-3.2-3.2" /></> },
  { name: "Pharmacology", meta: "7 lectures", icon: <><rect x="3.5" y="10" width="17" height="7" rx="3.5" /><path d="M8.5 10v7" /></> }
];

export default function AcademicHero() {
  const router = useRouter();

  return (
    <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-16 lg:grid-cols-[48%_52%] lg:items-center lg:gap-10">
        
        {/* العمود الأيسر */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7AF8EA] shadow-[0_0_20px_rgba(0,191,166,0.25)] backdrop-blur-xl">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.1 2.7 3 6 3s6-1.9 6-3v-5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Academic Hub
          </span>

          <h1 className="mt-8 text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            Your Medical<br />
            <span className="bg-gradient-to-r from-[#00BFA6] via-[#5FEBD6] to-[#00BFA6] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,191,166,0.35)]">
              Learning Space
            </span>
          </h1>

          <p className="mt-6 max-w-[620px] text-lg leading-8 text-white/80">
            Access lecture notes, books, summaries, videos, quizzes and academic resources in one organized platform.
          </p>

          <div className="mt-10 w-full max-w-2xl rounded-[24px] border border-white/15 bg-white/10 p-2 backdrop-blur-2xl">
            <div className="flex items-center gap-3 rounded-[18px] px-4 py-3">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-white/60" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input type="text" placeholder="Search subjects, books, lectures..." className="w-full bg-transparent text-white placeholder:text-white/50 outline-none" />
            </div>
          </div>
        </div>

        {/* العمود الأيمن - البطاقات الثلاثة */}
        <div className="relative flex flex-col gap-4.5 w-full max-w-xl mx-auto lg:mx-0 lg:ml-auto z-20">
          
          {/* كرت السنوات الدراسية المربوط */}
          <div
            onMouseDown={() => console.log("CARD CLICKED")}
            onClick={() => router.push("/academic/years")}
            className="group relative z-[50] w-full cursor-pointer rounded-[24px] border border-white/12 bg-white/[0.06] px-6 py-5.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA6]/40 pointer-events-auto"
          >
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-[#00BFA6]/15 text-[#7AF8EA]">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5ZM6 6h10M6 10h10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">Study Years</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">Navigate seamlessly through Pre-Clinical phases (Years 1-3) and advanced Clinical curriculum blocks (Years 4-6).</p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7AF8EA]">
              Explore <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </div>
          </div>

          {/* الكرت الثاني */}
          <div 
          onClick={() => router.push("/academic/basic")}
          className="group relative w-full cursor-pointer rounded-[24px] border border-white/12 bg-white/[0.06] px-6 py-5.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-[#00BFA6]/15 text-[#7AF8EA]">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">Fundamental Subjects</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">Master basic medical sciences. Access full lectures and core modules for Anatomy, Physiology, Pathology, and Biochemistry.</p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7AF8EA]">Explore →</div>
          </div>

          {/* الكرت الثالث */}
          <div
              onClick={() => router.push("/academic/clinical")}
              className="group relative w-full cursor-pointer rounded-[24px] border border-white/12 bg-white/[0.06] px-6 py-5.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1"
            >
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-[#00BFA6]/15 text-[#7AF8EA]">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">Clinical Subjects</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">Prepare for ward rounds and hospital rotations with curated files for internal Medicine, Surgery, Pediatrics, and OBGYN.</p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7AF8EA]">Explore →</div>
          </div>
        </div>
      </div>

      {/* شريط الإحصائيات السفلي */}
      <div className="mt-20 grid gap-6 md:grid-cols-[1fr_300px] lg:items-start">
        <div className="w-full rounded-[24px] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">Recently Studied</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {subjects.map((subject) => (
              <li key={subject.name} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00BFA6]/15 text-[#7AF8EA]">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">{subject.icon}</svg>
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-white">{subject.name}</span>
                  <span className="text-xs text-white/50">{subject.meta}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full rounded-[24px] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">Today&apos;s Progress</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#00BFA6 0deg 259deg, rgba(255,255,255,0.1) 259deg 360deg)" }}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F2530] text-sm font-semibold text-white">72%</div>
            </div>
            <p className="text-xs leading-5 text-white/60">Weekly study<br />goal on track</p>
          </div>
        </div>
      </div>

    </section>
  );
}