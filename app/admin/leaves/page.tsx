"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";
import { leaves as initialLeaves } from "@/lib/mockData";

export default function AdminLeavesPage() {
  const { t } = usePrefs();
  const [statusFilter, setStatusFilter] = useState("All");

  const leaves =
    statusFilter === "All"
      ? initialLeaves
      : initialLeaves.filter((item) => item.status === statusFilter);

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_180px]">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {t("Teacher Leave Requests", "शिक्षक बिदा अनुरोधहरू")}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {t("Read-only overview of submitted teacher leave requests.", "पठाइएका शिक्षक बिदा अनुरोधहरूको विवरण।")}
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          <option value="All">{t("All Status", "सबै स्थिति")}</option>
          <option value="pending">{t("Pending", "बाँकी")}</option>
          <option value="approved">{t("Approved", "स्वीकृत")}</option>
          <option value="rejected">{t("Rejected", "अस्वीकृत")}</option>
        </select>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">
            {t("Leave Requests", "बिदा अनुरोधहरू")}
          </h3>
          <span className="text-sm text-slate-600">{leaves.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">{t("Subject", "विषय")}</th>
                <th className="px-5 py-3">{t("Title & Description", "शीर्षक र विवरण")}</th>
                <th className="px-5 py-3">{t("Dates", "मिति")}</th>
                <th className="px-5 py-3 text-right">{t("Status", "स्थिति")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-center text-sm text-slate-500">
                    {t("No leave requests found.", "कुनै बिदा अनुरोध फेला परेन।")}
                  </td>
                </tr>
              ) : (
                leaves.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4 font-semibold text-slate-900">{item.subject}</td>
                    <td className="px-5 py-4 text-slate-700">
                      <div>{item.title}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </td>
                    <td className="px-5 py-4 tabular-nums text-slate-700">
                      {item.leave_start_date} → {item.leave_end_date}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`inline-block rounded px-2.5 py-1 text-sm font-semibold ${
                          item.status === "approved"
                            ? "bg-emerald-50 text-emerald-700"
                            : item.status === "rejected"
                              ? "bg-red-50 text-red-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
