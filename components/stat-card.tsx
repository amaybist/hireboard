import type { LucideIcon } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  title: string;
  value: number | string;
  hint: string;
  icon: LucideIcon;
};

export function StatCard({ title, value, hint, icon: Icon }: StatCardProps) {
  return (
    <Card className="transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums">
            {typeof value === "number" ? <CountUp value={value} /> : value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        </div>
        <div className="flex size-10 items-center justify-center rounded-lg bg-linear-to-br from-primary to-violet-500 text-primary-foreground shadow-sm">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}