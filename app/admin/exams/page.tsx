"use client";

import { useEffect, useState } from "react";
import { ExamsTab } from "@/components/exams/ExamsTab";
import { MarksEntryTab } from "@/components/exams/MarksEntryTab";
import { ResultsTab } from "@/components/exams/ResultsTab";
import { SubjectsTab } from "@/components/exams/SubjectsTab";
import { usePrefs } from "@/components/PortalPrefs";
import {
  classes as initialClasses,
  exams as initialExams,
  marks as initialMarks,
  nextId,
  schools,
  students as initialStudents,
  subjects as initialSubjects,
  teachers as initialTeachers,
  type BulkMarkEntryInput,
  type ExamItem,
  type SubjectItem,
  type SubjectMarkItem,
} from "@/lib/mockData";

type TabId = "exams" | "subjects" | "marks" | "results";

export default function AdminExamsPage() {
  const { lang, t } = usePrefs();

  const [activeTab, setActiveTab] = useState<TabId>("exams");
  const [schoolId, setSchoolId] = useState(schools[0]?.id ?? "");
  const [examList, setExamList] = useState<ExamItem[]>(initialExams);
  const [subjectList, setSubjectList] = useState<SubjectItem[]>(initialSubjects);
  const [markList, setMarkList] = useState<SubjectMarkItem[]>(initialMarks);
  const [preselectedExamId, setPreselectedExamId] = useState<string | undefined>(undefined);
  const [todayAd, setTodayAd] = useState("");

  useEffect(() => {
    const id = setTimeout(() => {
      const kathmanduToday = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kathmandu",
      }).format(new Date());
      setTodayAd(kathmanduToday);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const exams = examList.filter((e) => e.school_id === schoolId);
  const classes = initialClasses.filter((c) => c.school_id === schoolId);
  const teachers = initialTeachers.filter((tr) => tr.school_id === schoolId);
  const students = initialStudents.filter((s) => s.school_id === schoolId);
  const subjects = subjectList.filter((s) => s.school_id === schoolId);
  const marks = markList.filter((m) => m.school_id === schoolId);

  function addExam(input: Omit<ExamItem, "id" | "school_id">): ExamItem {
    const item: ExamItem = {
      id: nextId("exm"),
      school_id: schoolId,
      ...input,
    };
    setExamList((prev) => [...prev, item]);
    return item;
  }

  function updateExam(id: string, input: Partial<Omit<ExamItem, "id" | "school_id">>) {
    setExamList((prev) => prev.map((e) => (e.id === id ? { ...e, ...input } : e)));
  }

  function removeExam(id: string) {
    setExamList((prev) => prev.filter((e) => e.id !== id));
    setMarkList((prev) => prev.filter((m) => m.exam_id !== id));
  }

  function addSubject(input: { subject_name: string; grade_id?: string | null; teachers_id?: string | null }) {
    const item: SubjectItem = {
      id: nextId("sub"),
      school_id: schoolId,
      subject_name: input.subject_name,
      grade_id: input.grade_id ?? null,
      teachers_id: input.teachers_id ?? null,
    };
    setSubjectList((prev) => [...prev, item]);
  }

  function updateSubject(id: string, input: { subject_name?: string; teachers_id?: string | null }) {
    setSubjectList((prev) => prev.map((s) => (s.id === id ? { ...s, ...input } : s)));
  }

  function removeSubject(id: string) {
    setSubjectList((prev) => prev.filter((s) => s.id !== id));
    setMarkList((prev) => prev.filter((m) => m.subject_id !== id));
  }

  function saveMarks(examId: string, subjectId: string, entries: BulkMarkEntryInput[]): SubjectMarkItem[] {
    const updated: SubjectMarkItem[] = entries.map((entry) => {
      const existing = markList.find(
        (m) => m.exam_id === examId && m.subject_id === subjectId && m.student_id === entry.student_id
      );
      return {
        id: existing?.id ?? nextId("mrk"),
        school_id: schoolId,
        exam_id: examId,
        subject_id: subjectId,
        student_id: entry.student_id,
        obtained_marks: entry.obtained_marks,
        is_absent: entry.is_absent,
      };
    });

    setMarkList((prev) => {
      const rest = prev.filter(
        (m) =>
          !(
            m.exam_id === examId &&
            m.subject_id === subjectId &&
            entries.some((e) => e.student_id === m.student_id)
          )
      );
      return [...rest, ...updated];
    });
    return updated;
  }

  const tabs: Array<{ id: TabId; en: string; ne: string }> = [
    { id: "exams", en: "Exams", ne: "परीक्षाहरू" },
    { id: "subjects", en: "Subjects", ne: "विषयहरू" },
    { id: "marks", en: "Marks Entry", ne: "अंक प्रविष्टि" },
    { id: "results", en: "Results", ne: "नतिजा" },
  ];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {t("Exams & Results", "परीक्षा र नतिजा")}
          </h2>
          <p className="mt-1 text-base text-slate-600">
            {t(
              "Schedule exams, manage class subjects, enter marks, and publish results.",
              "परीक्षा तालिका, कक्षा विषय, अंक प्रविष्टि र नतिजा व्यवस्थापन गर्नुहोस्।"
            )}
          </p>
        </div>

        {schools.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="exams_school_select" className="text-sm font-semibold text-slate-700">
              {t("School:", "विद्यालय:")}
            </label>
            <select
              id="exams_school_select"
              value={schoolId}
              onChange={(e) => setSchoolId(e.target.value)}
              className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {lang === "ne" && s.school_name_nepali ? s.school_name_nepali : s.school_name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={t("Exams and Results sections", "परीक्षा र नतिजा खण्डहरू")}
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 print:hidden"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-10 rounded px-4 py-2 text-[15px] font-semibold transition-colors ${
                active
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {lang === "ne" ? tab.ne : tab.en}
            </button>
          );
        })}
      </div>

      {activeTab === "exams" && (
        <ExamsTab
          exams={exams}
          todayAd={todayAd}
          onCreate={addExam}
          onUpdate={updateExam}
          onRemove={removeExam}
          onEnterMarks={(examId) => {
            setPreselectedExamId(examId);
            setActiveTab("marks");
          }}
        />
      )}

      {activeTab === "subjects" && (
        <SubjectsTab
          classes={classes}
          teachers={teachers}
          subjects={subjects}
          onCreate={addSubject}
          onUpdate={updateSubject}
          onRemove={removeSubject}
        />
      )}

      {activeTab === "marks" && (
        <MarksEntryTab
          exams={exams}
          classes={classes}
          subjects={subjects}
          students={students}
          marks={marks}
          preselectedExamId={preselectedExamId}
          onSaveMarks={saveMarks}
          onGoToTab={(tab) => setActiveTab(tab)}
        />
      )}

      {activeTab === "results" && (
        <ResultsTab
          exams={exams}
          classes={classes}
          subjects={subjects}
          students={students}
          marks={marks}
        />
      )}
    </div>
  );
}
