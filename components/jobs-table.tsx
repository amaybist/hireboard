"use client";

import { useMemo, useState } from "react";
import { Lock, RotateCcw, Search, Send, Trash2 } from "lucide-react";
import { RowMenu } from "@/components/row-menu";
import { SortHead } from "@/components/sort-head";
import { StageTabs } from "@/components/stage-tabs";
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

type Status = Job["status"];
type SortKey = "title" | "department" | "openings" | "applicants";

const STATUS_STYLES: Record<Status, string> = {
  open: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  draft: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  closed: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

const STATUSES: Status[] = ["open", "draft", "closed"];

type JobsTableProps = {
  jobs: Job[];
  initialQuery?: string;
};

export function JobsTable({ jobs, initialQuery = "" }: JobsTableProps) {
  const [data, setData] = useState(jobs);
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [notice, setNotice] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const maxApplicants = Math.max(...data.map((j) => j.applicants), 1);

  const matching = useMemo(
    () =>
      data.filter(
        (j) =>
          q === "" ||
          j.title.toLowerCase().includes(q) ||
          j.department.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
      ),
    [data, q]
  );

  const tabs = [
    { value: "all", label: "All", count: matching.length },
    ...STATUSES.map((s) => ({
      value: s,
      label: s.charAt(0).toUpperCase() + s.slice(1),
      count: matching.filter((j) => j.status === s).length,
    })),
  ];

  const visible = useMemo(() => {
    const list = tab === "all" ? matching : matching.filter((j) => j.status === tab);
    if (!sortKey) return list;
    const copy = [...list];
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
  }, [matching, tab, sortKey, sortDir]);

  function flash(message: string) {
    setNotice(message);
    setTimeout(() => setNotice(null), 2500);
  }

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

  function setStatus(job: Job, status: Status, message: string) {
    setData((prev) => prev.map((j) => (j.id === job.id ? { ...j, status } : j)));
    flash(message);
  }

  function removeJob(job: Job) {
    setData((prev) => prev.filter((j) => j.id !== job.id));
    flash(`${job.title} deleted`);
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search title, department or location"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <StageTabs tabs={tabs} value={tab} onChange={setTab} />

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
              <TableHead className="w-10">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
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
                  <TableCell className="text-right">
                    <RowMenu
                      label={`Actions for ${j.title}`}
                      actions={[
                        j.status === "open"
                          ? {
                              label: "Close job",
                              icon: Lock,
                              onSelect: () => setStatus(j, "closed", `${j.title} closed`),
                            }
                          : j.status === "closed"
                            ? {
                                label: "Reopen job",
                                icon: RotateCcw,
                                onSelect: () => setStatus(j, "open", `${j.title} reopened`),
                              }
                            : {
                                label: "Publish job",
                                icon: Send,
                                onSelect: () => setStatus(j, "open", `${j.title} published`),
                              },
                        {
                          label: "Delete",
                          icon: Trash2,
                          destructive: true,
                          onSelect: () => removeJob(j),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        {notice ?? `${visible.length} of ${data.length} jobs`}
      </p>
    </div>
  );
}