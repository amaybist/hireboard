import { JobsTable } from "@/components/jobs-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { jobs } from "@/lib/data";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <>
      <PageHeader title="Jobs" description="Open, draft and closed positions." />
      <Card>
        <CardContent>
          <JobsTable key={q} jobs={jobs} initialQuery={q} />
        </CardContent>
      </Card>
    </>
  );
}