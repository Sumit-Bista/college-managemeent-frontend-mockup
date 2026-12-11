"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const initial = [
  { id: "INQ-01", name: "Prakash Adhikari", grade: "Grade 11 Science", score: "84 / 100", bs: "2083-01-12", ad: "Apr 25", stage: "Selected" },
  { id: "INQ-02", name: "Sita Gurung", grade: "Grade 11 Management", score: "Scheduled", bs: "2083-01-14", ad: "Apr 27", stage: "Entrance" },
  { id: "INQ-03", name: "Bikash Tamang", grade: "Grade 11 Science", score: "91 / 100", bs: "2083-01-10", ad: "Apr 23", stage: "Enrolled" },
  { id: "INQ-04", name: "Anisha KC", grade: "Grade 11 Humanities", score: "—", bs: "2083-01-15", ad: "Apr 28", stage: "Follow-up" },
  { id: "INQ-05", name: "Saurav Bhattarai", grade: "Grade 11 Science", score: "88 / 100", bs: "2083-01-11", ad: "Apr 24", stage: "Enrolled" },
  { id: "INQ-06", name: "Rojina Maharjan", grade: "Grade 11 Management", score: "79 / 100", bs: "2083-01-13", ad: "Apr 26", stage: "Selected" },
];

const pill = (stage: string) => {
  if (stage === "Enrolled" || stage === "Selected") return "bg-emerald-50 text-emerald-700";
  if (stage === "Entrance" || stage === "Follow-up") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function AdminAdmissionsPage() {
  const { d, t } = usePrefs();
  const [rows, setRows] = useState(initial);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("Grade 11 Science");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    setRows((prev) => [
      { id: `INQ-0${prev.length + 1}`, name: name.trim(), grade, score: "Pending", bs: "2083-01-18", ad: "May 01", stage: "Follow-up" },
      ...prev,
    ]);
    setName("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Baisakh Intake Inquiries", "वैशाख भर्ना सोधपुछ")}</span>
          <span className="text-xl font-semibold text-slate-900">{rows.length}</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Entrance Qualified", "प्रवेश परीक्षा उत्तीर्ण")}</span>
          <span className="text-xl font-semibold text-slate-900">
            {rows.filter((r) => r.stage === "Selected" || r.stage === "Enrolled").length}
          </span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Enrolled", "भर्ना सम्पन्न")}</span>
          <span className="text-xl font-semibold text-slate-900">
            {rows.filter((r) => r.stage === "Enrolled").length}
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 rounded border border-slate-200 bg-white p-4 md:grid-cols-[1fr_200px_auto]">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("Applicant name...", "आवेदकको नाम...")}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          required
        />
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          <option>Grade 11 Science</option>
          <option>Grade 11 Management</option>
          <option>Grade 11 Humanities</option>
        </select>
        <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          {t("Add Inquiry", "नयाँ सोधपुछ")}
        </button>
      </form>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Admissions & Inquiry CRM", "भर्ना तथा सोधपुछ तालिका")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">ID</th>
                <th className="px-5 py-2.5 font-medium">{t("Applicant", "आवेदक")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Stream", "संकाय")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Entrance", "प्रवेश परीक्षा")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Intake Date", "मिति")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Stage", "अवस्था")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                  <td className="px-5 py-3 text-slate-600">{row.grade}</td>
                  <td className="px-5 py-3 text-slate-600">{row.score}</td>
                  <td className="px-5 py-3 text-slate-500">{d(row.bs, row.ad)}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.stage)}`}>
                      {t(row.stage)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
