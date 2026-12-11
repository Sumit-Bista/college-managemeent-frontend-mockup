"use client";

import { useState, type FormEvent } from "react";
import { HealthNoticeSender } from "@/components/HealthNoticeSender";
import { usePrefs } from "@/components/PortalPrefs";

export default function TeacherNoticesPage() {
  const { d, t } = usePrefs();
  const [target, setTarget] = useState("Class Announcement (Grade 11 - A)");
  const [msg, setMsg] = useState("");
  const [comms, setComms] = useState([
    { target: "Class Announcement (Grade 11 - A)", msg: "Bring geometry box tomorrow for practical.", bs: "2083-08-17", ad: "Dec 03" },
    { target: "Individual Feedback (Aarav Sharma)", msg: "Improved calculation speed in algebra quiz.", bs: "2083-08-15", ad: "Dec 01" },
  ]);

  const [leaveDate, setLeaveDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [leaves, setLeaves] = useState([
    { dates: "2083-07-28", datesAd: "Nov 14", reason: "Medical appointment", status: "Approved" },
    { dates: "2083-09-04", datesAd: "Dec 19", reason: "Personal leave", status: "Pending" },
  ]);

  function sendComm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!msg.trim()) return;
    setComms((prev) => [{ target, msg: msg.trim(), bs: "2083-08-17", ad: "Just now" }, ...prev]);
    setMsg("");
  }

  function applyLeave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!leaveDate.trim() || !leaveReason.trim()) return;
    setLeaves((prev) => [{ dates: leaveDate.trim(), datesAd: leaveDate.trim(), reason: leaveReason.trim(), status: "Pending" }, ...prev]);
    setLeaveDate("");
    setLeaveReason("");
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <HealthNoticeSender />

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Parent Communication (Class Announcements & Individual Feedback)", "अभिभावक सन्देश र प्रतिक्रिया")}
          </h2>
        </div>
        <form onSubmit={sendComm} className="grid grid-cols-1 gap-3 border-b border-slate-200 p-4 md:grid-cols-[240px_1fr_auto]">
          <select value={target} onChange={(e) => setTarget(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
            <option>Class Announcement (Grade 11 - A)</option>
            <option>Class Announcement (Grade 12 - B)</option>
            <option>Individual Feedback (Aarav Sharma)</option>
            <option>Individual Feedback (Maya Patel)</option>
          </select>
          <input
            type="text"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={t("Write class update or student feedback...", "कक्षा सूचना वा प्रतिक्रिया लेख्नुहोस्...")}
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            required
          />
          <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
            {t("Send", "पठाउनुहोस्")}
          </button>
        </form>
        <div className="divide-y divide-slate-200">
          {comms.map((c, idx) => (
            <div key={`${c.target}-${idx}`} className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-3 text-sm">
              <div className="grid gap-0.5">
                <span className="font-medium text-slate-900">{c.target}</span>
                <span className="text-xs text-slate-600">{c.msg}</span>
              </div>
              <span className="text-xs text-slate-500">{d(c.bs, c.ad)}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-6">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Leave Requests", "बिदा आवेदन")}</h2>
          </div>
          <form onSubmit={applyLeave} className="grid grid-cols-1 gap-2 border-b border-slate-200 p-4 md:grid-cols-[130px_1fr_auto]">
            <input
              type="text"
              value={leaveDate}
              onChange={(e) => setLeaveDate(e.target.value)}
              placeholder="2083-08-24"
              className="rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
              required
            />
            <input
              type="text"
              value={leaveReason}
              onChange={(e) => setLeaveReason(e.target.value)}
              placeholder={t("Reason...", "कारण...")}
              className="rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
              required
            />
            <button type="submit" className="rounded bg-slate-900 px-3 py-1.5 text-xs font-medium text-white">
              {t("Apply", "पेश")}
            </button>
          </form>
          <div className="divide-y divide-slate-200">
            {leaves.map((item, idx) => (
              <div key={`${item.dates}-${idx}`} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-3">
                <div className="grid gap-0.5">
                  <span className="text-sm font-medium text-slate-900">{d(item.dates, item.datesAd)}</span>
                  <span className="text-xs text-slate-600">{item.reason}</span>
                </div>
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${item.status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {t(item.status)}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Monthly Payslip", "मासिक तलब विवरण")}</h2>
            <span className="text-xs text-slate-500">{d("Mangsir 2083", "Dec 2026")}</span>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            <div className="grid grid-cols-[1fr_auto] px-5 py-3"><span className="text-slate-600">Basic Salary</span><span className="font-medium text-slate-900">Rs. 48,000</span></div>
            <div className="grid grid-cols-[1fr_auto] px-5 py-3"><span className="text-slate-600">Grade & Dearness Allowance</span><span className="font-medium text-slate-900">Rs. 4,500</span></div>
            <div className="grid grid-cols-[1fr_auto] px-5 py-3"><span className="text-slate-600">PF / CIT / SSF Deduction</span><span className="text-slate-600">- Rs. 4,800</span></div>
            <div className="grid grid-cols-[1fr_auto] px-5 py-3"><span className="text-slate-600">TDS Tax</span><span className="text-slate-600">- Rs. 1,200</span></div>
            <div className="grid grid-cols-[1fr_auto] bg-slate-50 px-5 py-3 font-semibold text-slate-900"><span>Net Credited</span><span>Rs. 46,500</span></div>
          </div>
        </section>
      </div>
    </div>
  );
}
