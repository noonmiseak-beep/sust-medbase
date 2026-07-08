type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-gray-100 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/20 hover:shadow-xl hover:shadow-brand-teal-light/40">
      <div className="mb-4 inline-flex rounded-xl bg-brand-bg-light p-3 text-2xl transition-colors duration-300 group-hover:bg-brand-teal-light">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-brand-dark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-gray">
        {description}
      </p>
    </article>
  );
}
