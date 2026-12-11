"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const log = [
  { bs: "2083-08-17", ad: "Dec 03", day: "Thursday", status: "Present", note: "All periods attended" },
  { bs: "2083-08-16", ad: "Dec 02", day: "Wednesday", status: "Present", note: "All periods attended" },
  { bs: "2083-08-15", ad: "Dec 01", day: "Tuesday", status: "Present", note: "All periods attended" },
  { bs: "2083-08-14", ad: "Nov 30", day: "Monday", status: "Present", note: "Attended Physics practical" },
  { bs: "2083-08-13", ad: "Nov 29", day: "Sunday", status: "Absent", note: "Approved medical leave" },
  { bs: "2083-08-12", ad: "Nov 28", day: "Saturday", status: "Holiday", note: "Weekly holiday" },
  { bs: "2083-08-11", ad: "Nov 27", day: "Friday", status: "Present", note: "All periods attended" },
];

export default function StudentAttendancePage() {
  const { d, t } = usePrefs();
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([
    { bs: "2083-08-22", ad: "Dec 08", reason: "Family ceremony", status: "Pending" },
    { bs: "2083-08-13", ad: "Nov 29", reason: "Medical appointment", status: "Approved" },
  ]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!date.trim() || !reason.trim()) return;
    setLeaves((prev) => [{ bs: date.trim(), ad: date.trim(), reason: reason.trim(), status: "Pending" }, ...prev]);
    setDate("");
    setReason("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 sm:grid-cols-4">
        <div className="grid gap-1 bg-white p-4">
          <span className="text-xs text-slate-500">{t("Monthly Attendance", "मासिक उपस्थिति")}</span>
          <span className="text-xl font-semibold text-slate-900">95%</span>
        </div>
        <div className="grid gap-1 bg-white p-4">
          <span className="text-xs text-slate-500">{t("Yearly Attendance", "वार्षिक उपस्थिति")}</span>
          <span className="text-xl font-semibold text-slate-900">94%</span>
        </div>
        <div className="grid gap-1 bg-white p-4">
          <span className="text-xs text-slate-500">{t("Days Present", "उपस्थित दिन")}</span>
          <span className="text-xl font-semibold text-slate-900">138 / 146</span>
        </div>
        <div className="grid gap-1 bg-white p-4">
          <span className="text-xs text-slate-500">{t("Absent Days", "अनुपस्थित दिन")}</span>
          <span className="text-xl font-semibold text-slate-900">8</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Attendance & Absent Log", "उपस्थिति विवरण")}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Date")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Day")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Status")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Note")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {log.map((row) => (
                  <tr key={row.bs}>
                    <td className="px-5 py-3 font-medium text-slate-900">{d(row.bs, row.ad)}</td>
                    <td className="px-5 py-3 text-slate-600">{t(row.day)}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${row.status === "Present" ? "bg-emerald-50 text-emerald-700" : row.status === "Absent" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"}`}>
                        {t(row.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-5">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Leave Request Status", "बिदा निवेदन स्थिति")}</h2>
          </div>
          <form onSubmit={onSubmit} className="grid gap-3 border-b border-slate-200 p-4">
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Date (e.g. 2083-08-25)"
              className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900"
              required
            />
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for leave"
              className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900"
              required
            />
            <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
              {t("Request Leave")}
            </button>
          </form>
          <div className="divide-y divide-slate-200">
            {leaves.map((l, idx) => (
              <div key={`${l.bs}-${idx}`} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-3 text-sm">
                <div>
                  <span className="font-medium text-slate-900">{d(l.bs, l.ad)}</span>
                  <p className="text-xs text-slate-600">{l.reason}</p>
                </div>
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${l.status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {t(l.status)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
