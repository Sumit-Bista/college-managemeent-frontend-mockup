let seq = 1;

export function nextId(prefix: string): string {
  seq += 1;
  return `${prefix}-${seq}`;
}

export type SchoolItem = {
  id: string;
  school_name: string;
  school_name_nepali?: string | null;
  status?: string;
};

export type ClassItem = {
  id: string;
  school_id: string;
  name: string;
  display_name?: string;
  section?: string | null;
  capacity?: number | null;
  total_students?: number;
  class_teacher_id?: string | null;
  class_teacher_name?: string | null;
};

export type TeacherItem = {
  id: string;
  school_id: string;
  firstname: string;
  lastname: string;
  qualification?: string | null;
  email: string;
  contact_phone?: string | null;
  alternate_contact?: string | null;
  salary?: number | string | null;
  classes?: string[] | null;
  subjects?: string[] | null;
  status: string;
};

export type StudentItem = {
  id: string;
  school_id: string;
  class_id?: string | null;
  full_name: string;
  email?: string | null;
  roll_no?: number | null;
  dob_ad?: string | null;
  dob_bs?: string | null;
  grade?: string | null;
  enrollment_type?: string | null;
  father_name?: string | null;
  father_mobile?: string | null;
  scholarship?: string;
  attendance?: string;
  iemis?: string;
  status?: string;
};

export type NoticeType = "all" | "teachers" | "parents" | "students";
export type NoticeStatus = "enabled" | "disabled";

export type NoticeItem = {
  id: string;
  school_id: string;
  title: string;
  description?: string | null;
  type: NoticeType;
  status: NoticeStatus;
  image_url: string;
  created_at: string;
  updated_at: string;
};

export type LeaveItem = {
  id: string;
  teacher_id: string;
  subject: string;
  title: string;
  desc: string;
  leave_start_date: string;
  leave_end_date: string;
  status: "pending" | "approved" | "rejected";
};

export type ExamType =
  | "unit_test"
  | "first_term"
  | "mid_term"
  | "final"
  | "pre_board"
  | string;

export type ExamItem = {
  id: string;
  school_id: string;
  type: ExamType;
  term: string;
  routine_url?: string | null;
  start_date: string;
  end_date: string;
  full_marks: number;
  pass_marks: number;
};

export type SubjectItem = {
  id: string;
  school_id: string;
  grade_id?: string | null;
  subject_name: string;
  teachers_id?: string | null;
};

export type SubjectMarkItem = {
  id: string;
  school_id: string;
  exam_id: string;
  subject_id: string;
  student_id: string;
  obtained_marks: number | null;
  is_absent: boolean;
};

export type BulkMarkEntryInput = {
  student_id: string;
  obtained_marks: number | null;
  is_absent: boolean;
};

export type ResultSubjectCell = {
  subject_id: string;
  subject_name: string;
  obtained_marks: number | null;
  is_absent: boolean;
  status: string;
};

export type ExamResultEntry = {
  student: {
    id: string;
    full_name: string;
    roll_no: number | null;
    class_id: string | null;
  };
  subjects: ResultSubjectCell[];
  total_obtained: number;
  total_possible: number;
  percentage: number;
  status: string;
  rank: number | null;
};

export type ExamResultsResponse = {
  exam: ExamItem;
  subjects: SubjectItem[];
  results: ExamResultEntry[];
};

export const schools: SchoolItem[] = [
  {
    id: "sch-1",
    school_name: "Sagarmatha Vidya Sadan",
    school_name_nepali: "सगरमाथा विद्या सदन",
    status: "active",
  },
];

export const classes: ClassItem[] = [
  {
    id: "cls-10a",
    school_id: "sch-1",
    name: "Grade 10",
    display_name: "Grade 10 - A",
    section: "A",
    capacity: 40,
    total_students: 36,
    class_teacher_id: "tch-1",
    class_teacher_name: "Sita Adhikari",
  },
  {
    id: "cls-11a",
    school_id: "sch-1",
    name: "Grade 11",
    display_name: "Grade 11 - A",
    section: "A",
    capacity: 45,
    total_students: 42,
    class_teacher_id: "tch-2",
    class_teacher_name: "Ramesh Karki",
  },
  {
    id: "cls-12b",
    school_id: "sch-1",
    name: "Grade 12",
    display_name: "Grade 12 - B",
    section: "B",
    capacity: 40,
    total_students: 38,
    class_teacher_id: "tch-3",
    class_teacher_name: "Binita Gurung",
  },
];

