import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import SolutionExplorer from "@/components/finance/SolutionExplorer";

export default function SolutionsSection() {
  return (
    <section id="solutions" className="bg-white py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Nos solutions financières"
            title="Une gamme complète de solutions financières."
            description="Sept expertises complémentaires pour accompagner chaque étape du développement de nos clients."
          />
          <Button href="/solutions" variant="outline-dark" className="shrink-0">
            Toutes les solutions
          </Button>
        </div>

        <div className="mt-16">
          <SolutionExplorer />
        </div>
      </Container>
    </section>
  );
}
