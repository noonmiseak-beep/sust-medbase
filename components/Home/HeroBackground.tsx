import backgroundImage from "public/images/mm.png";

export default function HeroBackground() {
  return (
    <>
      {/* Mobile Premium Background */}
<div className="fixed inset-0 bg-[#061A22] md:hidden" />


{/* Mobile Aurora Glow */}
<div
  className="
    absolute
    left-1/2
    top-10
    -z-20
    h-[360px]
    w-[360px]
    -translate-x-1/2
    rounded-full
    bg-[#37E8D5]/15
    blur-[130px]
    md:hidden
  "
/>


{/* Mobile Secondary Glow */}
<div
  className="
    absolute
    bottom-20
    right-[-80px]
    -z-20
    h-[260px]
    w-[260px]
    rounded-full
    bg-cyan-500/10
    blur-[120px]
    md:hidden
  "
/>

      {/* Desktop Base Background */}
      <div className="absolute inset-0 -z-30 hidden bg-[#09535C] md:block" />


      {/* Desktop Image Background */}
      <div
        className="
          fixed
          inset-0
          hidden
          bg-cover
          bg-center
          bg-no-repeat
          blur
          brightness-75
          md:block
        "
        style={{
          backgroundImage: "url('/images/mm.png')",
        }}
      />


      {/* Desktop Vignette */}
      <div
        className="
          absolute
          inset-0
          -z-10
          hidden
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#09535C]
          md:block
        "
      />


      {/* Mobile Vignette (lighter) */}
      <div
        className="
          absolute
          inset-0
          -z-10
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#09535C]/70
          md:hidden
        "
      />
    </>
  );
}