import backgroundImage from "public/images/mm.png";

export default function HeroBackground() {
  return (
    <>
      {/* Base Background */}
      <div className="absolute inset-0 -z-30 bg-[#071722]" />

      {/* Aurora Glow */}
      <div className="absolute left-0 top-0 -z-20 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[140px]" />

      <div className="absolute right-0 top-24 -z-20 h-[450px] w-[450px] rounded-full bg-sky-400/10 blur-[150px]" />

      <div className="absolute bottom-0 left-1/2 -z-20 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-[170px]" />
    
     {/* Page Background */}
      <div
        className="
          fixed
          inset-0
          bg-cover
          bg-center
          bg-no-repeat
          blur
          brightness-75
          placeholder:text-slate-300
        "
        style={{
          backgroundImage: "url('/images/mm.png')",
        }}
      />
      {/* Grid Overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[#071722]" />
    </>
  );
}