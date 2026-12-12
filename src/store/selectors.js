// Pure read-only helpers that derive view data from the store state + static seed data.
import { DEMO_TODAY } from '../config/demo';
import { daysUntil } from '../utils/dates';
import { ATTENDANCE_BASE, STUDENTS, getStudent, getStudentsInClass, TEACHER_CLASSES } from '../data';

// ── Assignment status ───────────────────────────────────────────
export const STATUS = {
  OVERDUE: 'overdue',
  DUE_SOON: 'due-soon',
  TODO: 'todo',
  SUBMITTED: 'submitted',
  GRADED: 'graded',
};

const STATUS_RANK = { overdue: 0, 'due-soon': 1, todo: 2, submitted: 3, graded: 4 };
export const DUE_SOON_DAYS = 3;

export function getAssignmentStatus(assignment, submission) {
  if (submission?.status === 'graded') return STATUS.GRADED;
  if (submission) return STATUS.SUBMITTED;
  const days = daysUntil(assignment.dueDate);
  if (days < 0) return STATUS.OVERDUE;
  if (days <= DUE_SOON_DAYS) return STATUS.DUE_SOON;
  return STATUS.TODO;
}

export const isActionable = (status) => [STATUS.OVERDUE, STATUS.DUE_SOON, STATUS.TODO].includes(status);

export const findAssignment = (state, id) => state.assignments.find((a) => a.id === id) ?? null;

export const findSubmission = (state, assignmentId, studentId) =>
  state.submissions.find((s) => s.assignmentId === assignmentId && s.studentId === studentId) ?? null;

function compareRows(a, b) {
  const rank = STATUS_RANK[a.status] - STATUS_RANK[b.status];
  if (rank) return rank;
  return a.status === STATUS.GRADED
    ? b.assignment.dueDate.localeCompare(a.assignment.dueDate)
    : a.assignment.dueDate.localeCompare(b.assignment.dueDate);
}

/** One row per assignment for a student's class, with their submission + derived status. */
export function selectStudentAssignmentRows(state, student) {
  return state.assignments
    .filter((a) => a.classId === student.classId)
    .map((assignment) => {
      const submission = findSubmission(state, assignment.id, student.id);
      return { assignment, submission, status: getAssignmentStatus(assignment, submission) };
    })
    .sort(compareRows);
}

export function selectRecentGrades(state, studentId, limit = 4) {
  return state.submissions
    .filter((s) => s.studentId === studentId && s.status === 'graded')
    .sort((a, b) => b.gradedAt.localeCompare(a.gradedAt))
    .slice(0, limit)
    .map((submission) => ({ submission, assignment: findAssignment(state, submission.assignmentId) }));
}

// ── Attendance ──────────────────────────────────────────────────
export function getAttendanceMap(state, studentId) {
  const map = { ...(ATTENDANCE_BASE[studentId] ?? {}) };
  Object.entries(state.attendanceOverrides).forEach(([date, records]) => {
    if (records[studentId]) map[date] = records[studentId];
  });
  return map;
}

export function selectAttendanceSummary(state, studentId) {
  const map = getAttendanceMap(state, studentId);
  const dates = Object.keys(map).sort();
  const counts = { present: 0, late: 0, absent: 0 };
  const months = {};
  dates.forEach((date) => {
    counts[map[date]] += 1;
    const key = date.slice(0, 7);
    months[key] ??= { month: key, present: 0, late: 0, absent: 0, total: 0 };
    months[key][map[date]] += 1;
    months[key].total += 1;
  });
  const rateOf = (c, total) => (total ? Math.round(((c.present + c.late) / total) * 100) : 100);
  return {
    ...counts,
    total: dates.length,
    rate: rateOf(counts, dates.length),
    recent: dates.slice(-5).map((date) => ({ date, status: map[date] })),
    today: map[DEMO_TODAY] ?? 'unmarked',
    months: Object.values(months).map((m) => ({ ...m, rate: rateOf(m, m.total) })),
  };
}

export const selectTodayStatus = (state, studentId) => state.attendanceOverrides[DEMO_TODAY]?.[studentId] ?? 'unmarked';

export function selectAttendanceTaken(state, classId, date) {
  const records = state.attendanceOverrides[date] ?? {};
  return getStudentsInClass(classId).every((s) => records[s.id]);
}

// ── Teacher ─────────────────────────────────────────────────────
export function selectTeacherSubmissionRows(state, teacherId) {
  return state.submissions
    .map((submission) => ({
      submission,
      assignment: findAssignment(state, submission.assignmentId),
      student: getStudent(submission.studentId),
    }))
    .filter((r) => r.assignment?.teacherId === teacherId)
    .sort((a, b) => {
      const pa = a.submission.status === 'submitted' ? 0 : 1;
      const pb = b.submission.status === 'submitted' ? 0 : 1;
      if (pa !== pb) return pa - pb;
      return pa === 0
        ? a.submission.submittedAt.localeCompare(b.submission.submittedAt)
        : b.submission.gradedAt.localeCompare(a.submission.gradedAt);
    });
}

export const selectPendingSubmissions = (state, teacherId) =>
  selectTeacherSubmissionRows(state, teacherId).filter((r) => r.submission.status === 'submitted');

export const teacherClassIds = () => [...new Set(TEACHER_CLASSES.map((c) => c.classId))];

export const teacherStudents = () => STUDENTS.filter((s) => teacherClassIds().includes(s.classId));

// ── Parent ──────────────────────────────────────────────────────
/** Plain-language flags shown at the top of a child's dashboard. */
export function selectChildAlerts(state, child) {
  const alerts = [];
  const attendance = selectAttendanceSummary(state, child.id);
  const rows = selectStudentAssignmentRows(state, child);
  const overdue = rows.filter((r) => r.status === STATUS.OVERDUE);
  if (attendance.rate < 90) {
    alerts.push({ id: 'attendance', tone: 'warning', text: `${child.firstName}'s attendance is ${attendance.rate}%, below the school's 90% target.` });
  }
  if (overdue.length) {
    alerts.push({
      id: 'overdue',
      tone: 'danger',
      text: `${overdue.length === 1 ? '1 assignment is' : `${overdue.length} assignments are`} overdue: ${overdue.map((r) => r.assignment.title).join(', ')}.`,
    });
  }
  return alerts;
}
