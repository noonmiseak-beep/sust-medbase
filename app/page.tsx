import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC]">
        <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
          <h1 className="text-5xl font-bold text-[#12304A]">
            SUST MedBase
          </h1>

          <p className="mt-4 text-xl text-[#13A89E]">
            The Official Digital Platform of SUMSA
          </p>

          <p className="mt-6 max-w-2xl text-gray-600">
            A centralized platform where medical students can easily access
            lectures, notes, exams, and academic resources.
          </p>

          <input
            type="text"
            placeholder="Search lectures, notes, exams..."
            className="mt-10 w-full max-w-2xl rounded-xl border border-gray-300 bg-white px-5 py-4 shadow-sm outline-none focus:border-[#13A89E]"
          />
        </section>
      </main>
    </>
  );
}