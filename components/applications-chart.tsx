"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const config = {
  applications: {
    label: "Applications",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

type Point = { day: string; applications: number };

export function ApplicationsChart({ data }: { data: Point[] }) {
  return (
    <ChartContainer config={config} className="h-64 w-full">
      <AreaChart data={data} margin={{ left: 0, right: 12 }}>
        <defs>
          <linearGradient id="fillApplications" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-applications)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-applications)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          interval="preserveStartEnd"
        />
        <YAxis tickLine={false} axisLine={false} width={28} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="applications"
          type="monotone"
          stroke="var(--color-applications)"
          strokeWidth={2}
          fill="url(#fillApplications)"
          animationDuration={1000}
        />
      </AreaChart>
    </ChartContainer>
  );
}