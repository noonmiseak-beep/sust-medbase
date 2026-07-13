import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

type SubjectCardProps = {
  id: string;
  title: string;
};

export default function SubjectCard({
  id,
  title,
}: SubjectCardProps) {
  return (
    <Link
      href={`/academic/basic/${id}`}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.05]
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-[#00BFA6]/40
        hover:bg-white/[0.08]
      "
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-[#00BFA6]/10 p-3 text-[#37E8D5]">
            <BookOpen size={22} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">
              {title}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Browse Resources
            </p>
          </div>

        </div>

        <ArrowUpRight
          size={20}
          className="
            text-slate-500
            transition-all
            duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
            group-hover:text-[#37E8D5]
          "
        />

      </div>
    </Link>
  );
}