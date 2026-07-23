"use client";

import { useEffect, useState } from "react";

import ClinicalSubjectCard from "./ClinicalSubjectCard";

import {
  getClinicalSubjects,
  type ClinicalSubjectSummary,
} from "@/lib/services/subject-service";

type Props = {
  searchQuery: string;
};

export default function ClinicalGrid({
  searchQuery,
}: Props) {
  const [subjects, setSubjects] = useState<ClinicalSubjectSummary[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function loadSubjects() {
      const loadedSubjects = await getClinicalSubjects();

      if (isMounted) {
        setSubjects(loadedSubjects);
      }
    }

    void loadSubjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredSubjects = subjects.filter((subject) =>
    subject.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  return (
    <section className="mx-auto mt-10 max-w-6xl">
      <div className="grid gap-5">
        {filteredSubjects.map((subject) => (
          <ClinicalSubjectCard
            key={subject.id}
            subject={subject}
          />
        ))}
      </div>
    </section>
  );
}