"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GlobalSearch } from "@/components/global-search";
import { Logo } from "@/components/logo";
import { Notifications } from "@/components/notifications";
import { ProfileMenu } from "@/components/profile-menu";
import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

export function Topbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-2 border-b bg-background/80 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
        <Breadcrumbs />
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-4">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="mb-8 px-3 pt-2">
            <Logo />
          </div>
          <SidebarNav onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex items-center gap-1 sm:gap-2">
        <GlobalSearch />
        <ThemeToggle />
        <Notifications />
        <ProfileMenu />
      </div>
    </header>
  );
}