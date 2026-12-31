"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type PopoverMenuProps = {
  label: string;
  button: React.ReactNode;
  children: (close: () => void) => React.ReactNode;
  width?: string;
};

export function PopoverMenu({ label, button, children, width = "w-72" }: PopoverMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="rounded-md transition-colors hover:bg-muted"
      >
        {button}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className={cn(
              "absolute right-0 z-20 mt-2 max-w-[calc(100vw-2rem)] rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-150",
              width
            )}
          >
            {children(() => setOpen(false))}
          </div>
        </>
      )}
    </div>
  );
}