import type { ApproachStep } from "@/types";
import Reveal from "@/components/ui/Reveal";

export default function ProcessStep({
  step,
  isLast,
  delay = 0,
}: {
  step: ApproachStep;
  isLast?: boolean;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="relative flex gap-6 pb-14 last:pb-0 md:gap-10">
      {!isLast && (
        <span className="absolute left-[27px] top-16 h-full w-px bg-navy/10 md:left-[35px]" aria-hidden="true" />
      )}
      <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/50 font-display text-xl text-gold md:h-[70px] md:w-[70px] md:text-2xl">
        {step.number}
      </span>
      <div className="pt-2">
        <h3 className="font-display text-2xl font-semibold text-navy md:text-3xl">{step.title}</h3>
        <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-slate">
          {step.description}
        </p>
      </div>
    </Reveal>
  );
}
