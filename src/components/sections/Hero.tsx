"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import BrandMotif from "@/components/ui/BrandMotif";
import { COMPANY } from "@/data/company";
import { EASE } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-gradient">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="absolute -right-24 top-1/2 h-[640px] w-[640px] -translate-y-1/2 opacity-60 md:-right-10"
        >
          <BrandMotif variant="arcs" className="h-full w-full" />
        </motion.div>
        <BrandMotif variant="grid" className="absolute inset-0 h-full w-full opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent to-navy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent" />
      </div>

      <Container className="relative z-10 pt-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-6 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-light"
        >
          <span className="h-px w-10 bg-gold-light" />
          Branche financière du Groupe Olumerium
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {COMPANY.taglineLines[0]}
          <br />
          <span className="text-gold-gradient">{COMPANY.taglineLines[1]}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
          className="mt-8 max-w-xl font-body text-lg leading-relaxed text-white/85 md:text-xl"
        >
          Des solutions financières innovantes et responsables pour accompagner
          les entreprises, les institutions et les projets qui façonnent
          l’Afrique de demain.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: EASE }}
          className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="/solutions"
            className="group inline-flex items-center justify-center gap-2.5 border border-gold bg-gold px-8 py-4 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-navy transition-all hover:bg-transparent hover:text-gold"
          >
            Nos solutions
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2.5 border border-white/30 px-8 py-4 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all hover:border-gold hover:text-gold"
          >
            Nous contacter
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10"
        >
          <a
            href={COMPANY.groupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-gold-light"
          >
            Découvrir Olumerium Group
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </Container>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-white/50 md:block"
        aria-hidden="true"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
