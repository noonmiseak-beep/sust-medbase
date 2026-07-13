type SubjectHeaderProps = {
  year: string;
  semester: string;
  subjectName: string;
};

export default function SubjectHeader({
  year,
  semester,
  subjectName,
}: SubjectHeaderProps) {
  return (
    <section
      className="
      mx-auto
      mb-6
      max-w-3xl
      rounded-[24px]
      border border-white/10
      bg-white/[0.06]
      p-6
      text-center
      backdrop-blur-2xl
      "
    >
      <span className="text-sm text-[#7AF8EA]">
        {year} • {semester}
      </span>

      <h1 className="mt-3 text-4xl font-extrabold capitalize">
        {subjectName}
      </h1>

      <p className="mt-2 text-sm text-white/60">
        Explore lectures, notes, references and educational resources.
      </p>
    </section>
  );
}