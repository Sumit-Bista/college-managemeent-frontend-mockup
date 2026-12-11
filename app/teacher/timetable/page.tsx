"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const week = [
  { day: "Sunday", p1: "11-A Math (R108)", p2: "12-B Math (R202)", p3: "12-A Stats (R108)", p4: "11-C Algebra (R104)" },
  { day: "Monday", p1: "11-C Algebra (R104)", p2: "11-A Math (R108)", p3: "—", p4: "12-B Math (R202)" },
  { day: "Tuesday", p1: "11-A Math (R108)", p2: "12-A Stats (R108)", p3: "12-B Math (R202)", p4: "—" },
  { day: "Wednesday", p1: "12-B Math (R202)", p2: "11-C Algebra (R104)", p3: "11-A Math (R108)", p4: "12-A Stats (R108)" },
  { day: "Thursday", p1: "11-A Math (R108)", p2: "Sub: 11-B Eng (R105)", p3: "12-A Stats (R108)", p4: "11-C Algebra (R104)" },
];

export default function TeacherTimetablePage() {
  const { d, t } = usePrefs();
  const [topic, setTopic] = useState("");
  const [section, setSection] = useState("Grade 11 - A");
  const [plans, setPlans] = useState([
    { section: "Grade 11 - A", topic: "Unit 4: Complex Numbers", bs: "2083-08-17", ad: "Dec 03", status: "Approved" },
    { section: "Grade 12 - B", topic: "Unit 5: Differential Equations", bs: "2083-08-16", ad: "Dec 02", status: "Submitted" },
  ]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!topic.trim()) return;
    setPlans((prev) => [{ section, topic: topic.trim(), bs: "2083-08-17", ad: "Dec 03", status: "Submitted" }, ...prev]);
    setTopic("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Weekly Routine & Substitution Periods", "साप्ताहिक कक्षा तालिका र वैकल्पिक कक्षा")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Day")}</th>
                <th className="px-5 py-2.5 font-medium">08:45 – 09:35</th>
                <th className="px-5 py-2.5 font-medium">09:45 – 10:35</th>
                <th className="px-5 py-2.5 font-medium">11:15 – 12:05</th>
                <th className="px-5 py-2.5 font-medium">01:30 – 02:20</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {week.map((row) => (
                <tr key={row.day}>
                  <td className="px-5 py-3 font-medium text-slate-900">{t(row.day)}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p1}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p2}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p3}</td>
                  <td className="px-5 py-3 text-slate-600">{row.p4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Lesson Plan Submission", "पाठ योजना पेश गर्नुहोस्")}</h2>
        </div>
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 border-b border-slate-200 p-4 md:grid-cols-[160px_1fr_auto]">
          <select value={section} onChange={(e) => setSection(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
            <option>Grade 11 - A</option>
            <option>Grade 12 - A</option>
            <option>Grade 12 - B</option>
          </select>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={t("Lesson unit / topic...", "पाठ वा एकाइको नाम...")}
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            required
          />
          <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
            {t("Submit Plan", "पेश गर्नुहोस्")}
          </button>
        </form>
        <div className="divide-y divide-slate-200">
          {plans.map((p, idx) => (
            <div key={`${p.topic}-${idx}`} className="grid grid-cols-1 items-center gap-1.5 px-5 py-3 text-sm sm:grid-cols-[1fr_auto_auto] sm:gap-4">
              <div>
                <span className="font-medium text-slate-900">{p.topic}</span>
                <span className="ml-2 text-xs text-slate-500">{p.section}</span>
              </div>
              <span className="text-xs text-slate-500">{d(p.bs, p.ad)}</span>
              <span className={`rounded px-2 py-0.5 text-xs font-medium ${p.status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                {t(p.status)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
