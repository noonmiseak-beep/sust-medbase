import Link from "next/link";

export default function LoginButton() {
  return (
    <Link
      href="/login"
      className="
        group
        relative
        overflow-hidden
        w-full
        md:w-auto
        rounded-full
        border border-[#37E8D5]/40
        bg-white/5
        px-6
        py-2.5
        text-center
        text-sm
        font-semibold
        text-white
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-[#37E8D5]/70
        hover:bg-[#37E8D5]/10
        hover:shadow-[0_0_25px_rgba(55,232,213,0.25)]
      "
    >
      <span className="relative z-10">
        Login
      </span>

      <span
        className="
          absolute
          inset-0
          -translate-x-full
          bg-gradient-to-r
          from-transparent
          via-[#37E8D5]/20
          to-transparent
          transition-transform
          duration-700
          group-hover:translate-x-full
        "
      />
    </Link>
  );
}