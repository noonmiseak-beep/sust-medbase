// components/academic/CourseBadge.tsx
import React from 'react';

interface CourseBadgeProps {
  hours: number;
}

export const CourseBadge: React.FC<CourseBadgeProps> = ({ hours }) => {
  return (
    <span className="inline-flex items-center justify-center min-w-[34px] h-5 px-1.5 text-[10px] font-bold text-teal-100 bg-teal-950/60 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.5)] border border-teal-500/35 select-none font-mono">
      {hours}H
    </span>
  );
};