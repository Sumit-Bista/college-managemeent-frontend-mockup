"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const initial = [
  { title: "Calculus Problem Set #4", section: "Grade 12 - B", bs: "2083-08-20", ad: "Dec 06", submitted: "30 / 33", status: "Review" },
  { title: "Probability Worksheet", section: "Grade 12 - A", bs: "2083-08-22", ad: "Dec 08", submitted: "28 / 35", status: "Open" },
  { title: "Quadratic Equations Practice", section: "Grade 11 - A", bs: "2083-08-14", ad: "Nov 30", submitted: "36 / 36", status: "Graded" },
];

const initialNotes = [
  { title: "Chapter 5: Derivatives Class Notes.pdf", section: "Grade 12 - B", size: "1.4 MB", bs: "2083-08-16", ad: "Dec 02" },
  { title: "Trigonometry Formula Sheet.pdf", section: "Grade 11 - A", size: "620 KB", bs: "2083-08-12", ad: "Nov 28" },
];

const pill = (status: string) => {
  if (status === "Graded") return "bg-emerald-50 text-emerald-700";
  if (status === "Review") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function TeacherAssignmentsPage() {
  const { d, t } = usePrefs();
  const [rows, setRows] = useState(initial);
  const [notes, setNotes] = useState(initialNotes);
  const [title, setTitle] = useState("");
  const [section, setSection] = useState("Grade 11 - A");
  const [pdf, setPdf] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setRows((prev) => [
      { title: title.trim(), section, bs: "2083-08-25", ad: "Dec 11", submitted: "0 / 36", status: "Open" },
      ...prev,
    ]);
    if (pdf.trim()) {
      setNotes((prev) => [
        { title: pdf.trim(), section, size: "PDF", bs: "2083-08-17", ad: "Dec 03" },
        ...prev,
      ]);
    }
    setTitle("");
    setPdf("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 rounded border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_160px_1fr_auto]">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t("Homework title...", "गृहकार्यको शीर्षक...")}
          className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          required
        />
        <select value={section} onChange={(e) => setSection(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
          <option>Grade 11 - A</option>
          <option>Grade 12 - A</option>
          <option>Grade 12 - B</option>
        </select>
        <input
          type="text"
          value={pdf}
          onChange={(e) => setPdf(e.target.value)}
          placeholder={t("Optional study note / PDF name...", "अध्ययन सामग्री / PDF नाम...")}
          className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
        />
        <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          {t("Post", "थप्नुहोस्")}
        </button>
      </form>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Homework & Assignments", "गृहकार्य तालिका")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Title")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Section")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Due Date")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Submissions")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => (
                <tr key={row.title}>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.title}</td>
                  <td className="px-5 py-3 text-slate-600">{row.section}</td>
                  <td className="px-5 py-3 text-slate-600">{d(row.bs, row.ad)}</td>
                  <td className="px-5 py-3 text-slate-900">{row.submitted}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>{t(row.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Study Materials & Class Notes (PDF)", "अध्ययन सामग्री र नोटहरू")}</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {notes.map((item) => (
            <div key={item.title} className="grid grid-cols-1 items-center gap-1.5 px-5 py-3 text-sm sm:grid-cols-[1fr_auto_auto] sm:gap-4">
              <div>
                <span className="font-medium text-slate-900">{item.title}</span>
                <span className="ml-2 text-xs text-slate-500">{item.section}</span>
              </div>
              <span className="text-xs text-slate-500">{item.size}</span>
              <span className="text-xs text-slate-500">{d(item.bs, item.ad)}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
