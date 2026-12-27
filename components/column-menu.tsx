"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

type ColumnMenuProps = {
  options: { key: string; label: string }[];
  visible: Record<string, boolean>;
  onToggle: (key: string) => void;
};

export function ColumnMenu({ options, visible, onToggle }: ColumnMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <SlidersHorizontal className="size-4" />
        Columns
      </Button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-48 rounded-md border bg-popover p-2 text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-150">
            {options.map((o) => (
              <label
                key={o.key}
                className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
              >
                <input
                  type="checkbox"
                  className="accent-primary"
                  checked={visible[o.key]}
                  onChange={() => onToggle(o.key)}
                />
                {o.label}
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
}