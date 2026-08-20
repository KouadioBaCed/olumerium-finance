import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { COMMITMENTS } from "@/data/engagements";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";

export default function EngagementSection() {
  return (
    <section className="bg-offwhite py-28">
      <Container>
        <SectionHeader eyebrow="Notre engagement" title="Des principes qui guident chacune de nos décisions." />

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          {COMMITMENTS.map((c, i) => {
            const Icon = ICONS[c.icon] ?? DEFAULT_ICON;
            return (
              <Reveal key={c.id} delay={(i % 2) * 0.08} className="flex items-start gap-5 border-b border-navy/10 pb-8">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <p className="font-display text-xl font-medium leading-snug text-navy md:text-2xl">
                  {c.title}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
