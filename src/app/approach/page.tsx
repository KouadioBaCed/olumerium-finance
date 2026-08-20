import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ApproachSection from "@/components/sections/ApproachSection";
import PillarsSection from "@/components/sections/PillarsSection";
import CTAContact from "@/components/sections/CTAContact";

export const metadata: Metadata = {
  title: "Notre approche",
  description:
    "Découvrez la méthodologie d’OLUMERIUM FINANCE : écoute, analyse, exécution rigoureuse et création de valeur.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre approche"
        title="Une méthode rigoureuse au service de nos clients."
        description="Nous combinons expertise locale, standards internationaux et innovation pour offrir des solutions financières adaptées."
      />
      <ApproachSection />
      <PillarsSection />
      <CTAContact />
    </>
  );
}
