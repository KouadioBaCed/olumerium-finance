import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import BrandMotif from "@/components/ui/BrandMotif";
import { COMPANY } from "@/data/company";

export default function GroupLinkSection() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-24 text-white">
      <BrandMotif variant="grid" className="pointer-events-none absolute inset-0 h-full w-full opacity-15" />
      <Container className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <Reveal className="max-w-2xl">
          <p className="mb-4 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
            <span className="h-px w-8 bg-gold-light" />
            Une société du Groupe Olumerium
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight md:text-4xl">
            Une force financière au sein d’un groupe panafricain.
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-white/75">
            OLUMERIUM FINANCE est la branche financière du Groupe OLUMERIUM,
            groupe multinational panafricain présent dans plusieurs secteurs
            stratégiques du continent.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={COMPANY.groupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 border border-gold px-8 py-4 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition-all hover:bg-gold hover:text-navy"
          >
            Découvrir Olumerium Group
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
