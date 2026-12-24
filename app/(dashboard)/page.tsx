import { PageHeader } from "@/components/page-header";

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="A quick look at hiring across the company."
      />
      <div className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
        Stat cards and charts come in Phase 4.
      </div>
    </>
  );
}