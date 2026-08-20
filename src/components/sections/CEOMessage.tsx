import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { COMPANY } from "@/data/company";

export default function CEOMessage() {
  return (
    <section className="bg-white py-28">
      <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[280px_1fr]">
        <Reveal>
          <div className="aspect-[4/5] w-full border border-navy/10 bg-offwhite">
            <div className="flex h-full w-full items-center justify-center p-6">
              <p className="text-center font-label text-[11px] uppercase tracking-[0.15em] text-navy/40">
                Photographie officielle —
                <br />
                à intégrer
              </p>
            </div>
          </div>
          <p className="mt-5 font-display text-xl font-semibold text-navy">{COMPANY.ceoName}</p>
          <p className="font-label text-[11px] uppercase tracking-[0.15em] text-gold">{COMPANY.ceoTitle}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-4 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Message du Président-Directeur Général
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-navy md:text-4xl">
            Une vision financière au service de la croissance africaine
          </h2>
          <div className="mt-8 border-l-2 border-gold/50 pl-7">
            <p className="font-body text-base italic leading-relaxed text-slate">
              Le message du Président-Directeur Général sera intégré ici dès sa
              transmission officielle par la direction d’OLUMERIUM FINANCE.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
