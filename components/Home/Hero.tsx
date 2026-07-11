import HeroBackground from "./HeroBackground";
import FloatingMedicalIcons from "./FloatingMedicalIcons";
import HeroDashboard from "./HeroDashboard";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#071722]">
      <HeroBackground />
      <FloatingMedicalIcons />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          
          {/* Left */}
          <div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              SUST MedBase
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-white lg:text-7xl">
              Learn Smarter.
              <br />
              Study Better.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Your complete medical learning platform for lectures, notes,
              community, and collaborative studying.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-xl bg-cyan-400 px-7 py-3 font-semibold text-slate-900 transition hover:scale-105">
                Get Started
              </button>

              <button className="rounded-xl border border-white/10 bg-white/5 px-7 py-3 text-white backdrop-blur-xl transition hover:bg-white/10">
                Explore
              </button>
            </div>

            <HeroStats />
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