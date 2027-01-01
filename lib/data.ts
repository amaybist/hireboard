import type { Candidate, Interview, Job, Stage } from "./types";
import { STAGES } from "./types";

export const candidates: Candidate[] = [
  { id: "c01", name: "Aarav Mehta", email: "aarav.mehta@example.com", role: "Frontend Developer", stage: "interview", source: "LinkedIn", experience: 3, appliedOn: "2026-12-02" },
  { id: "c02", name: "Diya Sharma", email: "diya.sharma@example.com", role: "Backend Developer", stage: "offer", source: "Referral", experience: 5, appliedOn: "2026-12-01" },
  { id: "c03", name: "Kabir Singh", email: "kabir.singh@example.com", role: "Product Designer", stage: "screening", source: "Careers page", experience: 2, appliedOn: "2026-12-05" },
  { id: "c04", name: "Ananya Iyer", email: "ananya.iyer@example.com", role: "Data Analyst", stage: "applied", source: "Indeed", experience: 1, appliedOn: "2026-12-09" },
  { id: "c05", name: "Rohan Verma", email: "rohan.verma@example.com", role: "DevOps Engineer", stage: "hired", source: "Referral", experience: 6, appliedOn: "2026-11-24" },
  { id: "c06", name: "Meera Nair", email: "meera.nair@example.com", role: "Frontend Developer", stage: "rejected", source: "LinkedIn", experience: 1, appliedOn: "2026-11-28" },
  { id: "c07", name: "Vihaan Gupta", email: "vihaan.gupta@example.com", role: "Backend Developer", stage: "interview", source: "Careers page", experience: 4, appliedOn: "2026-12-03" },
  { id: "c08", name: "Isha Kapoor", email: "isha.kapoor@example.com", role: "QA Engineer", stage: "screening", source: "Indeed", experience: 2, appliedOn: "2026-12-07" },
  { id: "c09", name: "Arjun Reddy", email: "arjun.reddy@example.com", role: "Product Manager", stage: "interview", source: "LinkedIn", experience: 7, appliedOn: "2026-12-04" },
  { id: "c10", name: "Saanvi Joshi", email: "saanvi.joshi@example.com", role: "Data Analyst", stage: "hired", source: "Careers page", experience: 3, appliedOn: "2026-11-26" },
  { id: "c11", name: "Aditya Rao", email: "aditya.rao@example.com", role: "Frontend Developer", stage: "applied", source: "Indeed", experience: 0, appliedOn: "2026-12-12" },
  { id: "c12", name: "Myra Khan", email: "myra.khan@example.com", role: "Product Designer", stage: "offer", source: "LinkedIn", experience: 4, appliedOn: "2026-12-01" },
  { id: "c13", name: "Reyansh Das", email: "reyansh.das@example.com", role: "DevOps Engineer", stage: "rejected", source: "Indeed", experience: 2, appliedOn: "2026-11-30" },
  { id: "c14", name: "Kiara Bose", email: "kiara.bose@example.com", role: "QA Engineer", stage: "applied", source: "Referral", experience: 3, appliedOn: "2026-12-14" },
  { id: "c15", name: "Dhruv Malhotra", email: "dhruv.malhotra@example.com", role: "Backend Developer", stage: "screening", source: "LinkedIn", experience: 2, appliedOn: "2026-12-10" },
  { id: "c16", name: "Navya Pillai", email: "navya.pillai@example.com", role: "Product Manager", stage: "applied", source: "Careers page", experience: 5, appliedOn: "2026-12-15" },
  { id: "c17", name: "Ishaan Chopra", email: "ishaan.chopra@example.com", role: "Frontend Developer", stage: "interview", source: "Referral", experience: 2, appliedOn: "2026-12-06" },
  { id: "c18", name: "Tara Menon", email: "tara.menon@example.com", role: "Data Analyst", stage: "rejected", source: "LinkedIn", experience: 1, appliedOn: "2026-12-02" },
  { id: "c19", name: "Yash Patel", email: "yash.patel@example.com", role: "Backend Developer", stage: "hired", source: "Careers page", experience: 4, appliedOn: "2026-11-22" },
  { id: "c20", name: "Pari Agarwal", email: "pari.agarwal@example.com", role: "Product Designer", stage: "applied", source: "Indeed", experience: 1, appliedOn: "2026-12-16" },
];

export const jobs: Job[] = [
  { id: "j01", title: "Frontend Developer", department: "Engineering", location: "Bengaluru", openings: 2, applicants: 48, status: "open" },
  { id: "j02", title: "Backend Developer", department: "Engineering", location: "Remote", openings: 3, applicants: 61, status: "open" },
  { id: "j03", title: "DevOps Engineer", department: "Engineering", location: "Pune", openings: 1, applicants: 22, status: "open" },
  { id: "j04", title: "Product Designer", department: "Design", location: "Mumbai", openings: 1, applicants: 35, status: "open" },
  { id: "j05", title: "Data Analyst", department: "Data", location: "Hyderabad", openings: 2, applicants: 40, status: "open" },
  { id: "j06", title: "QA Engineer", department: "Engineering", location: "Remote", openings: 1, applicants: 18, status: "draft" },
  { id: "j07", title: "Product Manager", department: "Product", location: "Bengaluru", openings: 1, applicants: 27, status: "open" },
  { id: "j08", title: "Support Executive", department: "Operations", location: "Delhi", openings: 4, applicants: 55, status: "closed" },
];

