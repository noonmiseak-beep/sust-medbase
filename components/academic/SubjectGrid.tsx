"use client";

import { useState } from "react";
import SubjectCard from "./SubjectCard";
import SubjectSearch from "./SubjectSearch";
import { basicSubjects } from "@/data/basic-subjects";

export default function SubjectGrid() {
  const [search, setSearch] = useState("");

  const filteredSubjects = basicSubjects.filter((subject) =>
    subject.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">

      <SubjectSearch onSearch={setSearch} />

      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {filteredSubjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            id={subject.id}
            title={subject.title}
          />
        ))}
      </div>

    </section>
  );
}