import Link from "next/link";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  className?: string;
};

const baseStyles =
  "inline-flex w-full items-center justify-center rounded-full px-8 py-3.5 text-sm font-bold transition-all sm:w-auto";

const variants = {
  primary:
    "bg-brand-teal text-white shadow-lg shadow-brand-teal/20 hover:bg-[#0f8f86] active:scale-[0.98]",
  secondary:
    "border border-gray-200 bg-white text-brand-dark shadow-sm hover:bg-gray-50 active:scale-[0.98]",
};

export default function Button({
  href = "#",
  variant = "primary",
  children,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
