"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";
import {
  classes as initialClasses,
  nextId,
  schools,
  students as initialStudents,
  type StudentItem,
} from "@/lib/mockData";

type OtherChild = {
  name: string;
  age: string;
  gender: string;
  school_or_college: string;
};

function generateStrongPassword(length = 12): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function generateStudentEmail(params: {
  fullName: string;
  dob: string;
  schoolName: string;
}): string | null {
  const first = params.fullName
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const schoolPart = params.schoolName.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!first || !schoolPart) return null;

  const dobPart = params.dob.replace(/[^0-9]/g, "");
  const local = [first, dobPart].filter(Boolean).join(".");
  return `${local}@${schoolPart}.com`;
}

export default function AdminStudentsPage() {
  const { t } = usePrefs();
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All");
  const [exported, setExported] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [schoolId, setSchoolId] = useState(schools[0]?.id ?? "");
  const [list, setList] = useState<StudentItem[]>(initialStudents);

  const [classId, setClassId] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [grade, setGrade] = useState("");
  const [enrollmentType, setEnrollmentType] = useState("day_scholar");
  const [dobAd, setDobAd] = useState("");
  const [dobBs, setDobBs] = useState("");
  const [placeOfBirth, setPlaceOfBirth] = useState("");
  const [languagesSpoken, setLanguagesSpoken] = useState("");
  const [dietaryPreference, setDietaryPreference] = useState("veg");
  const [transportRequired, setTransportRequired] = useState(false);
  const [bloodGroup, setBloodGroup] = useState("");
  const [allergies, setAllergies] = useState("");
  const [chronicAilment, setChronicAilment] = useState("");
  const [physicalDisability, setPhysicalDisability] = useState("");
  const [otherHealthIssues, setOtherHealthIssues] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [fatherAddress, setFatherAddress] = useState("");
  const [fatherEmail, setFatherEmail] = useState("");
  const [fatherLandline, setFatherLandline] = useState("");
  const [fatherMobile, setFatherMobile] = useState("");
  const [motherName, setMotherName] = useState("");
  const [motherAddress, setMotherAddress] = useState("");
  const [motherEmail, setMotherEmail] = useState("");
  const [motherLandline, setMotherLandline] = useState("");
  const [motherMobile, setMotherMobile] = useState("");
  const [prevSchoolName, setPrevSchoolName] = useState("");
  const [prevSchoolAddress, setPrevSchoolAddress] = useState("");
  const [prevSchoolGrade, setPrevSchoolGrade] = useState("");
  const [otherInformation, setOtherInformation] = useState("");
  const [otherChildren, setOtherChildren] = useState<OtherChild[]>([]);
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [parentPassword, setParentPassword] = useState("");
  const [showParentPassword, setShowParentPassword] = useState(false);

  const [editingStudent, setEditingStudent] = useState<StudentItem | null>(null);
  const [editClassId, setEditClassId] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRollNo, setEditRollNo] = useState("");
  const [editGrade, setEditGrade] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [editParentPassword, setEditParentPassword] = useState("");
  const [showEditParentPassword, setShowEditParentPassword] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"create" | "createParent" | "edit" | "editParent" | null>(null);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const classes = initialClasses.filter((c) => !schoolId || c.school_id === schoolId);

  function onCreateStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    const item: StudentItem = {
      id: nextId("stu"),
      school_id: schoolId,
      class_id: classId || null,
      full_name: fullName.trim(),
      email: email.trim() || null,
      roll_no: rollNo.trim() ? Number(rollNo) : null,
      grade: grade.trim() || null,
      enrollment_type: enrollmentType,
      dob_ad: dobAd || null,
      dob_bs: dobBs.trim() || null,
      father_name: fatherName.trim() || null,
      father_mobile: fatherMobile.trim() || null,
      scholarship: "None",
      attendance: "100%",
      status: "Synced",
    };

    setList((prev) => [item, ...prev]);
    setFormSuccess(t("Student added:", "विद्यार्थी थपियो:") + ` ${item.full_name}`);
    setFullName("");
    setEmail("");
    setRollNo("");
    setGrade("");
    setDobAd("");
    setDobBs("");
    setPlaceOfBirth("");
    setLanguagesSpoken("");
    setBloodGroup("");
    setAllergies("");
    setChronicAilment("");
    setPhysicalDisability("");
    setOtherHealthIssues("");
    setFatherName("");
    setFatherAddress("");
    setFatherEmail("");
    setFatherLandline("");
    setFatherMobile("");
    setMotherName("");
    setMotherAddress("");
    setMotherEmail("");
    setMotherLandline("");
    setMotherMobile("");
    setPrevSchoolName("");
    setPrevSchoolAddress("");
    setPrevSchoolGrade("");
    setOtherInformation("");
    setOtherChildren([]);
    setPassword("");
    setParentPassword("");
  }

  function copyPassword(val: string, key: "create" | "createParent" | "edit" | "editParent") {
    if (!val) return;
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  function startEditStudent(s: StudentItem) {
    setEditingStudent(s);
    setEditClassId(s.class_id || "");
    setEditEmail(s.email || "");
    setEditRollNo(s.roll_no != null ? String(s.roll_no) : "");
    setEditGrade(s.grade || "");
    setEditPassword("");
    setShowEditPassword(false);
    setEditParentPassword("");
    setShowEditParentPassword(false);
    setEditError("");
    setEditSuccess("");
  }

  function onUpdateStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingStudent) return;
    setEditError("");
    setEditSuccess("");

    setList((prev) =>
      prev.map((item) =>
        item.id === editingStudent.id
          ? {
              ...item,
              class_id: editClassId || null,
              email: editEmail.trim() || null,
              roll_no: editRollNo.trim() ? Number(editRollNo) : null,
              grade: editGrade || null,
            }
          : item
      )
    );
    setEditSuccess(t("Student updated successfully.", "विद्यार्थी अपडेट भयो।"));
    setEditingStudent(null);
  }

  const displayRows = list
    .filter((s) => !schoolId || s.school_id === schoolId)
    .map((s) => {
      const cls = classes.find((c) => c.id === s.class_id);
      return {
        id: s.id,
        iemis: s.iemis || (s.roll_no != null ? String(s.roll_no) : s.id.slice(0, 8).toUpperCase()),
        name: s.full_name,
        email: s.email || "—",
        group: cls?.display_name || (s.grade ? (s.grade.startsWith("Grade") ? s.grade : `Grade ${s.grade}`) : s.enrollment_type || "—"),
        scholarship: s.scholarship || "—",
        attendance: s.attendance || "—",
        guardian: s.father_name || "—",
        status: s.status || "Synced",
      };
    });

  const rows = displayRows.filter((s) => {
    const matchQ =
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.email.toLowerCase().includes(q.toLowerCase()) ||
      s.id.toLowerCase().includes(q.toLowerCase()) ||
      s.iemis.includes(q);
    const matchGroup = group === "All" || s.group.startsWith(group);
    return matchQ && matchGroup;
  });

  function exportCsv() {
    const header = "StudentID,IEMIS,Name,Section,Scholarship,Attendance,Guardian,Status";
    const lines = rows.map((r) => [r.id, r.iemis, r.name, r.group, r.scholarship, r.attendance, r.guardian, r.status].join(","));
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "iemis-students-2083.csv";
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_160px_auto_auto]">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Search name, ID, or IEMIS code...", "नाम, आईडी वा IEMIS खोज्नुहोस्...")}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
        />
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
        >
          <option value="All">{t("All Grades", "सबै कक्षा")}</option>
          <option value="Grade 10">Grade 10</option>
          <option value="Grade 11">Grade 11</option>
          <option value="Grade 12">Grade 12</option>
        </select>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          {showForm ? t("Close Form", "फारम बन्द गर्नुहोस्") : t("+ Add Student", "+ विद्यार्थी थप्नुहोस्")}
        </button>
        <button
          type="button"
          onClick={exportCsv}
          className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          {exported ? t("CSV Downloaded", "CSV डाउनलोड भयो") : t("Export IEMIS CSV", "IEMIS CSV निर्यात")}
        </button>
      </div>

      {showForm && (
        <form onSubmit={onCreateStudent} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
          <h2 className="border-b border-slate-100 pb-2 text-sm font-semibold text-slate-900">
            {t("Add New Student", "नयाँ विद्यार्थी थप्नुहोस्")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-1.5">
              <label htmlFor="student_school" className="text-sm font-medium text-slate-800">
                {t("School *", "विद्यालय *")}
              </label>
              <select
                id="student_school"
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

            <div className="grid gap-1.5">
              <label htmlFor="student_class" className="text-sm font-medium text-slate-800">
                {t("Class", "कक्षा")}
              </label>
              <select
                id="student_class"
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("Select class (optional)", "कक्षा छान्नुहोस्")}</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {c.section ? ` - ${c.section}` : ""}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="student_full_name"
              label={t("Full Name *", "पूरा नाम *")}
              type="text"
              placeholder="e.g. Aarav Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <Input
              id="student_roll_no"
              label={t("Roll No.", "रोल नं.")}
              type="number"
              min={1}
              placeholder="e.g. 1"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-1.5">
              <label htmlFor="student_grade" className="text-sm font-medium text-slate-800">
                {t("Grade", "कक्षा")}
              </label>
              <select
                id="student_grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("Select grade", "कक्षा छान्नुहोस्")}</option>
                {Array.from(new Set(classes.map((c) => c.name))).map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="enrollment_type" className="text-sm font-medium text-slate-800">
                {t("Enrollment Type", "भर्ना प्रकार")}
              </label>
              <select
                id="enrollment_type"
                value={enrollmentType}
                onChange={(e) => setEnrollmentType(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="day_scholar">{t("Day Scholar", "डे स्कलर")}</option>
                <option value="residential">{t("Residential", "आवासीय")}</option>
              </select>
            </div>

            <Input
              id="dob_ad"
              label={t("DOB (AD)", "जन्म मिति (AD)")}
              type="date"
              value={dobAd}
              onChange={(e) => setDobAd(e.target.value)}
            />

            <Input
              id="dob_bs"
              label={t("DOB (BS)", "जन्म मिति (BS)")}
              type="text"
              placeholder="e.g. 2067-01-29"
              value={dobBs}
              onChange={(e) => setDobBs(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid gap-1.5">
              <label htmlFor="dietary_preference" className="text-sm font-medium text-slate-800">
                {t("Dietary Preference", "खानाको प्रकार")}
              </label>
              <select
                id="dietary_preference"
                value={dietaryPreference}
                onChange={(e) => setDietaryPreference(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="veg">{t("Veg", "शाकाहारी")}</option>
                <option value="non_veg">{t("Non-Veg", "मांसाहारी")}</option>
              </select>
            </div>

            <Input
              id="blood_group"
              label={t("Blood Group", "रक्त समूह")}
              type="text"
              placeholder="e.g. O+"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            />

            <label className="flex items-center gap-2 self-end pb-2 text-sm text-slate-800">
              <input
                type="checkbox"
                checked={transportRequired}
                onChange={(e) => setTransportRequired(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />
              {t("Transportation Required", "यातायात आवश्यक")}
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              id="father_name"
              label={t("Father's Name", "बुबाको नाम")}
              type="text"
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
            />
            <Input
              id="father_mobile"
              label={t("Father's Mobile", "बुबाको मोबाइल")}
              type="text"
              value={fatherMobile}
              onChange={(e) => setFatherMobile(e.target.value)}
            />
            <Input
              id="mother_name"
              label={t("Mother's Name", "आमाको नाम")}
              type="text"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
            />
            <Input
              id="mother_mobile"
              label={t("Mother's Mobile", "आमाको मोबाइल")}
              type="text"
              value={motherMobile}
              onChange={(e) => setMotherMobile(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="student_email" className="text-sm font-medium text-slate-800">
                {t("Student Email", "विद्यार्थी इमेल")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="student_email"
                  type="email"
                  placeholder="firstname.dob@schoolname.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    const activeSchool = schools.find((s) => s.id === schoolId)?.school_name || "";
                    const generated = generateStudentEmail({
                      fullName,
                      dob: dobAd || dobBs,
                      schoolName: activeSchool,
                    });
                    if (!generated) {
                      setFormError(
                        t(
                          "Enter Full Name and select a School first to generate email.",
                          "इमेल बनाउन पहिले पूरा नाम र विद्यालय छान्नुहोस्।"
                        )
                      );
                      return;
                    }
                    setFormError("");
                    setEmail(generated);
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="student_password" className="text-sm font-medium text-slate-800">
                {t("Portal Password (optional, min 8 chars)", "पोर्टल पासवर्ड (ऐच्छिक, कम्तीमा ८ अक्षर)")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="student_password"
                  type={showPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="Optional"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="shrink-0 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {showPassword ? t("Hide", "लुकाउनुहोस्") : t("Show", "हेर्नुहोस्")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const generated = generateStrongPassword();
                    setPassword(generated);
                    setShowPassword(true);
                    copyPassword(generated, "create");
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === "create"
                    ? t("Generated & Copied", "बनाइयो र कपी भयो")
                    : t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>
            <div className="grid gap-1.5 sm:col-span-2">
              <label htmlFor="parent_password" className="text-sm font-medium text-slate-800">
                {t("Parent Portal Password (optional, min 8 chars)", "अभिभावक पोर्टल पासवर्ड (ऐच्छिक, कम्तीमा ८ अक्षर)")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="parent_password"
                  type={showParentPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="Optional"
                  value={parentPassword}
                  onChange={(e) => setParentPassword(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowParentPassword((prev) => !prev)}
                  className="shrink-0 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {showParentPassword ? t("Hide", "लुकाउनुहोस्") : t("Show", "हेर्नुहोस्")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const generated = generateStrongPassword();
                    setParentPassword(generated);
                    setShowParentPassword(true);
                    copyPassword(generated, "createParent");
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === "createParent"
                    ? t("Generated & Copied", "बनाइयो र कपी भयो")
                    : t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setShowMoreFields((prev) => !prev)}
              className="text-sm font-semibold text-blue-700 hover:underline"
            >
              {showMoreFields
                ? t("Hide Additional Application Details", "थप विवरण लुकाउनुहोस्")
                : t("+ Add Additional Application Details (Health, Parents, Previous School)", "+ थप आवेदन विवरण थप्नुहोस्")}
            </button>
          </div>

          {showMoreFields && (
            <div className="grid gap-4 rounded border border-slate-200 bg-slate-50 p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="place_of_birth"
                  label={t("Place of Birth", "जन्म स्थान")}
                  type="text"
                  placeholder="Kathmandu"
                  value={placeOfBirth}
                  onChange={(e) => setPlaceOfBirth(e.target.value)}
                />
                <Input
                  id="languages_spoken"
                  label={t("Languages Spoken at Home", "घरमा बोलिने भाषा")}
                  type="text"
                  placeholder="Nepali, English"
                  value={languagesSpoken}
                  onChange={(e) => setLanguagesSpoken(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input
                  id="allergies"
                  label={t("Allergies", "एलर्जी")}
                  type="text"
                  placeholder="None"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                />
                <Input
                  id="chronic_ailment"
                  label={t("Chronic Ailment", "दीर्घ रोग")}
                  type="text"
                  value={chronicAilment}
                  onChange={(e) => setChronicAilment(e.target.value)}
                />
                <Input
                  id="physical_disability"
                  label={t("Physical Disability", "शारीरिक अपाङ्गता")}
                  type="text"
                  value={physicalDisability}
                  onChange={(e) => setPhysicalDisability(e.target.value)}
                />
                <Input
                  id="other_health_issues"
                  label={t("Other Health Issues", "अन्य स्वास्थ्य समस्या")}
                  type="text"
                  value={otherHealthIssues}
                  onChange={(e) => setOtherHealthIssues(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Input
                  id="father_address"
                  label={t("Father's Current Address", "बुबाको ठेगाना")}
                  type="text"
                  value={fatherAddress}
                  onChange={(e) => setFatherAddress(e.target.value)}
                />
                <Input
                  id="father_email"
                  label={t("Father's Email", "बुबाको इमेल")}
                  type="email"
                  value={fatherEmail}
                  onChange={(e) => setFatherEmail(e.target.value)}
                />
                <Input
                  id="father_landline"
                  label={t("Father's Landline", "बुबाको ल्यान्डलाइन")}
                  type="text"
                  value={fatherLandline}
                  onChange={(e) => setFatherLandline(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Input
                  id="mother_address"
                  label={t("Mother's Current Address", "आमाको ठेगाना")}
                  type="text"
                  value={motherAddress}
                  onChange={(e) => setMotherAddress(e.target.value)}
                />
                <Input
                  id="mother_email"
                  label={t("Mother's Email", "आमाको इमेल")}
                  type="email"
                  value={motherEmail}
                  onChange={(e) => setMotherEmail(e.target.value)}
                />
                <Input
                  id="mother_landline"
                  label={t("Mother's Landline", "आमाको ल्यान्डलाइन")}
                  type="text"
                  value={motherLandline}
                  onChange={(e) => setMotherLandline(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Input
                  id="prev_school_name"
                  label={t("Previous School Name", "अघिल्लो विद्यालयको नाम")}
                  type="text"
                  value={prevSchoolName}
                  onChange={(e) => setPrevSchoolName(e.target.value)}
                />
                <Input
                  id="prev_school_address"
                  label={t("Previous School Address", "अघिल्लो विद्यालयको ठेगाना")}
                  type="text"
                  value={prevSchoolAddress}
                  onChange={(e) => setPrevSchoolAddress(e.target.value)}
                />
                <Input
                  id="prev_school_grade"
                  label={t("Previous School Grade", "अघिल्लो कक्षा")}
                  type="text"
                  value={prevSchoolGrade}
                  onChange={(e) => setPrevSchoolGrade(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-800">
                    {t("Other Children / Siblings", "अन्य सन्तान / दाजुभाइ-दिदीबहिनी")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOtherChildren((prev) => [
                        ...prev,
                        { name: "", age: "", gender: "", school_or_college: "" },
                      ])
                    }
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    + {t("Add Sibling", "थप्नुहोस्")}
                  </button>
                </div>
                {otherChildren.map((child, idx) => (
                  <div key={idx} className="grid gap-2 md:grid-cols-[1.2fr_0.6fr_0.8fr_1.4fr_auto]">
                    <input
                      type="text"
                      placeholder={t("Name", "नाम")}
                      value={child.name}
                      onChange={(e) =>
                        setOtherChildren((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c))
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <input
                      type="number"
                      placeholder={t("Age", "उमेर")}
                      value={child.age}
                      onChange={(e) =>
                        setOtherChildren((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, age: e.target.value } : c))
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder={t("Gender", "लिङ्ग")}
                      value={child.gender}
                      onChange={(e) =>
                        setOtherChildren((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, gender: e.target.value } : c))
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder={t("School / College", "विद्यालय / कलेज")}
                      value={child.school_or_college}
                      onChange={(e) =>
                        setOtherChildren((prev) =>
                          prev.map((c, i) =>
                            i === idx ? { ...c, school_or_college: e.target.value } : c
                          )
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setOtherChildren((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <Input
                id="other_information"
                label={t("Other Information", "अन्य जानकारी")}
                type="text"
                placeholder="Interested in robotics"
                value={otherInformation}
                onChange={(e) => setOtherInformation(e.target.value)}
              />
            </div>
          )}

          {formError && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </p>
          )}
          {formSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
              {formSuccess}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={!schoolId}>
              {t("Save Student", "विद्यार्थी सुरक्षित गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      {editingStudent && (
        <form onSubmit={onUpdateStudent} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Edit Student:", "विद्यार्थी सम्पादन:")} {editingStudent.full_name}
            </h2>
            <button
              type="button"
              onClick={() => setEditingStudent(null)}
              className="text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              {t("Cancel", "रद्द गर्नुहोस्")}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="grid gap-1.5">
              <label htmlFor="edit_student_class" className="text-sm font-medium text-slate-800">
                {t("Class", "कक्षा")}
              </label>
              <select
                id="edit_student_class"
                value={editClassId}
                onChange={(e) => setEditClassId(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("None", "कुनै पनि होइन")}</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {c.section ? ` - ${c.section}` : ""}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="edit_student_roll_no"
              label={t("Roll No.", "रोल नं.")}
              type="number"
              min={1}
              placeholder="e.g. 1"
              value={editRollNo}
              onChange={(e) => setEditRollNo(e.target.value)}
            />

            <div className="grid gap-1.5">
              <label htmlFor="edit_student_grade" className="text-sm font-medium text-slate-800">
                {t("Grade", "कक्षा")}
              </label>
              <select
                id="edit_student_grade"
                value={editGrade}
                onChange={(e) => setEditGrade(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="">{t("Select grade", "कक्षा छान्नुहोस्")}</option>
                {Array.from(new Set(classes.map((c) => c.name))).map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5 md:col-span-2">
              <label htmlFor="edit_student_email" className="text-sm font-medium text-slate-800">
                {t("Student Email", "विद्यार्थी इमेल")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="edit_student_email"
                  type="email"
                  placeholder="firstname.dob@schoolname.com"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!editingStudent) return;
                    const activeSchool = schools.find((s) => s.id === schoolId)?.school_name || "";
                    const generated = generateStudentEmail({
                      fullName: editingStudent.full_name,
                      dob: editingStudent.dob_ad || editingStudent.dob_bs || "",
                      schoolName: activeSchool,
                    });
                    if (!generated) {
                      setEditError(
                        t(
                          "School name is required to generate email.",
                          "इमेल बनाउन विद्यालय आवश्यक छ।"
                        )
                      );
                      return;
                    }
                    setEditError("");
                    setEditEmail(generated);
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>

            <div className="grid gap-1.5 md:col-span-2">
              <label htmlFor="edit_student_password" className="text-sm font-medium text-slate-800">
                {t("New Password (optional)", "नयाँ पासवर्ड (ऐच्छिक)")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="edit_student_password"
                  type={showEditPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="Min 8 chars"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowEditPassword((prev) => !prev)}
                  className="shrink-0 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {showEditPassword ? t("Hide", "लुकाउनुहोस्") : t("Show", "हेर्नुहोस्")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const generated = generateStrongPassword();
                    setEditPassword(generated);
                    setShowEditPassword(true);
                    copyPassword(generated, "edit");
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === "edit"
                    ? t("Generated & Copied", "बनाइयो र कपी भयो")
                    : t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>

            <div className="grid gap-1.5 md:col-span-2">
              <label htmlFor="edit_parent_password" className="text-sm font-medium text-slate-800">
                {t("New Parent Password (optional)", "नयाँ अभिभावक पासवर्ड (ऐच्छिक)")}
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="edit_parent_password"
                  type={showEditParentPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="Min 8 chars"
                  value={editParentPassword}
                  onChange={(e) => setEditParentPassword(e.target.value)}
                  className="min-w-[160px] flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowEditParentPassword((prev) => !prev)}
                  className="shrink-0 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {showEditParentPassword ? t("Hide", "लुकाउनुहोस्") : t("Show", "हेर्नुहोस्")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const generated = generateStrongPassword();
                    setEditParentPassword(generated);
                    setShowEditParentPassword(true);
                    copyPassword(generated, "editParent");
                  }}
                  className="shrink-0 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {copiedKey === "editParent"
                    ? t("Generated & Copied", "बनाइयो र कपी भयो")
                    : t("Generate", "बनाउनुहोस्")}
                </button>
              </div>
            </div>
          </div>

          {editError && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {editError}
            </p>
          )}
          {editSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
              {editSuccess}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit">
              {t("Update Student", "विद्यार्थी अपडेट गर्नुहोस्")}
            </Button>
          </div>
        </form>
      )}

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">
            {t("Student Directory & IEMIS Compliance", "विद्यार्थी र IEMIS विवरण")}
          </h2>
          <span className="text-xs text-slate-500">IEMIS Batch 2083</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("IEMIS Code")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Name", "नाम")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Email", "इमेल")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Section", "सेक्सन")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Scholarship", "छात्रवृत्ति")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Attendance", "उपस्थिति")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Actions", "कार्य")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => {
                const rawStudent = list.find((s) => s.id === row.id);
                return (
                  <tr key={row.id}>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.iemis}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                    <td className="px-5 py-3 text-slate-600">{row.email}</td>
                    <td className="px-5 py-3 text-slate-600">{row.group}</td>
                    <td className="px-5 py-3 text-slate-600">{row.scholarship}</td>
                    <td className="px-5 py-3 text-slate-900">{row.attendance}</td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                          row.status === "Synced"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {t(row.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      {rawStudent && (
                        <button
                          type="button"
                          onClick={() => startEditStudent(rawStudent)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {t("Edit", "सम्पादन")}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
