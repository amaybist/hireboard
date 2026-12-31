"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const current = segments.length ? segments[segments.length - 1] : "overview";
  const label = current.charAt(0).toUpperCase() + current.slice(1);

  return (
    <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-sm md:flex">
      <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
        Dashboard
      </Link>
      <ChevronRight className="size-3.5 text-muted-foreground" />
      <span className="font-medium">{label}</span>
    </nav>
  );
}