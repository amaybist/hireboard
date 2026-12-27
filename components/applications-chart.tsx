"use client";

import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

const config = {
  applications: {
    label: "Applications",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const RANGES = [7, 14] as const;

type Point = { day: string; applications: number };

export function ApplicationsChart({ data }: { data: Point[] }) {
  const [range, setRange] = useState<(typeof RANGES)[number]>(14);
  const visible = data.slice(-range);

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <div className="inline-flex rounded-md border p-0.5">
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors",
                range === r
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r} days
            </button>
          ))}
        </div>
      </div>

      <ChartContainer config={config} className="h-64 w-full">
        <AreaChart key={range} data={visible} margin={{ left: 0, right: 12 }}>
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
            animationDuration={900}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}