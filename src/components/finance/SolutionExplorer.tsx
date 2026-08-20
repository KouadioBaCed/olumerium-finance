"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function SolutionExplorer() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const solution = SOLUTIONS[active];
  const Icon = ICONS[solution.icon] ?? DEFAULT_ICON;

  return (
    <div>
      {/* Desktop: vertical list + detail panel */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
        <ul className="border-t border-navy/10">
          {SOLUTIONS.map((s, i) => (
            <li key={s.slug} className="border-b border-navy/10">
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-current={active === i}
                className={cn(
                  "flex w-full items-center gap-5 py-5 text-left transition-colors",
                  active === i ? "text-navy" : "text-navy/45 hover:text-navy/70"
                )}
              >
                <span
                  className={cn(
                    "font-display text-lg transition-colors",
                    active === i ? "text-gold" : "text-navy/25"
                  )}
                >
                  {s.number}
                </span>
                <span className="font-display text-xl font-semibold md:text-2xl">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative min-h-[420px] border border-navy/10 bg-offwhite p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={solution.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="flex items-center gap-4">
                <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-display text-3xl text-gold/60">{solution.number}</span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-semibold text-navy">{solution.title}</h3>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate">
                {solution.description}
              </p>
              <ul className="mt-8 space-y-2.5">
                {solution.expertise.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-navy/70">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/solutions/${solution.slug}`}
                className="group mt-10 inline-flex items-center gap-2.5 border border-gold px-7 py-3.5 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition-all hover:bg-gold hover:text-navy"
              >
                En savoir plus
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile / tablet: accordion */}
      <div className="divide-y divide-navy/10 border-t border-navy/10 lg:hidden">
        {SOLUTIONS.map((s, i) => {
          const isOpen = openMobile === i;
          const ItemIcon = ICONS[s.icon] ?? DEFAULT_ICON;
          return (
            <div key={s.slug}>
              <button
                type="button"
                onClick={() => setOpenMobile(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="flex items-center gap-4">
                  <span className="font-display text-lg text-gold">{s.number}</span>
                  <span className="font-display text-xl font-semibold text-navy">{s.title}</span>
                </span>
                <ChevronDown
                  className={cn("h-5 w-5 shrink-0 text-navy/50 transition-transform duration-300", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8">
                      <ItemIcon className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
                      <p className="mt-4 font-body text-sm leading-relaxed text-slate">{s.description}</p>
                      <Link
                        href={`/solutions/${s.slug}`}
                        className="mt-6 inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"
                      >
                        En savoir plus
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
