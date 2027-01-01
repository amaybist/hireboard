"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CalendarDays,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { candidates, interviews, jobs } from "@/lib/data";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string; icon: LucideIcon; badge?: number };
type Group = { title: string; items: Item[] };

const groups: Group[] = [
  {
    title: "Main",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboard },
      { href: "/candidates", label: "Candidates", icon: Users, badge: candidates.length },
      {
        href: "/jobs",
        label: "Jobs",
        icon: Briefcase,
        badge: jobs.filter((j) => j.status === "open").length,
      },
    ],
  },
  {
    title: "Schedule",
    items: [
      {
        href: "/interviews",
        label: "Interviews",
        icon: CalendarDays,
        badge: interviews.filter((i) => i.status === "upcoming").length,
      },
    ],
  },
  {
    title: "Account",
    items: [{ href: "/settings", label: "Settings", icon: Settings }],
  },
];

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {group.title}
          </p>
          {group.items.map(({ href, label, icon: Icon, badge }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="size-4 transition-transform duration-200 group-hover:scale-110" />
                {label}
                {badge !== undefined && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 text-xs tabular-nums",
                      active ? "bg-primary-foreground/20" : "bg-muted"
                    )}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}