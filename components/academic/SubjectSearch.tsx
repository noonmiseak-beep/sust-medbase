"use client";

import { useState } from "react";

type Props = {
  onSearch: (value: string) => void;
};

export default function SubjectSearch({ onSearch }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="mx-auto max-w-2xl px-6 pb-10">
      <div
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-white/10
          bg-white/[0.06]
          px-5
          py-3
          backdrop-blur-xl
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white/50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onSearch(e.target.value);
          }}
          placeholder="Search subjects..."
          className="
            w-full
            bg-transparent
            text-white
            outline-none
            placeholder:text-white/40
          "
        />
      </div>
    </div>
  );
}