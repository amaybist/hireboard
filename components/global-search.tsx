"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Search, User } from "lucide-react";
import { candidates, jobs } from "@/lib/data";

export function GlobalSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return { people: [], positions: [] };
    return {
      people: candidates
        .filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q))
        .slice(0, 4),
      positions: jobs.filter((j) => j.title.toLowerCase().includes(q)).slice(0, 3),
    };
  }, [q]);

  const empty = results.people.length === 0 && results.positions.length === 0;
  const showResults = open && q !== "";

  function go(path: string) {
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
    router.push(path);
  }

  return (
    <div className="relative hidden md:block">
      {showResults && (
        <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
      )}

      <div className="relative z-20">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              inputRef.current?.blur();
            }
            if (e.key === "Enter" && q) go(`/candidates?q=${encodeURIComponent(query.trim())}`);
          }}
          placeholder="Search candidates or jobs"
          aria-label="Search candidates or jobs"
          className="h-9 w-64 rounded-md border border-input bg-background pl-9 pr-14 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:w-80"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          Ctrl K
        </kbd>

        {showResults && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-150">
            {empty && (
              <p className="px-3 py-4 text-center text-sm text-muted-foreground">
                No results for &ldquo;{query.trim()}&rdquo;
              </p>
            )}

            {results.people.length > 0 && (
              <div>
                <p className="px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Candidates
                </p>
                {results.people.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => go(`/candidates?q=${encodeURIComponent(c.name)}`)}
                    className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    <User className="size-4 text-muted-foreground" />
                    <span>
                      {c.name}
                      <span className="block text-xs text-muted-foreground">{c.role}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}

            {results.positions.length > 0 && (
              <div>
                <p className="px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Jobs
                </p>
                {results.positions.map((j) => (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => go(`/jobs?q=${encodeURIComponent(j.title)}`)}
                    className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    <Briefcase className="size-4 text-muted-foreground" />
                    <span>
                      {j.title}
                      <span className="block text-xs text-muted-foreground">{j.department}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}