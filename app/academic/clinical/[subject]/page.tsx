import SubjectClient from "@/app/academic/years/[year]/[semester]/[subject]/subjectClient";

import { clinicalSubjects } from "@/data/clinical-subjects";
import { getClinicalTheme } from "@/lib/clinical-theme";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    subject: string;
  }>;
};

export default async function ClinicalSubjectPage({
  params,
}: Props) {
  const { subject } = await params;

  const clinicalSubject = clinicalSubjects.find(
    (item) => item.slug === subject
  );

  if (!clinicalSubject) {
    notFound();
  }

  const theme = getClinicalTheme(
    clinicalSubject.theme
  );

  return (
    <SubjectClient
      year="Clinical Sciences"
      semester={`Semester ${clinicalSubject.semester}`}
      subject={clinicalSubject.slug}
      subjectTitle={clinicalSubject.name}
      theme={{
        text: theme.text,
        icon: theme.icon,
      }}
      themeKey={clinicalSubject.theme}
    />
  );
}