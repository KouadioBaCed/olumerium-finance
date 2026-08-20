"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import BrandMotif from "@/components/ui/BrandMotif";
import ValueCard from "@/components/finance/ValueCard";
import { VALUES } from "@/data/values";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";
import { EASE } from "@/lib/motion";

export default function ValuesSection() {
  const [active, setActive] = useState(0);
  const value = VALUES[active];
  const Icon = ICONS[value.icon] ?? DEFAULT_ICON;

  return (
    <section className="bg-offwhite py-28">
      <Container>
        <SectionHeader eyebrow="Nos valeurs" title="Les principes qui guident notre action." />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            {VALUES.map((v, i) => (
              <ValueCard key={v.id} value={v} active={active === i} onSelect={() => setActive(i)} />
            ))}
          </div>

          <div className="relative min-h-[280px] overflow-hidden border border-navy/10 bg-navy-gradient p-10 text-white">
            <BrandMotif variant="arcs" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 opacity-50" />
            <AnimatePresence mode="wait">
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative"
              >
                <Icon className="h-9 w-9 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-6 font-display text-2xl font-semibold">{value.title}</p>
                <p className="mt-4 max-w-md font-body text-base leading-relaxed text-white/80">
                  {value.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
