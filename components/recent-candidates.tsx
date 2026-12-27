import { StageBadge } from "@/components/stage-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Candidate } from "@/lib/types";

export function RecentCandidates({ candidates }: { candidates: Candidate[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">Name</TableHead>
          <TableHead className="hidden sm:table-cell">Role</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead className="hidden md:table-cell text-right">Applied</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {candidates.map((c) => (
          <TableRow key={c.id}>
            <TableCell>
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-muted-foreground">{c.email}</div>
            </TableCell>
            <TableCell className="hidden sm:table-cell">{c.role}</TableCell>
            <TableCell>
              <StageBadge stage={c.stage} />
            </TableCell>
            <TableCell className="hidden md:table-cell text-right text-muted-foreground">
              {formatDate(c.appliedOn)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}