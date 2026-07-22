import { notFound } from "next/navigation";
import SubjectClient from "./subjectClient";
import { getSubjectPageData } from "@/lib/services/subject-service";

type Props = {
  params: Promise<{
    year: string;
    semester: string;
    subject: string;
  }>;
};

export default async function SubjectPage({
  params,
}: Props) {
  const { year, semester, subject } = await params;

  const subjectData = await getSubjectPageData(subject);

  if (!year || !semester || !subject || !subjectData?.subject) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#071722] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <SubjectClient
          year={year}
          semester={semester}
          subject={subject}
          subjectData={subjectData}
        />
      </div>
    </main>
  );
}