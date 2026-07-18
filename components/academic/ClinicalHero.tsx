import ClinicalSearch from "./ClinicalSearch";

export default function ClinicalHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Clinical Subjects
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Browse all clinical courses, lecture notes, practical materials,
          quizzes, past papers, and learning resources in one place.
        </p>

        <ClinicalSearch />
      </div>
    </section>
  );
}