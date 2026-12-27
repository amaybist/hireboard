"use client";

import { StageBadge } from "@/components/stage-badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatDate } from "@/lib/format";
import { STAGE_LABELS, type Candidate, type Stage } from "@/lib/types";

const FLOW: Stage[] = ["applied", "screening", "interview", "offer", "hired"];

type CandidateDrawerProps = {
  candidate: Candidate | null;
  onClose: () => void;
  onStageChange: (id: string, stage: Stage) => void;
};

export function CandidateDrawer({ candidate, onClose, onStageChange }: CandidateDrawerProps) {
  const index = candidate ? FLOW.indexOf(candidate.stage) : -1;
  const next = index >= 0 && index < FLOW.length - 1 ? FLOW[index + 1] : null;
  const finished = candidate?.stage === "hired" || candidate?.stage === "rejected";

  return (
    <Sheet
      open={candidate !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent side="right" className="w-full sm:max-w-md">
        {candidate && (
          <>
            <SheetHeader>
              <SheetTitle>{candidate.name}</SheetTitle>
              <SheetDescription>{candidate.email}</SheetDescription>
            </SheetHeader>

            <div className="space-y-6 px-4">
              <StageBadge stage={candidate.stage} />

              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Role</dt>
                  <dd className="font-medium">{candidate.role}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Source</dt>
                  <dd className="font-medium">{candidate.source}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Experience</dt>
                  <dd className="font-medium">
                    {candidate.experience === 0 ? "Fresher" : `${candidate.experience} years`}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Applied</dt>
                  <dd className="font-medium">{formatDate(candidate.appliedOn)}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2">
                <Button
                  disabled={!next}
                  onClick={() => next && onStageChange(candidate.id, next)}
                >
                  {next ? `Move to ${STAGE_LABELS[next]}` : "No next stage"}
                </Button>
                <Button
                  variant="outline"
                  disabled={finished}
                  onClick={() => onStageChange(candidate.id, "rejected")}
                >
                  Reject candidate
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Demo only: changes reset when you reload the page.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}