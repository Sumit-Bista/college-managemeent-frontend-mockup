"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const initial = [
  { id: "hw1", subject: "Physics", title: "Lab Report #4 — Optics", bs: "2083-08-22", ad: "Dec 08", status: "Pending", feedback: "—", submission: "" },
  { id: "hw2", subject: "Computer Science", title: "SQL Queries Worksheet", bs: "2083-08-24", ad: "Dec 10", status: "Pending", feedback: "—", submission: "" },
  { id: "hw3", subject: "Mathematics", title: "Quadratic Equations Set", bs: "2083-08-14", ad: "Nov 30", status: "Graded", feedback: "Neat steps. 19/20.", submission: "quadratic-solutions.pdf" },
  { id: "hw4", subject: "English", title: "Critical Summary Essay", bs: "2083-08-12", ad: "Nov 28", status: "Submitted", feedback: "Under review", submission: "essay-draft.docx" },
];

const pill = (status: string) => {
  if (status === "Graded") return "bg-emerald-50 text-emerald-700";
  if (status === "Pending") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function StudentHomeworkPage() {
  const { d, t } = usePrefs();
  const [rows, setRows] = useState(initial);
  const [subj, setSubj] = useState("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [file, setFile] = useState("");

  const filtered = rows.filter((r) => subj === "All" || r.subject === subj);

  function submitWork(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!activeId || (!note.trim() && !file.trim())) return;
    const summary = [file.trim(), note.trim()].filter(Boolean).join(" — ");
    setRows((prev) =>
      prev.map((r) =>
        r.id === activeId ? { ...r, status: "Submitted", submission: summary, feedback: "Awaiting teacher review" } : r
      )
    );
    setActiveId(null);
    setNote("");
    setFile("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[200px_1fr]">
        <select
          value={subj}
          onChange={(e) => setSubj(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          <option value="All">{t("All Subjects", "सबै विषय")}</option>
          <option>Mathematics</option>
          <option>Physics</option>
          <option>Computer Science</option>
          <option>English</option>
        </select>
        <span className="text-xs text-slate-500">
          {rows.filter((r) => r.status === "Pending").length} pending submissions
        </span>
      </div>

      {activeId && (
        <form onSubmit={submitWork} className="grid gap-3 rounded border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-[1fr_auto] items-center">
            <span className="text-sm font-semibold text-slate-900">
              Submit: {rows.find((r) => r.id === activeId)?.title}
            </span>
            <button type="button" onClick={() => setActiveId(null)} className="text-xs text-slate-600 hover:underline">
              Cancel
            </button>
          </div>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")}
            className="text-xs text-slate-600"
          />
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("Add answer notes or link...", "उत्तर वा टिप्पणी लेख्नुहोस्...")}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
          <div>
            <button type="submit" className="rounded bg-blue-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-800">
              {t("Upload Submission", "पेश गर्नुहोस्")}
            </button>
          </div>
        </form>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Homework & Assignments", "गृहकार्य र असाइनमेन्ट")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Subject")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Assignment")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Due Date")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Status")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Teacher Feedback")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Action")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3 font-medium text-slate-900">{t(row.subject)}</td>
                  <td className="px-5 py-3 text-slate-700">
                    <div>{row.title}</div>
                    {row.submission && <div className="text-xs text-slate-500">File: {row.submission}</div>}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{d(row.bs, row.ad)}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>
                      {t(row.status)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-600">{row.feedback}</td>
                  <td className="px-5 py-3 text-right">
                    {row.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() => setActiveId(row.id)}
                        className="text-xs font-medium text-blue-700 hover:underline"
                      >
                        {t("Submit")}
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">{t("Done")}</span>
                    )}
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
