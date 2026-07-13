import { notFound } from "next/navigation";
import SubjectClient from "./subjectClient";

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

  if (!year || !semester || !subject) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#071722] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <SubjectClient
          year={year}
          semester={semester}
          subject={subject}
        />
      </div>
    </main>
  );
}