export const teachers: TeacherItem[] = [
  {
    id: "tch-1",
    school_id: "sch-1",
    firstname: "Sita",
    lastname: "Adhikari",
    qualification: "M.Sc. Mathematics",
    email: "sita.adhikari@sagarmathavidya.edu.np",
    contact_phone: "9841201100",
    salary: 48000,
    classes: ["Grade 10 - A", "Grade 11 - A"],
    subjects: ["Mathematics", "Optional Math"],
    status: "active",
  },
  {
    id: "tch-2",
    school_id: "sch-1",
    firstname: "Ramesh",
    lastname: "Karki",
    qualification: "M.Sc. Physics",
    email: "ramesh.karki@sagarmathavidya.edu.np",
    contact_phone: "9841202200",
    salary: 50000,
    classes: ["Grade 11 - A"],
    subjects: ["Physics"],
    status: "active",
  },
  {
    id: "tch-3",
    school_id: "sch-1",
    firstname: "Binita",
    lastname: "Gurung",
    qualification: "M.A. English",
    email: "binita.gurung@sagarmathavidya.edu.np",
    contact_phone: "9851103300",
    salary: 46000,
    classes: ["Grade 10 - A", "Grade 12 - B"],
    subjects: ["English"],
    status: "active",
  },
  {
    id: "tch-4",
    school_id: "sch-1",
    firstname: "Dipendra",
    lastname: "Shrestha",
    qualification: "M.Sc. Chemistry",
    email: "dipendra.shrestha@sagarmathavidya.edu.np",
    contact_phone: "9849204400",
    salary: 47000,
    classes: ["Grade 11 - A", "Grade 12 - B"],
    subjects: ["Chemistry", "Science"],
    status: "inactive",
  },
];

export const students: StudentItem[] = [
  {
    id: "stu-1",
    school_id: "sch-1",
    class_id: "cls-10a",
    iemis: "27010401101",
    full_name: "Aarav Sharma",
    email: "aarav.20670115@sagarmathavidya.com",
    roll_no: 1,
    dob_ad: "2010-04-28",
    dob_bs: "2067-01-15",
    grade: "Grade 10",
    enrollment_type: "day_scholar",
    father_name: "R. Sharma",
    father_mobile: "9841110022",
    scholarship: "None",
    attendance: "95%",
    status: "Synced",
  },
  {
    id: "stu-2",
    school_id: "sch-1",
    class_id: "cls-10a",
    iemis: "27010401102",
    full_name: "Nora Chen",
    email: "nora.20670422@sagarmathavidya.com",
    roll_no: 2,
    dob_ad: "2010-08-06",
    dob_bs: "2067-04-22",
    grade: "Grade 10",
    enrollment_type: "day_scholar",
    father_name: "L. Chen",
    father_mobile: "9851440055",
    scholarship: "Dalit/Janajati",
    attendance: "98%",
    status: "Synced",
  },
  {
    id: "stu-3",
    school_id: "sch-1",
    class_id: "cls-10a",
    iemis: "27010401103",
    full_name: "Liam Brooks",
    email: "liam.20670709@sagarmathavidya.com",
    roll_no: 3,
    dob_ad: "2010-10-25",
    dob_bs: "2067-07-09",
    grade: "Grade 10",
    enrollment_type: "day_scholar",
    father_name: "D. Brooks",
    father_mobile: "9841330044",
    scholarship: "None",
    attendance: "87%",
    status: "Synced",
  },
  {
    id: "stu-4",
    school_id: "sch-1",
    class_id: "cls-11a",
    iemis: "27010401104",
    full_name: "Maya Patel",
    email: "maya.20660318@sagarmathavidya.com",
    roll_no: 1,
    dob_ad: "2009-07-02",
    dob_bs: "2066-03-18",
    grade: "Grade 11",
    enrollment_type: "day_scholar",
    father_name: "K. Patel",
    father_mobile: "9841220033",
    scholarship: "Merit 25%",
    attendance: "91%",
    status: "Synced",
  },
  {
    id: "stu-5",
    school_id: "sch-1",
    class_id: "cls-11a",
    iemis: "27010401105",
    full_name: "Rohan Verma",
    email: "rohan.20660811@sagarmathavidya.com",
    roll_no: 2,
    dob_ad: "2009-11-26",
    dob_bs: "2066-08-11",
    grade: "Grade 11",
    enrollment_type: "residential",
    father_name: "S. Verma",
    father_mobile: "9841550066",
    scholarship: "None",
    attendance: "79%",
    status: "Pending IEMIS",
  },
  {
    id: "stu-6",
    school_id: "sch-1",
    class_id: "cls-12b",
    iemis: "27010401106",
    full_name: "Pratiksha Thapa",
    email: "pratiksha.20650504@sagarmathavidya.com",
    roll_no: 1,
    dob_ad: "2008-08-20",
    dob_bs: "2065-05-04",
    grade: "Grade 12",
    enrollment_type: "day_scholar",
    father_name: "B. Thapa",
    father_mobile: "9841660077",
    scholarship: "Merit 25%",
    attendance: "96%",
    status: "Synced",
  },
];

