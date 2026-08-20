"use client";

import { cn } from "@/lib/utils";
import type { CoreValue } from "@/types";
import { ICONS, DEFAULT_ICON } from "@/lib/icons";

export default function ValueCard({
  value,
  active,
  onSelect,
}: {
  value: CoreValue;
  active: boolean;
  onSelect: () => void;
}) {
  const Icon = ICONS[value.icon] ?? DEFAULT_ICON;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "group flex w-full items-center gap-5 border-b border-navy/10 py-6 text-left transition-colors",
        active ? "border-gold/60" : "hover:border-navy/25"
      )}
    >
      <span
        className={cn(
          "font-display text-2xl transition-colors",
          active ? "text-gold" : "text-navy/30"
        )}
      >
        {value.number}
      </span>
      <Icon
        className={cn(
          "h-5 w-5 shrink-0 transition-colors",
          active ? "text-gold" : "text-navy/40"
        )}
        strokeWidth={1.5}
      />
      <span
        className={cn(
          "font-display text-2xl font-semibold transition-colors md:text-3xl",
          active ? "text-navy" : "text-navy/50"
        )}
      >
        {value.title}
      </span>
    </button>
  );
}
