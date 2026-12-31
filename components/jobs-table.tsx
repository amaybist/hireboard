"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FilterSelect } from "@/components/filter-select";
import { SortHead } from "@/components/sort-head";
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

type SortKey = "title" | "department" | "openings" | "applicants";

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

export function JobsTable({
  jobs,
  initialQuery = "",
}: {
  jobs: Job[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const maxApplicants = Math.max(...jobs.map((j) => j.applicants), 1);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = jobs.filter((j) => {
      const matchesStatus = status === "all" || j.status === status;
      const matchesQuery =
        q === "" ||
        j.title.toLowerCase().includes(q) ||
        j.department.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    if (!sortKey) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      let result = 0;
      if (sortKey === "openings" || sortKey === "applicants") {
        result = a[sortKey] - b[sortKey];
      } else {
        result = a[sortKey].localeCompare(b[sortKey]);
      }
      return sortDir === "asc" ? result : -result;
    });
    return copy;
  }, [jobs, query, status, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey(null);
    }
  }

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
              <SortHead
                label="Title"
                active={sortKey === "title"}
                direction={sortDir}
                onClick={() => toggleSort("title")}
              />
              <SortHead
                label="Department"
                className="hidden sm:table-cell"
                active={sortKey === "department"}
                direction={sortDir}
                onClick={() => toggleSort("department")}
              />
              <TableHead className="hidden md:table-cell text-xs uppercase tracking-wide text-muted-foreground">
                Location
              </TableHead>
              <SortHead
                label="Openings"
                active={sortKey === "openings"}
                direction={sortDir}
                onClick={() => toggleSort("openings")}
              />
              <SortHead
                label="Applicants"
                className="hidden sm:table-cell"
                active={sortKey === "applicants"}
                direction={sortDir}
                onClick={() => toggleSort("applicants")}
              />
              <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No jobs match your search.
                </TableCell>
              </TableRow>
            ) : (
              visible.map((j) => (
                <TableRow key={j.id} className="animate-in fade-in duration-300">
                  <TableCell className="font-medium">{j.title}</TableCell>
                  <TableCell className="hidden sm:table-cell">{j.department}</TableCell>
                  <TableCell className="hidden md:table-cell">{j.location}</TableCell>
                  <TableCell className="tabular-nums">{j.openings}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-3">
                      <span className="w-8 tabular-nums">{j.applicants}</span>
                      <div className="h-1.5 w-24 rounded-full bg-muted">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${(j.applicants / maxApplicants) * 100}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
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
        {visible.length} of {jobs.length} jobs
      </p>
    </div>
  );
}