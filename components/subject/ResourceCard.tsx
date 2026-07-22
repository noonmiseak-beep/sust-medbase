import { FileText } from "lucide-react";

type ResourceCardProps = {
  title: string;
  subtitle: string;
  type: string;
  pdfUrl?: string;
};

export default function ResourceCard({
  title,
  subtitle,
  type,
  pdfUrl,
}: ResourceCardProps) {
  const hasPdf = Boolean(pdfUrl && pdfUrl.trim());

  const handleOpenPdf = () => {
    if (!hasPdf) {
      return;
    }

    if (typeof window !== "undefined") {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className="
      flex
      items-center
      justify-between
      gap-5
      rounded-2xl
      border border-white/10
      bg-white/[0.05]
      p-5
      transition-all
      duration-300
      hover:border-[#00BFA6]/40
      hover:bg-white/[0.08]
      "
    >
      <div className="flex items-center gap-5">

        <div
          className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-xl
          bg-[#00BFA6]/10
          text-[#7AF8EA]
          "
        >
          <FileText size={30} />
        </div>

        <div>
          <h3 className="font-bold">
            {title}
          </h3>

          <p className="mt-1 text-sm text-white/50">
            {subtitle}
          </p>

          <span className="mt-2 block text-xs text-[#7AF8EA]">
            {type}
          </span>
        </div>

      </div>

      <button
        type="button"
        onClick={hasPdf ? handleOpenPdf : undefined}
        className="
        rounded-lg
        border border-white/10
        px-4
        py-2
        text-sm
        text-[#7AF8EA]
        transition
        hover:bg-[#00BFA6]/10
        "
      >
        Open →
      </button>
    </div>
  );
}