import { CandidatesTable } from "@/components/candidates-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { candidates } from "@/lib/data";
import { Suspense } from "react";

async function CandidatesContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <Card>
      <CardContent>
        <CandidatesTable key={q} candidates={candidates} initialQuery={q} />
      </CardContent>
    </Card>
  );
}

export default function CandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <>
      <PageHeader
        title="Candidates"
        description={`${candidates.length} people have applied.`}
      />
      <Suspense fallback={<Card><CardContent>Loading candidates...</CardContent></Card>}>
        <CandidatesContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}