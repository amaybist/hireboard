import { JobsTable } from "@/components/jobs-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { jobs } from "@/lib/data";
import { Suspense } from "react";

async function JobsContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <Card>
      <CardContent>
        <JobsTable key={q} jobs={jobs} initialQuery={q} />
      </CardContent>
    </Card>
  );
}

export default function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <>
      <PageHeader title="Jobs" description="Open, draft and closed positions." />
      <Suspense fallback={<Card><CardContent>Loading jobs...</CardContent></Card>}>
        <JobsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}