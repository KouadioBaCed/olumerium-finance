import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import VisionSection from "@/components/sections/VisionSection";
import MissionSection from "@/components/sections/MissionSection";
import ValuesSection from "@/components/sections/ValuesSection";
import EngagementSection from "@/components/sections/EngagementSection";
import GroupLinkSection from "@/components/sections/GroupLinkSection";
import CEOMessage from "@/components/sections/CEOMessage";
import { COMPANY, INTRO_PARAGRAPHS } from "@/data/company";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez OLUMERIUM FINANCE : notre positionnement, notre vision, notre mission et nos valeurs en tant que branche financière du Groupe OLUMERIUM.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Qui sommes-nous ?"
        description={COMPANY.positioning}
      />

      <section className="bg-white py-24">
        <Container className="max-w-3xl">
          <Reveal className="space-y-6 border-l-2 border-gold pl-8">
            {INTRO_PARAGRAPHS.map((p) => (
              <p key={p} className="font-body text-lg leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <CEOMessage />
      <VisionSection />
      <MissionSection />
      <ValuesSection />
      <EngagementSection />
      <GroupLinkSection />
    </>
  );
}
