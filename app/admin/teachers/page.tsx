"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";
import {
  classes as initialClasses,
  nextId,
  schools,
  teachers as initialTeachers,
  type TeacherItem,
} from "@/lib/mockData";

type AttendanceRecord = {
  id: string;
  teacher_id: string;
  date: string;
  status: "present" | "absent" | "late" | "half_day";
};

function getKathmanduToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
}

export default function AdminTeachersPage() {
  const { t } = usePrefs();
  const [schoolId, setSchoolId] = useState(schools[0]?.id ?? "");
  const [list, setList] = useState<TeacherItem[]>(initialTeachers);

  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<TeacherItem | null>(null);

  const [today, setToday] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [attTeacherId, setAttTeacherId] = useState(initialTeachers[0]?.id ?? "");
  const [attDate, setAttDate] = useState("");
  const [attStatus, setAttStatus] = useState<"present" | "absent" | "late" | "half_day">("present");
  const [attError, setAttError] = useState("");
  const [attSuccess, setAttSuccess] = useState("");

  const [editQualification, setEditQualification] = useState("");
  const [editSalary, setEditSalary] = useState("");
  const [editClasses, setEditClasses] = useState("");
  const [editSubjects, setEditSubjects] = useState("");
  const [editStatus, setEditStatus] = useState("active");
  const [editSuccess, setEditSuccess] = useState("");

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [qualification, setQualification] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [alternateContact, setAlternateContact] = useState("");
  const [salary, setSalary] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [subjectsInput, setSubjectsInput] = useState("");
  const [status, setStatus] = useState("active");

  const [formSuccess, setFormSuccess] = useState("");

  const teachers = list.filter((tr) => !schoolId || tr.school_id === schoolId);
  const availableClasses = initialClasses.filter((c) => !schoolId || c.school_id === schoolId);

  useEffect(() => {
    const id = setTimeout(() => {
      const currentToday = getKathmanduToday();
      setToday(currentToday);
      setAttDate(currentToday);
      setAttendanceRecords([
        { id: "att-1", teacher_id: "tch-1", date: currentToday, status: "present" },
        { id: "att-2", teacher_id: "tch-2", date: currentToday, status: "present" },
        { id: "att-3", teacher_id: "tch-3", date: currentToday, status: "late" },
        { id: "att-4", teacher_id: "tch-4", date: currentToday, status: "present" },
        { id: "att-5", teacher_id: "tch-5", date: currentToday, status: "present" },
        { id: "att-6", teacher_id: "tch-6", date: currentToday, status: "half_day" },
      ]);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  function onCreateTeacher(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormSuccess("");

    const parsedClasses = selectedClass ? [selectedClass] : [];
    const parsedSubjects = subjectsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const item: TeacherItem = {
      id: nextId("tch"),
      school_id: schoolId,
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      email: email.trim(),
      status,
      qualification: qualification.trim() || null,
      contact_phone: contactPhone.trim() || null,
      alternate_contact: alternateContact.trim() || null,
      salary: salary.trim() ? Number(salary) : null,
      classes: parsedClasses,
      subjects: parsedSubjects,
    };

    setList((prev) => [item, ...prev]);
    if (!attTeacherId) setAttTeacherId(item.id);
    setFormSuccess(t("Teacher added:", "शिक्षक थपियो:") + ` ${item.firstname} ${item.lastname}`);
    setFirstname("");
    setLastname("");
    setEmail("");
    setPassword("");
    setQualification("");
    setContactPhone("");
    setAlternateContact("");
    setSalary("");
    setImageUrl("");
    setSelectedClass("");
    setSubjectsInput("");
  }

  function onMarkAttendance(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttError("");
    setAttSuccess("");

    if (attDate !== today) {
      setAttError(
        t(
          `Attendance can only be marked for today (${today} in Asia/Kathmandu).`,
          `हाजिरी आजको मिति (${today}) मा मात्र गर्न सकिन्छ।`
        )
      );
      return;
    }

    setAttendanceRecords((prev) => {
      const idx = prev.findIndex((r) => r.teacher_id === attTeacherId && r.date === attDate);
      if (idx >= 0) {
        return prev.map((r, i) => (i === idx ? { ...r, status: attStatus } : r));
      }
      return [
        ...prev,
        { id: nextId("att"), teacher_id: attTeacherId, date: attDate, status: attStatus },
      ];
    });
    setAttSuccess(t("Teacher attendance marked.", "शिक्षकको हाजिरी दर्ता भयो।"));
  }

  function startEdit(teacher: TeacherItem) {
    setEditingTeacher(teacher);
    setEditQualification(teacher.qualification || "");
    setEditSalary(teacher.salary != null ? String(teacher.salary) : "");
    setEditClasses((teacher.classes || []).join(", "));
    setEditSubjects((teacher.subjects || []).join(", "));
    setEditStatus(teacher.status || "active");
    setEditSuccess("");
  }

  function onUpdateTeacher(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingTeacher) return;

    const parsedClasses = editClasses
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedSubjects = editSubjects
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    setList((prev) =>
      prev.map((item) =>
        item.id === editingTeacher.id
          ? {
              ...item,
              qualification: editQualification.trim() || null,
              salary: editSalary.trim() ? Number(editSalary) : null,
              classes: parsedClasses,
              subjects: parsedSubjects,
              status: editStatus,
            }
          : item
      )
    );
    setEditSuccess(t("Teacher updated successfully.", "शिक्षक अपडेट भयो।"));
    setEditingTeacher(null);
  }

  const filtered = teachers.filter((teacher) => {
    const query = q.toLowerCase();
    const fullName = `${teacher.firstname} ${teacher.lastname}`.toLowerCase();
    const subjects = (teacher.subjects || []).join(" ").toLowerCase();
    const classes = (teacher.classes || []).join(" ").toLowerCase();
    const matchQ =
      !query ||
      fullName.includes(query) ||
      teacher.email.toLowerCase().includes(query) ||
      (teacher.qualification || "").toLowerCase().includes(query) ||
      (teacher.contact_phone || "").toLowerCase().includes(query) ||
      subjects.includes(query) ||
      classes.includes(query);
    const matchStatus = statusFilter === "All" || teacher.status === statusFilter;
    return matchQ && matchStatus;
  });

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_160px_auto_auto]">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t(
            "Search name, email, phone, subject, or class...",
            "नाम, इमेल, फोन, विषय वा कक्षा खोज्नुहोस्..."
          )}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          <option value="All">{t("All Status", "सबै स्थिति")}</option>
          <option value="active">{t("Active", "सक्रिय")}</option>
          <option value="inactive">{t("Inactive", "निष्क्रिय")}</option>
          <option value="disabled">{t("Disabled", "असक्षम")}</option>
        </select>
        <Button type="button" onClick={() => setShowAttendance((prev) => !prev)}>
          {showAttendance ? t("Close Attendance", "हाजिरी बन्द गर्नुहोस्") : t("Mark Attendance", "हाजिरी दर्ता")}
        </Button>
        <Button type="button" onClick={() => setShowForm((prev) => !prev)}>
          {showForm ? t("Close Form", "फारम बन्द गर्नुहोस्") : t("+ Add Teacher", "+ शिक्षक थप्नुहोस्")}
        </Button>
      </div>

      {showAttendance && (
        <form onSubmit={onMarkAttendance} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
          <h2 className="border-b border-slate-100 pb-2 text-lg font-semibold text-slate-900">
            {t("Mark Teacher Attendance (Today)", "शिक्षक हाजिरी (आज)")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid gap-1.5">
              <label htmlFor="att_teacher" className="text-sm font-semibold text-slate-800">
                {t("Teacher *", "शिक्षक *")}
              </label>
              <select
                id="att_teacher"
                value={attTeacherId}
                onChange={(e) => setAttTeacherId(e.target.value)}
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
              id="att_date"
              label={t("Date (Asia/Kathmandu) *", "मिति *")}
              type="date"
              value={attDate}
              min={today}
              max={today}
              onChange={(e) => setAttDate(e.target.value)}
              required
            />

            <div className="grid gap-1.5">
              <label htmlFor="att_status" className="text-sm font-semibold text-slate-800">
                {t("Status", "स्थिति")}
              </label>
              <select
                id="att_status"
                value={attStatus}
                onChange={(e) =>
                  setAttStatus(e.target.value as "present" | "absent" | "late" | "half_day")
                }
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="present">{t("Present", "उपस्थित")}</option>
                <option value="absent">{t("Absent", "अनुपस्थित")}</option>
                <option value="late">{t("Late", "ढिलो")}</option>
                <option value="half_day">{t("Half Day", "आधा दिन")}</option>
              </select>
            </div>
          </div>

          {attError && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {attError}
            </p>
          )}
          {attSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {attSuccess}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={!attTeacherId}>
              {t("Submit Attendance", "हाजिरी पठाउनुहोस्")}
            </Button>
          </div>
        </form>
      )}

      {editingTeacher && (
        <form onSubmit={onUpdateTeacher} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h2 className="text-lg font-semibold text-slate-900">
              {t("Edit Teacher:", "शिक्षक सम्पादन:")} {editingTeacher.firstname} {editingTeacher.lastname}
            </h2>
            <button
              type="button"
              onClick={() => setEditingTeacher(null)}
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              {t("Cancel", "रद्द गर्नुहोस्")}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              id="edit_qualification"
              label={t("Qualification", "योग्यता")}
              type="text"
              value={editQualification}
              onChange={(e) => setEditQualification(e.target.value)}
            />
            <Input
              id="edit_salary"
              label={t("Salary", "तलब")}
              type="number"
              min={0}
              value={editSalary}
              onChange={(e) => setEditSalary(e.target.value)}
            />
            <div className="grid gap-1.5">
              <label htmlFor="edit_status" className="text-sm font-semibold text-slate-800">
                {t("Status", "स्थिति")}
              </label>
              <select
                id="edit_status"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="active">{t("Active", "सक्रिय")}</option>
                <option value="inactive">{t("Inactive", "निष्क्रिय")}</option>
                <option value="disabled">{t("Disabled", "असक्षम")}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="edit_classes"
              label={t("Classes (comma-separated)", "कक्षाहरू (अल्पविरामले छुट्याउनुहोस्)")}
              type="text"
              value={editClasses}
              onChange={(e) => setEditClasses(e.target.value)}
            />
            <Input
              id="edit_subjects"
              label={t("Subjects (comma-separated)", "विषयहरू (अल्पविरामले छुट्याउनुहोस्)")}
              type="text"
              value={editSubjects}
              onChange={(e) => setEditSubjects(e.target.value)}
            />
          </div>

          {editSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {editSuccess}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit">
              {t("Update Teacher", "शिक्षक अपडेट गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      {showForm && (
        <form onSubmit={onCreateTeacher} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
          <h2 className="border-b border-slate-100 pb-2 text-lg font-semibold text-slate-900">
            {t("Add New Teacher", "नयाँ शिक्षक थप्नुहोस्")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid gap-1.5">
              <label htmlFor="teacher_school" className="text-sm font-semibold text-slate-800">
                {t("School *", "विद्यालय *")}
              </label>
              <select
                id="teacher_school"
                value={schoolId}
                onChange={(e) => {
                  setSchoolId(e.target.value);
                  setSelectedClass("");
                }}
                required
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                {schools.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.school_name}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="teacher_firstname"
              label={t("First Name *", "पहिलो नाम *")}
              type="text"
              placeholder="e.g. Sita"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              required
            />

            <Input
              id="teacher_lastname"
              label={t("Last Name *", "थर *")}
              type="text"
              placeholder="e.g. Adhikari"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              id="teacher_email"
              label={t("Email *", "इमेल *")}
              type="email"
              placeholder="sita@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              id="teacher_password"
              label={t("Password *", "पासवर्ड *")}
              type="password"
              placeholder="Teacher@123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              id="teacher_qualification"
              label={t("Qualification", "योग्यता")}
              type="text"
              placeholder="e.g. M.Sc. Mathematics"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              id="teacher_phone"
              label={t("Contact Phone", "सम्पर्क फोन")}
              type="text"
              placeholder="9841000000"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
            />

            <Input
              id="teacher_alt_phone"
              label={t("Alternate Contact", "वैकल्पिक सम्पर्क")}
              type="text"
              placeholder="9851000000"
              value={alternateContact}
              onChange={(e) => setAlternateContact(e.target.value)}
            />

            <Input
              id="teacher_salary"
              label={t("Salary", "तलब")}
              type="number"
              min={0}
              placeholder="45000"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />

            <div className="grid gap-1.5">
              <label htmlFor="teacher_status" className="text-sm font-semibold text-slate-800">
                {t("Status", "स्थिति")}
              </label>
              <select
                id="teacher_status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="active">{t("Active", "सक्रिय")}</option>
                <option value="inactive">{t("Inactive", "निष्क्रिय")}</option>
                <option value="disabled">{t("Disabled", "असक्षम")}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid gap-1.5">
              <label htmlFor="teacher_classes" className="text-sm font-semibold text-slate-800">
                {t("Class", "कक्षा")}
              </label>
              <select
                id="teacher_classes"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("Select class", "कक्षा छान्नुहोस्")}</option>
                {availableClasses.map((c) => {
                  const label = c.display_name || (c.section ? `${c.name} - ${c.section}` : c.name);
                  return (
                    <option key={c.id} value={label}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <Input
              id="teacher_subjects"
              label={t("Subjects (comma-separated)", "विषयहरू (अल्पविरामले छुट्याउनुहोस्)")}
              type="text"
              placeholder="Mathematics"
              value={subjectsInput}
              onChange={(e) => setSubjectsInput(e.target.value)}
            />

            <Input
              id="teacher_image_url"
              label={t("Photo URL", "फोटो URL")}
              type="url"
              placeholder="https://example.com/teacher.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>

          {formSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {formSuccess}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={!schoolId}>
              {t("Save Teacher", "शिक्षक सुरक्षित गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-base font-semibold text-slate-900">
            {t("Teachers Directory", "शिक्षक विवरण")}
          </h2>
          <span className="text-sm text-slate-600">
            {filtered.length} {t("teachers", "शिक्षक")}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">{t("Name", "नाम")}</th>
                <th className="px-5 py-3">{t("Email", "इमेल")}</th>
                <th className="px-5 py-3">{t("Phone", "फोन")}</th>
                <th className="px-5 py-3">{t("Subjects", "विषय")}</th>
                <th className="px-5 py-3">{t("Classes", "कक्षा")}</th>
                <th className="px-5 py-3">{t("Today", "आज")}</th>
                <th className="px-5 py-3 text-right">{t("Status", "स्थिति")}</th>
                <th className="px-5 py-3 text-right">{t("Actions", "कार्य")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-6 text-center text-sm text-slate-500">
                    {t("No teachers found.", "कुनै शिक्षक फेला परेन।")}
                  </td>
                </tr>
              ) : (
                filtered.map((teacher) => {
                  const todayAtt = attendanceRecords.find((r) => r.teacher_id === teacher.id);
                  return (
                    <tr key={teacher.id}>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-slate-900">
                          {teacher.firstname} {teacher.lastname}
                        </div>
                        {teacher.qualification && (
                          <div className="text-sm text-slate-600">{teacher.qualification}</div>
                        )}
                      </td>
                      <td className="px-5 py-4 text-slate-700">{teacher.email}</td>
                      <td className="px-5 py-4 tabular-nums text-slate-700">
                        {teacher.contact_phone || "-"}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {(teacher.subjects || []).length > 0 ? teacher.subjects!.join(", ") : "-"}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {(teacher.classes || []).length > 0 ? teacher.classes!.join(", ") : "-"}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {todayAtt ? (
                          <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-sm font-medium text-slate-800">
                            {todayAtt.status}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span
                          className={`inline-block rounded px-2.5 py-1 text-sm font-semibold ${
                            teacher.status === "active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {teacher.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(teacher)}
                          className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                        >
                          {t("Edit", "सम्पादन")}
                        </button>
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
