"use client";

import { usePrefs } from "@/components/PortalPrefs";

const homework = [
  { subject: "Physics", task: "Lab Report #4 — Optics", bs: "2083-08-22", ad: "Dec 08", status: "Pending" },
  { subject: "Computer Science", task: "SQL Worksheet", bs: "2083-08-24", ad: "Dec 10", status: "Assigned" },
  { subject: "Mathematics", task: "Quadratic Practice Set", bs: "2083-08-14", ad: "Nov 30", status: "Submitted" },
];

const exams = [
  { bs: "2083-09-03", ad: "Dec 18", subject: "Compulsory English", time: "10:00 AM – 1:00 PM", hall: "Hall A" },
  { bs: "2083-09-05", ad: "Dec 20", subject: "Mathematics", time: "10:00 AM – 1:00 PM", hall: "Hall A" },
  { bs: "2083-09-07", ad: "Dec 22", subject: "Physics", time: "10:00 AM – 1:00 PM", hall: "Hall B" },
  { bs: "2083-09-09", ad: "Dec 24", subject: "Computer Science", time: "10:00 AM – 1:00 PM", hall: "Lab 2" },
];

const syllabus = [
  { subject: "Mathematics", units: "Units 1–5 (Algebra, Calculus Intro)", progress: "78%" },
  { subject: "Physics", units: "Mechanics, Heat, Geometrical Optics", progress: "72%" },
  { subject: "Computer Science", units: "C Programming, DBMS & SQL", progress: "80%" },
];

const pill = (status: string) => {
  if (status === "Submitted") return "bg-emerald-50 text-emerald-700";
  if (status === "Pending") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function ParentsHomeworkPage() {
  const { d, t } = usePrefs();

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Daily Homework", "दैनिक गृहकार्य")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Assignment")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Due Date")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {homework.map((row) => (
                <tr key={row.task}>
                  <td className="px-5 py-3 font-medium text-slate-900">{t(row.subject)}</td>
                  <td className="px-5 py-3 text-slate-600">{row.task}</td>
                  <td className="px-5 py-3 text-slate-600">{d(row.bs, row.ad)}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>{t(row.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Second Terminal Exam Routine", "दोस्रो त्रैमासिक परीक्षा तालिका")}</h2>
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
                {exams.map((row) => (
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
            <h2 className="text-sm font-semibold text-slate-900">{t("Exam Syllabus Coverage", "पाठ्यक्रम प्रगति")}</h2>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            {syllabus.map((s) => (
              <div key={s.subject} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-3.5">
                <div className="grid gap-0.5">
                  <span className="font-medium text-slate-900">{s.subject}</span>
                  <span className="text-xs text-slate-600">{s.units}</span>
                </div>
                <span className="text-xs font-semibold text-slate-900">{s.progress}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
