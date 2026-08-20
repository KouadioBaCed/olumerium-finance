import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { PILLARS } from "@/data/pillars";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";

export default function PillarsSection() {
  return (
    <section className="bg-offwhite py-28">
      <Container>
        <SectionHeader
          eyebrow="Nos engagements fondamentaux"
          title="Une exigence institutionnelle, à chaque étape."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => {
            const Icon = ICONS[pillar.icon] ?? DEFAULT_ICON;
            return (
              <Reveal key={pillar.id} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col bg-white p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-gold/60">{pillar.number}</span>
                    <Icon className="h-6 w-6 text-navy/40" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-slate">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
