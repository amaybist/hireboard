"use client";

import Link from "next/link";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import { PopoverMenu } from "@/components/popover-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function ProfileMenu() {
  return (
    <PopoverMenu
      label="Open profile menu"
      width="w-56"
      button={
        <span className="flex items-center gap-2 p-1 pr-2">
          <Avatar className="size-8">
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <span className="hidden text-left text-sm leading-tight sm:block">
            <span className="block font-medium">Amay</span>
            <span className="block text-xs text-muted-foreground">Admin</span>
          </span>
          <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
        </span>
      }
    >
      {(close) => (
        <div>
          <div className="px-3 py-2">
            <p className="text-sm font-medium">Amay</p>
            <p className="text-xs text-muted-foreground">amay@example.com</p>
          </div>
          <div className="my-1 h-px bg-border" />
          <Link
            href="/settings"
            onClick={close}
            className="flex items-center gap-2 rounded px-3 py-2 text-sm hover:bg-muted"
          >
            <User className="size-4" /> Profile
          </Link>
          <Link
            href="/settings"
            onClick={close}
            className="flex items-center gap-2 rounded px-3 py-2 text-sm hover:bg-muted"
          >
            <Settings className="size-4" /> Settings
          </Link>
          <div className="my-1 h-px bg-border" />
          <button
            type="button"
            onClick={close}
            className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm text-destructive hover:bg-muted"
          >
            <LogOut className="size-4" /> Log out (demo)
          </button>
        </div>
      )}
    </PopoverMenu>
  );
}