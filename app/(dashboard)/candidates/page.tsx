import { CandidatesTable } from "@/components/candidates-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { candidates } from "@/lib/data";

export default async function CandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <>
      <PageHeader
        title="Candidates"
        description={`${candidates.length} people have applied.`}
      />
      <Card>
        <CardContent>
          <CandidatesTable key={q} candidates={candidates} initialQuery={q} />
        </CardContent>
      </Card>
    </>
  );
}