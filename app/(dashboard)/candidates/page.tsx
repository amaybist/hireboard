import { PageHeader } from "@/components/page-header";

export default function CandidatesPage() {
  return (
    <>
      <PageHeader title="Candidates" description="Everyone who has applied." />
      <div className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
        The candidates table comes in Phase 5.
      </div>
    </>
  );
}