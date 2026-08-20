import type { Partner } from "@/types";

export default function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <span
      className="font-label text-sm font-medium uppercase tracking-[0.1em] text-navy/40 transition-colors hover:text-navy/70"
      title={partner.fullName ?? partner.name}
    >
      {partner.name}
    </span>
  );
}
