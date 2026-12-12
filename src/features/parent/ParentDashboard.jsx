import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarCheck, CalendarClock, CheckCircle2, FileBarChart, GraduationCap, Megaphone, MessageSquareText } from 'lucide-react';
import { useParent } from '../../context/ParentContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES, TERM_GRADES, announcementsForClass } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectAttendanceSummary, selectChildAlerts, selectRecentGrades, selectStudentAssignmentRows, STATUS } from '../../store/selectors';
import { formatDate, relativeDue } from '../../utils/dates';
import { average, percent } from '../../utils/format';
import { Alert, Badge, Button, Card, CardHeader, CardLink, EmptyState, ProgressBar, StatCard, toneForPercent } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { ChildSelector } from '../../components/domain/ChildSelector';
import { AttendanceBadge, StatusBadge } from '../../components/domain/StatusBadges';
import { AttendanceStrip } from '../../components/domain/AttendanceStrip';

const CATEGORY_TONE = { 'Action needed': 'warning', Event: 'info', Notice: 'neutral' };

export default function ParentDashboard() {
  useDocumentTitle('Dashboard');
  const { selectedChild: child } = useParent();
  const { state } = useSchoolData();

  const rows = selectStudentAssignmentRows(state, child);
  const deadlines = rows
    .filter((r) => [STATUS.OVERDUE, STATUS.DUE_SOON, STATUS.TODO].includes(r.status))
    .sort((a, b) => a.assignment.dueDate.localeCompare(b.assignment.dueDate));
  const overdueCount = deadlines.filter((r) => r.status === STATUS.OVERDUE).length;
  const grades = selectRecentGrades(state, child.id, 4);
  const attendance = selectAttendanceSummary(state, child.id);
  const alerts = selectChildAlerts(state, child);
  const announcements = announcementsForClass(child.classId).slice(0, 3);
  const termAverage = average(TERM_GRADES[child.id].subjects.map((s) => s.percent));

  return (
    <>
      <PageHeader
        title="Family overview"
        description="Choose a child to see how they’re doing."
        breadcrumbs={[{ label: 'Dashboard' }]}
        actions={
          <>
            <Button to="/parent/report" icon={FileBarChart}>
              View full report
            </Button>
            <Button to="/parent/enquiry" variant="secondary" icon={MessageSquareText}>
              Contact school
            </Button>
          </>
        }
      />

      <ChildSelector className="mb-6" />

      {/* Keyed so the whole panel refreshes (and re-animates) when the child changes. */}
      <div key={child.id} className="animate-fade-up space-y-6">
        <p className="sr-only" role="status">
          Showing the dashboard for {child.name}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">{child.name}</h2>
          <p className="text-sm text-slate-600">
            {CLASSES[child.classId].name} · Form tutor {CLASSES[child.classId].tutor}
          </p>
        </div>

        {alerts.length > 0 && (
          <div className="space-y-3">
            {alerts.map((a) => (
              <Alert key={a.id} tone={a.tone} title={a.tone === 'danger' ? 'Needs attention' : 'Worth a look'}>
                {a.text}
              </Alert>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Attendance" value={`${attendance.rate}%`} hint={`${attendance.absent} absent · ${attendance.late} late`} icon={CalendarCheck} tone={attendance.rate >= 90 ? 'success' : 'warning'} />
          <StatCard label="Term average" value={`${termAverage}%`} hint="across all subjects" icon={GraduationCap} />
          <StatCard label="Upcoming deadlines" value={deadlines.length - overdueCount} hint="not yet handed in" icon={CalendarClock} />
          <StatCard label="Overdue" value={overdueCount} hint={overdueCount ? 'needs attention' : 'all clear'} icon={AlertTriangle} tone={overdueCount ? 'danger' : 'success'} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card aria-labelledby="deadlines-title">
              <CardHeader id="deadlines-title" title="Upcoming deadlines" description="Work that hasn’t been handed in yet." />
              {deadlines.length === 0 ? (
                <EmptyState icon={CheckCircle2} title="No deadlines right now" description={`${child.firstName} is up to date with all assignments.`} />
              ) : (
                <ul className="divide-y divide-slate-100">
                  {deadlines.slice(0, 5).map(({ assignment, status }) => (
                    <li key={assignment.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0">
                      <div className="min-w-0 flex-1 basis-56">
                        <p className="font-semibold text-slate-900">{assignment.title}</p>
                        <p className="text-sm text-slate-600">
                          {assignment.subject} · {formatDate(assignment.dueDate)} · {relativeDue(assignment.dueDate)}
                        </p>
                      </div>
                      <StatusBadge status={status} />
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card aria-labelledby="grades-title">
              <CardHeader id="grades-title" title="Recent grades" action={<CardLink to="/parent/report">Full report</CardLink>} />
              {grades.length === 0 ? (
                <p className="text-sm text-slate-600">No graded work yet.</p>
              ) : (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {grades.map(({ submission, assignment }) => {
                    const p = percent(submission.score, assignment.maxScore);
                    return (
                      <li key={submission.id} className="rounded-lg border border-slate-200 p-3">
                        <p className="truncate text-sm font-semibold text-slate-900">{assignment.title}</p>
                        <p className="text-xs text-slate-600">{assignment.subject}</p>
                        <p className="mt-2 text-xl font-bold text-slate-900">
                          {submission.score}/{assignment.maxScore} <span className="text-sm font-semibold text-slate-600">({p}%)</span>
                        </p>
                        <ProgressBar className="mt-1.5" value={p} label={`${assignment.title} score`} tone={toneForPercent(p)} />
                      </li>
                    );
                  })}
                </ul>
              )}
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
              <p className="mt-2 text-sm text-slate-600">Target: 90% or above</p>
              <div className="mt-4">
                <AttendanceStrip days={attendance.recent} />
              </div>
            </Card>

            <Card aria-labelledby="announcements-title">
              <CardHeader id="announcements-title" title="Announcements" />
              {announcements.length === 0 ? (
                <p className="text-sm text-slate-600">No announcements.</p>
              ) : (
                <ul className="space-y-4">
                  {announcements.map((a) => (
                    <li key={a.id}>
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <Badge tone={CATEGORY_TONE[a.category]} icon={Megaphone}>
                          {a.category}
                        </Badge>
                        <span className="text-xs text-slate-600">{formatDate(a.date)}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                      <p className="mt-0.5 text-sm text-slate-700">{a.body}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-sm text-slate-600">
                Questions? <Link to="/parent/enquiry" className="font-semibold text-brand-800 hover:underline">Send an enquiry</Link>
              </p>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
