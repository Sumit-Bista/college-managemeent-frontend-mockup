"use client";

import { usePrefs } from "@/components/PortalPrefs";

const alerts = [
  { title: "Winter Fog Morning Delay", detail: "First period starts 30 minutes later (09:15 AM) during cold wave days.", type: "Weather Alert", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Valley Banda Notice (Archive)", detail: "Classes suspended due to transport strike; resumed normally.", type: "Closure", bs: "2083-08-10", ad: "Nov 26" },
];

const notices = [
  { title: "Second Terminal Exam Routine", detail: "Final exam dates published. Bring school ID card and admit card.", source: "Exam Section", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Grade 11 - A Physics Practical", detail: "Submit Optics lab record before Mangsir 22.", source: "Dr. R. Nair", bs: "2083-08-15", ad: "Dec 01" },
  { title: "Library Book Return Reminder", detail: "Return overdue reference books before terminal exams.", source: "Library", bs: "2083-08-12", ad: "Nov 28" },
];

export default function StudentNoticesPage() {
  const { d, t } = usePrefs();

  return (
    <div className="grid max-w-5xl gap-6">
      <section className="rounded border border-amber-200 bg-amber-50">
        <div className="border-b border-amber-200 px-5 py-3">
          <h2 className="text-sm font-semibold text-amber-900">
            {t("Emergency & Closure Alerts", "आकस्मिक तथा बिदा सूचना")}
          </h2>
        </div>
        <div className="divide-y divide-amber-200">
          {alerts.map((a) => (
            <div key={a.title} className="grid gap-1 px-5 py-3.5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-amber-950">{a.title}</span>
                <span className="text-xs text-amber-800">{d(a.bs, a.ad)}</span>
              </div>
              <p className="text-xs text-amber-900">{a.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Class Announcements & School Notices", "कक्षा र विद्यालय सूचनाहरू")}
          </h2>
        </div>
        <div className="divide-y divide-slate-200">
          {notices.map((n) => (
            <div key={n.title} className="grid gap-1 px-5 py-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-slate-900">{n.title}</span>
                <span className="text-xs text-slate-500">{d(n.bs, n.ad)}</span>
              </div>
              <p className="text-slate-600">{n.detail}</p>
              <span className="text-xs text-slate-500">From: {n.source}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
