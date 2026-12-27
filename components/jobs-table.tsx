"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FilterSelect } from "@/components/filter-select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Job } from "@/lib/types";

const STATUS_STYLES: Record<Job["status"], string> = {
  open: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  draft: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  closed: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "open", label: "Open" },
  { value: "draft", label: "Draft" },
  { value: "closed", label: "Closed" },
];

export function JobsTable({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      const matchesStatus = status === "all" || j.status === status;
      const matchesQuery =
        q === "" ||
        j.title.toLowerCase().includes(q) ||
        j.department.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [jobs, query, status]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search title, department or location"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <FilterSelect
          label="Filter by status"
          value={status}
          onChange={setStatus}
          options={statusOptions}
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">Title</TableHead>
              <TableHead className="hidden sm:table-cell">Department</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              <TableHead className="text-right">Openings</TableHead>
              <TableHead className="hidden sm:table-cell text-right">Applicants</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No jobs match your search.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((j) => (
                <TableRow key={j.id} className="animate-in fade-in duration-300">
                  <TableCell className="font-medium">{j.title}</TableCell>
                  <TableCell className="hidden sm:table-cell">{j.department}</TableCell>
                  <TableCell className="hidden md:table-cell">{j.location}</TableCell>
                  <TableCell className="text-right">{j.openings}</TableCell>
                  <TableCell className="hidden sm:table-cell text-right">{j.applicants}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn("border-transparent capitalize", STATUS_STYLES[j.status])}
                    >
                      {j.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        {filtered.length} of {jobs.length} jobs
      </p>
    </div>
  );
}