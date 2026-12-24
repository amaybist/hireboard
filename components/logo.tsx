import { Briefcase } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Briefcase className="size-4" />
      </div>
      <span className="text-lg font-semibold tracking-tight">Hireboard</span>
    </div>
  );
}