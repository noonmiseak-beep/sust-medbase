import ClinicalSearch from "./ClinicalSearch";

type Props = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
};

export default function ClinicalHero({
  searchQuery,
  setSearchQuery,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-white">
          Clinical Subjects
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Browse all clinical courses
        </p>

        <div className="mt-8 flex justify-center">
          <ClinicalSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>
    </section>
  );
}