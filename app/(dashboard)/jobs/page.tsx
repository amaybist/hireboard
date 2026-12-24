import { PageHeader } from "@/components/page-header";

export default function JobsPage() {
  return (
    <>
      <PageHeader title="Jobs" description="Open and closed positions." />
      <div className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
        The jobs table comes in Phase 5.
      </div>
    </>
  );
}