"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Users, UserRoundPlus } from "lucide-react";

const cards = [
  {
    title: "Academic Hub",
    description: "Access lectures, notes, and study resources.",
    icon: BookOpen,
    link: "/academic",
  },
  {
    title: "SUST Community",
    description: "Connect with your colleagues and discussions.",
    icon: Users,
    link: "#",
  },
  {
    title: "Study Together",
    description: "Join study groups and collaborative sessions.",
    icon: UserRoundPlus,
    link: "#",
  },
];

export default function HeroDashboard() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {cards.map(({ title, description, icon: Icon, link }) => (
        <Link
          href={link}
          key={title}
          className="group block rounded-3xl border border-white/30 bg-[#06383C]/40 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#06383C]/90"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <Icon size={24} />
            </div>

            <ArrowUpRight
              size={18}
              className="text-cyan-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </div>

          <h3 className="mb-2 text-lg font-semibold text-white">
            {title}
          </h3>

          <p className="text-sm leading-6 text-slate-300">
            {description}
          </p>
        </Link>
      ))}
    </div>
  );
}