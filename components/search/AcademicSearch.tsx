"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface Subject {
  id: string;
  name: string;
  slug: string;
}

export default function AcademicSearch() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setIsLoading(true);

        const { data, error } = await supabase
          .from("curriculum_subjects")
          .select("id, name, slug")
          .eq("is_active", true)
          .order("display_order", { ascending: true });

        if (error) {
          throw error;
        }

        setSubjects(data ?? []);
      } catch (error) {
        console.error("Failed to load subjects:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  const filteredSubjects = subjects.filter((subject) =>
    subject.name
      ?.toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div className="mt-10 w-full max-w-2xl">
      <div className="rounded-[24px] border border-white/15 bg-white/10 p-2 backdrop-blur-2xl">
        <div className="flex items-center gap-3 rounded-[18px] px-4 py-3">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0 text-white/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <input
            type="text"
            placeholder="Search subjects, books, lectures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder:text-white/50 outline-none"
          />
        </div>
      </div>

      {searchQuery.trim() && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-white/20 bg-[#329794]/20 backdrop-blur-2xl">
          {filteredSubjects.length > 0 ? (
            filteredSubjects.map((subject) => (
              <div
                key={subject.id}
               onClick={() => router.push(`/academic/clinical/${subject.slug}`)}
                className="cursor-pointer px-5 py-3 text-white transition hover:bg-white/10"
              >
                {subject.name}
              </div>
            ))
          ) : (
            <div className="px-5 py-3 text-sm text-white/60">
              No subjects found
            </div>
          )}
        </div>
      )}
    </div>
  );
}