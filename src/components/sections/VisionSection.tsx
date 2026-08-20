import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import BrandMotif from "@/components/ui/BrandMotif";
import { VISION_TEXT } from "@/data/company";

export default function VisionSection() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-32 text-white">
      <BrandMotif variant="arcs" className="pointer-events-none absolute -left-32 bottom-0 h-[480px] w-[480px] opacity-40" />
      <BrandMotif variant="grid" className="pointer-events-none absolute inset-0 h-full w-full opacity-15" />
      <Container className="relative max-w-4xl">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-light">
            <span className="h-px w-10 bg-gold-light" />
            Notre vision
          </p>
          <p className="font-display text-3xl font-medium italic leading-[1.35] text-white md:text-5xl">
            « {VISION_TEXT} »
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
