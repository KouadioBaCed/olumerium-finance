import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import SolutionCard from "@/components/finance/SolutionCard";
import CTAContact from "@/components/sections/CTAContact";
import { SOLUTIONS } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Nos solutions financières",
  description:
    "Découvrez les sept solutions financières d’OLUMERIUM FINANCE : banque d’affaires, financement de projets, capital-investissement, conseil financier, gestion d’actifs, levée de fonds et finance durable.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos solutions"
        title="Nos solutions financières"
        description="Une gamme complète de solutions pour accompagner les entreprises, les institutions et les projets qui transforment l’Afrique."
      />

      <section className="bg-white py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution, i) => (
              <Reveal key={solution.slug} delay={(i % 3) * 0.08}>
                <SolutionCard solution={solution} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTAContact />
    </>
  );
}
