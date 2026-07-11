"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface StudyYearModalProps {
  open: boolean;
  onClose: () => void;
}

const academicYears = [
  { id: "year-1", title: "Year 1", badge: "Y1", desc: "Fundamental Medical Sciences" },
  { id: "year-2", title: "Year 2", badge: "Y2", desc: "Pre-Clinical Studies" },
  { id: "year-3", title: "Year 3", badge: "Y3", desc: "Core Medical Sciences" },
  { id: "year-4", title: "Year 4", badge: "Y4", desc: "Clinical Rotations" },
  { id: "year-5", title: "Year 5", badge: "Y5", desc: "Advanced Clinical Training" },
  { id: "internship", title: "Internship", badge: "HO", desc: "House Officer Resources" },
];

export default function StudyYearModal({ open, onClose }: StudyYearModalProps) {
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleYearSelection = (slug: string) => {
    router.push(`/academic/${slug}`);
    onClose();
  };

  return (
    // تم رفع الـ z-index إلى 9999 لضمان الظهور فوق كل شيء
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 pointer-events-auto">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 bg-[#071722]/80 backdrop-blur-md transition-opacity duration-300 cursor-pointer"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl transform overflow-hidden rounded-[24px] border border-white/12 bg-[#12304A]/90 p-6 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 md:p-8 z-[10000]">
        
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#00BFA6]/15 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#37E8D5]/10 blur-[80px]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-xl border border-white/8 bg-white/[0.04] p-2 text-white/60 transition-all duration-200 hover:bg-white/[0.08] hover:text-white z-[10001] cursor-pointer"
          aria-label="Close modal"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header Section */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#00BFA6]/15 text-[#37E8D5] shadow-[0_0_15px_rgba(0,191,166,0.2)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
            </svg>
          </div>
          
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Choose Your Study Year
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">
            Select your academic year to access all available resources.
          </p>
        </div>

        {/* Body Section - Card Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {academicYears.map((year) => (
            <div
              key={year.id}
              onClick={() => handleYearSelection(year.id)}
              className="group relative flex cursor-pointer items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] p-4.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA6]/40 hover:bg-white/[0.07] hover:shadow-[0_0_20px_rgba(0,191,166,0.15)]"
            >
              <div className="flex items-center gap-3.5">
                {/* Small circular badge */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-[#37E8D5] transition-colors duration-300 group-hover:border-[#00BFA6]/30 group-hover:bg-[#00BFA6]/10">
                  {year.badge}
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col">
                  <span className="text-base font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#37E8D5]">
                    {year.title}
                  </span>
                  <span className="text-xs text-white/50 group-hover:text-white/60 line-clamp-1">
                    {year.desc}
                  </span>
                </div>
              </div>

              {/* Arrow Icon */}
              <div className="text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#37E8D5]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Section */}
        <div className="mt-8 border-t border-white/6 pt-4 text-center">
          <p className="text-xs text-white/40">
            You can change your study year anytime.
          </p>
        </div>

      </div>
    </div>
  );
}