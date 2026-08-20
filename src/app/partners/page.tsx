import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import PartnerLogo from "@/components/finance/PartnerLogo";
import GroupLinkSection from "@/components/sections/GroupLinkSection";
import CTAContact from "@/components/sections/CTAContact";
import { PARTNERS, PARTNERS_NOTE } from "@/data/partners";

export const metadata: Metadata = {
  title: "Partenaires",
  description:
    "Le réseau financier international d’OLUMERIUM FINANCE : institutions et partenaires financiers en Afrique et à l’international.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partenaires"
        title="Un réseau financier international"
        description="Références mentionnées à titre indicatif, en attente de confirmation et de validation officielle avant publication."
      />

      <section className="bg-white py-24">
        <Container>
          <Reveal>
            <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {PARTNERS.map((partner) => (
                <div key={partner.id} className="border-b border-navy/10 pb-6">
                  <PartnerLogo partner={partner} />
                  {partner.fullName && (
                    <p className="mt-1.5 font-body text-xs text-slate">{partner.fullName}</p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-12 font-body text-sm italic text-slate">{PARTNERS_NOTE}</p>
          </Reveal>
        </Container>
      </section>

      <GroupLinkSection />
      <CTAContact />
    </>
  );
}
