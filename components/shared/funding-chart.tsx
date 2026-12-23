"use client";

import { Area, AreaChart, XAxis } from "recharts";

import { FundingPoint } from "@/types";
import { formatINR } from "@/lib/utils";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  amount: {
    label: "Raised",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function FundingChart({ data }: { data: FundingPoint[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-48 w-full">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
        <defs>
          <linearGradient id="fundingFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-amount)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-amount)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              formatter={(value) => (
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Raised</span>
                  <span className="font-mono font-semibold tabular-nums text-foreground">
                    {formatINR(Number(value))}
                  </span>
                </div>
              )}
            />
          }
        />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="hsl(var(--chart-2))"
          strokeWidth={2}
          fill="url(#fundingFill)"
        />
      </AreaChart>
    </ChartContainer>
  );
}
