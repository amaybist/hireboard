import { CandidatesTable } from "@/components/candidates-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { candidates } from "@/lib/data";

export default function CandidatesPage() {
  return (
    <>
      <PageHeader
        title="Candidates"
        description={`${candidates.length} people have applied.`}
      />
      <Card>
        <CardContent>
          <CandidatesTable candidates={candidates} />
        </CardContent>
      </Card>
    </>
  );
}