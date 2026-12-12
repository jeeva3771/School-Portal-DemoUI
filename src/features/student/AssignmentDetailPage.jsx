import { useParams } from 'react-router-dom';
import { CalendarClock, FileText, MessageSquareText, Pencil, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES, TEACHERS, getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { findAssignment, findSubmission, getAssignmentStatus, isActionable } from '../../store/selectors';
import { formatDateTime, formatDateWithWeekday, relativeDue } from '../../utils/dates';
import { formatBytes, percent } from '../../utils/format';
import { Alert, Button, Card, CardHeader, ProgressBar, toneForPercent } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { Instructions } from '../../components/domain/Instructions';
import { NotFoundState } from '../../components/domain/NotFoundState';
import { StatusBadge } from '../../components/domain/StatusBadges';

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-slate-900">{children}</dd>
    </div>
  );
}

export default function AssignmentDetailPage() {
  const { assignmentId } = useParams();
  const { user } = useAuth();
  const { state } = useSchoolData();
  const student = getStudent(user.studentId);
  const assignment = findAssignment(state, assignmentId);
  useDocumentTitle(assignment?.title ?? 'Assignment');

  if (!assignment || assignment.classId !== student.classId) {
    return <NotFoundState what="assignment" backTo="/student/assignments" backLabel="Back to assignments" />;
  }

  const submission = findSubmission(state, assignment.id, student.id);
  const status = getAssignmentStatus(assignment, submission);
  const submitPath = `/student/assignments/${assignment.id}/submit`;
  const graded = submission?.status === 'graded';
  const p = graded ? percent(submission.score, assignment.maxScore) : 0;

  const primary = isActionable(status) ? (
    <Button to={submitPath} icon={Send}>
      Submit assignment
    </Button>
  ) : status === 'submitted' ? (
    <Button to={submitPath} variant="secondary" icon={Pencil}>
      Replace submission
    </Button>
  ) : null;

  return (
    <>
      <PageHeader
        title={assignment.title}
        description={`${assignment.subject} · ${CLASSES[assignment.classId].name}`}
        breadcrumbs={[{ label: 'Dashboard', to: '/student' }, { label: 'Assignments', to: '/student/assignments' }, { label: assignment.title }]}
        back={{ to: '/student/assignments', label: 'Back to assignments' }}
        actions={primary}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card aria-labelledby="instructions-title">
            <CardHeader id="instructions-title" title="Instructions" />
            <Instructions text={assignment.instructions} />
          </Card>

          <Card aria-labelledby="submission-title">
            <CardHeader id="submission-title" title="Your submission" action={<StatusBadge status={status} />} />
            {!submission ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-700">
                  You haven’t submitted anything yet. {relativeDue(assignment.dueDate)}.
                </p>
                {primary}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="break-all text-sm font-semibold text-slate-900">{submission.fileName}</p>
                    <p className="text-sm text-slate-600">
                      {formatBytes(submission.fileSize)} · submitted {formatDateTime(submission.submittedAt)}
                    </p>
                  </div>
                </div>
                {submission.note && (
                  <div>
                    <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
                      <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                      Your note
                    </p>
                    <p className="text-sm text-slate-800">{submission.note}</p>
                  </div>
                )}
                {graded ? (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                    <p className="text-sm font-semibold text-emerald-950">Teacher feedback</p>
                    <p className="mt-1 text-3xl font-bold text-emerald-950">
                      {submission.score}
                      <span className="text-lg font-semibold">/{assignment.maxScore}</span>
                      <span className="ml-2 text-base font-semibold">({p}%)</span>
                    </p>
                    <ProgressBar className="mt-2" value={p} label="Score" tone={toneForPercent(p)} />
                    <p className="mt-3 text-sm text-emerald-950">{submission.feedback}</p>
                  </div>
                ) : (
                  <Alert tone="info" title="Awaiting grading">
                    Your teacher has your work and will grade it soon. You can replace the file until it is graded.
                  </Alert>
                )}
              </div>
            )}
          </Card>
        </div>

        <Card aria-labelledby="details-title" className="h-fit">
          <CardHeader id="details-title" title="Details" />
          <dl className="space-y-4">
            <Detail label="Due date">
              <span className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-slate-600" aria-hidden="true" />
                {formatDateWithWeekday(assignment.dueDate)}
              </span>
              {isActionable(status) && <span className="block pl-6 text-xs font-normal text-slate-600">{relativeDue(assignment.dueDate)}</span>}
            </Detail>
            <Detail label="Status">
              <StatusBadge status={status} />
            </Detail>
            <Detail label="Subject">{assignment.subject}</Detail>
            <Detail label="Teacher">{TEACHERS[assignment.teacherId]}</Detail>
            <Detail label="Maximum score">{assignment.maxScore} points</Detail>
          </dl>
        </Card>
      </div>
    </>
  );
}
