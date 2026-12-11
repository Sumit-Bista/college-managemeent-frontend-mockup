"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";
import {
  classes as initialClasses,
  nextId,
  schools,
  teachers,
  type ClassItem,
} from "@/lib/mockData";

export default function AdminGradesPage() {
  const { t } = usePrefs();
  const [schoolId, setSchoolId] = useState(schools[0]?.id ?? "");
  const [list, setList] = useState<ClassItem[]>(initialClasses);

  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [capacity, setCapacity] = useState("");
  const [classTeacherId, setClassTeacherId] = useState("");
  const [success, setSuccess] = useState("");

  const classes = list.filter((c) => !schoolId || c.school_id === schoolId);
  const schoolTeachers = teachers.filter((tr) => !schoolId || tr.school_id === schoolId);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess("");

    const teacher = schoolTeachers.find((tr) => tr.id === classTeacherId);
    const sec = section.trim();
    const item: ClassItem = {
      id: nextId("cls"),
      school_id: schoolId,
      name: name.trim(),
      section: sec || null,
      display_name: sec ? `${name.trim()} - ${sec}` : name.trim(),
      capacity: capacity.trim() ? Number(capacity) : null,
      total_students: 0,
      class_teacher_id: classTeacherId || null,
      class_teacher_name: teacher ? `${teacher.firstname} ${teacher.lastname}` : null,
    };

    setList((prev) => [...prev, item]);
    setSuccess(
      t("Class created:", "कक्षा थपियो:") + ` ${item.name}${item.section ? ` - ${item.section}` : ""}`
    );
    setName("");
    setSection("");
    setCapacity("");
    setClassTeacherId("");
  }

  return (
    <div className="grid max-w-4xl gap-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {t("Grade & Class Setup", "कक्षा सेटअप")}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {t("Create and manage classes and sections for your school.", "विद्यालयका लागि कक्षा र सेक्सनहरू थप्नुहोस्।")}
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="grid gap-1.5">
            <label htmlFor="class_school" className="text-sm font-medium text-slate-800">
              {t("School *", "विद्यालय *")}
            </label>
            <select
              id="class_school"
              value={schoolId}
              onChange={(e) => setSchoolId(e.target.value)}
              required
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {schools.length === 0 && <option value="">{t("No schools found", "विद्यालय फेला परेन")}</option>}
              {schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.school_name}
                </option>
              ))}
            </select>
          </div>

          <Input
            id="class_name"
            label={t("Class / Grade Name *", "कक्षाको नाम *")}
            type="text"
            placeholder="e.g. Grade 10"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            id="class_section"
            label={t("Section", "सेक्सन")}
            type="text"
            placeholder="e.g. A"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />

          <Input
            id="class_capacity"
            label={t("Capacity", "क्षमता")}
            type="number"
            min={1}
            placeholder="e.g. 40"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <div className="grid gap-1.5">
            <label htmlFor="class_teacher" className="text-sm font-medium text-slate-800">
              {t("Class Teacher", "कक्षा शिक्षक")}
            </label>
            <select
              id="class_teacher"
              value={classTeacherId}
              onChange={(e) => setClassTeacherId(e.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="">{t("Optional", "ऐच्छिक")}</option>
              {schoolTeachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.firstname} {teacher.lastname}
                </option>
              ))}
            </select>
          </div>
        </div>

        {success && (
          <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
            {success}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={!schoolId}>
            {t("Add Class", "कक्षा थप्नुहोस्")}
          </Button>
        </div>
      </form>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-sm font-semibold text-slate-900">
            {t("Configured Classes", "थपिएका कक्षाहरू")}
          </h3>
          <span className="text-xs text-slate-500">
            {classes.length} {t("classes", "कक्षा")}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Class Name", "कक्षा")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Section", "सेक्सन")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Class Teacher", "कक्षा शिक्षक")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Capacity", "क्षमता")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Total Students", "कुल विद्यार्थी")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {classes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-xs text-slate-500">
                    {t("No classes added yet.", "अहिलेसम्म कुनै कक्षा थपिएको छैन।")}
                  </td>
                </tr>
              ) : (
                classes.map((c) => (
                  <tr key={c.id}>
                    <td className="px-5 py-3 font-medium text-slate-900">{c.display_name || c.name}</td>
                    <td className="px-5 py-3 text-slate-600">{c.section || "—"}</td>
                    <td className="px-5 py-3 text-slate-600">{c.class_teacher_name || "—"}</td>
                    <td className="px-5 py-3 text-slate-600">{c.capacity ?? "—"}</td>
                    <td className="px-5 py-3 text-right text-slate-900">{c.total_students ?? 0}</td>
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
