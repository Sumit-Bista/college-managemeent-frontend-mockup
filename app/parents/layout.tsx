import type { ReactNode } from "react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", labelNe: "मुख्य पृष्ठ", href: "/parents/dashboard", icon: "home" },
  { label: "Attendance & Leave", labelNe: "उपस्थिति र बिदा", href: "/parents/attendance", icon: "clipboard" },
  { label: "Results", labelNe: "नतिजा", href: "/parents/results", icon: "cap" },
  { label: "Fee Payment", labelNe: "शुल्क भुक्तानी", href: "/parents/fees", icon: "banknotes" },
  { label: "Homework & Exams", labelNe: "गृहकार्य र परीक्षा", href: "/parents/homework", icon: "document" },
  { label: "School Calendar", labelNe: "विद्यालय पात्रो", href: "/parents/calendar", icon: "calendar" },
  { label: "Bus Tracking", labelNe: "बस ट्र्याकिङ", href: "/parents/bus", icon: "truck" },
  { label: "Leave & Notices", labelNe: "बिदा र सूचना", href: "/parents/notices", icon: "bell" },
];

export default function ParentsLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell role="Parents" roleNe="अभिभावक" nav={nav}>
      {children}
    </DashboardShell>
  );
}
