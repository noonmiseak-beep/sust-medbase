import ClinicalSubjectCard from "./ClinicalSubjectCard";

import { clinicalSubjects } from "@/data/clinical-subjects";

export default function ClinicalGrid() {
  return (
    <section className="mx-auto mt-10 max-w-6xl">
      <div className="grid gap-5">
        {clinicalSubjects.map((subject) => (
          <ClinicalSubjectCard
            key={subject.id}
            subject={subject}
          />
        ))}
      </div>
    </section>
  );
}