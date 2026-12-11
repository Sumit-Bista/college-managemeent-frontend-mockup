"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { toNe, usePrefs } from "@/components/PortalPrefs";
import type { ClassItem, SubjectItem, TeacherItem } from "@/lib/mockData";

const COMMON_SUBJECTS = [
  { en: "English", ne: "अंग्रेजी" },
  { en: "Nepali", ne: "नेपाली" },
  { en: "Mathematics", ne: "गणित" },
  { en: "Science", ne: "विज्ञान" },
  { en: "Social Studies", ne: "सामाजिक अध्ययन" },
  { en: "Computer", ne: "कम्प्युटर" },
];

type Props = {
  classes: ClassItem[];
  teachers: TeacherItem[];
  subjects: SubjectItem[];
  onCreate: (input: { subject_name: string; grade_id?: string | null; teachers_id?: string | null }) => void;
  onUpdate: (id: string, input: { subject_name?: string; teachers_id?: string | null }) => void;
  onRemove: (id: string) => void;
};

function classDisplayName(c: ClassItem): string {
  return c.display_name || (c.section ? `${c.name} - ${c.section}` : c.name);
}

export function SubjectsTab({
  classes,
  teachers,
  subjects: allSubjects,
  onCreate,
  onUpdate,
  onRemove,
}: Props) {
  const { lang, t } = usePrefs();

  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id ?? "");

  const [subjectName, setSubjectName] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [targetClassIds, setTargetClassIds] = useState<string[]>(
    classes[0]?.id ? [classes[0].id] : []
  );
  const [batchSummary, setBatchSummary] = useState<
    Array<{ className: string; ok: boolean; message: string }>
  >([]);

  const [copySourceId, setCopySourceId] = useState("");
  const [copyResult, setCopyResult] = useState("");

  const [editingSubject, setEditingSubject] = useState<SubjectItem | null>(null);
  const [editName, setEditName] = useState("");
  const [editTeacherId, setEditTeacherId] = useState("");

  const activeClassId = classes.some((c) => c.id === selectedClassId)
    ? selectedClassId
    : (classes[0]?.id ?? "");

  const subjects = allSubjects.filter((s) => s.grade_id === activeClassId);

  function toggleTargetClass(id: string) {
    setTargetClassIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function onCreateSubject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBatchSummary([]);

    const cleanName = subjectName.trim();
    if (!cleanName) return;

    const targets = targetClassIds.length > 0 ? targetClassIds : activeClassId ? [activeClassId] : [];
    if (targets.length === 0) {
      setBatchSummary([
        {
          className: "-",
          ok: false,
          message: t("Select at least one class.", "कम्तीमा एउटा कक्षा छान्नुहोस्।"),
        },
      ]);
      return;
    }

    const summary: Array<{ className: string; ok: boolean; message: string }> = [];

    for (const clsId of targets) {
      const cls = classes.find((c) => c.id === clsId);
      const label = cls ? classDisplayName(cls) : clsId;
      const exists = allSubjects.some(
        (s) => s.grade_id === clsId && s.subject_name.toLowerCase() === cleanName.toLowerCase()
      );
      if (exists) {
        summary.push({
          className: label,
          ok: false,
          message: t("Already exists", "पहिले नै छ"),
        });
        continue;
      }
      onCreate({
        subject_name: cleanName,
        grade_id: clsId,
        ...(teacherId ? { teachers_id: teacherId } : {}),
      });
      summary.push({
        className: label,
        ok: true,
        message: t("Added", "थपियो"),
      });
    }

    setBatchSummary(summary);
    if (summary.some((s) => s.ok)) {
      setSubjectName("");
    }
  }

  function handleCopyFromClass() {
    if (!copySourceId || !activeClassId || copySourceId === activeClassId) return;
    setCopyResult("");
    const sourceSubjects = allSubjects.filter((s) => s.grade_id === copySourceId);
    if (sourceSubjects.length === 0) {
      setCopyResult(
        t("Selected source class has no subjects to copy.", "छानिएको कक्षामा सार्न मिल्ने विषय छैन।")
      );
      return;
    }

    const existingNames = new Set(subjects.map((s) => s.subject_name.toLowerCase()));
    let added = 0;
    let skipped = 0;

    for (const s of sourceSubjects) {
      if (existingNames.has(s.subject_name.toLowerCase())) {
        skipped += 1;
        continue;
      }
      onCreate({
        subject_name: s.subject_name,
        grade_id: activeClassId,
        ...(s.teachers_id ? { teachers_id: s.teachers_id } : {}),
      });
      added += 1;
    }

    setCopyResult(
      t(
        `Copied ${added} subject(s), skipped ${skipped} duplicate(s).`,
        `${added} विषय थपियो, ${skipped} दोहोरिएको छोडियो।`
      )
    );
  }

  function startEdit(subj: SubjectItem) {
    setEditingSubject(subj);
    setEditName(subj.subject_name);
    setEditTeacherId(subj.teachers_id || "");
  }

  function onUpdateSubject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingSubject) return;
    onUpdate(editingSubject.id, {
      subject_name: editName.trim(),
      teachers_id: editTeacherId || null,
    });
    setEditingSubject(null);
  }

  function onDeleteSubject(subj: SubjectItem) {
    if (!window.confirm(t(`Delete "${subj.subject_name}"?`, `"${subj.subject_name}" हटाउने हो?`))) {
      return;
    }
    onRemove(subj.id);
    if (editingSubject?.id === subj.id) setEditingSubject(null);
  }

  const teacherMap = new Map(teachers.map((tr) => [tr.id, `${tr.firstname} ${tr.lastname}`]));

  return (
    <div className="grid gap-6">
      <form onSubmit={onCreateSubject} className="grid gap-5 rounded border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            {t("Add Subject to Classes", "कक्षामा विषय थप्नुहोस्")}
          </h2>
          <span className="text-sm text-slate-500">
            {t("Select one or multiple classes at once", "एक वा सोभन्दा बढी कक्षा छान्नुहोस्")}
          </span>
        </div>

        <div className="grid gap-2">
          <span className="text-sm font-semibold text-slate-800">
            {t("Quick-Add Common Subjects", "प्रचलित विषय छिटो थप्नुहोस्")}
          </span>
          <div className="flex flex-wrap gap-2">
            {COMMON_SUBJECTS.map((item) => (
              <button
                key={item.en}
                type="button"
                onClick={() => setSubjectName(item.en)}
                className={`min-h-9 rounded border px-3 py-1.5 text-sm font-semibold transition-colors ${
                  subjectName === item.en
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                + {lang === "ne" ? item.ne : item.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="subject_name"
            label={t("Subject Name *", "विषयको नाम *")}
            type="text"
            placeholder="e.g. Mathematics"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            className="min-h-10 text-base"
            required
          />

          <div className="grid gap-1.5">
            <label htmlFor="subject_teacher" className="text-sm font-semibold text-slate-800">
              {t("Teacher (optional)", "शिक्षक (ऐच्छिक)")}
            </label>
            <select
              id="subject_teacher"
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="">{t("Unassigned", "तोकिएको छैन")}</option>
              {teachers.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {tr.firstname} {tr.lastname}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-slate-800">
              {t("Assign to Classes", "कक्षाहरू छान्नुहोस्")}
            </span>
            <div className="flex gap-3 text-sm">
              <button
                type="button"
                onClick={() => setTargetClassIds(classes.map((c) => c.id))}
                className="font-semibold text-blue-700 hover:underline"
              >
                {t("Select all", "सबै छान्नुहोस्")}
              </button>
              <button
                type="button"
                onClick={() => setTargetClassIds([])}
                className="font-semibold text-slate-600 hover:underline"
              >
                {t("Clear", "खाली गर्नुहोस्")}
              </button>
            </div>
          </div>

          {classes.length === 0 ? (
            <p className="text-sm text-amber-700">
              {t("No classes configured yet. Add classes in Grade Setup first.", "पहिले कक्षा सेटअपमा कक्षा थप्नुहोस्।")}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {classes.map((cls) => {
                const checked = targetClassIds.includes(cls.id);
                return (
                  <label
                    key={cls.id}
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded border px-3 py-1.5 text-sm font-semibold ${
                      checked
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTargetClass(cls.id)}
                      className="sr-only"
                    />
                    <span>{classDisplayName(cls)}</span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {batchSummary.length > 0 && (
          <div className="grid gap-1.5 rounded border border-slate-200 bg-slate-50 p-3 text-sm">
            {batchSummary.map((row, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900">{row.className}</span>
                <span className={row.ok ? "text-emerald-700" : "text-red-700"}>{row.message}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={classes.length === 0}
            className="min-h-10 text-[15px] font-semibold"
          >
            {t(
              `Add Subject (${targetClassIds.length || 0} class${targetClassIds.length === 1 ? "" : "es"})`,
              `विषय थप्नुहोस् (${toNe(String(targetClassIds.length || 0))})`
            )}
          </Button>
        </div>
      </form>

      {editingSubject && (
        <form onSubmit={onUpdateSubject} className="grid gap-4 rounded border border-slate-300 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-base font-semibold text-slate-900">
              {t("Edit Subject:", "विषय सम्पादन:")} {editingSubject.subject_name}
            </h3>
            <button
              type="button"
              onClick={() => setEditingSubject(null)}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              {t("Cancel", "रद्द")}
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="edit_subject_name"
              label={t("Subject Name *", "विषयको नाम *")}
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <div className="grid gap-1.5">
              <label htmlFor="edit_subject_teacher" className="text-sm font-semibold text-slate-800">
                {t("Teacher", "शिक्षक")}
              </label>
              <select
                id="edit_subject_teacher"
                value={editTeacherId}
                onChange={(e) => setEditTeacherId(e.target.value)}
                className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("Unassigned", "तोकिएको छैन")}</option>
                {teachers.map((tr) => (
                  <option key={tr.id} value={tr.id}>
                    {tr.firstname} {tr.lastname}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit" className="min-h-10 text-[15px] font-semibold">
              {t("Save Changes", "परिवर्तन सुरक्षित गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="view_class_subjects" className="text-base font-semibold text-slate-900">
              {t("Subjects for Class:", "कक्षाका विषयहरू:")}
            </label>
            <select
              id="view_class_subjects"
              value={activeClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {classDisplayName(c)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={t("Copy subjects from class", "अर्को कक्षाबाट विषय सार्नुहोस्")}
              value={copySourceId}
              onChange={(e) => setCopySourceId(e.target.value)}
              className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="">{t("Copy from another class...", "अर्को कक्षाबाट सार्नुहोस्...")}</option>
              {classes
                .filter((c) => c.id !== activeClassId)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {classDisplayName(c)}
                  </option>
                ))}
            </select>
            <button
              type="button"
              disabled={!copySourceId}
              onClick={handleCopyFromClass}
              className="min-h-10 rounded border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            >
              {t("Copy Subjects", "विषय सार्नुहोस्")}
            </button>
          </div>
        </div>

        {copyResult && (
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-sm text-slate-700">
            {copyResult}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600">
              <tr>
                <th className="whitespace-nowrap px-5 py-3">{t("Subject Name", "विषय")}</th>
                <th className="whitespace-nowrap px-5 py-3">{t("Assigned Teacher", "शिक्षक")}</th>
                <th className="whitespace-nowrap px-5 py-3 text-right">{t("Actions", "कार्य")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-base text-slate-500">
                    {t(
                      "No subjects for this class yet — add subjects above.",
                      "यस कक्षामा अहिलेसम्म विषय थपिएको छैन — माथिबाट थप्नुहोस्।"
                    )}
                  </td>
                </tr>
              ) : (
                subjects.map((subj) => (
                  <tr key={subj.id}>
                    <td className="px-5 py-4 font-semibold text-slate-900">{subj.subject_name}</td>
                    <td className="px-5 py-4 text-slate-700">
                      {subj.teachers_id ? teacherMap.get(subj.teachers_id) || subj.teachers_id : "-"}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(subj)}
                          className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          {t("Edit", "सम्पादन")}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteSubject(subj)}
                          className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                        >
                          {t("Delete", "हटाउनुहोस्")}
                        </button>
                      </div>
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
