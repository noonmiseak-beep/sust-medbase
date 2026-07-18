import { Search } from "lucide-react";

export default function ClinicalSearch() {
  return (
    <div className="relative mx-auto mt-8 w-full max-w-2xl">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        size={20}
      />

      <input
        type="text"
        placeholder="Search clinical subjects..."
        className="
          h-14
          w-full
          rounded-2xl
          border
          border-white/10
          bg-white/5
          pl-12
          pr-4
          text-white
          placeholder:text-slate-500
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