export const notices: NoticeItem[] = [
  {
    id: "ntc-1",
    school_id: "sch-1",
    title: "Merit & Need-Based Scholarship 2083",
    description: "Application forms are open at the Jawalakhel office until Poush 15.",
    type: "all",
    status: "enabled",
    image_url: "/images/westwing/notice-scholarship.jpg",
    created_at: "2026-12-01T08:00:00.000Z",
    updated_at: "2026-12-01T08:00:00.000Z",
  },
  {
    id: "ntc-2",
    school_id: "sch-1",
    title: "Parents' Day & Academic Exhibition",
    description: "Cultural showcase and terminal progress briefing at Prithvi Hall.",
    type: "parents",
    status: "enabled",
    image_url: "/images/westwing/parents-day-dance.jpg",
    created_at: "2026-11-28T08:00:00.000Z",
    updated_at: "2026-11-28T08:00:00.000Z",
  },
  {
    id: "ntc-3",
    school_id: "sch-1",
    title: "Faculty Exam Invigilation Roster",
    description: "Duty chart for Second Terminal Examinations across Blocks A and B.",
    type: "teachers",
    status: "disabled",
    image_url: "/images/westwing/leadership-stage.jpg",
    created_at: "2026-11-22T08:00:00.000Z",
    updated_at: "2026-11-22T08:00:00.000Z",
  },
];

export const leaves: LeaveItem[] = [
  {
    id: "lv-1",
    teacher_id: "tch-1",
    subject: "Sick Leave",
    title: "Fever and Rest",
    desc: "Requesting two days leave for medical rest.",
    leave_start_date: "2026-12-04",
    leave_end_date: "2026-12-05",
    status: "pending",
  },
  {
    id: "lv-2",
    teacher_id: "tch-2",
    subject: "Personal Leave",
    title: "Family Function",
    desc: "Attending sister's wedding in Pokhara.",
    leave_start_date: "2026-11-20",
    leave_end_date: "2026-11-22",
    status: "approved",
  },
  {
    id: "lv-3",
    teacher_id: "tch-3",
    subject: "Conference Leave",
    title: "ELT Workshop",
    desc: "Invited to Lalitpur teachers seminar.",
    leave_start_date: "2026-11-10",
    leave_end_date: "2026-11-10",
    status: "rejected",
  },
];

export const exams: ExamItem[] = [
  {
    id: "exm-1",
    school_id: "sch-1",
    type: "first_term",
    term: "First Term 2083",
    start_date: "2026-08-10",
    end_date: "2026-08-20",
    full_marks: 100,
    pass_marks: 40,
  },
  {
    id: "exm-2",
    school_id: "sch-1",
    type: "mid_term",
    term: "Second Terminal 2083",
    start_date: "2026-12-01",
    end_date: "2026-12-14",
    full_marks: 100,
    pass_marks: 40,
  },
];

export const subjects: SubjectItem[] = [
  { id: "sub-1", school_id: "sch-1", grade_id: "cls-10a", subject_name: "English", teachers_id: "tch-3" },
  { id: "sub-2", school_id: "sch-1", grade_id: "cls-10a", subject_name: "Mathematics", teachers_id: "tch-1" },
  { id: "sub-3", school_id: "sch-1", grade_id: "cls-10a", subject_name: "Science", teachers_id: "tch-4" },
  { id: "sub-4", school_id: "sch-1", grade_id: "cls-11a", subject_name: "Physics", teachers_id: "tch-2" },
  { id: "sub-5", school_id: "sch-1", grade_id: "cls-11a", subject_name: "Chemistry", teachers_id: "tch-4" },
  { id: "sub-6", school_id: "sch-1", grade_id: "cls-11a", subject_name: "Mathematics", teachers_id: "tch-1" },
  { id: "sub-7", school_id: "sch-1", grade_id: "cls-12b", subject_name: "English", teachers_id: "tch-3" },
  { id: "sub-8", school_id: "sch-1", grade_id: "cls-12b", subject_name: "Chemistry", teachers_id: "tch-4" },
];

