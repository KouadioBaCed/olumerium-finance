import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { MISSION_TEXT } from "@/data/company";

export default function MissionSection() {
  return (
    <section className="bg-white py-28">
      <Container className="max-w-4xl">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Notre mission
          </p>
          <p className="font-display text-2xl font-medium leading-[1.4] text-navy md:text-3xl">
            {MISSION_TEXT}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
