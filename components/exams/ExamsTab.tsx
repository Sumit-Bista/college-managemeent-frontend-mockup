"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { toNe, usePrefs } from "@/components/PortalPrefs";
import type { ExamItem } from "@/lib/mockData";
import {
  adToBsParts,
  bsDaysInMonth,
  bsMonthOptions,
  bsToAdIso,
  bsYearOptions,
  formatExamDate,
} from "@/lib/nepaliDate";

const EXAM_TYPES = [
  { value: "unit_test", en: "Unit Test", ne: "एकाइ परीक्षा" },
  { value: "first_term", en: "First Term", ne: "प्रथम त्रैमासिक" },
  { value: "mid_term", en: "Mid Term", ne: "अर्धवार्षिक" },
  { value: "final", en: "Final Exam", ne: "वार्षिक परीक्षा" },
  { value: "pre_board", en: "Pre-Board", ne: "प्रि-बोर्ड" },
  { value: "custom", en: "Custom", ne: "अन्य" },
] as const;

type Props = {
  exams: ExamItem[];
  todayAd: string;
  onCreate: (input: Omit<ExamItem, "id" | "school_id">) => ExamItem;
  onUpdate: (id: string, input: Partial<Omit<ExamItem, "id" | "school_id">>) => void;
  onRemove: (id: string) => void;
  onEnterMarks: (examId: string) => void;
};

function BsDatePicker({
  id,
  label,
  adValue,
  onChangeAd,
  lang,
}: {
  id: string;
  label: string;
  adValue: string;
  onChangeAd: (iso: string) => void;
  lang: "en" | "ne";
}) {
  const parts = adToBsParts(adValue) ?? { year: 2083, month: 8, day: 17 };
  const years = bsYearOptions();
  const months = bsMonthOptions(lang);
  const maxDay = bsDaysInMonth(parts.year, parts.month);

  function update(y: number, m: number, d: number) {
    const clampedDay = Math.min(d, bsDaysInMonth(y, m));
    const converted = bsToAdIso(y, m, clampedDay);
    if (converted) onChangeAd(converted);
  }

  return (
    <div className="grid gap-1.5">
      <label htmlFor={`${id}_year`} className="text-sm font-semibold text-slate-800">
        {label}
      </label>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-[1fr_1.3fr_0.8fr]">
        <select
          id={`${id}_year`}
          value={parts.year}
          onChange={(e) => update(Number(e.target.value), parts.month, parts.day)}
          className="min-h-10 min-w-0 rounded border border-slate-300 bg-white px-2.5 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {lang === "ne" ? toNe(String(y)) : y}
            </option>
          ))}
        </select>
        <select
          aria-label={`${label} month`}
          value={parts.month}
          onChange={(e) => update(parts.year, Number(e.target.value), parts.day)}
          className="min-h-10 min-w-0 rounded border border-slate-300 bg-white px-2.5 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          {months.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <select
          aria-label={`${label} day`}
          value={parts.day}
          onChange={(e) => update(parts.year, parts.month, Number(e.target.value))}
          className="min-h-10 min-w-0 rounded border border-slate-300 bg-white px-2.5 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d}>
              {lang === "ne" ? toNe(String(d)) : d}
            </option>
          ))}
        </select>
      </div>
      <span className="text-sm tabular-nums text-slate-500">AD: {adValue || "-"}</span>
    </div>
  );
}

