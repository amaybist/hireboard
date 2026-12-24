import { candidates, jobs, getStats, getStageCounts } from "@/lib/data";

export default function Home() {
  const stats = getStats();
  const counts = getStageCounts();

  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-semibold">Data test</h1>
      <p>Candidates: {candidates.length}</p>
      <p>Jobs: {jobs.length}</p>
      <pre className="rounded bg-muted p-4 text-sm">
        {JSON.stringify({ stats, counts }, null, 2)}
      </pre>
    </main>
  );
}