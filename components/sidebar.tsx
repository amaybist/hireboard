import { Logo } from "@/components/logo";
import { SidebarNav } from "@/components/sidebar-nav";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col gap-8 border-r bg-card p-4 md:flex">
      <div className="px-3 pt-2">
        <Logo />
      </div>
      <SidebarNav />
      <p className="mt-auto px-3 text-xs text-muted-foreground">
        Demo data only
      </p>
    </aside>
  );
}