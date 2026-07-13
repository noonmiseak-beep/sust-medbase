"use client";

import { useState } from "react";

import SubjectHeader from "@/components/subject/SubjectHeader";
import SubjectSearch from "@/components/subject/SubjectSearch";
import SubjectTabs from "@/components/subject/SubjectTabs";
import ResourceList from "@/components/subject/ResourceList";
import SubjectSections from "@/components/subject/SubjectSections";

import { demoSubject } from "@/data/demo-subject";

type Props = {
  year: string;
  semester: string;
  subject: string;
};

export default function SubjectClient({
  year,
  semester,
  subject,
}: Props) {
  const [activeTab, setActiveTab] = useState("Lectures");

  const [activeSection, setActiveSection] = useState(
    demoSubject.sections[0]
  );

  const subjectName = subject.replaceAll("-", " ");

  const resources =
    demoSubject.content[activeSection]?.[activeTab] ?? [];

  return (
  <>
    <div className="min-h-screen pb-20">

      <div className="pt-12">
        <SubjectHeader
          year={year}
          semester={semester}
          subjectName={subjectName}
        />
      </div>

      <SubjectSearch />

      <div className="flex justify-center">
        <SubjectSections
          sections={demoSubject.sections}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>

      <section
        className="
          mx-auto
          max-w-4xl
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.06]
          p-5
          backdrop-blur-2xl
        "
      >
        <SubjectTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <ResourceList resources={resources} />
      </section>

    </div>

    <footer
      className="
        border-t
        border-white/10
        py-8
        text-center
        text-sm
        text-white/40
      "
    >
      © {new Date().getFullYear()} SUST MedBase. All rights reserved.
    </footer>
  </>
);
}