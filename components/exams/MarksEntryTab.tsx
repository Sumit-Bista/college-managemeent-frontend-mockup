"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import { Button } from "@/components/Button";
import { toNe, usePrefs } from "@/components/PortalPrefs";
import type {
  BulkMarkEntryInput,
  ClassItem,
  ExamItem,
  StudentItem,
  SubjectItem,
  SubjectMarkItem,
} from "@/lib/mockData";

type FilterMode = "all" | "pending" | "failing" | "invalid";

type RowState = {
  student: StudentItem;
  rollLabel: string;
  inputValue: string;
  savedValue: string;
  savedAbsent: boolean;
  existingMarkId?: string;
  isAbsent: boolean;
  dirty: boolean;
  saveStatus: "idle" | "saving" | "saved" | "error";
  errorMessage?: string;
};

type CsvPreviewItem = {
  rawKey: string;
  rawMarks: string;
  matchedStudent?: StudentItem;
  numericMarks?: number;
  error?: string;
};

const STORAGE_KEY = "exams_marks_selection";

function classDisplayName(c: ClassItem): string {
  return c.display_name || (c.section ? `${c.name} - ${c.section}` : c.name);
}

type DraftEntry = {
  inputValue: string;
  isAbsent: boolean;
};

type Props = {
  exams: ExamItem[];
  classes: ClassItem[];
  subjects: SubjectItem[];
  students: StudentItem[];
  marks: SubjectMarkItem[];
  preselectedExamId?: string;
  onSaveMarks: (examId: string, subjectId: string, entries: BulkMarkEntryInput[]) => SubjectMarkItem[];
  onGoToTab: (tab: "exams" | "subjects" | "marks" | "results") => void;
};

function checkRowError(
  row: RowState,
  fullMarks: number | undefined,
  t: (en: string, ne?: string) => string
): string | null {
  if (row.isAbsent) return null;
  if (row.inputValue.trim() === "") return null;
  const num = Number(row.inputValue);
  if (!Number.isFinite(num)) return t("Invalid number", "अमान्य संख्या");
  if (num < 0) return t("Cannot be negative", "ऋणात्मक हुन सक्दैन");
  if (fullMarks !== undefined && num > fullMarks) {
    return t(
      `Exceeds full marks (${fullMarks})`,
      `पूर्णांक (${fullMarks}) भन्दा बढी`
    );
  }
  return null;
}

