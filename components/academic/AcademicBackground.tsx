export default function AcademicBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Layer 1 — Base */}
      <div className="absolute inset-0 bg-[#071722]" />


      {/* Layer 2 — Large multi-direction gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#071722_0%,#0D2432_35%,#12304A_65%,#0A1D28_100%)]" />

        <div
        className="absolute inset-0 bg-cover bg-center opacity-100 blur-[4px]"
        style={{
          backgroundImage: "url('/images/academic-library-bg.png')",
        }}
      />

      {/* Layer 3 — Aurora lights (soft, elongated, off-canvas) */}
      <div className="pointer-events-none absolute -top-[26rem] right-[-22rem] h-[62rem] w-[46rem] rotate-[18deg] rounded-[50%] bg-[#00BFA6]/[0.10] blur-[190px]" />
      <div className="pointer-events-none absolute -bottom-[30rem] left-[-20rem] h-[56rem] w-[50rem] -rotate-[12deg] rounded-[50%] bg-[#37E8D5]/[0.08] blur-[190px]" />
      <div className="pointer-events-none absolute -bottom-[18rem] right-[-16rem] h-[40rem] w-[40rem] rotate-[8deg] rounded-[50%] bg-[#5EF2D5]/[0.05] blur-[170px]" />



      {/* Layer 4 — Centered radial light behind the Hero */}
      <div
        className="absolute left-1/2 top-[38%] h-[60rem] w-[80rem] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,191,166,0.10), rgba(0,191,166,0.04) 55%, transparent 75%)",
        }}
      />


      {/* Layer 5 — Medical mesh (subtle overlapping radial gradients) */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 60% 40% at 15% 20%, rgba(0,191,166,0.05), transparent 60%),
            radial-gradient(ellipse 50% 35% at 85% 15%, rgba(94,242,213,0.045), transparent 60%),
            radial-gradient(ellipse 55% 45% at 25% 85%, rgba(18,48,74,0.5), transparent 65%),
            radial-gradient(ellipse 45% 40% at 90% 80%, rgba(0,191,166,0.04), transparent 60%)
          `,
        }}
      />

      {/* Layer 6 — Fine grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      

      {/* Layer 7 — CSS-only noise texture */}
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `
            radial-gradient(rgba(255,255,255,0.9) 0.6px, transparent 0.6px),
            radial-gradient(rgba(255,255,255,0.6) 0.6px, transparent 0.6px)
          `,
          backgroundSize: "3px 3px, 5px 5px",
          backgroundPosition: "0 0, 1.5px 2.5px",
        }}
      />

      {/* Layer 8 — Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(3,10,16,0.55) 100%)",
        }}
      />
      
      <div className="absolute inset-0 bg-black/10" />
    </div>
  );
}