"use client";

import AcademicBackground from "@/components/academic/AcademicBackground";
import AcademicHero from "@/components/academic/AcademicHero";

export default function AcademicPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AcademicBackground />
      <AcademicHero />
    </main>
  );
}
