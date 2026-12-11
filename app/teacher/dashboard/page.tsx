"use client";

import { useState, type FormEvent } from "react";
import { HealthNoticeSender } from "@/components/HealthNoticeSender";
import { usePrefs } from "@/components/PortalPrefs";

const classes = [
  { id: "p1", time: "08:45 – 09:35", section: "Grade 11 - A", subject: "Mathematics", room: "Room 108" },
  { id: "p2", time: "09:45 – 10:35", section: "Grade 12 - B", subject: "Mathematics", room: "Room 202" },
  { id: "p3", time: "11:15 – 12:05", section: "Grade 12 - A", subject: "Statistics", room: "Room 108" },
  { id: "p4", time: "01:30 – 02:20", section: "Grade 11 - C", subject: "Algebra", room: "Room 104" },
];

const notices = [
  { title: "Aarav Sharma — Grade 11-A", detail: "Missed lab session; parent notified.", tag: "Remark", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Second Term Mark Entry", detail: "Submit CAS + terminal marks by Friday.", tag: "Admin Notice", bs: "2083-08-16", ad: "Dec 02" },
  { title: "Substitution: Grade 11-B", detail: "Covering English Period 2 for M. Karki.", tag: "Substitution", bs: "2083-08-17", ad: "Dec 03" },
];

export default function TeacherDashboardPage() {
  const { d, t } = usePrefs();
  const [marked, setMarked] = useState<string[]>(["p1", "p2"]);
  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");
  const [section, setSection] = useState("Grade 11 - A");
  const [guardian, setGuardian] = useState("");
  const [roster, setRoster] = useState([
    { roll: "01", name: "Aarav Sharma", section: "Grade 11 - A", guardian: "R. Sharma" },
    { roll: "02", name: "Maya Patel", section: "Grade 12 - B", guardian: "K. Patel" },
    { roll: "03", name: "Liam Brooks", section: "Grade 11 - C", guardian: "D. Brooks" },
  ]);

  function addStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    setRoster((prev) => [
      {
        roll: roll.trim() || String(prev.length + 1).padStart(2, "0"),
        name: name.trim(),
        section,
        guardian: guardian.trim() || "—",
      },
      ...prev,
    ]);
    setRoll("");
    setName("");
    setGuardian("");
  }

  const toggle = (id: string) => {
    setMarked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stats = [
    { label: t("Classes Today", "आजका कक्षाहरू"), value: String(classes.length) },
    { label: t("Pending Attendance", "बाँकी उपस्थिति"), value: String(classes.length - marked.length) },
    { label: t("Assignments to Review", "जाँच्न बाँकी गृहकार्य"), value: "18" },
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
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-8">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Today's Class Timetable", "आजको कक्षा तालिका")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Period / Time")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Section")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Room")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Action")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {classes.map((row) => {
                  const done = marked.includes(row.id);
                  return (
                    <tr key={row.id}>
                      <td className="px-5 py-3 font-medium text-slate-900">{row.time}</td>
                      <td className="px-5 py-3 text-slate-600">{row.section}</td>
                      <td className="px-5 py-3 text-slate-600">{t(row.subject)}</td>
                      <td className="px-5 py-3 text-slate-600">{row.room}</td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggle(row.id)}
                          className={`text-xs font-medium ${
                            done
                              ? "text-emerald-700 hover:underline"
                              : "text-blue-700 hover:underline"
                          }`}
                        >
                          {done ? t("Attendance Marked", "उपस्थिति गरियो") : t("Mark Attendance", "उपस्थिति लिनुहोस्")}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-4">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Remarks, Substitutions & Notices", "टिप्पणी र सूचना")}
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

      <HealthNoticeSender />

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Add Student to Class", "कक्षामा विद्यार्थी थप्नुहोस्")}
          </h2>
        </div>

        <form
          onSubmit={addStudent}
          className="grid grid-cols-1 gap-3 border-b border-slate-200 p-4 sm:grid-cols-2 lg:grid-cols-[90px_1fr_150px_1fr_auto]"
        >
          <input
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Roll (04)"
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("Student full name...", "विद्यार्थीको पूरा नाम...")}
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            required
          />
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option>Grade 11 - A</option>
            <option>Grade 11 - C</option>
            <option>Grade 12 - A</option>
            <option>Grade 12 - B</option>
          </select>
          <input
            type="text"
            value={guardian}
            onChange={(e) => setGuardian(e.target.value)}
            placeholder={t("Guardian name / phone", "अभिभावकको नाम / फोन")}
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            {t("Add Student", "थप्नुहोस्")}
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Roll")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Student")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Section")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Guardian")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {roster.map((s, idx) => (
                <tr key={`${s.roll}-${s.name}-${idx}`}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{s.roll}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{s.name}</td>
                  <td className="px-5 py-3 text-slate-600">{s.section}</td>
                  <td className="px-5 py-3 text-right text-slate-600">{s.guardian}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
