import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FinancialSolution } from "@/types";

export default function SolutionCard({ solution }: { solution: FinancialSolution }) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group flex h-full flex-col border border-navy/10 bg-white p-8 transition-all duration-500 hover:border-gold/60 hover:shadow-[0_24px_48px_-28px_rgba(6,26,58,0.22)]"
    >
      <span className="font-display text-4xl text-gold/50 transition-colors group-hover:text-gold">
        {solution.number}
      </span>
      <h3 className="mt-6 font-display text-xl font-semibold text-navy">{solution.title}</h3>
      <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-slate">
        {solution.shortDescription}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        Découvrir
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
