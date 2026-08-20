import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import SectorCard from "@/components/finance/SectorCard";
import { SECTORS } from "@/data/sectors";

export default function SectorsSection() {
  return (
    <section className="bg-offwhite py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Secteurs d’intervention"
            title="Des expertises financières au service des secteurs stratégiques."
          />
          <Button href="/sectors" variant="outline-dark" className="shrink-0">
            Tous les secteurs
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {SECTORS.map((sector, i) => (
            <Reveal key={sector.id} delay={(i % 4) * 0.06}>
              <SectorCard sector={sector} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
