import { notFound } from "next/navigation";

import SubjectClient from "@/app/academic/years/[year]/[semester]/[subject]/subjectClient";
import { getClinicalTheme } from "@/lib/clinical-theme";
import { getSubjectPageData } from "@/lib/services/subject-service";

type Props = {
  params: Promise<{
    subject: string;
  }>;
};

export default async function ClinicalSubjectPage({
  params,
}: Props) {
  const { subject } = await params;
  const subjectData = await getSubjectPageData(subject);

  if (!subjectData?.subject) {
    notFound();
  }

  const theme = getClinicalTheme("medicine");

  return (
    <SubjectClient
      year="Clinical Sciences"
      semester=""
      subject={subjectData.subject.slug ?? subject}
      subjectTitle={subjectData.subject.name}
      theme={{
        text: theme.text,
        icon: theme.icon,
      }}
      themeKey="medicine"
      subjectData={subjectData}
    />
  );
}