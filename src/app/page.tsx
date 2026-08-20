import Hero from "@/components/sections/Hero";
import Introduction from "@/components/sections/Introduction";
import PillarsSection from "@/components/sections/PillarsSection";
import SolutionsSection from "@/components/sections/SolutionsSection";
import SectorsSection from "@/components/sections/SectorsSection";
import KeyStats from "@/components/sections/KeyStats";
import ApproachSection from "@/components/sections/ApproachSection";
import VisionSection from "@/components/sections/VisionSection";
import MissionSection from "@/components/sections/MissionSection";
import ValuesSection from "@/components/sections/ValuesSection";
import EngagementSection from "@/components/sections/EngagementSection";
import PartnersSection from "@/components/sections/PartnersSection";
import GroupLinkSection from "@/components/sections/GroupLinkSection";
import CTAContact from "@/components/sections/CTAContact";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <PillarsSection />
      <SolutionsSection />
      <SectorsSection />
      <KeyStats />
      <ApproachSection />
      <VisionSection />
      <MissionSection />
      <ValuesSection />
      <EngagementSection />
      <PartnersSection />
      <GroupLinkSection />
      <CTAContact />
    </>
  );
}
