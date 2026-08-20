import type { Sector } from "@/types";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";

export default function SectorCard({ sector }: { sector: Sector }) {
  const Icon = ICONS[sector.icon] ?? DEFAULT_ICON;

  return (
    <div className="group h-full border border-navy/10 bg-white p-7 transition-all duration-500 hover:border-gold/60 hover:shadow-[0_20px_40px_-24px_rgba(6,26,58,0.18)]">
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl text-gold/50">{sector.number}</span>
        <Icon className="h-6 w-6 text-navy/40 transition-colors duration-300 group-hover:text-gold" strokeWidth={1.5} />
      </div>
      <h3 className="mt-6 font-display text-lg font-semibold text-navy">{sector.title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-slate">{sector.description}</p>
    </div>
  );
}
