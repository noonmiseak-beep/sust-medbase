import { FileText } from "lucide-react";
import Link from "next/link";

type ResourceCardProps = {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  pdfUrl?: string;
  externalUrl?: string;
};

export default function ResourceCard({
  id,
  title,
  subtitle,
  type,
  pdfUrl,
  externalUrl,
}: ResourceCardProps) {
  const isPdf = Boolean(pdfUrl && pdfUrl.trim());
  const isExternal = Boolean(
    externalUrl && externalUrl.trim()
  );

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

      {isPdf ? (
        <Link
          href={`/academic/resource/${id}`}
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
        </Link>
      ) : isExternal ? (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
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
        </a>
      ) : (
        <button
          disabled
          className="
            cursor-not-allowed
            rounded-lg
            border border-white/10
            px-4
            py-2
            text-sm
            text-white/40
          "
        >
          Unavailable
        </button>
      )}
    </div>
  );
}