export function MarksEntryTab({
  exams,
  classes,
  subjects: allSubjects,
  students: allStudents,
  marks: allMarks,
  preselectedExamId,
  onSaveMarks,
  onGoToTab,
}: Props) {
  const { lang, t } = usePrefs();

  const [examId, setExamId] = useState(
    preselectedExamId && exams.some((e) => e.id === preselectedExamId)
      ? preselectedExamId
      : (exams[0]?.id ?? "")
  );
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [subjectId, setSubjectId] = useState("");
  const [drafts, setDrafts] = useState<Record<string, DraftEntry>>({});

  const [filter, setFilter] = useState<FilterMode>("all");
  const [saveSummary, setSaveSummary] = useState("");

  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvText, setCsvText] = useState("");
  const [csvPreview, setCsvPreview] = useState<CsvPreviewItem[]>([]);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as { examId?: string; classId?: string; subjectId?: string };
        if (!preselectedExamId && parsed.examId && exams.some((e) => e.id === parsed.examId)) {
          setExamId(parsed.examId);
        }
        if (parsed.classId && classes.some((c) => c.id === parsed.classId)) {
          setClassId(parsed.classId);
        }
        if (parsed.subjectId) {
          setSubjectId(parsed.subjectId);
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeExamId =
    preselectedExamId && exams.some((e) => e.id === preselectedExamId)
      ? preselectedExamId
      : exams.some((e) => e.id === examId)
        ? examId
        : (exams[0]?.id ?? "");

  const activeClassId = classes.some((c) => c.id === classId)
    ? classId
    : (classes[0]?.id ?? "");

  const selectedExam = useMemo(
    () => exams.find((e) => e.id === activeExamId) ?? null,
    [exams, activeExamId]
  );

  const subjects = useMemo(
    () => (activeClassId ? allSubjects.filter((s) => s.grade_id === activeClassId) : []),
    [allSubjects, activeClassId]
  );

  const activeSubjectId = useMemo(
    () => (subjects.some((s) => s.id === subjectId) ? subjectId : subjects[0]?.id || ""),
    [subjects, subjectId]
  );

  useEffect(() => {
    try {
      if (activeExamId || activeClassId || activeSubjectId) {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ examId: activeExamId, classId: activeClassId, subjectId: activeSubjectId })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeExamId, activeClassId, activeSubjectId]);

  const rows = useMemo<RowState[]>(() => {
    if (!activeExamId || !activeClassId || !activeSubjectId) return [];
    const students = allStudents
      .filter((s) => s.class_id === activeClassId)
      .slice()
      .sort((a, b) => (a.roll_no ?? 9999) - (b.roll_no ?? 9999) || a.full_name.localeCompare(b.full_name));
    const existingMarks = allMarks.filter(
      (m) => m.exam_id === activeExamId && m.subject_id === activeSubjectId
    );
    const markByStudent = new Map(existingMarks.map((m) => [m.student_id, m]));

    return students.map((student, idx) => {
      const existing = markByStudent.get(student.id);
      const savedValue =
        existing && existing.obtained_marks !== null ? String(existing.obtained_marks) : "";
      const savedAbsent = Boolean(existing?.is_absent);
      const draft = drafts[`${activeExamId}:${activeSubjectId}:${student.id}`];
      const inputValue = draft ? draft.inputValue : savedValue;
      const isAbsent = draft ? draft.isAbsent : savedAbsent;
      const dirty = inputValue !== savedValue || isAbsent !== savedAbsent;
      return {
        student,
        rollLabel:
          student.roll_no != null ? String(student.roll_no) : String(idx + 1).padStart(2, "0"),
        inputValue,
        savedValue,
        savedAbsent,
        existingMarkId: existing?.id,
        isAbsent,
        dirty,
        saveStatus: dirty ? "idle" : existing ? "saved" : "idle",
      };
    });
  }, [activeExamId, activeClassId, activeSubjectId, allStudents, allMarks, drafts]);

  const fullMarks = selectedExam?.full_marks;
  const dirtyRows = useMemo(() => rows.filter((r) => r.dirty), [rows]);
  const hasUnsaved = dirtyRows.length > 0;

  const visibleRows = useMemo(() => {
    return rows.filter((r) => {
      if (filter === "pending") return r.inputValue.trim() === "" && !r.isAbsent;
      if (filter === "invalid") return checkRowError(r, fullMarks, t) !== null || r.saveStatus === "error";
      if (filter === "failing") {
        if (r.inputValue.trim() === "" || !selectedExam) return false;
        const n = Number(r.inputValue);
        return Number.isFinite(n) && n >= 0 && n < selectedExam.pass_marks;
      }
      return true;
    });
  }, [rows, filter, selectedExam, fullMarks, t]);

  useEffect(() => {
    function onBeforeUnload(e: BeforeUnloadEvent) {
      if (!hasUnsaved) return;
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [hasUnsaved]);

  const handleSaveRows = useCallback(
    (targetRows: RowState[]) => {
      if (!activeExamId || !activeSubjectId || targetRows.length === 0) return;

      const validPayloadRows = targetRows.filter((r) => {
        if (checkRowError(r, fullMarks, t) !== null) return false;
        if (!r.isAbsent && r.inputValue.trim() === "") return false;
        return true;
      });

      if (validPayloadRows.length === 0) {
        setSaveSummary(
          t(
            "No valid entered marks to save. Fix invalid entries or enter marks first.",
            "सुरक्षित गर्न मिल्ने वैध अंक छैन।"
          )
        );
        return;
      }

      onSaveMarks(
        activeExamId,
        activeSubjectId,
        validPayloadRows.map((r) => ({
          student_id: r.student.id,
          obtained_marks: r.isAbsent ? null : Number(r.inputValue),
          is_absent: r.isAbsent,
        }))
      );

      setDrafts((prev) => {
        const next = { ...prev };
        for (const r of validPayloadRows) {
          delete next[`${activeExamId}:${activeSubjectId}:${r.student.id}`];
        }
        return next;
      });
      setSaveSummary(
        t(
          `Saved ${validPayloadRows.length} student mark(s) successfully.`,
          `${toNe(String(validPayloadRows.length))} विद्यार्थीको अंक सुरक्षित गरियो।`
        )
      );
    },
    [activeExamId, activeSubjectId, fullMarks, onSaveMarks, t]
  );

  useEffect(() => {
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirtyRows.length > 0) {
          handleSaveRows(dirtyRows);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dirtyRows, handleSaveRows]);

  function updateRowInput(studentId: string, value: string) {
    if (!activeExamId || !activeSubjectId) return;
    setDrafts((prev) => ({
      ...prev,
      [`${activeExamId}:${activeSubjectId}:${studentId}`]: { inputValue: value, isAbsent: false },
    }));
  }

  function toggleAbsent(studentId: string) {
    if (!activeExamId || !activeSubjectId) return;
    const row = rows.find((r) => r.student.id === studentId);
    if (!row) return;
    const nextAbsent = !row.isAbsent;
    setDrafts((prev) => ({
      ...prev,
      [`${activeExamId}:${activeSubjectId}:${studentId}`]: {
        inputValue: nextAbsent ? "" : row.savedValue,
        isAbsent: nextAbsent,
      },
    }));
  }

  function handleCellKeyDown(e: KeyboardEvent<HTMLInputElement>, visibleIdx: number) {
    if (e.key === "Enter" || e.key === "ArrowDown") {
      e.preventDefault();
      inputRefs.current[visibleIdx + 1]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      inputRefs.current[Math.max(0, visibleIdx - 1)]?.focus();
    }
  }

  function handlePasteColumn(e: ClipboardEvent<HTMLInputElement>, startVisibleIdx: number) {
    if (!activeExamId || !activeSubjectId) return;
    const text = e.clipboardData.getData("text");
    if (!text.includes("\n") && !text.includes("\r")) return;
    e.preventDefault();
    const values = text
      .split(/\r?\n/)
      .map((line) => line.split(/\t/)[0]?.trim() ?? "")
      .filter((line) => line !== "");

    setDrafts((prev) => {
      const next = { ...prev };
      values.forEach((val, offset) => {
        const target = visibleRows[startVisibleIdx + offset];
        if (!target) return;
        next[`${activeExamId}:${activeSubjectId}:${target.student.id}`] = {
          inputValue: val,
          isAbsent: false,
        };
      });
      return next;
    });
  }

  function fillEmptyWithZero() {
    if (!activeExamId || !activeSubjectId) return;
    setDrafts((prev) => {
      const next = { ...prev };
      for (const r of rows) {
        if (r.inputValue.trim() === "" && !r.isAbsent) {
          next[`${activeExamId}:${activeSubjectId}:${r.student.id}`] = {
            inputValue: "0",
            isAbsent: false,
          };
        }
      }
      return next;
    });
  }

  function clearUnsaved() {
    if (!activeExamId || !activeSubjectId) return;
    const prefix = `${activeExamId}:${activeSubjectId}:`;
    setDrafts((prev) => {
      const next: Record<string, DraftEntry> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(prefix)) next[k] = v;
      }
      return next;
    });
  }

  function parseCsvPreview(raw: string) {
    setCsvText(raw);
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const parsed: CsvPreviewItem[] = [];
    for (const line of lines) {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length < 2) continue;
      if (parts[0].toLowerCase() === "roll_no" || parts[0].toLowerCase() === "name") continue;

      const key = parts[0];
      const marksStr = parts[1];
      const num = Number(marksStr);

      const matched = rows.find(
        (r) =>
          r.rollLabel.toLowerCase() === key.toLowerCase() ||
          String(Number(r.rollLabel)) === String(Number(key)) ||
          r.student.full_name.toLowerCase() === key.toLowerCase()
      );

      let err: string | undefined;
      if (!matched) {
        err = t("Student not found in this class", "विद्यार्थी फेला परेन");
      } else if (!Number.isFinite(num) || num < 0) {
        err = t("Invalid marks", "अमान्य अंक");
      } else if (selectedExam && num > selectedExam.full_marks) {
        err = t("Exceeds full marks", "पूर्णांकभन्दा बढी");
      }

      parsed.push({
        rawKey: key,
        rawMarks: marksStr,
        matchedStudent: matched?.student,
        numericMarks: Number.isFinite(num) ? num : undefined,
        error: err,
      });
    }
    setCsvPreview(parsed);
  }

  function applyCsvImport() {
    if (!activeExamId || !activeSubjectId) return;
    const valid = csvPreview.filter((p) => p.matchedStudent && !p.error && p.numericMarks !== undefined);
    setDrafts((prev) => {
      const next = { ...prev };
      for (const hit of valid) {
        if (!hit.matchedStudent) continue;
        next[`${activeExamId}:${activeSubjectId}:${hit.matchedStudent.id}`] = {
          inputValue: String(hit.numericMarks),
          isAbsent: false,
        };
      }
      return next;
    });
    setShowCsvModal(false);
    setCsvText("");
    setCsvPreview([]);
  }

  const enteredCount = rows.filter((r) => r.inputValue.trim() !== "" || r.isAbsent).length;
  const invalidCount = rows.filter((r) => checkRowError(r, fullMarks, t) !== null).length;
  const failedSaveRows = rows.filter((r) => r.saveStatus === "error");

  const fmtNum = (n: number) => (lang === "ne" ? toNe(String(n)) : String(n));

  return (
    <div className="grid gap-6 pb-20">
      <section className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="grid gap-1.5">
            <label htmlFor="marks_exam" className="text-sm font-semibold text-slate-800">
              {t("1. Choose Exam", "१. परीक्षा छान्नुहोस्")}
            </label>
            <select
              id="marks_exam"
              value={activeExamId}
              onChange={(e) => {
                setExamId(e.target.value);
                setSaveSummary("");
              }}
              disabled={exams.length === 0}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none disabled:bg-slate-100"
            >
              {exams.length === 0 && <option value="">{t("No exams available", "परीक्षा उपलब्ध छैन")}</option>}
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.term} ({ex.type})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="marks_class" className="text-sm font-semibold text-slate-800">
              {t("2. Choose Class", "२. कक्षा छान्नुहोस्")}
            </label>
            <select
              id="marks_class"
              value={activeClassId}
              onChange={(e) => {
                setClassId(e.target.value);
                setSaveSummary("");
              }}
              disabled={!activeExamId || classes.length === 0}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none disabled:bg-slate-100"
            >
              {classes.length === 0 && <option value="">{t("No classes available", "कक्षा उपलब्ध छैन")}</option>}
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {classDisplayName(c)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="marks_subject" className="text-sm font-semibold text-slate-800">
              {t("3. Choose Subject", "३. विषय छान्नुहोस्")}
            </label>
            <select
              id="marks_subject"
              value={activeSubjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setSaveSummary("");
              }}
              disabled={!activeClassId || subjects.length === 0}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none disabled:bg-slate-100"
            >
              {subjects.length === 0 && <option value="">{t("No subjects for class", "यस कक्षामा विषय छैन")}</option>}
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subject_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedExam && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-slate-900">{selectedExam.term}</span>
              <span className="tabular-nums text-slate-700">
                {t("Full Marks:", "पूर्णांक:")}{" "}
                <strong className="text-slate-900">{fmtNum(selectedExam.full_marks)}</strong>
              </span>
              <span className="tabular-nums text-slate-700">
                {t("Pass Marks:", "उत्तीर्णाङ्क:")}{" "}
                <strong className="text-slate-900">{fmtNum(selectedExam.pass_marks)}</strong>
              </span>
            </div>
            <span className="text-sm text-slate-500">
              {t(
                "Tip: Use Enter/Down to move rows, paste from Excel, or Ctrl+S to save.",
                "सुझाव: Enter/Down ले अर्को पङ्क्तिमा जानुहोस्, Excel बाट टाँस्नुहोस् वा Ctrl+S ले सुरक्षित गर्नुहोस्।"
              )}
            </span>
          </div>
        )}
      </section>

      {exams.length === 0 ? (
        <div className="rounded border border-slate-200 bg-white p-8 text-center">
          <p className="text-base text-slate-700">
            {t("No exams exist yet. Create an exam before entering marks.", "अंक भर्नुअघि पहिले परीक्षा सिर्जना गर्नुहोस्।")}
          </p>
          <button
            type="button"
            onClick={() => onGoToTab("exams")}
            className="mt-4 min-h-10 rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {t("Go to Exams Tab", "परीक्षा ट्याबमा जानुहोस्")}
          </button>
        </div>
      ) : activeClassId && subjects.length === 0 ? (
        <div className="rounded border border-slate-200 bg-white p-8 text-center">
          <p className="text-base text-slate-700">
            {t("No subjects for this class yet — add subjects first.", "यस कक्षामा विषय छैन — पहिले विषय थप्नुहोस्।")}
          </p>
          <button
            type="button"
            onClick={() => onGoToTab("subjects")}
            className="mt-4 min-h-10 rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {t("Add Subjects", "विषय थप्नुहोस्")}
          </button>
        </div>
      ) : (
        <section className="min-w-0 rounded border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-sm font-semibold tabular-nums text-slate-900">
                {fmtNum(enteredCount)} / {fmtNum(rows.length)} {t("entered", "प्रविष्ट")}
              </span>
              {(["all", "pending", "failing", "invalid"] as FilterMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilter(mode)}
                  className={`min-h-8 rounded px-3 py-1 text-sm font-semibold capitalize ${filter === mode
                    ? "bg-slate-900 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  {mode === "all"
                    ? t("All", "सबै")
                    : mode === "pending"
                      ? t("Pending", "बाँकी")
                      : mode === "failing"
                        ? t("Failing", "अनुत्तीर्ण")
                        : t("Invalid", "अमान्य")}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={fillEmptyWithZero}
                className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t("Fill empty with 0", "खालीमा ० भर्नुहोस्")}
              </button>
              <button
                type="button"
                onClick={clearUnsaved}
                disabled={!hasUnsaved}
                className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                {t("Clear unsaved", "असुरक्षित हटाउनुहोस्")}
              </button>
              <button
                type="button"
                onClick={() => setShowCsvModal(true)}
                className="min-h-10 rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {t("Import CSV", "CSV आयात")}
              </button>
            </div>
          </div>

          {showCsvModal && (
            <div className="border-b border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900">
                  {t("Import Marks from CSV (roll_no, marks)", "CSV बाट अंक आयात (roll_no, marks)")}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCsvModal(false)}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  {t("Close", "बन्द")}
                </button>
              </div>
              <textarea
                rows={4}
                value={csvText}
                onChange={(e) => parseCsvPreview(e.target.value)}
                placeholder={"1, 85.5\n2, 72\nAarav Sharma, 91"}
                className="mt-3 w-full rounded border border-slate-300 bg-white p-3 font-mono text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              />
              {csvPreview.length > 0 && (
                <div className="mt-3 grid gap-1.5 rounded border border-slate-200 bg-white p-3 text-sm">
                  {csvPreview.map((item, idx) => (
                    <div key={idx} className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong>{item.rawKey}</strong> → {item.rawMarks}
                        {item.matchedStudent ? ` (${item.matchedStudent.full_name})` : ""}
                      </span>
                      <span className={item.error ? "text-red-700" : "text-emerald-700"}>
                        {item.error || t("Ready", "तयार")}
                      </span>
                    </div>
                  ))}
                  <div className="mt-2 flex justify-end">
                    <Button type="button" onClick={applyCsvImport}>
                      {t("Apply Valid Rows", "वैध पङ्क्ति लागू गर्नुहोस्")}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600">
                <tr>
                  <th className="w-20 whitespace-nowrap px-4 py-3">{t("Roll", "रोल नं.")}</th>
                  <th className="min-w-[140px] whitespace-nowrap bg-slate-50 px-4 py-3 sm:sticky sm:left-0 sm:z-10 sm:min-w-[200px]">
                    {t("Student", "विद्यार्थी")}
                  </th>
                  <th className="w-44 whitespace-nowrap px-4 py-3">{t("Marks", "प्राप्ताङ्क")}</th>
                  <th className="w-28 whitespace-nowrap px-4 py-3">{t("Absent", "अनुपस्थित")}</th>
                  <th className="w-28 whitespace-nowrap px-4 py-3">{t("Result", "नतिजा")}</th>
                  <th className="min-w-[180px] whitespace-nowrap px-4 py-3 text-right">
                    {t("Save Status", "स्थिति")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-base text-slate-500">
                      {t(
                        "No students are enrolled in this class yet.",
                        "यस कक्षामा अहिलेसम्म कुनै विद्यार्थी भर्ना भएको छैन।"
                      )}
                    </td>
                  </tr>
                ) : visibleRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-base text-slate-500">
                      {t("No rows match the selected filter.", "छानिएको फिल्टरसँग मिल्ने विवरण छैन।")}
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((row, visibleIdx) => {
                    const validationErr = checkRowError(row, fullMarks, t);
                    const isEmpty = row.inputValue.trim() === "" && !row.isAbsent;
                    const num = Number(row.inputValue);
                    const hasScore = !isEmpty && !row.isAbsent && Number.isFinite(num);
                    const passed =
                      hasScore && selectedExam ? num >= selectedExam.pass_marks : false;

                    return (
                      <tr key={row.student.id}>
                        <td className="px-4 py-3 tabular-nums font-medium text-slate-600">
                          {lang === "ne" ? toNe(row.rollLabel) : row.rollLabel}
                        </td>
                        <td className="bg-white px-4 py-3 font-semibold text-slate-900 sm:sticky sm:left-0 sm:z-10">
                          {row.student.full_name}
                        </td>
                        <td className="px-4 py-3">
                          <div className="grid gap-1">
                            <input
                              ref={(el) => {
                                inputRefs.current[visibleIdx] = el;
                              }}
                              type="number"
                              inputMode="decimal"
                              step="0.5"
                              min={0}
                              max={selectedExam?.full_marks}
                              value={row.inputValue}
                              disabled={row.isAbsent}
                              onChange={(e) => updateRowInput(row.student.id, e.target.value)}
                              onKeyDown={(e) => handleCellKeyDown(e, visibleIdx)}
                              onPaste={(e) => handlePasteColumn(e, visibleIdx)}
                              aria-label={`${row.student.full_name} marks`}
                              placeholder={row.isAbsent ? t("Absent", "अनुपस्थित") : "0"}
                              className={`min-h-10 w-36 rounded border px-3 py-1.5 text-base tabular-nums focus:outline-none disabled:bg-slate-100 disabled:text-slate-600 ${validationErr
                                ? "border-red-500 bg-red-50 text-red-900"
                                : isEmpty
                                  ? "border-amber-400 bg-white text-slate-900 focus:border-blue-700"
                                  : "border-slate-300 bg-white text-slate-900 focus:border-blue-700"
                                }`}
                            />
                            {validationErr && (
                              <span className="text-sm text-red-700">{validationErr}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={row.isAbsent}
                            onChange={() => toggleAbsent(row.student.id)}
                            aria-label={`${row.student.full_name} absent`}
                            className="h-5 w-5 rounded border-slate-300 accent-slate-900"
                          />
                        </td>
                        <td className="px-4 py-3">
                          {row.isAbsent ? (
                            <span className="inline-flex min-h-7 items-center rounded bg-slate-100 px-2.5 py-0.5 text-sm font-semibold text-slate-700">
                              {t("Absent", "अनुपस्थित")}
                            </span>
                          ) : hasScore && !validationErr ? (
                            <span
                              className={`inline-flex min-h-7 items-center rounded px-2.5 py-0.5 text-sm font-semibold ${passed
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                                }`}
                            >
                              {passed ? t("Pass", "उत्तीर्ण") : t("Fail", "अनुत्तीर्ण")}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {row.saveStatus === "saving" && (
                            <span className="text-sm font-medium text-blue-700">
                              {t("Saving...", "सुरक्षित हुँदै...")}
                            </span>
                          )}
                          {row.saveStatus === "saved" && !row.dirty && (
                            <span className="inline-flex min-h-7 items-center rounded bg-emerald-50 px-2.5 py-0.5 text-sm font-semibold text-emerald-700">
                              ✓ {t("Saved", "सुरक्षित")}
                            </span>
                          )}
                          {row.saveStatus === "error" && (
                            <span className="text-sm font-medium text-red-700">
                              {row.errorMessage}
                            </span>
                          )}
                          {row.dirty && row.saveStatus !== "saving" && (
                            <span className="text-sm font-medium text-blue-700">
                              {t("Modified", "परिवर्तित")}
                            </span>
                          )}
                          {row.saveStatus === "idle" && !row.dirty && (
                            <span className="text-sm text-slate-400">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded border border-slate-300 bg-white px-5 py-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold tabular-nums text-slate-900">
            {fmtNum(dirtyRows.length)} {t("unsaved change(s)", "असुरक्षित परिवर्तन")}
          </span>
          {invalidCount > 0 && (
            <span className="font-semibold text-red-700">
              {fmtNum(invalidCount)} {t("invalid row(s)", "अमान्य पङ्क्ति")}
            </span>
          )}
          {saveSummary && <span className="text-slate-700">{saveSummary}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {failedSaveRows.length > 0 && (
            <button
              type="button"
              onClick={() => handleSaveRows(failedSaveRows)}
              className="min-h-10 rounded border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
            >
              {t(`Retry Failed (${failedSaveRows.length})`, `पुनः प्रयास (${toNe(String(failedSaveRows.length))})`)}
            </button>
          )}
          <Button
            type="button"
            disabled={dirtyRows.length === 0 || invalidCount > 0}
            onClick={() => handleSaveRows(dirtyRows)}
            className="min-h-10 text-[15px] font-semibold"
          >
            {t("Save All (Ctrl+S)", "सबै सुरक्षित गर्नुहोस् (Ctrl+S)")}
          </Button>
        </div>
      </div>
    </div>
  );
}
