import Button from "@/components/ui/Button";
import HeroDashboard from "@/components/sections/hero/HeroDashboard";


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-teal-light/30 via-white to-white pb-10 pt-10 lg:pt-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-2 lg:px-8">

        <div className="flex flex-col items-start space-y-5 text-left">

          <div className="hero-animate hero-animate-delay-1 inline-flex items-center gap-2 rounded-full border border-brand-teal/20 bg-brand-teal-light px-4 py-1.5 text-xs font-semibold text-brand-teal">
            <span>🎓</span>
            Official Platform of SUMSA — built for medical students
          </div>

          <h1 className="hero-animate hero-animate-delay-2 text-4xl font-extrabold tracking-tight text-brand-dark sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Everything a{" "}
            <span className="text-brand-teal">Medical Student</span> Needs In
            One Place
          </h1>

          <p className="hero-animate hero-animate-delay-3 max-w-xl text-lg leading-relaxed text-brand-gray">
            A digital hub that organizes medical learning resources,
            making studying easier, faster, and more structured.
          </p>


        </div>


        <div className="relative flex justify-center lg:justify-end">
          <HeroDashboard />
        </div>

      </div>
    </section>
  );
}