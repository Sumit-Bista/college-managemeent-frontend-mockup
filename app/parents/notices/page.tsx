"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const notices = [
  { title: "Health Notice: Clinic Visit", detail: "Student rested in campus clinic after mild headache during 3rd period.", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Parent-Teacher Meeting", detail: "Scheduled from 10:00 AM to 2:00 PM in Main Building.", bs: "2083-08-26", ad: "Dec 12" },
  { title: "Winter Exam Timetable", detail: "Second terminal exam dates published for Grade 11 and Grade 12.", bs: "2083-08-12", ad: "Nov 28" },
];

export default function ParentsNoticesPage() {
  const { d, t } = usePrefs();
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([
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
    <div className="grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("College & Health Notices", "कलेज र स्वास्थ्य सूचना")}</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {notices.map((item) => (
            <div key={item.title} className="grid gap-1 px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-900">{item.title}</span>
                <span className="text-xs text-slate-500">{d(item.bs, item.ad)}</span>
              </div>
              <p className="text-sm text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid content-start gap-6 lg:col-span-5">
        <section className="rounded border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Request Student Leave", "बिदा निवेदन")}</h2>
          </div>
          <form onSubmit={onSubmit} className="grid gap-3 p-5">
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Date (e.g. 2083-08-25)"
              className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              required
            />
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Short reason for leave"
              className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              required
            />
            <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
              {t("Submit Request")}
            </button>
          </form>
        </section>

        <section className="rounded border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Leave History", "बिदा विवरण")}</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {leaves.map((item, idx) => (
              <div key={`${item.bs}-${idx}`} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-3.5">
                <div className="grid gap-0.5">
                  <span className="text-sm font-medium text-slate-900">{d(item.bs, item.ad)}</span>
                  <span className="text-xs text-slate-600">{item.reason}</span>
                </div>
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${item.status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {t(item.status)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
