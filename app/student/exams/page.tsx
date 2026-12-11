"use client";

import { useState } from "react";
import { nebGrade, usePrefs } from "@/components/PortalPrefs";

const routine = [
  { bs: "2083-09-03", ad: "Dec 18", subject: "Compulsory English", time: "10:00 AM – 1:00 PM", hall: "Hall A" },
  { bs: "2083-09-05", ad: "Dec 20", subject: "Mathematics", time: "10:00 AM – 1:00 PM", hall: "Hall A" },
  { bs: "2083-09-07", ad: "Dec 22", subject: "Physics", time: "10:00 AM – 1:00 PM", hall: "Hall B" },
  { bs: "2083-09-09", ad: "Dec 24", subject: "Computer Science", time: "10:00 AM – 1:00 PM", hall: "Lab 2" },
];

const terms: Record<string, { gpa: string; rows: { subject: string; cas: number; theory: number }[] }> = {
  "Second Terminal 2083": {
    gpa: "3.82",
    rows: [
      { subject: "Mathematics", cas: 36, theory: 52 },
      { subject: "Physics", cas: 34, theory: 48 },
      { subject: "English", cas: 37, theory: 53 },
      { subject: "Computer Science", cas: 38, theory: 54 },
    ],
  },
  "First Terminal 2083": {
    gpa: "3.68",
    rows: [
      { subject: "Mathematics", cas: 35, theory: 49 },
      { subject: "Physics", cas: 33, theory: 46 },
      { subject: "English", cas: 35, theory: 50 },
      { subject: "Computer Science", cas: 36, theory: 51 },
    ],
  },
};

export default function StudentExamsPage() {
  const { d, t } = usePrefs();
  const [term, setTerm] = useState("Second Terminal 2083");
  const [showAdmit, setShowAdmit] = useState(false);
  const data = terms[term];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Upcoming Exam Routine", "आगामी परीक्षा तालिका")}
            </h2>
            <button
              type="button"
              onClick={() => setShowAdmit((v) => !v)}
              className="rounded border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              {showAdmit ? t("Hide Admit Card", "प्रवेशपत्र लुकाउनुहोस्") : t("Admit Card", "प्रवेशपत्र हेर्नुहोस्")}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Date")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Time")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Hall")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {routine.map((row) => (
                  <tr key={row.subject}>
                    <td className="px-5 py-3 font-medium text-slate-900">{d(row.bs, row.ad)}</td>
                    <td className="px-5 py-3 text-slate-900">{t(row.subject)}</td>
                    <td className="px-5 py-3 text-slate-600">{row.time}</td>
                    <td className="px-5 py-3 text-right text-slate-600">{row.hall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-5">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Exam Admit Card", "परीक्षा प्रवेशपत्र")}
            </h2>
          </div>
          <div className="grid gap-3 p-5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-slate-600">Student</span>
              <span className="font-medium text-slate-900">Aarav Sharma</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-slate-600">Symbol / Roll</span>
              <span className="font-mono text-xs font-medium text-slate-900">NBC-2083-1041 (Roll 01)</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-slate-600">Class / Section</span>
              <span className="font-medium text-slate-900">Grade 11 - A</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-slate-600">Exam Center</span>
              <span className="font-medium text-slate-900">Northbridge Main Block</span>
            </div>
            {showAdmit && (
              <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                Admit Card verified for Second Terminal 2083. Present student ID at exam hall.
              </p>
            )}
          </div>
        </section>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="grid grid-cols-1 items-center gap-3 border-b border-slate-200 px-5 py-3.5 sm:grid-cols-[1fr_auto_auto]">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Terminal Report Card (CDC / NEB Grading)", "त्रैमासिक नतिजा (NEB ग्रेड)")}
          </h2>
          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
          >
            <option>Second Terminal 2083</option>
            <option>First Terminal 2083</option>
          </select>
          <span className="text-xs font-semibold text-slate-900">GPA: {data.gpa}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                <th className="px-5 py-2.5 font-medium">{t("CAS (40)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Theory (60)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Total (100)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("NEB Grade")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("GPA")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.rows.map((row) => {
                const total = row.cas + row.theory;
                const { grade, gpa } = nebGrade(total);
                return (
                  <tr key={row.subject}>
                    <td className="px-5 py-3 font-medium text-slate-900">{t(row.subject)}</td>
                    <td className="px-5 py-3 text-slate-600">{row.cas}</td>
                    <td className="px-5 py-3 text-slate-600">{row.theory}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{total}</td>
                    <td className="px-5 py-3">
                      <span className="inline-block rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                        {grade}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-slate-900">{gpa}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
