import { Briefcase, CalendarCheck, UserCheck, Users } from "lucide-react";
import { ActivityFeed } from "@/components/activity-feed";
import { ApplicationsChart } from "@/components/applications-chart";
import { DateRange } from "@/components/date-range";
import { FadeIn } from "@/components/fade-in";
import { FunnelChart } from "@/components/funnel-chart";
import { HiresChart } from "@/components/hires-chart";
import { PageHeader } from "@/components/page-header";
import { PipelineCard } from "@/components/pipeline-card";
import { RecentCandidates } from "@/components/recent-candidates";
import { SourceChart } from "@/components/source-chart";
import { StatCard } from "@/components/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UpcomingInterviews } from "@/components/upcoming-interviews";
import {
  activity,
  candidates,
  dailyApplications,
  getSourceCounts,
  getStageCounts,
  getStats,
  hiresByDepartment,
  interviews,
  statTrends,
  weeklyFunnel,
} from "@/lib/data";

export default async function OverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range } = await searchParams;
  const days = range === "7" ? 7 : 14;

  const stats = getStats();
  const counts = getStageCounts();
  const sources = getSourceCounts();
  const recent = [...candidates]
    .sort((a, b) => b.appliedOn.localeCompare(a.appliedOn))
    .slice(0, 5);

  const periodData = dailyApplications.slice(-days);
  const periodTotal = periodData.reduce((sum, d) => sum + d.applications, 0);

  return (
    <>
      <FadeIn>
        <PageHeader
          title="Overview"
          description="A quick look at hiring across the company."
          actions={<DateRange value={String(days)} />}
        />
      </FadeIn>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FadeIn delay={0}>
          <StatCard
            title="Open jobs"
            value={stats.openJobs}
            icon={Briefcase}
            change={statTrends.openJobs.change}
            spark={statTrends.openJobs.spark}
          />
        </FadeIn>
        <FadeIn delay={80}>
          <StatCard
            title="Candidates"
            value={stats.totalCandidates}
            icon={Users}
            change={statTrends.candidates.change}
            spark={statTrends.candidates.spark}
          />
        </FadeIn>
        <FadeIn delay={160}>
          <StatCard
            title="In interview"
            value={stats.interviews}
            icon={CalendarCheck}
            change={statTrends.interviews.change}
            spark={statTrends.interviews.spark}
          />
        </FadeIn>
        <FadeIn delay={240}>
          <StatCard
            title="Hired"
            value={stats.hired}
            icon={UserCheck}
            change={statTrends.hired.change}
            spark={statTrends.hired.spark}
          />
        </FadeIn>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <FadeIn delay={320} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Applications per day</CardTitle>
              <CardDescription>
                {periodTotal} applications in the last {days} days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ApplicationsChart data={periodData} />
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

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <FadeIn delay={480} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Where candidates come from</CardTitle>
              <CardDescription>Applications by source</CardDescription>
            </CardHeader>
            <CardContent>
              <SourceChart data={sources} />
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={560} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Applications vs interviews</CardTitle>
              <CardDescription>Weekly, last four weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <FunnelChart data={weeklyFunnel} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <FadeIn delay={640} className="lg:col-span-3">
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

        <FadeIn delay={720} className="lg:col-span-2">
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

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <FadeIn delay={800} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>What the team has been doing</CardDescription>
            </CardHeader>
            <CardContent>
              <ActivityFeed items={activity} />
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={880} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Upcoming interviews</CardTitle>
              <CardDescription>The next three on the calendar</CardDescription>
            </CardHeader>
            <CardContent>
              <UpcomingInterviews interviews={interviews} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}