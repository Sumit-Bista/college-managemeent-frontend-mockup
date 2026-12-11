"use client";

import { useState, type FormEvent } from "react";
import { usePrefs } from "./PortalPrefs";

const students = [
  "Aarav Sharma — Grade 11-A (Parent: R. Sharma)",
  "Maya Patel — Grade 12-B (Parent: K. Patel)",
  "Liam Brooks — Grade 11-C (Parent: D. Brooks)",
  "Nora Chen — Grade 12-A (Parent: L. Chen)",
];

const types = [
  "Fever / Unwell",
  "Minor Injury",
  "Clinic Visit",
  "Rest Advised",
];

type SentNotice = {
  student: string;
  kind: string;
  msg: string;
  bs: string;
  ad: string;
};

export function HealthNoticeSender() {
  const { d, t } = usePrefs();
  const [student, setStudent] = useState(students[0]);
  const [kind, setKind] = useState(types[0]);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState<SentNotice[]>([
    {
      student: "Liam Brooks — Grade 11-C (Parent: D. Brooks)",
      kind: "Clinic Visit",
      msg: "Reported headache during third period; resting in the campus clinic.",
      bs: "2083-08-17",
      ad: "Dec 03",
    },
  ]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!msg.trim()) return;
    setSent((prev) => [
      { student, kind, msg: msg.trim(), bs: "2083-08-17", ad: "Dec 03" },
      ...prev,
    ]);
    setMsg("");
  }

  return (
    <section className="min-w-0 rounded border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-900">
          {t("Send Health Notice to Parent", "अभिभावकलाई स्वास्थ्य सूचना पठाउनुहोस्")}
        </h2>
      </div>

      <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <form onSubmit={onSubmit} className="grid content-start gap-3 p-5 lg:col-span-6">
          <div className="grid gap-1.5">
            <label htmlFor="health-student" className="text-xs font-medium text-slate-700">
              {t("Student & Parent", "विद्यार्थी र अभिभावक")}
            </label>
            <select
              id="health-student"
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {students.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="health-type" className="text-xs font-medium text-slate-700">
              {t("Health Notice Type", "स्वास्थ्य सूचनाको प्रकार")}
            </label>
            <select
              id="health-type"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {types.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="health-msg" className="text-xs font-medium text-slate-700">
              {t("Message to Parent", "अभिभावकलाई सन्देश")}
            </label>
            <textarea
              id="health-msg"
              rows={3}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder={t("Write brief health details and action taken...", "स्वास्थ्य अवस्था र गरिएको उपचार लेख्नुहोस्...")}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              required
            />
          </div>

          <div>
            <button
              type="submit"
              className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
            >
              {t("Send to Parent", "अभिभावकलाई पठाउनुहोस्")}
            </button>
          </div>
        </form>

        <div className="grid content-start lg:col-span-6">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-medium text-slate-500">
            {t("Sent Health Notices", "पठाइएका स्वास्थ्य सूचनाहरू")}
          </div>
          <div className="divide-y divide-slate-200">
            {sent.map((item, idx) => (
              <div key={`${item.student}-${idx}`} className="grid gap-1 px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium text-slate-900">{item.student}</span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    {t("Sent")}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{item.msg}</p>
                <div className="grid grid-cols-[1fr_auto] pt-0.5 text-xs text-slate-500">
                  <span>{item.kind}</span>
                  <span>{d(item.bs, item.ad)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
