"use client";

import { Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const config = {
  applications: { label: "Applications", color: "var(--primary)" },
  interviews: { label: "Interviews", color: "#f59e0b" },
} satisfies ChartConfig;

type Point = { week: string; applications: number; interviews: number };

export function FunnelChart({ data }: { data: Point[] }) {
  return (
    <ChartContainer config={config} className="h-64 w-full">
      <ComposedChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar
          dataKey="applications"
          fill="var(--color-applications)"
          radius={[6, 6, 0, 0]}
          animationDuration={800}
        />
        <Line
          dataKey="interviews"
          type="monotone"
          stroke="var(--color-interviews)"
          strokeWidth={2.5}
          dot={{ r: 4, fill: "var(--color-interviews)" }}
          animationDuration={1000}
        />
      </ComposedChart>
    </ChartContainer>
  );
}