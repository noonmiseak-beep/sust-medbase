import Link from "next/link";

export default function HeroDashboard() {
  const portals = [
    {
      icon: "📚",
      title: "Academic Hub",
      description: "Notes, books, quizzes, OSCE and clinical resources.",
      status: "Available Now",
      active: true,
      href: "/academic",
    },
    {
      icon: "👥",
      title: "SUST Community",
      description: "Announcements, events and student activities.",
      status: "Version 2",
      active: false,
    },
    {
      icon: "🤝",
      title: "Study Together",
      description: "Collaborative learning and study groups.",
      status: "Version 3",
      active: false,
    },
  ];

  return (
    <div className="hero-animate hero-animate-delay-4 w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl shadow-gray-200/80 transition-transform duration-500 hover:-translate-y-1">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-brand-dark">
          Explore SUST MedBase
        </h3>

        <p className="mt-1 text-sm text-brand-gray">
          Choose your learning space
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {portals.map((portal) => {
          const content = (
            <>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-brand-teal p-2 text-lg text-white">
                  {portal.icon}
                </div>

                <div>
                  <h4 className="font-bold text-brand-dark">
                    {portal.title}
                  </h4>

                  <p className="mt-1 text-xs text-brand-gray">
                    {portal.description}
                  </p>

                  <span
                    className={`mt-2 block text-xs font-semibold ${
                      portal.active
                        ? "text-brand-teal"
                        : "text-brand-gray"
                    }`}
                  >
                    {portal.status}
                  </span>
                </div>
              </div>
            </>
          );

          const className = `block rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
            portal.active
              ? "border-brand-teal/30 bg-brand-teal-light/30"
              : "border-gray-100 bg-white"
          }`;

          return portal.href ? (
            <Link
              key={portal.title}
              href={portal.href}
              className={className}
            >
              {content}
            </Link>
          ) : (
            <div key={portal.title} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}