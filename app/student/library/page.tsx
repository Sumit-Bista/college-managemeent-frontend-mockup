"use client";

import { usePrefs } from "@/components/PortalPrefs";

const books = [
  { code: "LIB-304", title: "Principles of Physics — Vol 1", issuedBs: "2083-08-02", issuedAd: "Nov 18", dueBs: "2083-08-18", dueAd: "Dec 04", status: "Due Tomorrow" },
  { code: "LIB-118", title: "Higher Secondary Algebra", issuedBs: "2083-08-09", issuedAd: "Nov 25", dueBs: "2083-08-24", dueAd: "Dec 10", status: "Active" },
];

const eca = [
  { club: "Robotics & Coding Club", schedule: "Thursday · 02:30 PM (Lab 2)", role: "Member" },
  { club: "Debate & Literary Society", schedule: "Tuesday · 02:30 PM (Room 105)", role: "Secretary" },
  { club: "Inter-House Football Practice", schedule: "Friday · 03:00 PM (Main Ground)", role: "Annapurna House" },
];

export default function StudentLibraryPage() {
  const { d, t } = usePrefs();

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Borrowed Books", "लिएका किताबहरू")}</span>
          <span className="text-xl font-semibold text-slate-900">{books.length}</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("House", "सदन")}</span>
          <span className="text-xl font-semibold text-slate-900">Annapurna (Blue)</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("House Points", "सदन अंक")}</span>
          <span className="text-xl font-semibold text-slate-900">420 pts</span>
        </div>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Library Books & Due Dates", "पुस्तकालय किताब विवरण")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Code")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Book Title")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Issued")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Due Date")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {books.map((b) => (
                <tr key={b.code}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{b.code}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{b.title}</td>
                  <td className="px-5 py-3 text-slate-600">{d(b.issuedBs, b.issuedAd)}</td>
                  <td className="px-5 py-3 text-slate-900">{d(b.dueBs, b.dueAd)}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${b.status === "Due Tomorrow" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
                      {t(b.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Clubs & ECA Schedule", "क्लब र अतिरिक्त क्रियाकलाप")}</h2>
        </div>
        <div className="divide-y divide-slate-200 text-sm">
          {eca.map((item) => (
            <div key={item.club} className="grid grid-cols-1 items-center gap-2 px-5 py-3.5 sm:grid-cols-[1fr_auto] sm:gap-4">
              <div className="grid gap-0.5">
                <span className="font-medium text-slate-900">{item.club}</span>
                <span className="text-xs text-slate-600">{item.schedule}</span>
              </div>
              <span className="justify-self-start rounded bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 sm:justify-self-auto">
                {item.role}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
