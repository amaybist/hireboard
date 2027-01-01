"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Search,
  Trash2,
  UserX,
  X,
} from "lucide-react";
import { CandidateDrawer } from "@/components/candidate-drawer";
import { ColumnMenu } from "@/components/column-menu";
import { FilterSelect } from "@/components/filter-select";
import { RowMenu } from "@/components/row-menu";
import { SortHead } from "@/components/sort-head";
import { StageBadge } from "@/components/stage-badge";
import { StageTabs } from "@/components/stage-tabs";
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

const FLOW: Stage[] = ["applied", "screening", "interview", "offer", "hired"];

function getNextStage(stage: Stage): Stage | null {
  const i = FLOW.indexOf(stage);
  return i >= 0 && i < FLOW.length - 1 ? FLOW[i + 1] : null;
}

function matchesQuery(c: Candidate, q: string) {
  return (
    q === "" ||
    c.name.toLowerCase().includes(q) ||
    c.email.toLowerCase().includes(q) ||
    c.role.toLowerCase().includes(q)
  );
}

const SOURCES: Candidate["source"][] = ["LinkedIn", "Referral", "Careers page", "Indeed"];

const sourceOptions = [
  { value: "all", label: "All sources" },
  ...SOURCES.map((s) => ({ value: s, label: s })),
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

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border bg-muted/50 py-0.5 pl-2.5 pr-1 text-xs">
      {label}
      <button
        type="button"
        aria-label={`Remove filter ${label}`}
        onClick={onClear}
        className="rounded-full p-0.5 hover:bg-muted"
      >
        <X className="size-3" />
      </button>
    </span>
  );
}

type CandidatesTableProps = {
  candidates: Candidate[];
  initialQuery?: string;
};

export function CandidatesTable({ candidates, initialQuery = "" }: CandidatesTableProps) {
  const [data, setData] = useState(candidates);
  const [query, setQuery] = useState(initialQuery);
  const [stage, setStage] = useState<Stage | "all">("all");
  const [source, setSource] = useState("all");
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
  const [notice, setNotice] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const tabs = useMemo(() => {
    const base = data.filter(
      (c) => matchesQuery(c, q) && (source === "all" || c.source === source)
    );
    return [
      { value: "all", label: "All", count: base.length },
      ...STAGES.map((s) => ({
        value: s,
        label: STAGE_LABELS[s],
        count: base.filter((c) => c.stage === s).length,
      })),
    ];
  }, [data, q, source]);

  const filtered = useMemo(
    () =>
      data.filter(
        (c) =>
          (stage === "all" || c.stage === stage) &&
          (source === "all" || c.source === source) &&
          matchesQuery(c, q)
      ),
    [data, stage, source, q]
  );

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
  const hasFilters = q !== "" || source !== "all" || stage !== "all";

  function flash(message: string) {
    setNotice(message);
    setTimeout(() => setNotice(null), 2500);
  }

  function clearAll() {
    setQuery("");
    setSource("all");
    setStage("all");
    setPage(1);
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
    const person = data.find((c) => c.id === id);
    setData((prev) => prev.map((c) => (c.id === id ? { ...c, stage: newStage } : c)));
    flash(`${person?.name ?? "Candidate"} moved to ${STAGE_LABELS[newStage]}`);
  }

  function removeCandidate(id: string) {
    const person = data.find((c) => c.id === id);
    setData((prev) => prev.filter((c) => c.id !== id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (activeId === id) setActiveId(null);
    flash(`${person?.name ?? "Candidate"} deleted`);
  }

  function copyEmail(c: Candidate) {
    navigator.clipboard?.writeText(c.email);
    flash(`Copied ${c.email}`);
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
          label="Filter by source"
          value={source}
          onChange={(v) => {
            setSource(v);
            setPage(1);
          }}
          options={sourceOptions}
        />
      </div>

      <StageTabs
        tabs={tabs}
        value={stage}
        onChange={(v) => {
          setStage(v as Stage | "all");
          setPage(1);
        }}
      />

      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Filters:</span>
          {q !== "" && (
            <Chip
              label={`Search: ${query.trim()}`}
              onClear={() => {
                setQuery("");
                setPage(1);
              }}
            />
          )}
          {source !== "all" && (
            <Chip
              label={`Source: ${source}`}
              onClear={() => {
                setSource("all");
                setPage(1);
              }}
            />
          )}
          {stage !== "all" && (
            <Chip
              label={`Stage: ${STAGE_LABELS[stage]}`}
              onClear={() => {
                setStage("all");
                setPage(1);
              }}
            />
          )}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-primary underline-offset-4 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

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
            notice ?? "Click a row to see details"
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
              <TableHead className="w-10">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4 + visibleCount}
                  className="h-28 text-center text-muted-foreground"
                >
                  <p>No candidates match your filters.</p>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="mt-1 text-sm text-primary underline-offset-4 hover:underline"
                    >
                      Clear filters
                    </button>
                  )}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((c) => {
                const next = getNextStage(c.stage);
                const finished = c.stage === "hired" || c.stage === "rejected";
                return (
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
                    <TableCell onClick={(e) => e.stopPropagation()} className="text-right">
                      <RowMenu
                        label={`Actions for ${c.name}`}
                        actions={[
                          {
                            label: "View details",
                            icon: Eye,
                            onSelect: () => setActiveId(c.id),
                          },
                          {
                            label: next ? `Move to ${STAGE_LABELS[next]}` : "No next stage",
                            icon: ArrowRight,
                            disabled: !next,
                            onSelect: () => next && updateStage(c.id, next),
                          },
                          {
                            label: "Reject",
                            icon: UserX,
                            disabled: finished,
                            onSelect: () => updateStage(c.id, "rejected"),
                          },
                          {
                            label: "Copy email",
                            icon: Copy,
                            onSelect: () => copyEmail(c),
                          },
                          {
                            label: "Delete",
                            icon: Trash2,
                            destructive: true,
                            onSelect: () => removeCandidate(c.id),
                          },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                );
              })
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