import { ReactNode } from "react";

type SubjectHeaderProps = {
  year: string;
  semester: string;
  subjectName: string;

  creditHours?: number;

  icon?: ReactNode;
  titleColor?: string;
  subtitle?: string;
};

export default function SubjectHeader({
  year,
  semester,
  subjectName,
  creditHours,
  icon,
  titleColor = "text-white",
  subtitle = "Explore lectures, notes, references and educational resources.",
}: SubjectHeaderProps) {
  return (
    <section
      className="
        mx-auto
        mb-6
        max-w-3xl
        rounded-[24px]
        border
        border-white/10
        bg-white/[0.06]
        p-6
        text-center
        backdrop-blur-2xl
      "
    >
      {(year || semester) && (
        <span className="text-sm text-[#7AF8EA]">
          {creditHours} Credit Hours • Semester{" "}
          {semester.replace("semester-", "")}
        </span>
      )}

      {icon && (
        <div className="mt-5 flex justify-center">
          {icon}
        </div>
      )}

      <h1
        className={`mt-4 text-4xl font-extrabold capitalize ${titleColor}`}
      >
        {subjectName}
      </h1>

      <p className="mt-2 text-sm text-white/60">
        {subtitle}
      </p>
    </section>
  );
}