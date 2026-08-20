import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import PartnerLogo from "@/components/finance/PartnerLogo";
import { PARTNERS, PARTNERS_NOTE } from "@/data/partners";

export default function PartnersSection() {
  return (
    <section className="border-y border-navy/10 bg-white py-24">
      <Container>
        <SectionHeader
          eyebrow="Un réseau financier international"
          title="Un réseau de relations stratégiques."
          description="Références mentionnées à titre indicatif, en attente de confirmation et de validation officielle avant publication."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {PARTNERS.map((partner) => (
              <PartnerLogo key={partner.id} partner={partner} />
            ))}
          </div>
          <p className="mt-10 text-center font-body text-sm italic text-slate">{PARTNERS_NOTE}</p>
        </Reveal>
      </Container>
    </section>
  );
}