export const dailyApplications = [
  { day: "Dec 1", applications: 14 },
  { day: "Dec 2", applications: 18 },
  { day: "Dec 3", applications: 12 },
  { day: "Dec 4", applications: 22 },
  { day: "Dec 5", applications: 19 },
  { day: "Dec 6", applications: 9 },
  { day: "Dec 7", applications: 7 },
  { day: "Dec 8", applications: 20 },
  { day: "Dec 9", applications: 25 },
  { day: "Dec 10", applications: 21 },
  { day: "Dec 11", applications: 28 },
  { day: "Dec 12", applications: 24 },
  { day: "Dec 13", applications: 11 },
  { day: "Dec 14", applications: 10 },
];

export const hiresByDepartment = [
  { department: "Engineering", hires: 9 },
  { department: "Design", hires: 3 },
  { department: "Data", hires: 4 },
  { department: "Product", hires: 2 },
  { department: "Operations", hires: 5 },
];

export function getStageCounts(): Record<Stage, number> {
  const counts = Object.fromEntries(STAGES.map((s) => [s, 0])) as Record<Stage, number>;
  for (const c of candidates) counts[c.stage] += 1;
  return counts;
}

export function getStats() {
  const counts = getStageCounts();
  return {
    openJobs: jobs.filter((j) => j.status === "open").length,
    totalCandidates: candidates.length,
    interviews: counts.interview,
    hired: counts.hired,
  };
}

export const weeklyFunnel = [
  { week: "Week 1", applications: 82, interviews: 21 },
  { week: "Week 2", applications: 95, interviews: 28 },
  { week: "Week 3", applications: 110, interviews: 31 },
  { week: "Week 4", applications: 126, interviews: 38 },
];

export function getSourceCounts() {
  const counts = new Map<string, number>();
  for (const c of candidates) {
    counts.set(c.source, (counts.get(c.source) ?? 0) + 1);
  }
  return Array.from(counts, ([source, count]) => ({ source, count }));
}

export const notifications = [
  { id: "n1", title: "Offer sent to Diya Sharma", time: "10 min ago", unread: true },
  { id: "n2", title: "Interview scheduled with Arjun Reddy", time: "1 hour ago", unread: true },
  { id: "n3", title: "New application for Frontend Developer", time: "3 hours ago", unread: true },
  { id: "n4", title: "QA Engineer saved as a draft", time: "Yesterday", unread: false },
];

export const statTrends = {
  openJobs: { change: 12.5, spark: [3, 4, 4, 5, 5, 6, 6] },
  candidates: { change: 8.2, spark: [11, 12, 13, 14, 16, 18, 20] },
  interviews: { change: -4.1, spark: [3, 5, 6, 5, 6, 5, 4] },
  hired: { change: 25, spark: [1, 1, 2, 2, 2, 3, 3] },
};

export const interviews: Interview[] = [
  { id: "i1", candidate: "Aarav Mehta", role: "Frontend Developer", interviewer: "Priya Nair", date: "2027-01-04", time: "10:30", type: "Video", status: "upcoming" },
  { id: "i2", candidate: "Vihaan Gupta", role: "Backend Developer", interviewer: "Rahul Bansal", date: "2027-01-04", time: "14:00", type: "Video", status: "upcoming" },
  { id: "i3", candidate: "Arjun Reddy", role: "Product Manager", interviewer: "Neha Kulkarni", date: "2027-01-05", time: "11:00", type: "On-site", status: "upcoming" },
  { id: "i4", candidate: "Ishaan Chopra", role: "Frontend Developer", interviewer: "Priya Nair", date: "2027-01-06", time: "16:30", type: "Phone", status: "upcoming" },
  { id: "i5", candidate: "Kabir Singh", role: "Product Designer", interviewer: "Sameer Jain", date: "2027-01-07", time: "12:00", type: "Video", status: "upcoming" },
  { id: "i6", candidate: "Diya Sharma", role: "Backend Developer", interviewer: "Rahul Bansal", date: "2026-12-28", time: "15:00", type: "On-site", status: "completed" },
  { id: "i7", candidate: "Myra Khan", role: "Product Designer", interviewer: "Sameer Jain", date: "2026-12-29", time: "11:30", type: "Video", status: "completed" },
  { id: "i8", candidate: "Meera Nair", role: "Frontend Developer", interviewer: "Priya Nair", date: "2026-12-22", time: "13:00", type: "Phone", status: "cancelled" },
];

export const activity: {
  id: string;
  kind: "application" | "interview" | "offer" | "hire" | "reject";
  who: string;
  text: string;
  time: string;
}[] = [
  { id: "a1", kind: "hire", who: "Yash Patel", text: "was marked as hired for Backend Developer", time: "2 hours ago" },
  { id: "a2", kind: "interview", who: "Priya Nair", text: "scheduled an interview with Aarav Mehta", time: "4 hours ago" },
  { id: "a3", kind: "application", who: "Pari Agarwal", text: "applied for Product Designer", time: "6 hours ago" },
  { id: "a4", kind: "offer", who: "Neha Kulkarni", text: "sent an offer to Myra Khan", time: "Yesterday" },
  { id: "a5", kind: "reject", who: "Rahul Bansal", text: "rejected Meera Nair after screening", time: "Yesterday" },
  { id: "a6", kind: "application", who: "Navya Pillai", text: "applied for Product Manager", time: "2 days ago" },
];