import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { Sparkline } from "@/components/sparkline";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: number | string;
  hint?: string;
  icon: LucideIcon;
  change?: number;
  spark?: number[];
};

export function StatCard({ title, value, hint, icon: Icon, change, spark }: StatCardProps) {
  const positive = (change ?? 0) >= 0;
  const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums">
              {typeof value === "number" ? <CountUp value={value} /> : value}
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-lg bg-linear-to-br from-primary to-violet-500 text-primary-foreground shadow-sm">
            <Icon className="size-5" />
          </div>
        </div>

        <div className="flex items-end justify-between gap-2">
          {change !== undefined ? (
            <div className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium",
                  positive
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                )}
              >
                <TrendIcon className="size-3" />
                {Math.abs(change)}%
              </span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">{hint}</p>
          )}
          {spark && <Sparkline values={spark} positive={positive} />}
        </div>
      </CardContent>
    </Card>
  );
}