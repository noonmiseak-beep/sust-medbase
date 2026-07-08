import FeatureCard from "@/components/ui/FeatureCard";

const features = [
  {
    title: "Lecture Notes",
    description:
      "Clean, organized notes by subject, block, and learning objective.",
    icon: "🗂️",
  },
  {
    title: "Study Summaries",
    description:
      "High-yield explanations that compress complex topics into reviewable guides.",
    icon: "📝",
  },
  {
    title: "Quiz Bank",
    description:
      "Practice questions with focused revision paths for exams and modules.",
    icon: "🎯",
  },
  {
    title: "Past Papers",
    description:
      "Previous exams and recall files arranged so students can prepare strategically.",
    icon: "📚",
  },
  {
    title: "OSCE Materials",
    description:
      "Station checklists, examination steps, and quick clinical practice prompts.",
    icon: "🏥",
  },
  {
    title: "Clinical Cases",
    description:
      "Case-based learning for clinical reasoning, diagnosis, and management plans.",
    icon: "🩺",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">
          Study System
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
          A calmer way to manage every medical school resource
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-gray sm:text-lg">
          From lecture notes to clinical cases, SUST MedBase turns scattered
          material into a premium study workspace built for exam momentum.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
