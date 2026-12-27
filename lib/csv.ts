import { STAGE_LABELS, type Candidate } from "./types";

function escapeCell(value: string | number) {
  let text = String(value);
  // A cell starting with = + - @ can run as a formula in Excel, so neutralise it
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function candidatesToCsv(rows: Candidate[]) {
  const header = [
    "Name",
    "Email",
    "Role",
    "Source",
    "Experience (years)",
    "Stage",
    "Applied on",
  ];
  const lines = rows.map((c) =>
    [
      c.name,
      c.email,
      c.role,
      c.source,
      c.experience,
      STAGE_LABELS[c.stage],
      c.appliedOn,
    ]
      .map(escapeCell)
      .join(",")
  );
  return [header.join(","), ...lines].join("\r\n");
}

export function downloadCsv(filename: string, content: string) {
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}