import { BookOpen, GraduationCap, Users } from "lucide-react";

const stats = [
  {
    label: "Students",
    value: "5K+",
    icon: Users,
  },
  {
    label: "Resources",
    value: "1K+",
    icon: BookOpen,
  },
  {
    label: "Departments",
    value: "12",
    icon: GraduationCap,
  },
];

export default function HeroStats() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="min-w-[150px] rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl"
        >
          <div className="mb-3 flex items-center gap-2 text-cyan-300">
            <Icon size={18} />
            <span className="text-sm">{label}</span>
          </div>

          <h3 className="text-2xl font-bold text-white">{value}</h3>
        </div>
      ))}
    </div>
  );
}