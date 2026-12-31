"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { CandidateDrawer } from "@/components/candidate-drawer";
import { ColumnMenu } from "@/components/column-menu";
import { FilterSelect } from "@/components/filter-select";
import { SortHead } from "@/components/sort-head";
import { StageBadge } from "@/components/stage-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { candidatesToCsv, downloadCsv } from "@/lib/csv";
import { formatDate } from "@/lib/format";
import { STAGES, STAGE_LABELS, type Candidate, type Stage } from "@/lib/types";

type SortKey = "name" | "role" | "experience" | "stage" | "appliedOn";

const stageOptions = [
  { value: "all", label: "All stages" },
  ...STAGES.map((s) => ({ value: s, label: STAGE_LABELS[s] })),
];

const pageSizeOptions = ["5", "8", "10", "20"].map((n) => ({
  value: n,
  label: `${n} per page`,
}));

const columnOptions = [
  { key: "role", label: "Role" },
  { key: "source", label: "Source" },
  { key: "experience", label: "Experience" },
  { key: "applied", label: "Applied" },
];

export function CandidatesTable({
  candidates,
  initialQuery = "",
}: {
  candidates: Candidate[];
  initialQuery?: string;
}) {
  const [data, setData] = useState(candidates);
  const [query, setQuery] = useState(initialQuery);
  const [stage, setStage] = useState<Stage | "all">("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [visible, setVisible] = useState<Record<string, boolean>>({
    role: true,
    source: true,
    experience: true,
    applied: true,
  });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((c) => {
      const matchesStage = stage === "all" || c.stage === stage;
      const matchesQuery =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q);
      return matchesStage && matchesQuery;
    });
  }, [data, query, stage]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      let result = 0;
      if (sortKey === "experience") result = a.experience - b.experience;
      else if (sortKey === "stage") result = STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage);
      else result = a[sortKey].localeCompare(b[sortKey]);
      return sortDir === "asc" ? result : -result;
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const rows = sorted.slice(start, start + pageSize);

  const visibleCount = Object.values(visible).filter(Boolean).length;
  const allOnPageSelected = rows.length > 0 && rows.every((c) => selected.has(c.id));
  const activeCandidate = data.find((c) => c.id === activeId) ?? null;

  function toggleSort(key: SortKey) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey(null);
    }
    setPage(1);
  }

  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePage() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) rows.forEach((c) => next.delete(c.id));
      else rows.forEach((c) => next.add(c.id));
      return next;
    });
  }

  function updateStage(id: string, newStage: Stage) {
    setData((prev) => prev.map((c) => (c.id === id ? { ...c, stage: newStage } : c)));
  }

  function exportCsv() {
    const list = selected.size > 0 ? data.filter((c) => selected.has(c.id)) : sorted;
    const today = new Date().toISOString().slice(0, 10);
    downloadCsv(`candidates-${today}.csv`, candidatesToCsv(list));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, email or role"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>
        <FilterSelect
          label="Filter by stage"
          value={stage}
          onChange={(v) => {
            setStage(v as Stage | "all");
            setPage(1);
          }}
          options={stageOptions}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm text-muted-foreground">
          {selected.size > 0 ? (
            <span className="flex items-center gap-2">
              {selected.size} selected
              <button
                type="button"
                onClick={() => setSelected(new Set())}
                className="text-primary underline-offset-4 hover:underline"
              >
                Clear
              </button>
            </span>
          ) : (
            "Click a row to see details"
          )}
        </div>
        <div className="flex items-center gap-2">
          <ColumnMenu
            options={columnOptions}
            visible={visible}
            onToggle={(key) => setVisible((v) => ({ ...v, [key]: !v[key] }))}
          />
          <Button variant="outline" onClick={exportCsv}>
            <Download className="size-4" />
            {selected.size > 0 ? `Export ${selected.size}` : "Export CSV"}
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <input
                  type="checkbox"
                  aria-label="Select all on this page"
                  className="accent-primary"
                  checked={allOnPageSelected}
                  onChange={togglePage}
                />
              </TableHead>
              <SortHead
                label="Name"
                active={sortKey === "name"}
                direction={sortDir}
                onClick={() => toggleSort("name")}
              />
              {visible.role && (
                <SortHead
                  label="Role"
                  className="hidden sm:table-cell"
                  active={sortKey === "role"}
                  direction={sortDir}
                  onClick={() => toggleSort("role")}
                />
              )}
              {visible.source && (
                <TableHead className="hidden lg:table-cell text-xs uppercase tracking-wide text-muted-foreground">
                  Source
                </TableHead>
              )}
              {visible.experience && (
                <SortHead
                  label="Experience"
                  className="hidden lg:table-cell"
                  active={sortKey === "experience"}
                  direction={sortDir}
                  onClick={() => toggleSort("experience")}
                />
              )}
              <SortHead
                label="Stage"
                active={sortKey === "stage"}
                direction={sortDir}
                onClick={() => toggleSort("stage")}
              />
              {visible.applied && (
                <SortHead
                  label="Applied"
                  className="hidden md:table-cell"
                  active={sortKey === "appliedOn"}
                  direction={sortDir}
                  onClick={() => toggleSort("appliedOn")}
                />
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3 + visibleCount}
                  className="h-24 text-center text-muted-foreground"
                >
                  No candidates match your search.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((c) => (
                <TableRow
                  key={c.id}
                  data-state={selected.has(c.id) ? "selected" : undefined}
                  onClick={() => setActiveId(c.id)}
                  className="animate-in fade-in cursor-pointer duration-300"
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label={`Select ${c.name}`}
                      className="accent-primary"
                      checked={selected.has(c.id)}
                      onChange={() => toggleRow(c.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <button type="button" className="text-left">
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.email}</div>
                    </button>
                  </TableCell>
                  {visible.role && (
                    <TableCell className="hidden sm:table-cell">{c.role}</TableCell>
                  )}
                  {visible.source && (
                    <TableCell className="hidden lg:table-cell">{c.source}</TableCell>
                  )}
                  {visible.experience && (
                    <TableCell className="hidden lg:table-cell">
                      {c.experience === 0 ? "Fresher" : `${c.experience} yrs`}
                    </TableCell>
                  )}
                  <TableCell>
                    <StageBadge stage={c.stage} />
                  </TableCell>
                  {visible.applied && (
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {formatDate(c.appliedOn)}
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {sorted.length === 0
            ? "0 results"
            : `Showing ${start + 1}–${start + rows.length} of ${sorted.length}`}
        </p>
        <div className="flex items-center gap-2">
          <FilterSelect
            label="Rows per page"
            value={String(pageSize)}
            onChange={(v) => {
              setPageSize(Number(v));
              setPage(1);
            }}
            options={pageSizeOptions}
          />
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <CandidateDrawer
        candidate={activeCandidate}
        onClose={() => setActiveId(null)}
        onStageChange={updateStage}
      />
    </div>
  );
}