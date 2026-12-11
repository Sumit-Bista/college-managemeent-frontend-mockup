"use client";

import { useState } from "react";
import { nebGrade, usePrefs } from "@/components/PortalPrefs";

const initial = [
  { roll: "01", name: "Aarav Sharma", cas: 36, term: 52 },
  { roll: "02", name: "Maya Patel", cas: 34, term: 46 },
  { roll: "03", name: "Liam Brooks", cas: 29, term: 42 },
  { roll: "04", name: "Nora Chen", cas: 38, term: 56 },
  { roll: "05", name: "Rohan Verma", cas: 24, term: 28 },
];

export default function TeacherMarksPage() {
  const { t } = usePrefs();
  const [rows, setRows] = useState(initial);
  const [saved, setSaved] = useState(false);

  const update = (roll: string, key: "cas" | "term", max: number, val: string) => {
    const num = Math.max(0, Math.min(max, Number(val) || 0));
    setRows((prev) => prev.map((r) => (r.roll === roll ? { ...r, [key]: num } : r)));
    setSaved(false);
  };

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          CAS (40) + Terminal Exam (60) · Auto-calculates CDC/NEB Grade (A+ to NG) & GPA
        </span>
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          {saved ? t("Marks Saved", "अंक सुरक्षित भयो") : t("Save Marks", "अंक सुरक्षित")}
        </button>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Grade 11 - A · Mathematics (CAS + Terminal)", "कक्षा ११ - A · गणित अंक प्रविष्टि")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Roll")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Student")}</th>
                <th className="px-5 py-2.5 font-medium">{t("CAS (40)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Terminal (60)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Total (100)")}</th>
                <th className="px-5 py-2.5 font-medium">{t("NEB Grade")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("GPA")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => {
                const total = row.cas + row.term;
                const { grade, gpa } = nebGrade(total);
                return (
                  <tr key={row.roll}>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.roll}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                    <td className="px-5 py-3">
                      <input
                        type="number"
                        min={0}
                        max={40}
                        value={row.cas}
                        onChange={(e) => update(row.roll, "cas", 40, e.target.value)}
                        className="w-16 rounded border border-slate-300 px-2 py-1 text-sm text-slate-900"
                      />
                    </td>
                    <td className="px-5 py-3">
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={row.term}
                        onChange={(e) => update(row.roll, "term", 60, e.target.value)}
                        className="w-16 rounded border border-slate-300 px-2 py-1 text-sm text-slate-900"
                      />
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-900">{total}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${grade === "NG" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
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
