import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import BrandMotif from "@/components/ui/BrandMotif";
import Button from "@/components/ui/Button";
import { CLOSING_STATEMENT } from "@/data/company";

export default function CTAContact() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-28 text-white">
      <BrandMotif variant="arcs" className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 opacity-40" />
      <Container className="relative max-w-3xl text-center">
        <Reveal className="mx-auto">
          <p className="font-display text-2xl italic leading-snug text-gold-light md:text-3xl">
            « {CLOSING_STATEMENT} »
          </p>
          <h2 className="mt-8 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Échangeons sur votre projet.
          </h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="gold">
              Échanger avec nos équipes
            </Button>
            <Button href="/solutions" variant="outline-light">
              Découvrir nos solutions
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
