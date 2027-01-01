"use client";

import { useMemo, useState } from "react";
import { Ban, Check, MapPin, Phone, RotateCcw, Video, type LucideIcon } from "lucide-react";
import { RowMenu, type RowAction } from "@/components/row-menu";
import { StageTabs } from "@/components/stage-tabs";
import { formatLongDate, formatTime } from "@/lib/format";
import type { Interview } from "@/lib/types";

type Status = Interview["status"];

const TYPE_ICONS: Record<Interview["type"], LucideIcon> = {
  Video: Video,
  "On-site": MapPin,
  Phone: Phone,
};

const TABS: { value: Status; label: string }[] = [
  { value: "upcoming", label: "Upcoming" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export function InterviewsBoard({ interviews }: { interviews: Interview[] }) {
  const [data, setData] = useState(interviews);
  const [tab, setTab] = useState<Status>("upcoming");

  const tabs = TABS.map((t) => ({
    ...t,
    count: data.filter((i) => i.status === t.value).length,
  }));

  const groups = useMemo(() => {
    const list = data
      .filter((i) => i.status === tab)
      .sort((a, b) => {
        const result = `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
        return tab === "upcoming" ? result : -result;
      });

    const byDate = new Map<string, Interview[]>();
    for (const item of list) {
      byDate.set(item.date, [...(byDate.get(item.date) ?? []), item]);
    }
    return Array.from(byDate, ([date, items]) => ({ date, items }));
  }, [data, tab]);

  function setStatus(id: string, status: Status) {
    setData((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  }

  function actionsFor(i: Interview): RowAction[] {
    if (i.status === "upcoming") {
      return [
        { label: "Mark completed", icon: Check, onSelect: () => setStatus(i.id, "completed") },
        {
          label: "Cancel interview",
          icon: Ban,
          destructive: true,
          onSelect: () => setStatus(i.id, "cancelled"),
        },
      ];
    }
    return [
      { label: "Move back to upcoming", icon: RotateCcw, onSelect: () => setStatus(i.id, "upcoming") },
    ];
  }

  return (
    <div className="space-y-6">
      <StageTabs tabs={tabs} value={tab} onChange={(v) => setTab(v as Status)} />

      {groups.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
          No {tab} interviews.
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.date} className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              {formatLongDate(g.date)}
            </h3>
            <ul className="space-y-2">
              {g.items.map((i) => {
                const Icon = TYPE_ICONS[i.type];
                return (
                  <li
                    key={i.id}
                    className="animate-in fade-in flex items-center gap-4 rounded-lg border bg-card p-4 duration-300"
                  >
                    <div className="w-20 shrink-0 text-sm font-medium tabular-nums">
                      {formatTime(i.time)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{i.candidate}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {i.role} · with {i.interviewer}
                      </p>
                    </div>
                    <span className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:inline-flex">
                      <Icon className="size-4" />
                      {i.type}
                    </span>
                    <RowMenu label={`Actions for ${i.candidate}`} actions={actionsFor(i)} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}