"use client";

interface SubjectSectionsProps {
  sections: string[];
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function SubjectSections({
  sections,
  activeSection,
  onSectionChange,
}: SubjectSectionsProps) {
  if (sections.length <= 1) return null;

  return (
    <div className="mb-6 overflow-x-auto">
      <div className="flex w-max gap-3 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
        {sections.map((section) => {
          const active = activeSection === section;

          return (
            <button
              key={section}
              onClick={() => onSectionChange(section)}
              className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active
                  ? "bg-[#00BFA6] text-[#071722] shadow-[0_0_20px_rgba(55,232,213,0.35)]"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {section}
            </button>
          );
        })}
      </div>
    </div>
  );
}