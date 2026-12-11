"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const rows = [
  { subject: "Mathematics", topic: "Second Term Exam", info: "88 / 100", status: "Graded" },
  { subject: "Physics", topic: "Lab Report #4", info: "Due Mangsir 22", infoAd: "Due Dec 08", status: "Pending" },
  { subject: "English", topic: "Second Term Exam", info: "90 / 100", status: "Graded" },
  { subject: "Computer Science", topic: "SQL Worksheet", info: "Due Mangsir 24", infoAd: "Due Dec 10", status: "Assigned" },
];

const notices = [
  { title: "Parent-Teacher Meeting", detail: "Scheduled from 10:00 AM to 2:00 PM in Main Building.", tag: "College Notice", bs: "2083-08-26", ad: "Dec 12" },
  { title: "Physics Class Remark", detail: "Consistent lab participation this week.", tag: "Teacher Remark", bs: "2083-08-15", ad: "Dec 01" },
  { title: "Winter Exam Timetable", detail: "Second terminal exam dates published for Grade 11.", tag: "College Notice", bs: "2083-08-12", ad: "Nov 28" },
];

const pill = (status: string) => {
  if (status === "Graded") return "bg-emerald-50 text-emerald-700";
  if (status === "Pending") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function ParentsDashboardPage() {
  const { d, t } = usePrefs();
  const [requested, setRequested] = useState(false);

  const stats = [
    { label: t("Monthly Attendance %", "मासिक उपस्थिति"), value: "95%" },
    { label: t("Latest Terminal GPA", "पछिल्लो GPA"), value: "3.82" },
    { label: t("Pending Fee Balance", "बाँकी शुल्क"), value: "Rs. 8,500" },
  ];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((item) => (
          <div key={item.label} className="grid gap-1 p-4">
            <span className="text-xs text-slate-500">{item.label}</span>
            <span className="text-xl font-semibold text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Recent Marks & Upcoming Homework", "हालको नतिजा र गृहकार्य")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                  <th className="px-5 py-2.5 font-medium">Topic / Exam</th>
                  <th className="px-5 py-2.5 font-medium">{t("Due Date / Score")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr key={`${row.subject}-${row.topic}`}>
                    <td className="px-5 py-3 font-medium text-slate-900">{t(row.subject)}</td>
                    <td className="px-5 py-3 text-slate-600">{row.topic}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {row.infoAd ? d(row.info, row.infoAd) : row.info}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>
                        {t(row.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Teacher Remarks & Notices", "शिक्षक टिप्पणी र सूचना")}
            </h2>
            <button
              type="button"
              onClick={() => setRequested(true)}
              className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              {requested ? t("Leave Requested", "बिदा पठाइयो") : t("Request Leave", "बिदा माग")}
            </button>
          </div>
          <div className="divide-y divide-slate-200">
            {notices.map((item) => (
              <div key={item.title} className="grid gap-1 px-5 py-3.5">
                <span className="text-sm font-medium text-slate-900">{item.title}</span>
                <p className="text-xs text-slate-600">{item.detail}</p>
                <div className="grid grid-cols-[1fr_auto] pt-0.5 text-xs text-slate-500">
                  <span>{item.tag}</span>
                  <span>{d(item.bs, item.ad)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
