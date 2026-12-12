import { Link } from 'react-router-dom';
import { useParent } from '../../context/ParentContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { TERM_LABEL } from '../../config/demo';
import { CLASSES, TERM_GRADES } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectAttendanceSummary, selectRecentGrades } from '../../store/selectors';
import { formatDate, formatMonthShort } from '../../utils/dates';
import { average, gradeLetter, percent } from '../../utils/format';
import { Avatar, Button, Card, CardHeader, DataTable, ProgressBar, toneForPercent } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { ChildSelector } from '../../components/domain/ChildSelector';
import { AttendanceStrip } from '../../components/domain/AttendanceStrip';
import { Trend } from '../../components/domain/StatusBadges';

function Figure({ label, value, hint }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</dt>
      <dd className="mt-0.5 text-2xl font-bold text-slate-900">{value}</dd>
      {hint && <dd className="text-sm text-slate-600">{hint}</dd>}
    </div>
  );
}

export default function ReportPage() {
  const { selectedChild: child } = useParent();
  const { state } = useSchoolData();
  useDocumentTitle(`Report · ${child.name}`);

  const report = TERM_GRADES[child.id];
  const attendance = selectAttendanceSummary(state, child.id);
  const assessments = selectRecentGrades(state, child.id, 6);
  const overall = average(report.subjects.map((s) => s.percent));

  const columns = [
    {
      key: 'subject',
      header: 'Subject',
      isTitle: true,
      render: (s) => (
        <div>
          <p className="font-semibold text-slate-900">{s.subject}</p>
          <p className="text-sm text-slate-600">{s.teacher}</p>
        </div>
      ),
    },
    {
      key: 'avg',
      header: 'Term average',
      render: (s) => (
        <div className="min-w-28">
          <p className="font-semibold text-slate-900">
            {s.percent}% <span className="font-medium text-slate-600">· {gradeLetter(s.percent)}</span>
          </p>
          <ProgressBar className="mt-1" value={s.percent} label={`${s.subject} term average`} tone={toneForPercent(s.percent)} />
        </div>
      ),
    },
    { key: 'class', header: 'Class average', render: (s) => `${s.classAverage}%` },
    { key: 'trend', header: 'Trend', render: (s) => <Trend value={s.trend} /> },
    { key: 'comment', header: 'Teacher comment', className: 'hidden lg:table-cell', render: (s) => <span className="text-slate-700">{s.comment}</span> },
  ];

  return (
    <>
      <PageHeader
        title="Progress report"
        description={`${TERM_LABEL} · attendance and subject grades`}
        breadcrumbs={[{ label: 'Dashboard', to: '/parent' }, { label: 'Report' }]}
        back={{ to: '/parent', label: 'Back to dashboard' }}
        actions={
          <Button to="/parent/enquiry" variant="secondary">
            Ask about this report
          </Button>
        }
      />

      <ChildSelector className="mb-6" />

      <div key={child.id} className="animate-fade-up space-y-6">
        <p className="sr-only" role="status">
          Showing the report for {child.name}
        </p>

        <Card aria-labelledby="summary-title">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name={child.name} size="lg" />
            <div className="min-w-0 flex-1">
              <h2 id="summary-title" className="text-xl font-bold text-slate-900">
                {child.name}
              </h2>
              <p className="text-sm text-slate-600">
                {CLASSES[child.classId].name} · {child.studentNo} · Form tutor {CLASSES[child.classId].tutor}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-6">
              <Figure label="Overall average" value={`${overall}%`} hint={`Grade ${gradeLetter(overall)}`} />
              <Figure label="Attendance" value={`${attendance.rate}%`} hint={`${attendance.absent} absences`} />
            </dl>
          </div>
          <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-800">
            <span className="font-semibold">Form tutor’s summary: </span>
            {report.summary}
          </p>
        </Card>

        <section aria-labelledby="attendance-report-title">
          <h2 id="attendance-report-title" className="mb-3 text-base font-semibold text-slate-900">
            Attendance
          </h2>
          <div className="grid gap-4 lg:grid-cols-5">
            <Card className="lg:col-span-2">
              <CardHeader title="This term" description={`${attendance.total} school days`} />
              <dl className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-emerald-50 p-3 ring-1 ring-inset ring-emerald-300">
                  <dd className="text-2xl font-bold text-emerald-900">{attendance.present}</dd>
                  <dt className="text-xs font-semibold text-emerald-900">Present</dt>
                </div>
                <div className="rounded-lg bg-amber-50 p-3 ring-1 ring-inset ring-amber-300">
                  <dd className="text-2xl font-bold text-amber-900">{attendance.late}</dd>
                  <dt className="text-xs font-semibold text-amber-900">Late</dt>
                </div>
                <div className="rounded-lg bg-red-50 p-3 ring-1 ring-inset ring-red-300">
                  <dd className="text-2xl font-bold text-red-800">{attendance.absent}</dd>
                  <dt className="text-xs font-semibold text-red-800">Absent</dt>
                </div>
              </dl>
              <p className="mb-2 mt-5 text-sm font-semibold text-slate-800">Last five school days</p>
              <AttendanceStrip days={attendance.recent} />
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader title="Month by month" description="Late arrivals count as attended." />
              <ul className="space-y-3">
                {attendance.months.map((m) => (
                  <li key={m.month} className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 text-sm">
                    <span className="font-semibold text-slate-800">{formatMonthShort(m.month)}</span>
                    <ProgressBar value={m.rate} label={`${formatMonthShort(m.month)} attendance`} tone={m.rate >= 90 ? 'success' : 'warning'} />
                    <span className="w-32 text-right text-slate-700">
                      <span className="font-semibold text-slate-900">{m.rate}%</span> · {m.present + m.late}/{m.total} days
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        <section aria-labelledby="grades-report-title">
          <h2 id="grades-report-title" className="mb-3 text-base font-semibold text-slate-900">
            Grades by subject
          </h2>
          <DataTable caption={`Subject grades for ${child.name}`} columns={columns} rows={report.subjects} getRowKey={(s) => s.subject} />
        </section>

        <Card aria-labelledby="assessments-title">
          <CardHeader id="assessments-title" title="Recent assessments" description="Marked assignments, newest first." />
          {assessments.length === 0 ? (
            <p className="text-sm text-slate-600">No graded assessments yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {assessments.map(({ submission, assignment }) => {
                const p = percent(submission.score, assignment.maxScore);
                return (
                  <li key={submission.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="font-semibold text-slate-900">{assignment.title}</p>
                      <p className="font-bold text-slate-900">
                        {submission.score}/{assignment.maxScore} <span className="text-sm font-medium text-slate-600">({p}%)</span>
                      </p>
                    </div>
                    <p className="text-sm text-slate-600">
                      {assignment.subject} · marked {formatDate(submission.gradedAt.slice(0, 10))}
                    </p>
                    <p className="mt-1 text-sm text-slate-800">“{submission.feedback}”</p>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <p className="text-sm text-slate-600">
          Something look wrong? <Link to="/parent/enquiry" className="font-semibold text-brand-800 hover:underline">Contact the school</Link>.
        </p>
      </div>
    </>
  );
}
