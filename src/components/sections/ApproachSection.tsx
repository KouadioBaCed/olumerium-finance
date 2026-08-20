import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ProcessStep from "@/components/finance/ProcessStep";
import { APPROACH_STEPS } from "@/data/approach";
import { APPROACH_INTRO } from "@/data/company";

export default function ApproachSection() {
  return (
    <section className="bg-white py-28">
      <Container>
        <SectionHeader
          eyebrow="Notre approche"
          title="Une approche fondée sur l’expertise et la proximité."
          description={APPROACH_INTRO}
        />

        <div className="mt-16 max-w-2xl">
          {APPROACH_STEPS.map((step, i) => (
            <ProcessStep
              key={step.id}
              step={step}
              isLast={i === APPROACH_STEPS.length - 1}
              delay={i * 0.05}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
