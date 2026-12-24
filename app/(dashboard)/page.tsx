import { Briefcase, CalendarCheck, UserCheck, Users } from "lucide-react";
import { ApplicationsChart } from "@/components/applications-chart";
import { HiresChart } from "@/components/hires-chart";
import { PageHeader } from "@/components/page-header";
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
  getStats,
  hiresByDepartment,
  jobs,
} from "@/lib/data";

export default function OverviewPage() {
  const stats = getStats();
  const recent = [...candidates]
    .sort((a, b) => b.appliedOn.localeCompare(a.appliedOn))
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Overview"
        description="A quick look at hiring across the company."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Open jobs"
          value={stats.openJobs}
          hint={`${jobs.length} positions in total`}
          icon={Briefcase}
        />
        <StatCard
          title="Candidates"
          value={stats.totalCandidates}
          hint="All time"
          icon={Users}
        />
        <StatCard
          title="In interview"
          value={stats.interviews}
          hint="Waiting for a decision"
          icon={CalendarCheck}
        />
        <StatCard
          title="Hired"
          value={stats.hired}
          hint="This quarter"
          icon={UserCheck}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Applications per day</CardTitle>
            <CardDescription>First two weeks of December</CardDescription>
          </CardHeader>
          <CardContent>
            <ApplicationsChart data={dailyApplications} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Hires by department</CardTitle>
            <CardDescription>This year</CardDescription>
          </CardHeader>
          <CardContent>
            <HiresChart data={hiresByDepartment} />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Recent candidates</CardTitle>
          <CardDescription>The five latest applications</CardDescription>
        </CardHeader>
        <CardContent>
          <RecentCandidates candidates={recent} />
        </CardContent>
      </Card>
    </>
  );
}