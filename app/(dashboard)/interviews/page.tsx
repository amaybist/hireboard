import { InterviewsBoard } from "@/components/interviews-board";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { interviews } from "@/lib/data";

export default function InterviewsPage() {
  return (
    <>
      <PageHeader
        title="Interviews"
        description="Scheduled, completed and cancelled interviews."
      />
      <Card>
        <CardContent>
          <InterviewsBoard interviews={interviews} />
        </CardContent>
      </Card>
    </>
  );
}