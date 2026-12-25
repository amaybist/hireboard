"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { STAGES, STAGE_LABELS, type Stage } from "@/lib/types";

const BAR_COLORS: Record<Stage, string> = {
  applied: "bg-slate-400",
  screening: "bg-amber-500",
  interview: "bg-blue-500",
  offer: "bg-violet-500",
  hired: "bg-emerald-500",
  rejected: "bg-red-500",
};

export function PipelineCard({ counts }: { counts: Record<Stage, number> }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(id);
  }, []);

  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);

  return (
    <ul className="space-y-4">
      {STAGES.map((stage, i) => {
        const percent = total ? (counts[stage] / total) * 100 : 0;
        return (
          <li key={stage}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{STAGE_LABELS[stage]}</span>
              <span className="text-muted-foreground tabular-nums">{counts[stage]}</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div
                className={cn(
                  "h-2 rounded-full transition-[width] duration-700 ease-out",
                  BAR_COLORS[stage]
                )}
                style={{
                  width: ready ? `${percent}%` : "0%",
                  transitionDelay: `${i * 80}ms`,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}