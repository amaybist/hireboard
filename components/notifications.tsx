"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { PopoverMenu } from "@/components/popover-menu";
import { notifications as initial } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Notifications() {
  const [items, setItems] = useState(initial);
  const unread = items.filter((n) => n.unread).length;

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  }

  function markAll() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  return (
    <PopoverMenu
      label="Notifications"
      width="w-80"
      button={
        <span className="relative flex size-9 items-center justify-center">
          <Bell className="size-4" />
          {unread > 0 && (
            <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
              {unread}
            </span>
          )}
        </span>
      }
    >
      {() => (
        <div>
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-sm font-semibold">Notifications</p>
            <button
              type="button"
              onClick={markAll}
              disabled={unread === 0}
              className="text-xs text-primary disabled:text-muted-foreground"
            >
              Mark all as read
            </button>
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {items.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => markRead(n.id)}
                  className="flex w-full items-start gap-3 rounded px-3 py-2 text-left hover:bg-muted"
                >
                  <span
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      n.unread ? "bg-primary" : "bg-transparent"
                    )}
                  />
                  <span>
                    <span className="block text-sm">{n.title}</span>
                    <span className="block text-xs text-muted-foreground">{n.time}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PopoverMenu>
  );
}