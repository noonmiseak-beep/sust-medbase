import HeroBackground from "./HeroBackground";
import FloatingMedicalIcons from "./FloatingMedicalIcons";
import HeroDashboard from "./HeroDashboard";
import HeroStats from "./HeroStats";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#071722]">
      <HeroBackground />
      <FloatingMedicalIcons />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          
          {/* البوكس الي فوف دا  */}
          
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7AF8EA] shadow-[0_0_20px_rgba(0,191,166,0.25)] backdrop-blur-xl mb-6">
            <svg
              viewBox="0 0 25 25"
              className="h-5 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.1 2.7 3 6 3s6-1.9 6-3v-5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            SUST SUMSA
          </span>
          <div>

            <h1 className="mt-0 text-5xl font-bold leading-tight text-white lg:text-7xl">
              Official Platform <br />
              For SUMSA
              
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Your complete medical learning platform for lectures, notes,
              community, and collaborative studying.
            </p>


            <HeroStats />
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center lg:justify-end">
          <HeroDashboard />
        </div>

        </div>
      </div>
    </section>
  );
}