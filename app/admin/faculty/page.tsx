"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const payroll = [
  { id: "FC-201", name: "Dr. R. Nair", dept: "Physics", att: "Present", basic: "Rs. 52,000", pf: "Rs. 5,200", tax: "Rs. 1,450", net: "Rs. 45,350" },
  { id: "FC-204", name: "S. Jenkins", dept: "Mathematics", att: "Present", basic: "Rs. 48,000", pf: "Rs. 4,800", tax: "Rs. 1,200", net: "Rs. 42,000" },
  { id: "FC-209", name: "P. Gurung", dept: "Comp Science", att: "Present", basic: "Rs. 46,000", pf: "Rs. 4,600", tax: "Rs. 1,100", net: "Rs. 40,300" },
  { id: "FC-212", name: "M. Karki", dept: "English", att: "On Leave", basic: "Rs. 44,000", pf: "Rs. 4,400", tax: "Rs. 980", net: "Rs. 38,620" },
];

const subs = [
  { period: "10:35 – 11:25", section: "Grade 11 - A", original: "M. Karki (English)", cover: "S. Jenkins", room: "Room 105" },
  { period: "01:30 – 02:20", section: "Grade 11 - B", original: "M. Karki (English)", cover: "P. Gurung", room: "Room 108" },
];

export default function AdminFacultyPage() {
  const { d, t } = usePrefs();
  const [leaves, setLeaves] = useState([
    { id: "LV-11", name: "M. Karki", bs: "2083-08-17", ad: "Dec 03", reason: "Family event", status: "Pending" },
    { id: "LV-10", name: "Dr. R. Nair", bs: "2083-08-21", ad: "Dec 07", reason: "Workshop", status: "Approved" },
  ]);

  const decide = (id: string, status: string) => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Staff Attendance & Mangsir Payroll (PF / SSF / TDS)", "कर्मचारी उपस्थिति र तलब विवरण")}
          </h2>
          <span className="text-xs text-slate-500">{d("Mangsir 2083", "Dec 2026")}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Staff", "नाम")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Dept", "विभाग")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Today", "आज")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Basic")}</th>
                <th className="px-5 py-2.5 font-medium">{t("PF/CIT/SSF")}</th>
                <th className="px-5 py-2.5 font-medium">{t("TDS Tax")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Net Pay")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {payroll.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                  <td className="px-5 py-3 text-slate-600">{row.dept}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${row.att === "Present" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {t(row.att)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{row.basic}</td>
                  <td className="px-5 py-3 text-slate-600">{row.pf}</td>
                  <td className="px-5 py-3 text-slate-600">{row.tax}</td>
                  <td className="px-5 py-3 text-right font-semibold text-slate-900">{row.net}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-6">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Leave Approvals", "बिदा स्वीकृति")}</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {leaves.map((item) => (
              <div key={item.id} className="grid grid-cols-1 items-center gap-3 px-5 py-3.5 text-sm sm:grid-cols-[1fr_auto]">
                <div className="grid gap-0.5">
                  <span className="font-medium text-slate-900">{item.name} · {d(item.bs, item.ad)}</span>
                  <span className="text-xs text-slate-600">{item.reason}</span>
                </div>
                {item.status === "Pending" ? (
                  <div className="flex flex-wrap gap-2 justify-self-start sm:justify-self-auto">
                    <button type="button" onClick={() => decide(item.id, "Approved")} className="rounded bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">
                      {t("Approve")}
                    </button>
                    <button type="button" onClick={() => decide(item.id, "Rejected")} className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {t("Reject")}
                    </button>
                  </div>
                ) : (
                  <span className={`justify-self-start rounded px-2 py-0.5 text-xs font-medium sm:justify-self-auto ${item.status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                    {t(item.status)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-6">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Today's Substitution Schedule", "आजको वैकल्पिक कक्षा तालिका")}</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {subs.map((row) => (
              <div key={row.period} className="grid gap-1 px-5 py-3.5 text-sm">
                <div className="grid grid-cols-[1fr_auto]">
                  <span className="font-medium text-slate-900">{row.section} · {row.period}</span>
                  <span className="text-xs text-slate-500">{row.room}</span>
                </div>
                <span className="text-xs text-slate-600">
                  Covering {row.original} → <strong className="text-slate-900">{row.cover}</strong>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
