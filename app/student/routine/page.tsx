"use client";

import { usePrefs } from "@/components/PortalPrefs";

const week = [
  { day: "Sunday", p1: "Math (R108)", p2: "Physics (R204)", p3: "English (R105)", p4: "Comp Sci (Lab 2)" },
  { day: "Monday", p1: "English (R105)", p2: "Math (R108)", p3: "Chemistry (Lab 1)", p4: "Physics (R204)" },
  { day: "Tuesday", p1: "Math (R108)", p2: "Comp Sci (Lab 2)", p3: "Physics (R204)", p4: "Nepali (R102)" },
  { day: "Wednesday", p1: "Physics (R204)", p2: "English (R105)", p3: "Math (R108)", p4: "Chemistry (Lab 1)" },
  { day: "Thursday", p1: "Math (R108)", p2: "Sub: P. Gurung (R105)", p3: "Comp Sci (Lab 2)", p4: "ECA / Library" },
];

const events = [
  { bs: "2083-08-26", ad: "Dec 12", title: "Parent-Teacher Meeting (PTM)", type: "PTM" },
  { bs: "2083-09-03", ad: "Dec 18", title: "Second Terminal Exam Starts", type: "Exam" },
  { bs: "2083-09-15", ad: "Dec 30", title: "Tamu Lhosar Holiday", type: "Holiday" },
  { bs: "2083-10-01", ad: "Jan 15", title: "Maghe Sankranti", type: "Holiday" },
  { bs: "2083-10-16", ad: "Jan 30", title: "Martyrs' Day", type: "Holiday" },
];

export default function StudentRoutinePage() {
  const { cal, d, t } = usePrefs();

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Weekly Class Routine & Substitutions — Grade 11 - A", "साप्ताहिक कक्षा तालिका — कक्षा ११ - A")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Day")}</th>
                <th className="px-5 py-2.5 font-medium">08:45 – 09:35</th>
                <th className="px-5 py-2.5 font-medium">09:45 – 10:35</th>
                <th className="px-5 py-2.5 font-medium">11:15 – 12:05</th>
                <th className="px-5 py-2.5 font-medium">01:30 – 02:20</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {week.map((row) => (
                <tr key={row.day}>
                  <td className="px-5 py-3 font-medium text-slate-900">{t(row.day)}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p1}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p2}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p3}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("School Calendar (Holidays, PTMs & Events)", "विद्यालय पात्रो")}
          </h2>
          <span className="text-xs text-slate-500">{cal} Dates</span>
        </div>
        <div className="divide-y divide-slate-200">
          {events.map((ev) => (
            <div key={ev.bs} className="grid grid-cols-1 items-center gap-1.5 px-5 py-3 text-sm sm:grid-cols-[110px_1fr_auto] sm:gap-4">
              <span className="font-mono text-xs text-slate-900">{d(ev.bs, ev.ad)}</span>
              <span className="font-medium text-slate-900">{ev.title}</span>
              <span className={`justify-self-start rounded px-2 py-0.5 text-xs font-medium sm:justify-self-auto ${ev.type === "Holiday" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"}`}>
                {ev.type}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
