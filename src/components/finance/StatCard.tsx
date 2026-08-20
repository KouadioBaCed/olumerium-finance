import AnimatedCounter from "@/components/ui/AnimatedCounter";
import type { KeyStat } from "@/types";

export default function StatCard({ stat, light = true }: { stat: KeyStat; light?: boolean }) {
  return (
    <AnimatedCounter
      value={stat.value}
      prefix={stat.prefix}
      suffix={stat.suffix}
      label={stat.label}
      light={light}
    />
  );
}
