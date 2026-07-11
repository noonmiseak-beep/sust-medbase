"use client";

import { useEffect, useState } from "react";

export default function ClickRipple() {
  const [ripple, setRipple] = useState<{
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      setRipple({
        x: e.clientX,
        y: e.clientY,
      });

      setTimeout(() => {
        setRipple(null);
      }, 500);
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  if (!ripple) return null;

  return (
    <span
      className="pointer-events-none fixed z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border border-[#37E8D5] bg-[#37E8D5]/20"
      style={{
        left: ripple.x,
        top: ripple.y,
      }}
    />
  );
}