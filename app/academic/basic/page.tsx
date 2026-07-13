import AcademicBackground from "@/components/academic/AcademicBackground";
import CategoryHero from "@/components/academic/CategoryHero";
import SubjectGrid from "@/components/academic/SubjectGrid";

export default function BasicPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AcademicBackground />

      <CategoryHero
        title="Fundamental Subjects"
        description="Explore basic medical science subjects with lectures, notes, references, videos, and past exams."
      />

      <SubjectGrid />
    </main>
  );
}