import type { ReactNode } from "react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", labelNe: "मुख्य पृष्ठ", href: "/teacher/dashboard", icon: "home" },
  { label: "Students", labelNe: "विद्यार्थीहरू", href: "/teacher/students", icon: "users" },
  { label: "Attendance", labelNe: "उपस्थिति", href: "/teacher/attendance", icon: "clipboard" },
  { label: "Marks & CAS", labelNe: "अंक र CAS", href: "/teacher/marks", icon: "document" },
  { label: "Homework & Notes", labelNe: "गृहकार्य र सामग्री", href: "/teacher/assignments", icon: "cap" },
  { label: "Routine & Plans", labelNe: "तालिका र पाठ योजना", href: "/teacher/timetable", icon: "calendar" },
  { label: "Notices, Leave & Pay", labelNe: "सूचना, बिदा र तलब", href: "/teacher/notices", icon: "bell" },
  { label: "Leave Requests", labelNe: "बिदा अनुरोध", href: "/teacher/leaves", icon: "document" },
];

export default function TeacherLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell role="Teacher" roleNe="शिक्षक" nav={nav}>
      {children}
    </DashboardShell>
  );
}
