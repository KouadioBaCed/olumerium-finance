import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import MissionSection from "@/components/sections/MissionSection";
import ApproachSection from "@/components/sections/ApproachSection";

export const metadata: Metadata = {
  title: "Notre mission",
  description:
    "La mission d’OLUMERIUM FINANCE : fournir des solutions financières innovantes et responsables pour soutenir la croissance en Afrique.",
};

export default function MissionPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Notre mission" />
      <MissionSection />
      <ApproachSection />
    </>
  );
}