export function ExamsTab({ exams, todayAd, onCreate, onUpdate, onRemove, onEnterMarks }: Props) {
  const { cal, lang, t } = usePrefs();

  const [typeSelect, setTypeSelect] = useState("mid_term");
  const [customType, setCustomType] = useState("");
  const [term, setTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [fullMarks, setFullMarks] = useState("100");
  const [passMarks, setPassMarks] = useState("40");
  const [routineUrl, setRoutineUrl] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editingExam, setEditingExam] = useState<ExamItem | null>(null);
  const [editType, setEditType] = useState("");
  const [editTerm, setEditTerm] = useState("");
  const [editStartDate, setEditStartDate] = useState("");
  const [editEndDate, setEditEndDate] = useState("");
  const [editFullMarks, setEditFullMarks] = useState("");
  const [editPassMarks, setEditPassMarks] = useState("");
  const [editRoutineUrl, setEditRoutineUrl] = useState("");

  const start = startDate || todayAd;
  const end = endDate || todayAd;

  const effectiveType = typeSelect === "custom" ? customType.trim() : typeSelect;
  const fullNum = Number(fullMarks);
  const passNum = Number(passMarks);

  const dateInvalid = Boolean(start && end && end < start);
  const fullInvalid = fullMarks !== "" && (!Number.isFinite(fullNum) || fullNum <= 0);
  const passInvalid =
    passMarks !== "" &&
    (!Number.isFinite(passNum) || passNum < 0 || (Number.isFinite(fullNum) && passNum > fullNum));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!effectiveType) {
      setError(t("Please specify an exam type.", "कृपया परीक्षाको प्रकार लेख्नुहोस्।"));
      return;
    }
    if (dateInvalid) {
      setError(t("End date must be on or after start date.", "अन्तिम मिति सुरु मितिभन्दा पछि हुनुपर्छ।"));
      return;
    }
    if (fullInvalid || fullMarks === "") {
      setError(t("Full marks must be greater than 0.", "पूर्णांक ० भन्दा बढी हुनुपर्छ।"));
      return;
    }
    if (passInvalid || passMarks === "") {
      setError(
        t(
          "Pass marks must be between 0 and full marks.",
          "उत्तीर्णाङ्क ० र पूर्णांकको बीचमा हुनुपर्छ।"
        )
      );
      return;
    }

    const created = onCreate({
      type: effectiveType,
      term: term.trim(),
      start_date: start,
      end_date: end,
      full_marks: fullNum,
      pass_marks: passNum,
      ...(routineUrl.trim() ? { routine_url: routineUrl.trim() } : {}),
    });
    setSuccess(t("Exam created:", "परीक्षा सिर्जना भयो:") + ` ${created.term} (${created.type})`);
    setTerm("");
    setRoutineUrl("");
    if (typeSelect === "custom") setCustomType("");
  }

  function startEdit(exam: ExamItem) {
    setEditingExam(exam);
    setEditType(exam.type);
    setEditTerm(exam.term);
    setEditStartDate(exam.start_date);
    setEditEndDate(exam.end_date);
    setEditFullMarks(String(exam.full_marks));
    setEditPassMarks(String(exam.pass_marks));
    setEditRoutineUrl(exam.routine_url || "");
  }

  function onUpdateExam(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingExam) return;
    onUpdate(editingExam.id, {
      type: editType.trim(),
      term: editTerm.trim(),
      start_date: editStartDate,
      end_date: editEndDate,
      full_marks: Number(editFullMarks),
      pass_marks: Number(editPassMarks),
      routine_url: editRoutineUrl.trim() || null,
    });
    setEditingExam(null);
  }

  function onDeleteExam(exam: ExamItem) {
    if (!window.confirm(t(`Delete "${exam.term}"?`, `"${exam.term}" हटाउने हो?`))) {
      return;
    }
    onRemove(exam.id);
    if (editingExam?.id === exam.id) setEditingExam(null);
  }

  function deriveStatus(exam: ExamItem): { label: string; cls: string } {
    if (!todayAd) {
      return { label: t("Scheduled", "निर्धारित"), cls: "bg-slate-100 text-slate-700" };
    }
    if (todayAd < exam.start_date) {
      return { label: t("Upcoming", "आगामी"), cls: "bg-blue-50 text-blue-700" };
    }
    if (todayAd > exam.end_date) {
      return { label: t("Completed", "सम्पन्न"), cls: "bg-emerald-50 text-emerald-700" };
    }
    return { label: t("Ongoing", "सञ्चालित"), cls: "bg-amber-50 text-amber-800" };
  }

  function formatTypeLabel(rawType: string): string {
    const found = EXAM_TYPES.find((item) => item.value === rawType);
    if (found) return lang === "ne" ? found.ne : found.en;
    return rawType.replaceAll("_", " ");
  }

  function fmtNum(val: number): string {
    const s = Number.isInteger(val) ? String(val) : val.toFixed(2);
    return lang === "ne" ? toNe(s) : s;
  }

  return (
    <div className="grid gap-6">
      <form onSubmit={onSubmit} className="grid gap-4 rounded border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            {t("Create Exam", "नयाँ परीक्षा थप्नुहोस्")}
          </h2>
          <span className="text-sm text-slate-500">
            {cal === "BS"
              ? t("Date picker in BS (submits AD YYYY-MM-DD)", "वि.सं. मिति (AD पठाइन्छ)")
              : t("Date picker in AD (YYYY-MM-DD)", "इ.सं. मिति (YYYY-MM-DD)")}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="grid gap-1.5">
            <label htmlFor="exam_type" className="text-sm font-semibold text-slate-800">
              {t("Exam Type *", "परीक्षा प्रकार *")}
            </label>
            <select
              id="exam_type"
              value={typeSelect}
              onChange={(e) => setTypeSelect(e.target.value)}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {EXAM_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {lang === "ne" ? item.ne : item.en}
                </option>
              ))}
            </select>
          </div>

          {typeSelect === "custom" && (
            <Input
              id="exam_custom_type"
              label={t("Custom Type *", "अन्य प्रकार *")}
              type="text"
              placeholder="e.g. weekly_quiz"
              value={customType}
              onChange={(e) => setCustomType(e.target.value)}
              className="min-h-10 text-base"
              required
            />
          )}

          <Input
            id="exam_term"
            label={t("Term / Title *", "सत्र / नाम *")}
            type="text"
            placeholder="e.g. First Term 2083"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="min-h-10 text-base"
            required
          />

          <Input
            id="exam_routine"
            label={t("Routine URL (optional)", "तालिका URL (ऐच्छिक)")}
            type="url"
            placeholder="https://example.com/routine.pdf"
            value={routineUrl}
            onChange={(e) => setRoutineUrl(e.target.value)}
            className="min-h-10 text-base"
          />
        </div>

        <div className={`grid gap-4 ${cal === "BS" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
          {cal === "BS" ? (
            <>
              <BsDatePicker
                id="exam_start"
                label={t("Start Date (BS) *", "सुरु मिति (वि.सं.) *")}
                adValue={start}
                onChangeAd={setStartDate}
                lang={lang}
              />
              <BsDatePicker
                id="exam_end"
                label={t("End Date (BS) *", "अन्त्य मिति (वि.सं.) *")}
                adValue={end}
                onChangeAd={setEndDate}
                lang={lang}
              />
            </>
          ) : (
            <>
              <Input
                id="exam_start"
                label={t("Start Date *", "सुरु मिति *")}
                type="date"
                value={start}
                onChange={(e) => setStartDate(e.target.value)}
                className="min-h-10 text-base"
                required
              />
              <Input
                id="exam_end"
                label={t("End Date *", "अन्त्य मिति *")}
                type="date"
                value={end}
                min={start || undefined}
                onChange={(e) => setEndDate(e.target.value)}
                className="min-h-10 text-base"
                required
              />
            </>
          )}

          <div className="grid gap-1.5">
            <Input
              id="exam_full_marks"
              label={t("Full Marks *", "पूर्णांक *")}
              type="number"
              min={1}
              step="0.5"
              value={fullMarks}
              onChange={(e) => setFullMarks(e.target.value)}
              className={`min-h-10 text-base ${fullInvalid ? "border-red-500" : ""}`}
              required
            />
            {fullInvalid && (
              <span className="text-sm text-red-600">
                {t("Must be > 0", "० भन्दा बढी हुनुपर्छ")}
              </span>
            )}
          </div>

          <div className="grid gap-1.5">
            <Input
              id="exam_pass_marks"
              label={t("Pass Marks *", "उत्तीर्णाङ्क *")}
              type="number"
              min={0}
              step="0.5"
              value={passMarks}
              onChange={(e) => setPassMarks(e.target.value)}
              className={`min-h-10 text-base ${passInvalid ? "border-red-500" : ""}`}
              required
            />
            {passInvalid && (
              <span className="text-sm text-red-600">
                {t("Must be 0 to full marks", "० देखि पूर्णांकसम्म")}
              </span>
            )}
          </div>
        </div>

        {dateInvalid && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {t("End date cannot be earlier than start date.", "अन्तिम मिति सुरु मितिभन्दा अघिको हुन सक्दैन।")}
          </p>
        )}

        {error && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            {success}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={dateInvalid || fullInvalid || passInvalid} className="min-h-10 text-[15px] font-semibold">
            {t("Create Exam", "परीक्षा थप्नुहोस्")}
          </Button>
        </div>
      </form>

      {editingExam && (
        <form onSubmit={onUpdateExam} className="grid gap-4 rounded border border-slate-300 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-base font-semibold text-slate-900">
              {t("Edit Exam:", "परीक्षा सम्पादन:")} {editingExam.term}
            </h3>
            <button
              type="button"
              onClick={() => setEditingExam(null)}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              {t("Cancel", "रद्द")}
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              id="edit_exam_type"
              label={t("Type *", "प्रकार *")}
              type="text"
              value={editType}
              onChange={(e) => setEditType(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <Input
              id="edit_exam_term"
              label={t("Term *", "सत्र *")}
              type="text"
              value={editTerm}
              onChange={(e) => setEditTerm(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <Input
              id="edit_exam_routine"
              label={t("Routine URL", "तालिका URL")}
              type="url"
              value={editRoutineUrl}
              onChange={(e) => setEditRoutineUrl(e.target.value)}
              className="min-h-10 text-base"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              id="edit_exam_start"
              label={t("Start Date (AD) *", "सुरु मिति *")}
              type="date"
              value={editStartDate}
              onChange={(e) => setEditStartDate(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <Input
              id="edit_exam_end"
              label={t("End Date (AD) *", "अन्त्य मिति *")}
              type="date"
              value={editEndDate}
              onChange={(e) => setEditEndDate(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <Input
              id="edit_exam_full"
              label={t("Full Marks *", "पूर्णांक *")}
              type="number"
              min={1}
              step="0.5"
              value={editFullMarks}
              onChange={(e) => setEditFullMarks(e.target.value)}
              className="min-h-10 text-base"
              required
            />
            <Input
              id="edit_exam_pass"
              label={t("Pass Marks *", "उत्तीर्णाङ्क *")}
              type="number"
              min={0}
              step="0.5"
              value={editPassMarks}
              onChange={(e) => setEditPassMarks(e.target.value)}
              className="min-h-10 text-base"
              required
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" className="min-h-10 text-[15px] font-semibold">
              {t("Save Changes", "परिवर्तन सुरक्षित गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">
            {t("School Exams", "विद्यालयका परीक्षाहरू")}
          </h3>
          <span className="text-sm tabular-nums text-slate-600">
            {lang === "ne" ? toNe(String(exams.length)) : exams.length} {t("exams", "परीक्षा")}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600">
              <tr>
                <th className="whitespace-nowrap px-5 py-3">{t("Term", "सत्र")}</th>
                <th className="whitespace-nowrap px-5 py-3">{t("Type", "प्रकार")}</th>
                <th className="whitespace-nowrap px-5 py-3">{t("Dates", "मिति")}</th>
                <th className="whitespace-nowrap px-5 py-3">{t("Full / Pass", "पूर्णांक / उत्तीर्ण")}</th>
                <th className="whitespace-nowrap px-5 py-3">{t("Status", "स्थिति")}</th>
                <th className="whitespace-nowrap px-5 py-3 text-right">{t("Actions", "कार्य")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {exams.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-base text-slate-500">
                    {t(
                      "No exams created yet. Use the form above to schedule your first exam.",
                      "अहिलेसम्म कुनै परीक्षा थपिएको छैन। माथिको फारमबाट परीक्षा थप्नुहोस्।"
                    )}
                  </td>
                </tr>
              ) : (
                exams.map((exam) => {
                  const status = deriveStatus(exam);
                  return (
                    <tr key={exam.id}>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-slate-900">{exam.term}</div>
                        {exam.routine_url && (
                          <a
                            href={exam.routine_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm font-medium text-blue-700 hover:underline"
                          >
                            {t("View Routine", "तालिका हेर्नुहोस्")}
                          </a>
                        )}
                      </td>
                      <td className="px-5 py-4 capitalize text-slate-700">
                        {formatTypeLabel(exam.type)}
                      </td>
                      <td className="px-5 py-4 tabular-nums text-slate-700">
                        {formatExamDate(exam.start_date, cal, lang)} –{" "}
                        {formatExamDate(exam.end_date, cal, lang)}
                      </td>
                      <td className="px-5 py-4 tabular-nums text-slate-900">
                        {fmtNum(exam.full_marks)} / {fmtNum(exam.pass_marks)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex min-h-7 items-center rounded px-2.5 py-0.5 text-sm font-semibold ${status.cls}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEnterMarks(exam.id)}
                            className="min-h-10 rounded bg-blue-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                          >
                            {t("Enter Marks", "अंक भर्नुहोस्")}
                          </button>
                          <button
                            type="button"
                            onClick={() => startEdit(exam)}
                            className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            {t("Edit", "सम्पादन")}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteExam(exam)}
                            className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                          >
                            {t("Delete", "हटाउनुहोस्")}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
