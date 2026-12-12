import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, GraduationCap, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES, TIMETABLE, getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectAttendanceSummary, selectRecentGrades, selectStudentAssignmentRows, STATUS } from '../../store/selectors';
import { formatDate, formatLongDate, greeting, relativeDue } from '../../utils/dates';
import { DEMO_TODAY } from '../../config/demo';
import { average, percent } from '../../utils/format';
import { Alert, Button, Card, CardHeader, CardLink, EmptyState, ProgressBar, StatCard, toneForPercent } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { AttendanceBadge, StatusBadge } from '../../components/domain/StatusBadges';
import { AttendanceStrip } from '../../components/domain/AttendanceStrip';
import { TimetableList } from '../../components/domain/TimetableList';

export default function StudentDashboard() {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();
  const { state } = useSchoolData();
  const student = getStudent(user.studentId);

  const rows = selectStudentAssignmentRows(state, student);
  const urgent = rows.filter((r) => r.status === STATUS.OVERDUE || r.status === STATUS.DUE_SOON);
  const overdue = rows.filter((r) => r.status === STATUS.OVERDUE);
  const dueSoon = rows.filter((r) => r.status === STATUS.DUE_SOON);
  const grades = selectRecentGrades(state, student.id, 4);
  const attendance = selectAttendanceSummary(state, student.id);
  const avgGrade = average(grades.map(({ submission, assignment }) => percent(submission.score, assignment.maxScore)));

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${student.firstName}`}
        description={`${CLASSES[student.classId].name} · ${formatLongDate(DEMO_TODAY)}`}
        breadcrumbs={[{ label: 'Dashboard' }]}
      />

      {overdue.length > 0 && (
        <Alert
          tone="warning"
          title={overdue.length === 1 ? '1 assignment is overdue' : `${overdue.length} assignments are overdue`}
          className="mb-6"
          actions={<Button size="sm" to={`/student/assignments/${overdue[0].assignment.id}/submit`}>Submit “{overdue[0].assignment.title}”</Button>}
        >
          {overdue[0].assignment.title} ({overdue[0].assignment.subject}) was due {formatDate(overdue[0].assignment.dueDate)}. Late work can still be handed in.
        </Alert>
      )}

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Attendance" value={`${attendance.rate}%`} hint={`${attendance.absent} absences this term`} icon={CalendarCheck} tone={attendance.rate >= 90 ? 'success' : 'warning'} />
        <StatCard label="Due soon" value={dueSoon.length} hint="in the next 3 days" icon={Clock} tone={dueSoon.length ? 'warning' : 'success'} />
        <StatCard label="Overdue" value={overdue.length} hint={overdue.length ? 'needs attention' : 'all clear'} icon={AlertTriangle} tone={overdue.length ? 'danger' : 'success'} />
        <StatCard label="Recent average" value={avgGrade != null ? `${avgGrade}%` : '–'} hint={`last ${grades.length} grades`} icon={GraduationCap} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card aria-labelledby="due-soon-title">
            <CardHeader id="due-soon-title" title="Assignments due soon" description="Overdue work first, then the next deadlines." action={<CardLink to="/student/assignments">All assignments</CardLink>} />
            {urgent.length === 0 ? (
              <EmptyState icon={CheckCircle2} title="You’re all caught up" description="Nothing is due in the next few days. Nice work." />
            ) : (
              <ul className="divide-y divide-slate-100">
                {urgent.map(({ assignment, status }) => (
                  <li key={assignment.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1 basis-56">
                      <Link to={`/student/assignments/${assignment.id}`} className="font-semibold text-slate-900 hover:text-brand-800 hover:underline">
                        {assignment.title}
                      </Link>
                      <p className="text-sm text-slate-600">
                        {assignment.subject} · {formatDate(assignment.dueDate)} · {relativeDue(assignment.dueDate)}
                      </p>
                    </div>
                    <StatusBadge status={status} />
                    <Button size="sm" to={`/student/assignments/${assignment.id}/submit`}>
                      Submit<span className="sr-only"> {assignment.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card aria-labelledby="timetable-title">
            <CardHeader id="timetable-title" title="Today’s timetable" description={`${CLASSES[student.classId].name} · Monday`} />
            <TimetableList entries={TIMETABLE[student.classId] ?? []} />
          </Card>
        </div>

        <div className="space-y-6">
          <Card aria-labelledby="attendance-title">
            <CardHeader id="attendance-title" title="Attendance" />
            <div className="flex items-end justify-between gap-3">
              <p className="text-3xl font-bold text-slate-900">{attendance.rate}%</p>
              <div className="text-right">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Today</p>
                <AttendanceBadge status={attendance.today} />
              </div>
            </div>
            <ProgressBar className="mt-3" value={attendance.rate} label="Attendance rate" tone={attendance.rate >= 90 ? 'success' : 'warning'} />
            <p className="mt-2 text-sm text-slate-600">
              {attendance.present} present · {attendance.late} late · {attendance.absent} absent
            </p>
            <div className="mt-4">
              <AttendanceStrip days={attendance.recent} />
            </div>
          </Card>

          <Card aria-labelledby="grades-title">
            <CardHeader id="grades-title" title="Recent grades" />
            {grades.length === 0 ? (
              <p className="text-sm text-slate-600">No graded work yet.</p>
            ) : (
              <ul className="space-y-4">
                {grades.map(({ submission, assignment }) => {
                  const p = percent(submission.score, assignment.maxScore);
                  return (
                    <li key={submission.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <Link to={`/student/assignments/${assignment.id}`} className="min-w-0 truncate text-sm font-semibold text-slate-900 hover:underline">
                          {assignment.title}
                        </Link>
                        <p className="shrink-0 text-sm font-bold text-slate-900">
                          {submission.score}/{assignment.maxScore}
                        </p>
                      </div>
                      <p className="text-xs text-slate-600">
                        {assignment.subject} · {p}%
                      </p>
                      <ProgressBar className="mt-1.5" value={p} label={`${assignment.title} score`} tone={toneForPercent(p)} />
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
