type CategoryHeroProps = {
  title: string;
  description: string;
};

export default function CategoryHero({
  title,
  description,
}: CategoryHeroProps) {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pt-24 pb-14 text-center">
      <span className="mb-4 rounded-full border border-[#00BFA6]/20 bg-[#00BFA6]/10 px-4 py-2 text-sm font-medium text-[#37E8D5]">
        Academic Hub
      </span>

      <h1 className="text-4xl font-bold text-white md:text-5xl">
        {title}
      </h1>

      <p className="mt-5 max-w-2xl text-slate-400 md:text-lg">
        {description}
      </p>
    </section>
  );
}