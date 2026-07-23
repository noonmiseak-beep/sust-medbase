"use client";

import { useState } from "react";

import ClinicalGrid from "@/components/academic/ClinicalGrid";
import ClinicalHero from "@/components/academic/ClinicalHero";

export default function ClinicalPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-16">

      {/* Page Background */}
      <div
  className="
    fixed
    inset-0
    bg-cover
    bg-center
    bg-no-repeat
  "
  style={{
    backgroundImage: "url('/images/clinical-emergency-bg.png')",
  }}
/>

      {/* Dark Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-[#071722]/80
        "
      />

      {/* Page Content */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <ClinicalHero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <ClinicalGrid searchQuery={searchQuery} />
      </div>

    </main>
  );
}