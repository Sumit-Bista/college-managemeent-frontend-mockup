"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const notes = [
  { title: "Complex Numbers & Quadratic Notes.pdf", subject: "Mathematics", size: "1.2 MB", bs: "2083-08-16", ad: "Dec 02" },
  { title: "Geometrical Optics & Lenses.pdf", subject: "Physics", size: "1.8 MB", bs: "2083-08-14", ad: "Nov 30" },
  { title: "DBMS & SQL Reference Sheet.pdf", subject: "Computer Science", size: "740 KB", bs: "2083-08-11", ad: "Nov 27" },
];

const syllabus = [
  { subject: "Mathematics", covered: "Units 1–5 (Sets, Logic, Algebra, Calculus Intro)", pct: "78%" },
  { subject: "Physics", covered: "Mechanics, Thermodynamics, Optics", pct: "72%" },
  { subject: "Computer Science", covered: "Number Systems, C Programming, DBMS", pct: "80%" },
  { subject: "English", covered: "Literature Units 1–8 & Grammar", pct: "85%" },
];

const papers = [
  { title: "NEB Grade 11 Model Question Paper (2082)", subject: "Physics", type: "NEB Past Paper" },
  { title: "First Terminal Exam Paper (2083)", subject: "Mathematics", type: "Terminal Paper" },
  { title: "SEE / NEB Reference Set — Computer Science", subject: "Computer Science", type: "Past Paper" },
];

export default function StudentMaterialsPage() {
  const { d, t } = usePrefs();
  const [downloaded, setDownloaded] = useState<string | null>(null);

  return (
    <div className="grid max-w-6xl gap-6">
      {downloaded && (
        <div className="rounded border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
          Prepared download: {downloaded}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Class Notes & Study PDFs", "कक्षा नोट र अध्ययन PDF")}</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {notes.map((item) => (
              <div key={item.title} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
                <div className="grid min-w-0 gap-0.5">
                  <span className="font-medium text-slate-900">{item.title}</span>
                  <span className="text-xs text-slate-500">
                    {item.subject} · {item.size} · {d(item.bs, item.ad)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDownloaded(item.title)}
                  className="shrink-0 rounded border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {t("Download")}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-5">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Syllabus Progress", "पाठ्यक्रम प्रगति")}</h2>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            {syllabus.map((s) => (
              <div key={s.subject} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-3.5">
                <div className="grid gap-0.5">
                  <span className="font-medium text-slate-900">{s.subject}</span>
                  <span className="text-xs text-slate-600">{s.covered}</span>
                </div>
                <span className="text-xs font-semibold text-slate-900">{s.pct}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Past Terminal / SEE / NEB Question Papers", "पुराना प्रश्नपत्र संग्रह")}</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {papers.map((p) => (
            <div key={p.title} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
              <div className="min-w-0">
                <span className="font-medium text-slate-900">{p.title}</span>
                <span className="ml-2 text-xs text-slate-500">{p.subject}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{p.type}</span>
                <button
                  type="button"
                  onClick={() => setDownloaded(p.title)}
                  className="text-xs font-medium text-blue-700 hover:underline"
                >
                  {t("Download PDF")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
