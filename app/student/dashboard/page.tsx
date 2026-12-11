"use client";

import { usePrefs } from "@/components/PortalPrefs";

const schedule = [
  { time: "08:45 – 09:35", subject: "Mathematics", teacher: "S. Jenkins", room: "Room 108" },
  { time: "09:45 – 10:35", subject: "Physics", teacher: "Dr. R. Nair", room: "Room 204" },
  { time: "11:15 – 12:05", subject: "English (Sub: P. Gurung)", teacher: "M. Karki", room: "Room 105" },
  { time: "01:30 – 02:20", subject: "Computer Science", teacher: "P. Gurung", room: "Lab 2" },
];

const notices = [
  { title: "Second Terminal Exam Routine", detail: "Exams start from Poush 03. Download admit card from Exams tab.", tag: "School Notice", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Mathematics Geometry Box", detail: "Bring geometry box tomorrow for construction unit.", tag: "Class 11-A", bs: "2083-08-16", ad: "Dec 02" },
  { title: "Lab Report #4 Due Soon", detail: "Submit Optics lab writeup before Mangsir 22.", tag: "Physics", bs: "2083-08-15", ad: "Dec 01" },
];

export default function StudentDashboardPage() {
  const { d, t } = usePrefs();

  const stats = [
    { label: t("Pending Homework", "बाँकी गृहकार्य"), value: "2" },
    { label: t("Attendance %", "उपस्थिति प्रतिशत"), value: "95%" },
    { label: t("Latest GPA", "पछिल्लो GPA"), value: "3.82" },
    { label: t("Classes Today", "आजका कक्षाहरू"), value: String(schedule.length) },
  ];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 sm:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="grid gap-1 bg-white p-4">
            <span className="text-xs text-slate-500">{item.label}</span>
            <span className="text-xl font-semibold text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Today's Class Schedule — Grade 11 - A", "आजको कक्षा तालिका — कक्षा ११ - A")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Time")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Teacher")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Room")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {schedule.map((row) => (
                  <tr key={row.time}>
                    <td className="px-5 py-3 font-medium text-slate-900">{row.time}</td>
                    <td className="px-5 py-3 text-slate-900">{t(row.subject)}</td>
                    <td className="px-5 py-3 text-slate-600">{row.teacher}</td>
                    <td className="px-5 py-3 text-right text-slate-600">{row.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-5">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Recent School & Class Notices", "विद्यालय र कक्षा सूचना")}
            </h2>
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