export const marks: SubjectMarkItem[] = [
  { id: "mrk-1", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-1", student_id: "stu-1", obtained_marks: 86, is_absent: false },
  { id: "mrk-2", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-2", student_id: "stu-1", obtained_marks: 92, is_absent: false },
  { id: "mrk-3", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-3", student_id: "stu-1", obtained_marks: 88, is_absent: false },
  { id: "mrk-4", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-1", student_id: "stu-2", obtained_marks: 91, is_absent: false },
  { id: "mrk-5", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-2", student_id: "stu-2", obtained_marks: 94, is_absent: false },
  { id: "mrk-6", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-3", student_id: "stu-2", obtained_marks: 89, is_absent: false },
  { id: "mrk-7", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-1", student_id: "stu-3", obtained_marks: 64, is_absent: false },
  { id: "mrk-8", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-2", student_id: "stu-3", obtained_marks: 34, is_absent: false },
  { id: "mrk-9", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-3", student_id: "stu-3", obtained_marks: 58, is_absent: false },
  { id: "mrk-10", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-4", student_id: "stu-4", obtained_marks: 84, is_absent: false },
  { id: "mrk-11", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-5", student_id: "stu-4", obtained_marks: 79, is_absent: false },
  { id: "mrk-12", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-6", student_id: "stu-4", obtained_marks: 88, is_absent: false },
  { id: "mrk-13", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-4", student_id: "stu-5", obtained_marks: 72, is_absent: false },
  { id: "mrk-14", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-5", student_id: "stu-5", obtained_marks: null, is_absent: true },
  { id: "mrk-15", school_id: "sch-1", exam_id: "exm-1", subject_id: "sub-6", student_id: "stu-5", obtained_marks: 68, is_absent: false },
  { id: "mrk-16", school_id: "sch-1", exam_id: "exm-2", subject_id: "sub-1", student_id: "stu-1", obtained_marks: 84, is_absent: false },
  { id: "mrk-17", school_id: "sch-1", exam_id: "exm-2", subject_id: "sub-1", student_id: "stu-2", obtained_marks: 90, is_absent: false },
];

export function buildResults(
  exam: ExamItem,
  classSubjects: SubjectItem[],
  classStudents: StudentItem[],
  allMarks: SubjectMarkItem[]
): ExamResultsResponse {
  const byKey = new Map(
    allMarks
      .filter((m) => m.exam_id === exam.id)
      .map((m) => [`${m.student_id}:${m.subject_id}`, m])
  );

  const results: ExamResultEntry[] = classStudents
    .slice()
    .sort((a, b) => (a.roll_no ?? 9999) - (b.roll_no ?? 9999) || a.full_name.localeCompare(b.full_name))
    .map((student) => {
      const cells: ResultSubjectCell[] = [];
      for (const subj of classSubjects) {
        const mark = byKey.get(`${student.id}:${subj.id}`);
        if (!mark) continue;
        const absent = mark.is_absent || mark.obtained_marks === null;
        const passed = !absent && (mark.obtained_marks ?? 0) >= exam.pass_marks;
        cells.push({
          subject_id: subj.id,
          subject_name: subj.subject_name,
          obtained_marks: mark.obtained_marks,
          is_absent: mark.is_absent,
          status: passed ? "pass" : "fail",
        });
      }

      const totalObtained = cells.reduce(
        (sum, c) => sum + (c.is_absent || c.obtained_marks === null ? 0 : c.obtained_marks),
        0
      );
      const totalPossible = classSubjects.length * exam.full_marks;
      const percentage = totalPossible > 0 ? (totalObtained / totalPossible) * 100 : 0;
      const complete = classSubjects.length > 0 && cells.length === classSubjects.length;
      const status = !complete
        ? "incomplete"
        : cells.every((c) => c.status === "pass")
          ? "pass"
          : "fail";

      return {
        student: {
          id: student.id,
          full_name: student.full_name,
          roll_no: student.roll_no ?? null,
          class_id: student.class_id ?? null,
        },
        subjects: cells,
        total_obtained: totalObtained,
        total_possible: totalPossible,
        percentage,
        status,
        rank: null,
      };
    });

  const passed = results
    .filter((r) => r.status === "pass")
    .sort((a, b) => b.total_obtained - a.total_obtained);

  let rank = 0;
  let lastScore: number | null = null;
  for (const row of passed) {
    if (lastScore === null || row.total_obtained < lastScore) {
      rank += 1;
      lastScore = row.total_obtained;
    }
    row.rank = rank;
  }

  return { exam, subjects: classSubjects, results };
}
