import { cn } from "@/lib/utils";

/**
 * Abstract, purely decorative financial motif — fine gold grids, arcs
 * and coordinate lines evoking financial charts without ever
 * presenting fabricated data. Used in place of stock photography so
 * no image is ever presented as a real Olumerium Finance asset,
 * project or transaction.
 */
export default function BrandMotif({
  className,
  variant = "arcs",
}: {
  className?: string;
  variant?: "arcs" | "grid" | "chart";
}) {
  if (variant === "grid") {
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none", className)}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 50}
            y1="0"
            x2={i * 50}
            y2="400"
            stroke="#C9972B"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 50}
            x2="400"
            y2={i * 50}
            stroke="#C9972B"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  }

  if (variant === "chart") {
    return (
      <svg
        viewBox="0 0 400 200"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none", className)}
      >
        <polyline
          points="0,160 60,140 120,150 180,90 240,110 300,50 360,70 400,30"
          stroke="url(#chartGrad)"
          strokeWidth="1.5"
        />
        {[0, 60, 120, 180, 240, 300, 360, 400].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#C9972B" strokeOpacity="0.06" strokeWidth="1" />
        ))}
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9972B" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F2C866" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <circle cx="60" cy="340" r="220" stroke="#C9972B" strokeOpacity="0.3" strokeWidth="1" />
      <circle cx="60" cy="340" r="170" stroke="#C9972B" strokeOpacity="0.18" strokeWidth="1" />
      <path
        d="M -40 200 A 240 240 0 0 1 300 -20"
        stroke="#F2C866"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
    </svg>
  );
}
