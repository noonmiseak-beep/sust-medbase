export default function CategoryGrid() {
  const categories = [
    {
      title: "Fundamental Subjects",
      description:
        "Anatomy, Physiology, Biochemistry, Histology, Embryology, Pathology and more.",
      icon: "🧬",
    },
    {
      title: "Clinical Subjects",
      description:
        "Medicine, Surgery, Pediatrics, Obstetrics & Gynecology and all clinical rotations.",
      icon: "🩺",
    },
    {
      title: "Learning Resources",
      description:
        "Books, summaries, videos, question banks, OSCE, recalls and extra resources.",
      icon: "📖",
    },
  ];

  return (
    <section className="relative z-10 mx-auto mt-10 max-w-7xl px-6 pb-24">
      <div className="grid gap-8 md:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.title}
            className="group rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:border-[#00BFA6]/50 hover:bg-white/15"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00BFA6]/20 text-3xl">
              {category.icon}
            </div>

            <h3 className="text-2xl font-bold text-white">
              {category.title}
            </h3>

            <p className="mt-4 leading-7 text-white/70">
              {category.description}
            </p>

            <button className="mt-8 rounded-xl bg-[#00BFA6] px-5 py-3 font-semibold text-white transition hover:scale-105">
              Explore →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}