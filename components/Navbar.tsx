import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="SUMSA Logo"
            width={50}
            height={50}
          />

          <div>
            <h1 className="text-xl font-bold text-[#12304A]">
              SUST MedBase
            </h1>

            <p className="text-xs text-gray-500">
              Official Platform of SUMSA
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="hidden gap-8 text-sm font-medium text-gray-700 md:flex">
          <a href="#">Home</a>
          <a href="#">Academic Hub</a>
          <a href="#">SUMSA</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </nav>
  );
}