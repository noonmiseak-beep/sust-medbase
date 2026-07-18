"use client";

import { useState } from "react";
import React from "react";

import SubjectHeader from "@/components/subject/SubjectHeader";
import SubjectSearch from "@/components/subject/SubjectSearch";
import SubjectTabs from "@/components/subject/SubjectTabs";
import ResourceList from "@/components/subject/ResourceList";
import SubjectSections from "@/components/subject/SubjectSections";

import { subjectContent } from "@/data/subject-content";
import { clinicalThemes } from "@/lib/clinical-theme";

type Props = {
  year: string;
  semester: string;
  subject: string;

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
  theme,
  themeKey,
  subjectTitle,
}: Props) {
  const [activeTab, setActiveTab] = useState("Lectures");

  const currentSubject = subjectContent[subject];

if (!currentSubject) {
  return null;
}

const sections = currentSubject.sections ?? [];

const [activeSection, setActiveSection] = useState(
  sections[0] ?? ""
);

const subjectName =
  subjectTitle ?? subject.replaceAll("-", " ");

const resources =
  activeSection
    ? currentSubject.content[activeSection]?.[activeTab] ?? []
    : [];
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