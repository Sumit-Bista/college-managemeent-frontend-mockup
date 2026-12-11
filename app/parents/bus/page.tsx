"use client";

import { usePrefs } from "@/components/PortalPrefs";

const alerts = [
  { bs: "2083-08-17 · 08:12 AM", ad: "Dec 03 · 08:12 AM", event: "Picked up from Jawalakhel Stop", status: "Completed" },
  { bs: "2083-08-17 · 08:38 AM", ad: "Dec 03 · 08:38 AM", event: "Reached Sagarmatha Vidya Sadan Gate", status: "Arrived" },
  { bs: "2083-08-16 · 04:05 PM", ad: "Dec 02 · 04:05 PM", event: "Dropped at Jawalakhel Stop", status: "Completed" },
];

export default function ParentsBusPage() {
  const { d, t } = usePrefs();

  return (
    <div className="grid max-w-5xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Assigned Route", "बस रुट")}</span>
          <span className="text-sm font-semibold text-slate-900">Route 4 — Lalitpur / Jawalakhel</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Driver & Contact", "चालक र फोन")}</span>
          <span className="text-sm font-semibold text-slate-900">S. Thapa · 9851-118902</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Current Status", "हालको अवस्था")}</span>
          <span className="text-sm font-semibold text-emerald-700">On Route · Morning Shift</span>
        </div>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Pickup & Drop-off Alerts", "पिकअप र ड्रप सूचना")}</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {alerts.map((a) => (
            <div key={a.bs} className="grid grid-cols-1 items-center gap-2 px-5 py-3.5 text-sm sm:grid-cols-[1fr_auto] sm:gap-4">
              <div className="grid gap-0.5">
                <span className="font-medium text-slate-900">{a.event}</span>
                <span className="text-xs text-slate-500">{d(a.bs, a.ad)}</span>
              </div>
              <span className="justify-self-start rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 sm:justify-self-auto">
                {t(a.status)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
