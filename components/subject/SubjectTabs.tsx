import {
  BookOpen,
  FileText,
  GraduationCap,
  NotebookPen,
  Video,
} from "lucide-react";

const tabs = [
  {
    name: "Lectures",
    icon: BookOpen,
  },
  {
    name: "Summaries & Notes",
    icon: NotebookPen,
  },
  {
    name: "Past Exams Papers",
    icon: FileText,
  },
  {
    name: "Recommended References",
    icon: GraduationCap,
  },
  {
    name: "Recommended Videos & Channels",
    icon: Video,
  },
];

type SubjectTabsProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function SubjectTabs({
  activeTab,
  onTabChange,
}: SubjectTabsProps) {
  return (
    <div className="flex flex-wrap gap-3 border-b border-white/10 pb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.name}
            onClick={() => onTabChange(tab.name)}
            className={`
              flex items-center gap-2 rounded-xl border px-4 py-3 text-sm
              transition-all duration-300
              ${
                activeTab === tab.name
                  ? "border-[#00BFA6]/40 bg-[#00BFA6]/20 text-[#7AF8EA]"
                  : "border-white/10 bg-white/[0.04] text-white/70 hover:border-[#00BFA6]/40 hover:text-[#7AF8EA]"
              }
            `}
          >
            <Icon size={17} />
            {tab.name}
          </button>
        );
      })}
    </div>
  );
}