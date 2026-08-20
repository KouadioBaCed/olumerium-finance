import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ValuesSection from "@/components/sections/ValuesSection";
import EngagementSection from "@/components/sections/EngagementSection";

export const metadata: Metadata = {
  title: "Nos valeurs",
  description:
    "Les valeurs d’OLUMERIUM FINANCE : intégrité, excellence, innovation, rigueur et partenariat.",
};

export default function ValuesPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Nos valeurs" />
      <ValuesSection />
      <EngagementSection />
    </>
  );
}
