"use client";

import { useState } from "react";
import { nebGrade, usePrefs } from "@/components/PortalPrefs";

const terms: Record<string, { gpa: string; att: string; rows: { subject: string; cas: number; theory: number; credit: number; remark: string }[] }> = {
  "Second Terminal 2083": {
    gpa: "3.82",
    att: "95% (42 / 44 days)",
    rows: [
      { subject: "Mathematics", cas: 36, theory: 52, credit: 5, remark: "Strong problem solving" },
      { subject: "Physics", cas: 34, theory: 48, credit: 5, remark: "Good lab work" },
      { subject: "English", cas: 37, theory: 53, credit: 4, remark: "Clear essay structure" },
      { subject: "Computer Science", cas: 38, theory: 54, credit: 5, remark: "Consistent performance" },
    ],
  },
  "First Terminal 2083": {
    gpa: "3.68",
    att: "93% (40 / 43 days)",
    rows: [
      { subject: "Mathematics", cas: 35, theory: 49, credit: 5, remark: "Good progress" },
      { subject: "Physics", cas: 33, theory: 46, credit: 5, remark: "Focus on numericals" },
      { subject: "English", cas: 35, theory: 50, credit: 4, remark: "Well written" },
      { subject: "Computer Science", cas: 36, theory: 51, credit: 5, remark: "Active in lab" },
    ],
  },
};

export default function ParentsResultsPage() {
  const { t } = usePrefs();
  const [term, setTerm] = useState("Second Terminal 2083");
  const data = terms[term];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[240px_1fr]">
        <select value={term} onChange={(e) => setTerm(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
          <option>Second Terminal 2083</option>
          <option>First Terminal 2083</option>
        </select>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-600 sm:justify-end">
          <span>Terminal GPA: <strong className="text-slate-900">{data.gpa}</strong></span>
          <span>Attendance: <strong className="text-slate-900">{data.att}</strong></span>
        </div>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Report Card — Aarav Sharma (Grade 11 - A)", "लब्धाङ्क पत्र — आरभ शर्मा")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Credit Hrs")}</th>
                <th className="px-5 py-2.5 font-medium">{t("CAS (40)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Theory (60)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Total")}</th>
                <th className="px-5 py-2.5 font-medium">{t("NEB Grade")} ({t("GPA")})</th>
                <th className="px-5 py-2.5 font-medium">{t("Teacher Remark")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.rows.map((row) => {
                const total = row.cas + row.theory;
                const { grade, gpa } = nebGrade(total);
                return (
                  <tr key={row.subject}>
                    <td className="px-5 py-3 font-medium text-slate-900">{t(row.subject)}</td>
                    <td className="px-5 py-3 text-slate-600">{row.credit}</td>
                    <td className="px-5 py-3 text-slate-600">{row.cas}</td>
                    <td className="px-5 py-3 text-slate-600">{row.theory}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{total}</td>
                    <td className="px-5 py-3 font-semibold text-slate-900">{grade} ({gpa})</td>
                    <td className="px-5 py-3 text-slate-600">{row.remark}</td>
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
