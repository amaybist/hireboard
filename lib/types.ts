export const STAGES = [
  "applied",
  "screening",
  "interview",
  "offer",
  "hired",
  "rejected",
] as const;

export type Stage = (typeof STAGES)[number];

export const STAGE_LABELS: Record<Stage, string> = {
  applied: "Applied",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer",
  hired: "Hired",
  rejected: "Rejected",
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  role: string;
  stage: Stage;
  source: "LinkedIn" | "Referral" | "Careers page" | "Indeed";
  experience: number; // years
  appliedOn: string; // "YYYY-MM-DD"
};

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  openings: number;
  applicants: number;
  status: "open" | "closed" | "draft";
};