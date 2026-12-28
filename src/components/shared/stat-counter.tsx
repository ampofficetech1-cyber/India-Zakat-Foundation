"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { formatNumber } from "@/lib/utils";

export function StatCounter({
  value,
  label,
  prefix = "",
  compact = false,
}: {
  value: number;
  label: string;
  prefix?: string;
  compact?: boolean;
}) {
  const { ref, value: animated } = useCountUp(value);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center">
      <div className="text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl">
        {prefix}
        {formatNumber(animated, compact)}
        {compact && "+"}
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/60 sm:text-sm">
        {label}
      </div>
    </div>
  );
}
