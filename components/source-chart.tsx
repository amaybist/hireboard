"use client";

import { Label, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981"];

const slug = (text: string) => text.toLowerCase().replace(/\s+/g, "-");

type SourceChartProps = {
  data: { source: string; count: number }[];
};

export function SourceChart({ data }: SourceChartProps) {
  const items = data.map((d, i) => ({
    key: slug(d.source),
    label: d.source,
    count: d.count,
    color: COLORS[i % COLORS.length],
  }));

  const config: ChartConfig = Object.fromEntries(
    items.map((i) => [i.key, { label: i.label, color: i.color }])
  );

  const chartData = items.map((i) => ({
    key: i.key,
    count: i.count,
    fill: `var(--color-${i.key})`,
  }));

  const total = items.reduce((sum, i) => sum + i.count, 0);

  return (
    <ChartContainer config={config} className="mx-auto h-64 w-full">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent nameKey="key" hideLabel />} />
        <Pie
          data={chartData}
          dataKey="count"
          nameKey="key"
          innerRadius={55}
          outerRadius={80}
          strokeWidth={3}
          animationDuration={900}
        >
          <Label
            content={({ viewBox }) => {
              const { cx, cy } = (viewBox ?? {}) as { cx?: number; cy?: number };
              if (cx === undefined || cy === undefined) return null;
              return (
                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                  <tspan x={cx} y={cy - 4} className="fill-foreground text-3xl font-bold">
                    {total}
                  </tspan>
                  <tspan x={cx} y={cy + 18} className="fill-muted-foreground text-xs">
                    Candidates
                  </tspan>
                </text>
              );
            }}
          />
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="key" />} />
      </PieChart>
    </ChartContainer>
  );
}