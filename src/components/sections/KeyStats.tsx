import Container from "@/components/ui/Container";
import BrandMotif from "@/components/ui/BrandMotif";
import StatCard from "@/components/finance/StatCard";
import { KEY_STATS } from "@/data/company";

export default function KeyStats() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-24 text-white">
      <BrandMotif variant="grid" className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-6">
          {KEY_STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
