import SubjectClient from "@/app/academic/years/[year]/[semester]/[subject]/subjectClient";

type Props = {
  params: Promise<{
    subject: string;
  }>;
};

export default async function BasicSubjectPage({
  params,
}: Props) {
  const { subject } = await params;

  return (
    <SubjectClient
      year="Basic Sciences"
      semester=""
      subject={subject}
    />
  );
}