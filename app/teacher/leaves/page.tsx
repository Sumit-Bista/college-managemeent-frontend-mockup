"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";
import { leaves as initialLeaves, nextId, teachers, type LeaveItem } from "@/lib/mockData";

export default function TeacherLeavesPage() {
  const { t } = usePrefs();
  const [teacherId, setTeacherId] = useState(teachers[0]?.id ?? "");
  const [list, setList] = useState<LeaveItem[]>(initialLeaves);

  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [formSuccess, setFormSuccess] = useState("");

  const rows = teacherId ? list.filter((item) => item.teacher_id === teacherId) : list;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormSuccess("");
    const item: LeaveItem = {
      id: nextId("lv"),
      teacher_id: teacherId,
      subject: subject.trim(),
      title: title.trim(),
      desc: desc.trim(),
      leave_start_date: startDate,
      leave_end_date: endDate,
      status: "pending",
    };
    setList((prev) => [item, ...prev]);
    setFormSuccess(t("Leave request submitted.", "बिदा अनुरोध पठाइयो।"));
    setSubject("");
    setTitle("");
    setDesc("");
    setStartDate("");
    setEndDate("");
  }

  return (
    <div className="grid max-w-5xl gap-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {t("Leave Requests", "बिदा अनुरोध")}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {t("Submit a leave request and track approval status.", "बिदा अनुरोध पठाउनुहोस् र स्थिति हेर्नुहोस्।")}
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="grid gap-1.5">
            <label htmlFor="leave_teacher" className="text-sm font-semibold text-slate-800">
              {t("Teacher *", "शिक्षक *")}
            </label>
            <select
              id="leave_teacher"
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              required
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.firstname} {teacher.lastname}
                </option>
              ))}
            </select>
          </div>

          <Input
            id="leave_subject"
            label={t("Subject *", "विषय *")}
            type="text"
            placeholder="e.g. Sick Leave"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <Input
            id="leave_title"
            label={t("Title *", "शीर्षक *")}
            type="text"
            placeholder="e.g. Fever and Rest"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="leave_start"
            label={t("Start Date *", "सुरु मिति *")}
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />

          <Input
            id="leave_end"
            label={t("End Date *", "अन्त्य मिति *")}
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="leave_desc" className="text-sm font-semibold text-slate-800">
            {t("Description *", "विवरण *")}
          </label>
          <textarea
            id="leave_desc"
            rows={3}
            placeholder="Requesting 2 days leave due to fever."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>

        {formSuccess && (
          <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            {formSuccess}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={!teacherId}>
            {t("Submit Request", "अनुरोध पठाउनुहोस्")}
          </Button>
        </div>
      </form>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">
            {t("Submitted Leave Requests", "पठाइएका बिदा अनुरोधहरू")}
          </h3>
          <span className="text-sm text-slate-600">{rows.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">{t("Subject", "विषय")}</th>
                <th className="px-5 py-3">{t("Title", "शीर्षक")}</th>
                <th className="px-5 py-3">{t("Dates", "मिति")}</th>
                <th className="px-5 py-3 text-right">{t("Status", "स्थिति")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-center text-sm text-slate-500">
                    {t("No leave requests found.", "कुनै बिदा अनुरोध फेला परेन।")}
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4 font-semibold text-slate-900">{item.subject}</td>
                    <td className="px-5 py-4 text-slate-700">
                      <div>{item.title}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </td>
                    <td className="px-5 py-4 tabular-nums text-slate-700">
                      {item.leave_start_date} → {item.leave_end_date}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`inline-block rounded px-2.5 py-1 text-sm font-semibold ${
                          item.status === "approved"
                            ? "bg-emerald-50 text-emerald-700"
                            : item.status === "rejected"
                              ? "bg-red-50 text-red-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
