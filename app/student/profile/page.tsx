"use client";

import { usePrefs } from "@/components/PortalPrefs";

const info = [
  { label: "Full Name", value: "Aarav Sharma" },
  { label: "Student ID", value: "ST-1041" },
  { label: "IEMIS Code", value: "27010401101" },
  { label: "Class & Section", value: "Grade 11 - A (Science)" },
  { label: "Roll Number", value: "01" },
  { label: "Guardian", value: "R. Sharma (9841-110022)" },
  { label: "Address", value: "Jawalakhel, Lalitpur-4" },
];

export default function StudentProfilePage() {
  const { d, t } = usePrefs();

  return (
    <div className="grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-7">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Student Profile", "विद्यार्थी विवरण")}</h2>
        </div>
        <div className="divide-y divide-slate-200 text-sm">
          {info.map((row) => (
            <div key={row.label} className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
              <span className="text-slate-500">{row.label}</span>
              <span className="font-medium text-slate-900">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="min-w-0 grid content-start gap-6 lg:col-span-5">
        <section className="rounded border border-slate-200 bg-slate-50">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-5 py-3.5">
            <span className="text-sm font-semibold text-slate-900">
              {t("Digital Student ID Card", "डिजिटल परिचयपत्र")}
            </span>
            <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
              {t("Active")}
            </span>
          </div>
          <div className="grid gap-3 p-5 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Sagarmatha Vidya Sadan · Lalitpur
              </p>
              <p className="mt-1 text-lg font-semibold text-slate-900">Aarav Sharma</p>
              <p className="text-xs text-slate-600">Grade 11 - A · Science Stream</p>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 text-xs">
              <div>
                <span className="text-slate-500">ID No</span>
                <p className="font-mono font-semibold text-slate-900">ST-1041</p>
              </div>
              <div>
                <span className="text-slate-500">Valid Thru</span>
                <p className="font-medium text-slate-900">{d("Chaitra 2083", "Apr 2027")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Assigned Bus Route", "स्कुल बस विवरण")}</h2>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3">
              <span className="text-slate-500">Route</span>
              <span className="font-medium text-slate-900">Route 4 — Lalitpur</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3">
              <span className="text-slate-500">Pickup Stop</span>
              <span className="font-medium text-slate-900">Jawalakhel Chowk (08:10 AM)</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3">
              <span className="text-slate-500">Driver</span>
              <span className="font-medium text-slate-900">S. Thapa · 9851-118902</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
