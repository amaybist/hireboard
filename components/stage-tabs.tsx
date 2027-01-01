import { cn } from "@/lib/utils";

type Tab = { value: string; label: string; count: number };

type StageTabsProps = {
  tabs: Tab[];
  value: string;
  onChange: (value: string) => void;
};

export function StageTabs({ tabs, value, onChange }: StageTabsProps) {
  return (
    <div role="tablist" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.value)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {t.label}
            <span
              className={cn(
                "rounded-full px-1.5 text-xs tabular-nums",
                active ? "bg-primary-foreground/20" : "bg-muted"
              )}
            >
              {t.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}