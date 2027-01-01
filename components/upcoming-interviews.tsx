import Link from "next/link";
import { formatTime } from "@/lib/format";
import type { Interview } from "@/lib/types";

export function UpcomingInterviews({ interviews }: { interviews: Interview[] }) {
  const next = interviews
    .filter((i) => i.status === "upcoming")
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 3);

  if (next.length === 0) {
    return <p className="text-sm text-muted-foreground">No upcoming interviews.</p>;
  }

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {next.map((i) => {
          const d = new Date(i.date);
          const month = new Intl.DateTimeFormat("en-IN", {
            month: "short",
            timeZone: "UTC",
          }).format(d);
          return (
            <li key={i.id} className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="text-lg font-semibold leading-none">{d.getUTCDate()}</span>
                <span className="text-[10px] font-medium uppercase">{month}</span>
              </div>
              <div className="min-w-0 text-sm">
                <p className="truncate font-medium">{i.candidate}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {formatTime(i.time)} · {i.type} · {i.role}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <Link
        href="/interviews"
        className="inline-block text-sm text-primary underline-offset-4 hover:underline"
      >
        View all interviews
      </Link>
    </div>
  );
}
