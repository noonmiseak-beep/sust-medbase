"use client";

import { useRouter } from "next/navigation";

type Props = {
  pdfUrl?: string;
};

export default function ResourceActions({
  pdfUrl,
}: Props) {
  const router = useRouter();

  return (
    <div className="mb-8 flex items-center justify-between">
      <button
        onClick={() => router.back()}
        className="
          rounded-xl
          border border-white/10
          px-4
          py-2
          text-sm
          text-white
          transition
          hover:bg-white/10
        "
      >
        ← Back
      </button>

      {pdfUrl && (
        <a
          href={`/api/pdf?url=${encodeURIComponent(pdfUrl)}`}
          download
          className="
            rounded-xl
            border border-[#00BFA6]/30
            bg-[#00BFA6]/10
            px-4
            py-2
            text-sm
            text-[#7AF8EA]
            transition
            hover:bg-[#00BFA6]/20
          "
        >
          Download ⬇
        </a>
      )}
    </div>
  );
}