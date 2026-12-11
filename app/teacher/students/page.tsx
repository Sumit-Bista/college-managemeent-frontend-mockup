"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const initial = [
  { roll: "01", name: "Aarav Sharma", section: "Grade 11 - A", attendance: "95%", guardian: "R. Sharma · 9841-110022" },
  { roll: "02", name: "Maya Patel", section: "Grade 12 - B", attendance: "91%", guardian: "K. Patel · 9841-220033" },
  { roll: "03", name: "Liam Brooks", section: "Grade 11 - C", attendance: "87%", guardian: "D. Brooks · 9841-330044" },
  { roll: "04", name: "Nora Chen", section: "Grade 12 - A", attendance: "98%", guardian: "L. Chen · 9851-440055" },
  { roll: "05", name: "Rohan Verma", section: "Grade 11 - A", attendance: "79%", guardian: "S. Verma · 9841-550066" },
];

export default function TeacherStudentsPage() {
  const { t } = usePrefs();
  const [roster, setRoster] = useState(initial);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");
  const [section, setSection] = useState("Grade 11 - A");
  const [guardian, setGuardian] = useState("");

  function addStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    setRoster((prev) => [
      {
        roll: roll.trim() || String(prev.length + 1).padStart(2, "0"),
        name: name.trim(),
        section,
        attendance: "100%",
        guardian: guardian.trim() || "—",
      },
      ...prev,
    ]);
    setRoll("");
    setName("");
    setGuardian("");
  }

  const rows = roster.filter((s) => {
    const matchQ = s.name.toLowerCase().includes(q.toLowerCase()) || s.roll.includes(q);
    const matchSec = filter === "All" || s.section === filter;
    return matchQ && matchSec;
  });

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Add Student to Class", "कक्षामा विद्यार्थी थप्नुहोस्")}
          </h2>
        </div>
        <form
          onSubmit={addStudent}
          className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[90px_1fr_150px_1fr_auto]"
        >
          <input
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Roll (06)"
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
      </section>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Search student name or roll...", "विद्यार्थी नाम वा रोल खोज्नुहोस्...")}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          <option value="All">{t("All Sections", "सबै सेक्सन")}</option>
          <option>Grade 11 - A</option>
          <option>Grade 11 - C</option>
          <option>Grade 12 - A</option>
          <option>Grade 12 - B</option>
        </select>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Class Student Roster", "कक्षा विद्यार्थी सूची")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Roll")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Student")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Section")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Attendance")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Guardian")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row, idx) => (
                <tr key={`${row.roll}-${row.name}-${idx}`}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.roll}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                  <td className="px-5 py-3 text-slate-600">{row.section}</td>
                  <td className="px-5 py-3 text-slate-900">{row.attendance}</td>
                  <td className="px-5 py-3 text-right text-slate-600">{row.guardian}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
