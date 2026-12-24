import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STAGE_LABELS, type Stage } from "@/lib/types";

const STAGE_STYLES: Record<Stage, string> = {
  applied: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  screening: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  interview: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  offer: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  hired: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  rejected: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <Badge variant="outline" className={cn("border-transparent", STAGE_STYLES[stage])}>
      {STAGE_LABELS[stage]}
    </Badge>
  );
}