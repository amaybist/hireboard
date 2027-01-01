import Link from "next/link";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "7", label: "Last 7 days" },
  { value: "14", label: "Last 14 days" },
];

export function DateRange({ value }: { value: string }) {
  return (
    <div
      role="group"
      aria-label="Date range"
      className="inline-flex rounded-md border bg-card p-0.5"
    >
      {OPTIONS.map((o) => {
        const active = o.value === value;
        return (
          <Link
            key={o.value}
            href={`/?range=${o.value}`}
            scroll={false}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded px-3 py-1 text-xs font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}