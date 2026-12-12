import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useForm } from '../../hooks/useForm';
import { findAssignment, findSubmission } from '../../store/selectors';
import { formatDateTime, formatDateWithWeekday } from '../../utils/dates';
import { formatBytes } from '../../utils/format';
import { compact, validateFile } from '../../utils/validators';
import { Alert, Button, Card, CardHeader, CheckboxField, ErrorSummary, FileField, FormActions, RequiredNote, TextareaField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { NotFoundState } from '../../components/domain/NotFoundState';

const NOTE_MAX = 300;
const LABELS = { file: 'File', confirm: 'Confirmation' };

const validate = (v) =>
  compact({
    file: validateFile(v.file),
    confirm: v.confirm ? null : 'Confirm that this is your own work.',
  });

export default function SubmitAssignmentPage() {
  const { assignmentId } = useParams();
  const { user } = useAuth();
  const { state, submitAssignment } = useSchoolData();
  const student = getStudent(user.studentId);
  const assignment = findAssignment(state, assignmentId);
  useDocumentTitle(assignment ? `Submit · ${assignment.title}` : 'Submit assignment');

  const [receipt, setReceipt] = useState(null);
  const form = useForm({ initialValues: { file: null, note: '', confirm: false }, validate });

  if (!assignment || assignment.classId !== student.classId) {
    return <NotFoundState what="assignment" backTo="/student/assignments" backLabel="Back to assignments" />;
  }

  const existing = findSubmission(state, assignment.id, student.id);
  const detailPath = `/student/assignments/${assignment.id}`;
  const crumbs = [
    { label: 'Dashboard', to: '/student' },
    { label: 'Assignments', to: '/student/assignments' },
    { label: assignment.title, to: detailPath },
    { label: 'Submit' },
  ];

  // ── Confirmation state ──────────────────────────────────────
  if (receipt) {
    return (
      <>
        <PageHeader title="Submission received" breadcrumbs={crumbs} />
        <Card className="max-w-2xl">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Your work has been submitted</h2>
              <p className="mt-1 text-sm text-slate-700">Your teacher can now see it. You’ll see your grade here once it’s marked.</p>
            </div>
          </div>
          <dl className="mt-5 grid gap-4 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Assignment</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{assignment.title}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Submitted</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{formatDateTime(receipt.submittedAt)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">File</dt>
              <dd className="mt-0.5 break-all font-medium text-slate-900" data-testid="receipt-filename">
                {receipt.fileName} <span className="font-normal text-slate-600">({formatBytes(receipt.fileSize)})</span>
              </dd>
            </div>
            {receipt.note && (
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Your note</dt>
                <dd className="mt-0.5 text-slate-900">{receipt.note}</dd>
              </div>
            )}
          </dl>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button to={detailPath}>View assignment</Button>
            <Button to="/student/assignments" variant="secondary">
              All assignments
            </Button>
            <Button to="/student" variant="ghost">
              Back to dashboard
            </Button>
          </div>
        </Card>
      </>
    );
  }

  // ── Already graded: submission is locked ────────────────────
  if (existing?.status === 'graded') {
    return (
      <>
        <PageHeader title="Submit assignment" breadcrumbs={crumbs} back={{ to: detailPath, label: 'Back to assignment' }} />
        <Alert tone="info" title="This assignment has already been graded" actions={<Button to={detailPath}>View your grade</Button>}>
          Submissions are closed once work is marked. Speak to your teacher if you need to resubmit.
        </Alert>
      </>
    );
  }

  const onSubmit = form.handleSubmit((values) => {
    setReceipt(submitAssignment({ assignmentId: assignment.id, studentId: student.id, file: values.file, note: values.note }));
  });

  return (
    <>
      <PageHeader
        title="Submit assignment"
        description={`${assignment.title} · ${assignment.subject} · due ${formatDateWithWeekday(assignment.dueDate)}`}
        breadcrumbs={crumbs}
        back={{ to: detailPath, label: 'Back to assignment' }}
      />

      <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-5">
        <ErrorSummary errors={form.errors} labels={LABELS} />
        {existing && (
          <Alert tone="warning" title="You’ve already submitted this assignment">
            Submitting again replaces <span className="font-semibold">{existing.fileName}</span>.
          </Alert>
        )}

        <Card className="space-y-5">
          <CardHeader title="Your work" description="PDF, Word, image, text, ZIP or Python files up to 10 MB." />
          <RequiredNote />
          <FileField
            name="file"
            label="File to upload"
            required
            file={form.values.file}
            error={form.errors.file}
            onChange={(file) => form.setValue('file', file)}
          />
          <TextareaField
            {...form.bind('note')}
            label="Note to your teacher"
            hint="Anything your teacher should know — optional."
            maxLength={NOTE_MAX}
            rows={4}
          />
          <CheckboxField
            name="confirm"
            required
            label="I confirm this is my own work."
            checked={form.values.confirm}
            error={form.errors.confirm}
            onChange={(e) => form.setValue('confirm', e.target.checked)}
          />
        </Card>

        <FormActions>
          <Button to={detailPath} variant="secondary">
            Cancel
          </Button>
          <Button type="submit" icon={Send}>
            {existing ? 'Replace submission' : 'Submit assignment'}
          </Button>
        </FormActions>
      </form>
    </>
  );
}
