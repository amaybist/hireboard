"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const config = {
  hires: {
    label: "Hires",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

type Point = { department: string; hires: number };

export function HiresChart({ data }: { data: Point[] }) {
  return (
    <ChartContainer config={config} className="h-64 w-full">
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="department" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={28} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar
  dataKey="hires"
  fill="var(--color-hires)"
  radius={[6, 6, 0, 0]}
  animationDuration={800}
/>
      </BarChart>
    </ChartContainer>
  );
}