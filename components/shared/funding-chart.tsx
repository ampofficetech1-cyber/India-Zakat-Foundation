"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

import { FundingPoint } from "@/types";
import { formatINR } from "@/lib/utils";

export function FundingChart({ data }: { data: FundingPoint[] }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="fundingFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6C000" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#F6C000" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#6B7280" }}
          />
          <Tooltip
            formatter={(value: number) => [formatINR(value), "Raised"]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #E5E7EB",
              fontSize: 12,
            }}
          />
          <Area type="monotone" dataKey="amount" stroke="#E0AD00" strokeWidth={2} fill="url(#fundingFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
