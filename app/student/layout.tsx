import type { ReactNode } from "react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", labelNe: "मुख्य पृष्ठ", href: "/student/dashboard", icon: "home" },
  { label: "Homework", labelNe: "गृहकार्य", href: "/student/homework", icon: "document" },
  { label: "Materials & Syllabus", labelNe: "अध्ययन सामग्री", href: "/student/materials", icon: "book" },
  { label: "Routine & Calendar", labelNe: "तालिका र पात्रो", href: "/student/routine", icon: "calendar" },
  { label: "Exams & Results", labelNe: "परीक्षा र नतिजा", href: "/student/exams", icon: "cap" },
  { label: "Attendance", labelNe: "उपस्थिति", href: "/student/attendance", icon: "clipboard" },
  { label: "Notices & Alerts", labelNe: "सूचना", href: "/student/notices", icon: "bell" },
  { label: "Library & ECA", labelNe: "पुस्तकालय र ECA", href: "/student/library", icon: "users" },
  { label: "Profile & ID", labelNe: "प्रोफाइल र परिचयपत्र", href: "/student/profile", icon: "id" },
];

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell role="Student" roleNe="विद्यार्थी" nav={nav}>
      {children}
    </DashboardShell>
  );
}
