import { Search } from "lucide-react";

export default function SubjectSearch() {
  return (
    <div
      className="
      mx-auto
      mb-8
      flex
      max-w-xl
      items-center
      gap-3
      rounded-xl
      border border-white/10
      bg-white/[0.06]
      px-4 py-3
      backdrop-blur-xl
      "
    >
      <Search
        className="text-[#7AF8EA]"
        size={18}
      />

      <input
        type="text"
        placeholder="Search resources..."
        className="
        w-full
        bg-transparent
        text-sm
        outline-none
        placeholder:text-white/40
        "
      />
    </div>
  );
}