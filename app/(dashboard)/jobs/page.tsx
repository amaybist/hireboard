import { JobsTable } from "@/components/jobs-table";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { jobs } from "@/lib/data";

export default function JobsPage() {
  return (
    <>
      <PageHeader title="Jobs" description="Open, draft and closed positions." />
      <Card>
        <CardContent>
          <JobsTable jobs={jobs} />
        </CardContent>
      </Card>
    </>
  );
}