import {
  CalendarCheck,
  FilePlus2,
  Send,
  UserCheck,
  UserX,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { activity } from "@/lib/data";

type Item = (typeof activity)[number];

const ICONS: Record<Item["kind"], LucideIcon> = {
  application: FilePlus2,
  interview: CalendarCheck,
  offer: Send,
  hire: UserCheck,
  reject: UserX,
};

const STYLES: Record<Item["kind"], string> = {
  application: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  interview: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  offer: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  hire: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  reject: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

export function ActivityFeed({ items }: { items: Item[] }) {
  return (
    <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-border">
      {items.map((a) => {
        const Icon = ICONS[a.kind];
        return (
          <li key={a.id} className="relative flex gap-3">
            <span
              className={cn(
                "z-10 flex size-8 shrink-0 items-center justify-center rounded-full",
                STYLES[a.kind]
              )}
            >
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 pt-0.5 text-sm">
              <p>
                <span className="font-medium">{a.who}</span>{" "}
                <span className="text-muted-foreground">{a.text}</span>
              </p>
              <p className="text-xs text-muted-foreground">{a.time}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}