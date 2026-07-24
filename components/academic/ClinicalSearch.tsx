"use client";

import { Search } from "lucide-react";

type Props = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
};

export default function ClinicalSearch({
  searchQuery,
  setSearchQuery,
}: Props) {
  return (
    <div className="relative mx-auto mt-9 w-full max-w-xl">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none z-10"
        size={20}
      />

      <input
        type="text"
        placeholder="Search clinical subjects..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="
          h-14
          w-full
          rounded-2xl
          border
          border-white/30
          bg-white/5
          backdrop-blur-md
          pl-12
          pr-4
          text-white
          placeholder:text-slate-300
          outline-none
          transition-all
          focus:border-cyan-500/50
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />
    </div>
  );
}