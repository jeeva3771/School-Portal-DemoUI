import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, FileText, MessageSquareText, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES, getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useForm } from '../../hooks/useForm';
import { findAssignment, selectPendingSubmissions } from '../../store/selectors';
import { formatDateTime, formatDateWithWeekday } from '../../utils/dates';
import { formatBytes, percent } from '../../utils/format';
import { compact, minLength, requiredText } from '../../utils/validators';
import { Alert, Avatar, Button, Card, CardHeader, ErrorSummary, FormActions, ProgressBar, RequiredNote, TextField, TextareaField, toneForPercent } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { Instructions } from '../../components/domain/Instructions';
import { NotFoundState } from '../../components/domain/NotFoundState';
import { LateBadge, StatusBadge } from '../../components/domain/StatusBadges';

const LABELS = { score: 'Score', feedback: 'Feedback' };
const FEEDBACK_MAX = 600;

function makeValidator(max) {
  return (v) => {
    const raw = String(v.score).trim();
    let scoreError = null;
    if (raw === '') scoreError = 'Enter a score.';
    else if (!/^\d+(\.\d)?$/.test(raw)) scoreError = `Enter a number between 0 and ${max}, like 17 or 17.5.`;
    else if (Number(raw) > max) scoreError = `Score can’t be higher than ${max}. Enter a number between 0 and ${max}.`;
    else if ((Number(raw) * 2) % 1 !== 0) scoreError = 'Use whole or half points, like 17 or 17.5.';
    return compact({
      score: scoreError,
      feedback: requiredText(v.feedback, 'Write some feedback for the student.') ?? minLength(v.feedback, 10, 'Add a little more feedback (at least 10 characters).'),
    });
  };
}

function ReviewForm({ submissionId }) {
  const { user } = useAuth();
  const { state, gradeSubmission } = useSchoolData();
  const submission = state.submissions.find((s) => s.id === submissionId);
  const assignment = submission && findAssignment(state, submission.assignmentId);
  const student = submission && getStudent(submission.studentId);
  const [saved, setSaved] = useState(null);

  const form = useForm({
    initialValues: { score: submission?.score != null ? String(submission.score) : '', feedback: submission?.feedback ?? '' },
    validate: makeValidator(assignment?.maxScore ?? 100),
  });
  useDocumentTitle(student ? `Review · ${student.name}` : 'Review submission');

  if (!submission || !assignment || assignment.teacherId !== user.teacherId) {
    return <NotFoundState what="submission" backTo="/teacher/submissions" backLabel="Back to submissions" />;
  }

  const late = submission.submittedAt.slice(0, 10) > assignment.dueDate;
  const nextPending = selectPendingSubmissions(state, user.teacherId).find((r) => r.submission.id !== submission.id);
  const livePercent = /^\d+(\.\d)?$/.test(String(form.values.score)) && Number(form.values.score) <= assignment.maxScore ? percent(Number(form.values.score), assignment.maxScore) : null;
  const isRegrade = submission.status === 'graded' && !saved;

  const onSubmit = form.handleSubmit((v) => {
    const score = Number(v.score);
    gradeSubmission({ id: submission.id, score, feedback: v.feedback });
    setSaved({ score, percent: percent(score, assignment.maxScore) });
  });

  return (
    <>
      <PageHeader
        title={`${student.name}’s submission`}
        description={`${assignment.title} · ${assignment.subject}`}
        breadcrumbs={[{ label: 'Dashboard', to: '/teacher' }, { label: 'Submissions', to: '/teacher/submissions' }, { label: student.name }]}
        back={{ to: '/teacher/submissions', label: 'Back to submissions' }}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card aria-labelledby="work-title">
            <CardHeader id="work-title" title="Submitted work" action={<StatusBadge status={submission.status} />} />
            <div className="flex items-center gap-3">
              <Avatar name={student.name} size="lg" />
              <div>
                <p className="font-semibold text-slate-900">{student.name}</p>
                <p className="text-sm text-slate-600">
                  {CLASSES[student.classId].name} · {student.studentNo}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-slate-200 p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold text-slate-900">{submission.fileName}</p>
                <p className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                  {formatBytes(submission.fileSize)} · submitted {formatDateTime(submission.submittedAt)}
                  {late ? <LateBadge /> : <span className="font-medium text-emerald-800">On time</span>}
                </p>
                <p className="mt-1 text-xs text-slate-600">File preview isn’t available in this prototype.</p>
              </div>
            </div>
            {submission.note && (
              <div className="mt-4">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  Note from student
                </p>
                <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-800">{submission.note}</p>
              </div>
            )}
          </Card>

          <Card aria-labelledby="brief-title">
            <CardHeader id="brief-title" title="Assignment brief" description={`Due ${formatDateWithWeekday(assignment.dueDate)} · ${assignment.maxScore} points`} />
            <Instructions text={assignment.instructions} />
          </Card>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5 lg:col-span-2" aria-label="Grading form">
          {saved && (
            <Alert
              tone="success"
              title="Grade saved"
              actions={
                <>
                  {nextPending ? (
                    <Button size="sm" to={`/teacher/submissions/${nextPending.submission.id}`} iconRight={ArrowRight}>
                      Next: {nextPending.student.name}
                    </Button>
                  ) : null}
                  <Button size="sm" variant="secondary" to="/teacher/submissions">
                    Back to submissions
                  </Button>
                </>
              }
            >
              {student.name} scored {saved.score}/{assignment.maxScore} ({saved.percent}%). They can see this grade and your feedback now.
              {!nextPending && ' There are no more submissions waiting.'}
            </Alert>
          )}
          <ErrorSummary errors={form.errors} labels={LABELS} />
          <Card className="space-y-5 lg:sticky lg:top-24">
            <CardHeader title={isRegrade ? 'Update grade' : 'Grade this submission'} />
            <RequiredNote />
            <TextField
              {...form.bind('score')}
              label={`Score (out of ${assignment.maxScore})`}
              required
              inputMode="decimal"
              autoComplete="off"
              suffix={`/ ${assignment.maxScore}`}
              hint="Whole or half points."
            />
            {livePercent != null && (
              <div aria-live="polite">
                <p className="mb-1 text-sm font-medium text-slate-800">{livePercent}%</p>
                <ProgressBar value={livePercent} label="Score as a percentage" tone={toneForPercent(livePercent)} />
              </div>
            )}
            <TextareaField {...form.bind('feedback')} label="Feedback for the student" required rows={6} maxLength={FEEDBACK_MAX} hint="What went well, and what to improve." />
            <FormActions className="sm:justify-start">
              <Button type="submit" icon={Save} className="sm:w-auto">
                {isRegrade ? 'Update grade' : 'Save grade'}
              </Button>
            </FormActions>
          </Card>
        </form>
      </div>
    </>
  );
}

export default function ReviewSubmissionPage() {
  const { submissionId } = useParams();
  // `key` resets the form when moving from one submission to the next.
  return <ReviewForm key={submissionId} submissionId={submissionId} />;
}
