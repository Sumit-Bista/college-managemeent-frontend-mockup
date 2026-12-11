import type { ReactNode } from "react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", labelNe: "मुख्य पृष्ठ", href: "/admin/dashboard", icon: "home" },
  { label: "Students & IEMIS", labelNe: "विद्यार्थी र IEMIS", href: "/admin/students", icon: "users" },
  { label: "Grade Setup", labelNe: "कक्षा सेटअप", href: "/admin/grades", icon: "cap" },
  { label: "Teachers", labelNe: "शिक्षकहरू", href: "/admin/teachers", icon: "users" },
  { label: "Leave Requests", labelNe: "बिदा अनुरोध", href: "/admin/leaves", icon: "document" },
  { label: "Admissions", labelNe: "भर्ना र सोधपुछ", href: "/admin/admissions", icon: "userplus" },
  { label: "Staff HR & Payroll", labelNe: "कर्मचारी र तलब", href: "/admin/faculty", icon: "cap" },
  { label: "Fees & Billing", labelNe: "शुल्क र बिल", href: "/admin/fees", icon: "banknotes" },
  { label: "Exams & Results", labelNe: "परीक्षा र नतिजा", href: "/admin/exams", icon: "document" },
  { label: "Timetable", labelNe: "समय तालिका", href: "/admin/timetable", icon: "calendar" },
  { label: "Transport & Hostel", labelNe: "बस र होस्टल", href: "/admin/transport", icon: "truck" },
  { label: "Notices & Broadcast", labelNe: "सूचना र प्रसारण", href: "/admin/notices", icon: "bell" },
  { label: "School Settings", labelNe: "विद्यालय सेटिङ", href: "/admin/settings", icon: "document" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell role="Admin" roleNe="प्रशासन" nav={nav}>
      {children}
    </DashboardShell>
  );
}
