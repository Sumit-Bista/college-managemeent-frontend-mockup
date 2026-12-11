"use client";

import { useMemo, useState } from "react";
import { nebGrade, toNe, usePrefs } from "@/components/PortalPrefs";
import {
  buildResults,
  type ClassItem,
  type ExamItem,
  type StudentItem,
  type SubjectItem,
  type SubjectMarkItem,
} from "@/lib/mockData";

type Props = {
  exams: ExamItem[];
  classes: ClassItem[];
  subjects: SubjectItem[];
  students: StudentItem[];
  marks: SubjectMarkItem[];
};

function classDisplayName(c: ClassItem): string {
  return c.display_name || (c.section ? `${c.name} - ${c.section}` : c.name);
}

export function ResultsTab({
  exams,
  classes,
  subjects: allSubjects,
  students: allStudents,
  marks: allMarks,
}: Props) {
  const { lang, t } = usePrefs();

  const [examId, setExamId] = useState(exams[0]?.id ?? "");
  const [classId, setClassId] = useState(classes[0]?.id ?? "");

  const activeExamId = exams.some((e) => e.id === examId) ? examId : (exams[0]?.id ?? "");
  const activeClassId = classes.some((c) => c.id === classId) ? classId : (classes[0]?.id ?? "");

  const computed = useMemo(() => {
    const exam = exams.find((e) => e.id === activeExamId) ?? null;
    if (!exam || !activeClassId) return null;
    const classSubjects = allSubjects.filter((s) => s.grade_id === activeClassId);
    const classStudents = allStudents.filter((s) => s.class_id === activeClassId);
    return buildResults(exam, classSubjects, classStudents, allMarks);
  }, [exams, activeExamId, activeClassId, allSubjects, allStudents, allMarks]);

  const examInfo = computed?.exam ?? null;
  const subjects = computed?.subjects ?? [];
  const results = computed?.results ?? [];

  function exportCsv() {
    if (!examInfo) return;
    const headers = [
      "Rank",
      "Roll",
      "Student",
      ...subjects.map((s) => s.subject_name),
      "Total",
      "Percentage",
      "NEB Grade",
      "Status",
    ];
    const lines = results.map((row) => {
      const { grade } = nebGrade(row.percentage);
      const cellMap = new Map(row.subjects.map((s) => [s.subject_id, s]));
      const subjCells = subjects.map((s) => {
        const cell = cellMap.get(s.id);
        if (!cell) return "";
        if (cell.is_absent) return "ABS";
        return cell.obtained_marks !== null ? String(cell.obtained_marks) : "";
      });
      return [
        row.rank ?? "-",
        row.student.roll_no ?? "-",
        `"${row.student.full_name.replaceAll('"', '""')}"`,
        ...subjCells,
        row.total_obtained,
        `${Number(row.percentage).toFixed(1)}%`,
        row.status === "incomplete" ? "-" : grade,
        row.status,
      ].join(",");
    });

    const blob = new Blob([[headers.join(","), ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${examInfo.term.toLowerCase().replace(/\s+/g, "-")}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const fmtNum = (val: number | string) =>
    lang === "ne" ? toNe(String(val)) : String(val);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded border border-slate-200 bg-white p-5 print:border-0 print:p-0">
        <div className="grid flex-1 gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label htmlFor="res_exam" className="text-sm font-semibold text-slate-800">
              {t("Exam", "परीक्षा")}
            </label>
            <select
              id="res_exam"
              value={activeExamId}
              onChange={(e) => setExamId(e.target.value)}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.term} ({ex.type})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="res_class" className="text-sm font-semibold text-slate-800">
              {t("Class", "कक्षा")}
            </label>
            <select
              id="res_class"
              value={activeClassId}
              onChange={(e) => setClassId(e.target.value)}
              className="min-h-10 w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {classDisplayName(c)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={exportCsv}
            disabled={results.length === 0}
            className="min-h-10 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
          >
            {t("Export CSV", "CSV निर्यात")}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            disabled={results.length === 0}
            className="min-h-10 rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {t("Print / Save PDF", "प्रिन्ट / PDF")}
          </button>
        </div>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">
            {t("Results Ledger", "नतिजा विवरण")}
            {examInfo ? ` — ${examInfo.term}` : ""}
          </h3>
          {examInfo && (
            <span className="text-sm tabular-nums text-slate-600">
              {t("Full:", "पूर्णांक:")} {fmtNum(examInfo.full_marks)} ·{" "}
              {t("Pass:", "उत्तीर्ण:")} {fmtNum(examInfo.pass_marks)}
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600">
              <tr>
                <th className="w-16 whitespace-nowrap px-4 py-3">{t("Rank", "स्थान")}</th>
                <th className="w-20 whitespace-nowrap px-4 py-3">{t("Roll", "रोल नं.")}</th>
                <th className="min-w-[140px] whitespace-nowrap bg-slate-50 px-4 py-3 sm:sticky sm:left-0 sm:z-10 sm:min-w-[200px]">
                  {t("Student", "विद्यार्थी")}
                </th>
                {subjects.map((s) => (
                  <th key={s.id} className="whitespace-nowrap px-4 py-3">
                    {s.subject_name}
                  </th>
                ))}
                <th className="whitespace-nowrap px-4 py-3">{t("Total", "जम्मा")}</th>
                <th className="whitespace-nowrap px-4 py-3">{t("%", "%")}</th>
                <th className="whitespace-nowrap px-4 py-3">{t("NEB", "NEB")}</th>
                <th className="whitespace-nowrap px-4 py-3 text-right">{t("Status", "स्थिति")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {results.length === 0 ? (
                <tr>
                  <td colSpan={7 + subjects.length} className="px-4 py-8 text-center text-base text-slate-500">
                    {t("No students or marks found for this class and exam.", "यस कक्षा र परीक्षाको नतिजा उपलब्ध छैन।")}
                  </td>
                </tr>
              ) : (
                results.map((row, idx) => {
                  const { grade } = nebGrade(row.percentage);
                  const cellMap = new Map(row.subjects.map((s) => [s.subject_id, s]));
                  const rollStr =
                    row.student.roll_no != null
                      ? String(row.student.roll_no)
                      : String(idx + 1).padStart(2, "0");
                  const isIncomplete =
                    row.status === "incomplete" || row.subjects.length < subjects.length;

                  return (
                    <tr key={row.student.id}>
                      <td className="px-4 py-4 font-semibold tabular-nums text-slate-900">
                        {row.rank ? `#${fmtNum(row.rank)}` : "-"}
                      </td>
                      <td className="px-4 py-4 tabular-nums text-slate-600">
                        {fmtNum(rollStr)}
                      </td>
                      <td className="bg-white px-4 py-4 font-semibold text-slate-900 sm:sticky sm:left-0 sm:z-10">
                        {row.student.full_name}
                      </td>
                      {subjects.map((s) => {
                        const cell = cellMap.get(s.id);
                        if (!cell) {
                          return (
                            <td key={s.id} className="px-4 py-4 text-slate-400">
                              -
                            </td>
                          );
                        }
                        if (cell.is_absent || cell.obtained_marks === null) {
                          return (
                            <td key={s.id} className="px-4 py-4 font-semibold text-amber-700">
                              ABS
                            </td>
                          );
                        }
                        const isFailing =
                          cell.status === "fail" ||
                          (examInfo ? cell.obtained_marks < examInfo.pass_marks : false);
                        return (
                          <td
                            key={s.id}
                            className={`px-4 py-4 tabular-nums ${isFailing ? "font-semibold text-red-700" : "text-slate-900"
                              }`}
                          >
                            {fmtNum(cell.obtained_marks)}
                          </td>
                        );
                      })}
                      <td className="px-4 py-4 font-semibold tabular-nums text-slate-900">
                        {fmtNum(row.total_obtained)} / {fmtNum(row.total_possible)}
                      </td>
                      <td className="px-4 py-4 tabular-nums text-slate-900">
                        {fmtNum(Number(row.percentage).toFixed(1))}%
                      </td>
                      <td className="px-4 py-4 font-semibold text-slate-900">
                        {isIncomplete ? "-" : grade}
                      </td>
                      <td className="px-4 py-4 text-right">
                        {isIncomplete ? (
                          <span className="inline-flex min-h-7 items-center rounded bg-amber-50 px-2.5 py-0.5 text-sm font-semibold text-amber-800">
                            {t("Incomplete", "अपूर्ण")}
                          </span>
                        ) : row.status === "pass" ? (
                          <span className="inline-flex min-h-7 items-center rounded bg-emerald-50 px-2.5 py-0.5 text-sm font-semibold text-emerald-700">
                            {t("Pass", "उत्तीर्ण")}
                          </span>
                        ) : (
                          <span className="inline-flex min-h-7 items-center rounded bg-red-50 px-2.5 py-0.5 text-sm font-semibold text-red-700">
                            {t("Fail", "अनुत्तीर्ण")}
                          </span>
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
    </div>
  );
}
