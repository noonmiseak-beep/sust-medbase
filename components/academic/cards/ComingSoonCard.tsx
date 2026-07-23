"use client";

import { Lock } from "lucide-react";

interface ComingSoonCardProps {
  title: string;
  description: string;
}

export default function ComingSoonCard({
  title,
  description,
}: ComingSoonCardProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        w-full
        rounded-[24px]
        border
        border-white/12
        bg-white/[0.06]
        p-6
        backdrop-blur-2xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_0_40px_rgba(255,255,255,0.12)]
      "
    >
      {/* Glass reflection */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[24px]
          shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]
        "
      />

      {/* White edge glow */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-10
          bg-white/20
          blur-[45px]
          opacity-30
        "
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
            {title}
          </p>

          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/[0.05]
              text-[#7AF8EA]
            "
          >
            <Lock className="h-4 w-4" />
          </div>
        </div>

        <div
          className="
            mt-5
            rounded-2xl
            border
            border-white/8
            bg-white/[0.04]
            px-4
            py-6
            text-center
          "
        >
          <p className="text-sm font-medium text-white/70">
            Coming Soon
          </p>

          <p className="mt-2 text-xs text-white/50">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}