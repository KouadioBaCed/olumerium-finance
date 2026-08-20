import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import SectorCard from "@/components/finance/SectorCard";
import CTAContact from "@/components/sections/CTAContact";
import { SECTORS } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Secteurs",
  description:
    "Les secteurs stratégiques accompagnés par OLUMERIUM FINANCE : infrastructures, énergie, agro-industrie, industrie, immobilier, santé, technologies, transport, éducation, commerce, télécoms et tourisme.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs d’intervention"
        title="Des expertises financières au service des secteurs stratégiques."
        description="Notre équipe accompagne des acteurs engagés dans le développement de secteurs clés pour l’économie africaine."
      />

      <section className="bg-white py-24">
        <Container>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {SECTORS.map((sector, i) => (
              <Reveal key={sector.id} delay={(i % 4) * 0.06}>
                <SectorCard sector={sector} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTAContact />
    </>
  );
}
