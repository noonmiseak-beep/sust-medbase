import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/Home/Hero";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-x-hidden selection:bg-brand-teal selection:text-white">
        <Hero />
      </main>
    </>
  );
}