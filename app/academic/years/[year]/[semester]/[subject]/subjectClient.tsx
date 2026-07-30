"use client";

import { useState } from "react";
import React from "react";

import SubjectHeader from "@/components/subject/SubjectHeader";
import SubjectSearch from "@/components/subject/SubjectSearch";
import SubjectTabs from "@/components/subject/SubjectTabs";
import ResourceList from "@/components/subject/ResourceList";
import SubjectSections from "@/components/subject/SubjectSections";

import { clinicalThemes } from "@/lib/clinical-theme";
import type { Resource } from "@/components/subject/ResourceList";

type Props = {
  year: string;
  semester: string;
  subject: string;

  subjectData?: {
    subject?: any;
    resources?: any[];
  };

  theme?: {
    text: string;
    icon: string;
  };

  themeKey?: string;

  subjectTitle?: string;
};
export default function SubjectClient({
  year,
  semester,
  subject,
  subjectData,
  theme,
  themeKey,
  subjectTitle,
}: Props) {
  
  const [activeTab, setActiveTab] = useState("Lectures");

  const sections: string[] = [];
 
const [activeSection, setActiveSection] = useState(
  sections[0] ?? ""
);

const subjectName =
  subjectTitle ?? subjectData?.subject?.name ?? subject;
const creditHours = Number(
  subjectData?.subject?.credit_hours ?? 0
);
const resources: Resource[] = (subjectData?.resources ?? []) as Resource[];
const filteredResources = resources.filter((resource) => {
  const type = resource.type?.toLowerCase();

  switch (activeTab) {
    case "Lectures":
      return type === "lecture";
    case "Summaries & Notes":
      return type === "summary";
    case "Past Exams Papers":
      return type === "past_exam";
    case "Recommended References":
      return type === "reference";
    case "Recommended Videos & Channels":
      return type === "video";
    default:
      return true;
  }
});
  const currentTheme = themeKey
  ? clinicalThemes[
      themeKey as keyof typeof clinicalThemes
    ]
  : undefined;
  return (
    <>
      <div className="min-h-screen pb-20">

        <div className="pt-12">
          <SubjectHeader
            year={year}
            semester={semester}
            subjectName={subjectName}
            creditHours={creditHours}
            titleColor={theme?.text}
            icon={
              currentTheme?.iconComponent && (
                <div
                  className={`
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-2xl
                    ${theme?.icon ?? ""}
                  `}
                >
                  {React.createElement(
                    currentTheme.iconComponent,
                    {
                      size: 38,
                    }
                  )}
                </div>
              )
            }
          />
        </div>

        <SubjectSearch />

            {sections.length > 1 && (
            <div className="flex justify-center">
              <SubjectSections
                sections={sections}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
              />
            </div>
          )}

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

          <ResourceList resources={filteredResources} />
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