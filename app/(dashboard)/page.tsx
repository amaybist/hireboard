import { Briefcase, CalendarCheck, UserCheck, Users } from "lucide-react";
import { ApplicationsChart } from "@/components/applications-chart";
import { FadeIn } from "@/components/fade-in";
import { HiresChart } from "@/components/hires-chart";
import { PageHeader } from "@/components/page-header";
import { PipelineCard } from "@/components/pipeline-card";
import { RecentCandidates } from "@/components/recent-candidates";
import { StatCard } from "@/components/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  candidates,
  dailyApplications,
  getStageCounts,
  getStats,
  hiresByDepartment,
  jobs,
} from "@/lib/data";

export default function OverviewPage() {
  const stats = getStats();
  const counts = getStageCounts();
  const recent = [...candidates]
    .sort((a, b) => b.appliedOn.localeCompare(a.appliedOn))
    .slice(0, 5);

  return (
    <>
      <FadeIn>
        <PageHeader
          title="Overview"
          description="A quick look at hiring across the company."
        />
      </FadeIn>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FadeIn delay={0}>
          <StatCard
            title="Open jobs"
            value={stats.openJobs}
            hint={`${jobs.length} positions in total`}
            icon={Briefcase}
          />
        </FadeIn>
        <FadeIn delay={80}>
          <StatCard
            title="Candidates"
            value={stats.totalCandidates}
            hint="All time"
            icon={Users}
          />
        </FadeIn>
        <FadeIn delay={160}>
          <StatCard
            title="In interview"
            value={stats.interviews}
            hint="Waiting for a decision"
            icon={CalendarCheck}
          />
        </FadeIn>
        <FadeIn delay={240}>
          <StatCard
            title="Hired"
            value={stats.hired}
            hint="This quarter"
            icon={UserCheck}
          />
        </FadeIn>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <FadeIn delay={320} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Applications per day</CardTitle>
              <CardDescription>First two weeks of December</CardDescription>
            </CardHeader>
            <CardContent>
              <ApplicationsChart data={dailyApplications} />
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={400} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Hires by department</CardTitle>
              <CardDescription>This year</CardDescription>
            </CardHeader>
            <CardContent>
              <HiresChart data={hiresByDepartment} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <FadeIn delay={480} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent candidates</CardTitle>
              <CardDescription>The five latest applications</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentCandidates candidates={recent} />
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={560} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Hiring pipeline</CardTitle>
              <CardDescription>Candidates at each stage</CardDescription>
            </CardHeader>
            <CardContent>
              <PipelineCard counts={counts} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}