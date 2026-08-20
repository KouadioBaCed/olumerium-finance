import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import BrandMotif from "@/components/ui/BrandMotif";
import CTAContact from "@/components/sections/CTAContact";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.shortDescription,
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const Icon = ICONS[solution.icon] ?? DEFAULT_ICON;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-gradient pb-24 pt-40 text-white">
        <BrandMotif
          variant="arcs"
          className="pointer-events-none absolute -right-24 top-16 h-[380px] w-[380px] opacity-35"
        />
        <Container className="relative">
          <Link
            href="/solutions"
            className="mb-10 inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Toutes les solutions
          </Link>

          <Reveal>
            <div className="flex items-center gap-4">
              <Icon className="h-9 w-9 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-display text-5xl font-semibold text-gold/70">
                {solution.number}
              </span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.1] md:text-6xl">
              {solution.title}
            </h1>
            <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-white/80">
              {solution.shortDescription}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="max-w-3xl">
          <Reveal className="border-l-2 border-gold pl-8">
            <p className="font-body text-lg leading-relaxed text-slate">
              {solution.description}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold" />
              Notre expertise
            </p>
            <ul className="space-y-4">
              {solution.expertise.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-base leading-relaxed text-navy/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mb-5 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold" />
              Notre approche
            </p>
            <ol className="space-y-5">
              {solution.approach.map((item, i) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="font-display text-lg text-gold/60">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-body text-base leading-relaxed text-navy/80">{item}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold" />
              Types de besoins accompagnés
            </p>
            <div className="flex flex-wrap gap-2.5">
              {solution.needs.map((need) => (
                <span
                  key={need}
                  className="border border-navy/15 px-4 py-2 font-body text-sm text-navy/75"
                >
                  {need}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mb-5 flex items-center gap-3 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold" />
              Secteurs concernés
            </p>
            <div className="flex flex-wrap gap-2.5">
              {solution.sectors.map((sector) => (
                <span
                  key={sector}
                  className="border border-gold/40 bg-offwhite px-4 py-2 font-body text-sm text-navy/75"
                >
                  {sector}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-navy/10 bg-offwhite py-20">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy md:text-3xl">
              Contactez nos équipes
            </h2>
            <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-slate">
              Échangez avec nos équipes sur vos besoins liés à {solution.title.toLowerCase()}.
            </p>
          </div>
          <Button href="/contact" variant="gold">
            Échanger avec nos équipes
          </Button>
        </Container>
      </section>

      <nav className="border-t border-navy/10 bg-white py-8" aria-label="Autres solutions">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="font-label text-[11px] uppercase tracking-[0.15em] text-navy/40">
            Autres solutions :
          </span>
          {SOLUTIONS.filter((s) => s.slug !== solution.slug)
            .slice(0, 3)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-navy/70 hover:text-gold"
              >
                {s.title}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
        </Container>
      </nav>

      <CTAContact />
    </>
  );
}
