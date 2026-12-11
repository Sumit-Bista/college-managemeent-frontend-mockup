"use client";

import { usePrefs } from "@/components/PortalPrefs";

const events = [
  { bs: "2083-08-26", ad: "Dec 12", title: "Parent-Teacher Meeting (PTM)", type: "Academic" },
  { bs: "2083-09-03", ad: "Dec 18", title: "Second Terminal Examination Begins", type: "Exam" },
  { bs: "2083-09-10", ad: "Dec 25", title: "Christmas Public Holiday", type: "Holiday" },
  { bs: "2083-09-15", ad: "Dec 30", title: "Tamu Lhosar", type: "Festival" },
  { bs: "2083-10-01", ad: "Jan 15", title: "Maghe Sankranti", type: "Festival" },
  { bs: "2083-10-16", ad: "Jan 30", title: "Martyrs' Day (Shahid Diwas)", type: "Holiday" },
  { bs: "2083-11-11", ad: "Feb 23", title: "Maha Shivaratri", type: "Festival" },
];

const pill = (type: string) => {
  if (type === "Festival" || type === "Holiday") return "bg-amber-50 text-amber-700";
  if (type === "Exam") return "bg-slate-100 text-slate-800";
  return "bg-emerald-50 text-emerald-700";
};

export default function ParentsCalendarPage() {
  const { cal, d, t } = usePrefs();

  return (
    <div className="grid max-w-5xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Academic Calendar, PTMs & Local Festivals", "शैक्षिक पात्रो, अभिभावक भेट र चाडपर्व")}
          </h2>
          <span className="text-xs text-slate-500">Showing {cal} dates (use header toggle)</span>
        </div>
        <div className="divide-y divide-slate-200">
          {events.map((ev) => (
            <div key={ev.bs} className="grid grid-cols-1 items-center gap-1.5 px-5 py-3.5 text-sm sm:grid-cols-[110px_1fr_auto] sm:gap-4">
              <span className="font-mono text-xs font-medium text-slate-900">{d(ev.bs, ev.ad)}</span>
              <span className="font-medium text-slate-900">{ev.title}</span>
              <span className={`justify-self-start rounded px-2 py-0.5 text-xs font-medium sm:justify-self-auto ${pill(ev.type)}`}>{ev.type}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
