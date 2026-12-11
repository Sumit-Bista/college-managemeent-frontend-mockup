# Backend Requests — Exams & Results Module

This document lists every backend endpoint or schema enhancement needed by the **Exams & Results** admin module that is currently missing from the `/api/v1` contract. The frontend currently runs isolated fallbacks in `lib/examsApi.ts` so nothing is blocked.

All endpoints below assume:
- Auth: `Authorization: Bearer <admin_token>` (`school_admin` scoped to `admin_for`, or `super_admin` where noted)
- Standard success envelope: `{ "code": 200 | 201, "status": true, "success": true, "message"?: "...", "data": ... }`
- Standard error envelope: `{ "code": 4xx, "status": false, "success": false, "errorCode": "...", "message": "..." }`

---

## 1. Update Subject Mark (`PATCH /api/v1/subject-marks/:id`)
**Priority:** `blocking UX`
**Current Fallback:** Already-saved rows are locked in the Marks Entry grid; `409 SUBJECT_MARK_EXISTS` is caught and flagged with a message telling the admin that updating saved marks requires this endpoint.

### Request
- **Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`
- **Body:**
```json
{
  "obtained_marks": 88.5,
  "is_absent": false
}
```
### Validations
- If `is_absent === true`, `obtained_marks` may be `null`.
- Otherwise `obtained_marks` must be numeric, `>= 0`, and `<= exam.full_marks`.
- Verify `subject_mark.school_id === admin.admin_for`.

### Response (`200 OK`)
```json
{
  "code": 200,
  "status": true,
  "success": true,
  "message": "Subject mark updated successfully",
  "data": {
    "id": "uuid",
    "school_id": "uuid",
    "exam_id": "exam-uuid",
    "subject_id": "subject-uuid",
    "student_id": "student-uuid",
    "obtained_marks": "88.50",
    "is_absent": false,
    "created_at": "2026-12-07T10:35:00.000Z",
    "updated_at": "2026-12-08T07:10:00.000Z"
  }
}
```
### Error Codes
- `400 VALIDATION_ERROR`
- `400 MARKS_EXCEED_FULL_MARKS`
- `403 FORBIDDEN`
- `404 SUBJECT_MARK_NOT_FOUND`

---

## 2. Bulk Upsert Subject Marks (`POST /api/v1/subject-marks/bulk`)
**Priority:** `blocking UX`
**Current Fallback:** `marksApi.bulkUpsert` sends individual `POST /api/subject-marks` calls with concurrency limit `5` and tracks per-row status client-side.

### Request
```json
{
  "exam_id": "exam-uuid",
  "subject_id": "subject-uuid",
  "marks": [
    { "student_id": "student-uuid-1", "obtained_marks": 85.5, "is_absent": false },
    { "student_id": "student-uuid-2", "obtained_marks": null, "is_absent": true }
  ]
}
```
### Validations
- `exam_id` and `subject_id` belong to `admin.admin_for`.
- `marks` is a non-empty array (recommend max 200 rows per request).
- Each row validates `student_id` belongs to the same school, and if not absent, `0 <= obtained_marks <= exam.full_marks`.
- Upserts on `(exam_id, subject_id, student_id)` so existing marks are updated cleanly instead of throwing `409`.

### Response (`200 OK`)
```json
{
  "code": 200,
  "status": true,
  "success": true,
  "message": "Bulk marks processed",
  "data": {
    "results": [
      { "student_id": "student-uuid-1", "status": "created", "id": "mark-uuid-1" },
      { "student_id": "student-uuid-2", "status": "updated", "id": "mark-uuid-2" },
      { "student_id": "student-uuid-3", "status": "failed", "error_code": "MARKS_EXCEED_FULL_MARKS", "message": "Marks exceed full marks" }
    ]
  }
}
```
### Error Codes
- `400 VALIDATION_ERROR` / `400 SCHOOL_MISMATCH`
- `403 FORBIDDEN`
- `404 EXAM_NOT_FOUND` / `404 SUBJECT_NOT_FOUND`

---

## 3. Absent / Not-Entered Support on Subject Marks
**Priority:** `blocking UX`
**Current Fallback:** The UI provides an Absent toggle that explains locally that the backend currently requires numeric `obtained_marks`.

### Schema & Contract Change (`subject_marks` table + `POST /api/v1/subject-marks`)
- Add `is_absent: boolean` (default `false`) to `subject_marks`.
- Make `obtained_marks` nullable when `is_absent === true`.
- Reject `is_absent === false` with `obtained_marks === null` (`400 VALIDATION_ERROR`).

---

## 4. List Students by Class Sorted by Roll Number (`GET /api/v1/students?class_id=<uuid>`)
**Priority:** `blocking UX`
**Current Fallback:** `studentsApi.listByClass` calls `GET /api/students?school_id=...&class_id=...`, filters client-side by `class_id`, and generates 1-based roll labels when `roll_no` is absent.

### Request
- `GET /api/v1/students?class_id=<uuid>` (also accept alias `grade_id=<uuid>`)

### Response (`200 OK`)
```json
{
  "code": 200,
  "status": true,
  "success": true,
  "data": [
    {
      "id": "student-uuid",
      "school_id": "school-uuid",
      "class_id": "class-uuid",
      "roll_no": "01",
      "full_name": "Aarav Sharma",
      "grade": "Grade 10"
    }
  ]
}
```
### Notes
- Add `roll_no` column (or per-class roll number) to `students` and sort `ORDER BY roll_no ASC NULLS LAST, full_name ASC`.

---

## 5. Exam Results Summary (`GET /api/v1/exams/:id/results?grade_id=<uuid>`)
**Priority:** `nice-to-have` (currently computed client-side)
**Current Fallback:** `resultsApi.getExamResults` fetches subjects + students + marks and calculates totals, percentages, pass/fail, incomplete flags, and dense ranks in the browser.

### Request
- `GET /api/v1/exams/:id/results?grade_id=<class_uuid>` (or `class_id=<class_uuid>`)

### Response (`200 OK`)
```json
{
  "code": 200,
  "status": true,
  "success": true,
  "data": {
    "exam": { "id": "exam-uuid", "term": "First Term", "full_marks": 100, "pass_marks": 40 },
    "subjects": [
      { "id": "subject-uuid", "subject_name": "Mathematics" }
    ],
    "rows": [
      {
        "student_id": "student-uuid",
        "roll_no": "01",
        "full_name": "Aarav Sharma",
        "marks": {
          "subject-uuid": { "obtained_marks": 85.5, "is_absent": false }
        },
        "total": 85.5,
        "full_total": 100,
        "percentage": 85.5,
        "passed": true,
        "incomplete": false,
        "rank": 1
      }
    ]
  }
}
```
### Error Codes
- `403 FORBIDDEN`
- `404 EXAM_NOT_FOUND` / `404 CLASS_NOT_FOUND`

---

## 6. Edit & Delete Subjects (`PATCH` & `DELETE /api/v1/subjects/:id`)
**Priority:** `nice-to-have`
**Current Fallback:** Edit/Delete buttons surface a clear message that the backend endpoint is awaiting implementation (`subjectsApi.update`, `subjectsApi.remove`).

### `PATCH /api/v1/subjects/:id`
- **Body:** `{ "subject_name"?: "Applied Math", "teachers_id"?: "teacher-uuid" | null, "grade_id"?: "class-uuid" }`
- **Response (`200 OK`):** `{ "code": 200, "status": true, "success": true, "message": "Subject updated successfully", "data": { ...subject } }`
- **Errors:** `400 VALIDATION_ERROR`, `400 SCHOOL_CLASS_MISMATCH`, `400 SCHOOL_TEACHER_MISMATCH`, `403 FORBIDDEN`, `404 SUBJECT_NOT_FOUND`

### `DELETE /api/v1/subjects/:id`
- **Response (`200 OK`):** `{ "code": 200, "status": true, "success": true, "message": "Subject deleted successfully" }`
- **Errors:** `403 FORBIDDEN`, `404 SUBJECT_NOT_FOUND`, `409 SUBJECT_HAS_MARKS` (if marks already exist)

---

## 7. Edit & Delete Exams (`PATCH` & `DELETE /api/v1/exams/:id`)
**Priority:** `nice-to-have`
**Current Fallback:** Edit button surfaces a clear message that `PATCH /api/v1/exams/:id` is awaiting implementation (`examsApi.update`, `examsApi.remove`).

### `PATCH /api/v1/exams/:id`
- **Body:** any subset of `{ type, term, routine_url, start_date, end_date, full_marks, pass_marks }`
- **Validations:** same as `POST /api/v1/exams` (`end_date >= start_date`, `0 <= pass_marks <= full_marks`).
- **Response (`200 OK`):** `{ "code": 200, "status": true, "success": true, "message": "Exam updated successfully", "data": { ...exam } }`
- **Errors:** `400 VALIDATION_ERROR`, `403 FORBIDDEN`, `404 EXAM_NOT_FOUND`

### `DELETE /api/v1/exams/:id`
- **Response (`200 OK`):** `{ "code": 200, "status": true, "success": true, "message": "Exam deleted successfully" }`
- **Errors:** `403 FORBIDDEN`, `404 EXAM_NOT_FOUND`, `409 EXAM_HAS_MARKS`

---

## 8. Computed `total_students` on Classes (`GET /api/v1/classes`)
**Priority:** `nice-to-have`
**Observation:** The Grade Setup table displays `total_students`, which shows `0` for classes when students are not dynamically counted or when `classes.total_students` is out of sync.
**Requested Behavior:** Compute `COUNT(students.id)` per `class_id` (or guarantee atomic increment/decrement on student create/update/delete) in `GET /api/v1/classes`.

---

## 9. Optional Per-Subject Full & Pass Marks (Exam–Subject Config)
**Priority:** `nice-to-have`
**Observation:** Currently `full_marks` and `pass_marks` live on `exams`, so every subject in an exam shares the exact same full/pass marks (e.g. Theory 75 + Practical 25 or 50-mark subjects cannot differ from 100-mark subjects).
**Requested Behavior:** Allow an optional `exam_subjects` override (`{ exam_id, subject_id, full_marks, pass_marks }`) and fall back to `exam.full_marks` / `exam.pass_marks` when no override exists.
