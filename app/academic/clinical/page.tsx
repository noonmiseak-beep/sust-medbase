import ClinicalGrid from "@/components/academic/ClinicalGrid";
import ClinicalHero from "@/components/academic/ClinicalHero";

export default function ClinicalPage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-16">
      <ClinicalHero />
      <ClinicalGrid />
    </main>
  );
}