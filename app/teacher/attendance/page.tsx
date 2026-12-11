"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const roster = [
  { roll: "01", name: "Aarav Sharma" },
  { roll: "02", name: "Maya Patel" },
  { roll: "03", name: "Liam Brooks" },
  { roll: "04", name: "Nora Chen" },
  { roll: "05", name: "Rohan Verma" },
];

export default function TeacherAttendancePage() {
  const { d, t } = usePrefs();
  const [section, setSection] = useState("Grade 11 - A (Mathematics)");
  const [status, setStatus] = useState<Record<string, string>>({
    "01": "Present",
    "02": "Present",
    "03": "Absent",
    "04": "Present",
    "05": "Present",
  });
  const [saved, setSaved] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const presentCount = Object.values(status).filter((v) => v === "Present").length;
  const absentNames = roster.filter((s) => status[s.roll] === "Absent").map((s) => s.name);

  function markAllPresent() {
    const next: Record<string, string> = {};
    roster.forEach((s) => {
      next[s.roll] = "Present";
    });
    setStatus(next);
    setSaved(false);
    setAlertSent(false);
  }

  return (
    <div className="grid max-w-5xl gap-6">
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]">
        <select
          value={section}
          onChange={(e) => {
            setSection(e.target.value);
            setSaved(false);
            setAlertSent(false);
          }}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          <option>Grade 11 - A (Mathematics)</option>
          <option>Grade 12 - B (Mathematics)</option>
          <option>Grade 12 - A (Statistics)</option>
        </select>

        <button
          type="button"
          onClick={markAllPresent}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          {t("Mark All Present", "सबै उपस्थित")}
        </button>

        <button
          type="button"
          disabled={absentNames.length === 0}
          onClick={() => setAlertSent(true)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {alertSent
            ? t("Absent Alerts Sent", "अनुपस्थित सूचना पठाइयो")
            : `${t("Alert Absent Parents", "अभिभावकलाई सूचना")} (${absentNames.length})`}
        </button>

        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          {saved ? t("Saved", "सुरक्षित भयो") : t("Save Roll Call", "हाजिरी सुरक्षित")}
        </button>
      </div>

      {alertSent && absentNames.length > 0 && (
        <div className="rounded border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
          Absent parent SMS/portal alert triggered for: {absentNames.join(", ")} ({d("2083-08-17", "Dec 03")}).
        </div>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {section} · {d("2083-08-17", "Dec 03, 2026")}
          </h2>
          <span className="text-xs font-medium text-slate-600">
            {presentCount} / {roster.length} {t("Present")}
          </span>
        </div>
        <div className="divide-y divide-slate-200">
          {roster.map((student) => (
            <div
              key={student.roll}
              className="grid grid-cols-1 items-center gap-2.5 px-5 py-3 text-sm sm:grid-cols-[44px_1fr_auto] sm:gap-4"
            >
              <span className="font-mono text-xs text-slate-500">{student.roll}</span>
              <span className="font-medium text-slate-900">{student.name}</span>
              <div className="flex flex-wrap gap-1.5">
                {["Present", "Absent", "Late"].map((val) => {
                  const active = status[student.roll] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setStatus((prev) => ({ ...prev, [student.roll]: val }));
                        setSaved(false);
                        setAlertSent(false);
                      }}
                      className={`rounded border px-2.5 py-1 text-xs font-medium ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t(val)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
