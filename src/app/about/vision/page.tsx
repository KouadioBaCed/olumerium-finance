import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import VisionSection from "@/components/sections/VisionSection";
import PillarsSection from "@/components/sections/PillarsSection";

export const metadata: Metadata = {
  title: "Notre vision",
  description:
    "La vision d’OLUMERIUM FINANCE : être le partenaire financier de référence en Afrique.",
};

export default function VisionPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Notre vision" />
      <VisionSection />
      <PillarsSection />
    </>
  );
}
