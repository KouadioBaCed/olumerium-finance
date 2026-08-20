import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import BrandMotif from "@/components/ui/BrandMotif";
import { INTRO_PARAGRAPHS } from "@/data/company";

export default function Introduction() {
  return (
    <section className="bg-white py-28">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Présentation
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-navy md:text-4xl">
            Le partenaire financier de référence pour une Afrique en mouvement.
          </h2>
          <div className="mt-8 space-y-5 border-l-2 border-gold/50 pl-7">
            {INTRO_PARAGRAPHS.map((p) => (
              <p key={p} className="font-body text-base leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative aspect-[4/5] w-full border border-navy/10 bg-navy-gradient">
          <BrandMotif variant="chart" className="absolute bottom-10 left-10 right-10 h-32 opacity-70" />
          <BrandMotif variant="arcs" className="absolute -right-10 -top-10 h-64 w-64 opacity-60" />
          <div className="absolute inset-0 flex flex-col justify-end p-10">
            <span className="font-display text-5xl font-semibold text-gold-light">15+</span>
            <span className="mt-2 font-label text-[11px] uppercase tracking-[0.2em] text-white/70">
              Pays d’intervention en Afrique
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
