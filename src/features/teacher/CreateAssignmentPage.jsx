import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useSchoolData } from '../../context/SchoolDataContext';
import { DEMO_TODAY } from '../../config/demo';
import { CLASSES, TEACHER_CLASSES, TEACHER_SUBJECTS } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useForm } from '../../hooks/useForm';
import { daysUntil, formatDateWithWeekday, isWeekend } from '../../utils/dates';
import { compact, minLength, requiredText } from '../../utils/validators';
import { Button, Card, CardHeader, ErrorSummary, FormActions, RequiredNote, SelectField, TextField, TextareaField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';

const INITIAL = { title: '', classId: '', subject: '', dueDate: '', maxScore: '20', instructions: '' };
const LABELS = { title: 'Title', classId: 'Class', subject: 'Subject', dueDate: 'Due date', maxScore: 'Maximum score', instructions: 'Instructions' };

const CLASS_OPTIONS = [...new Set(TEACHER_CLASSES.map((c) => c.classId))].map((id) => ({ value: id, label: CLASSES[id].name }));
const SUBJECT_OPTIONS = TEACHER_SUBJECTS.map((s) => ({ value: s, label: s }));

function validate(v) {
  const allowed = TEACHER_CLASSES.filter((c) => c.classId === v.classId).map((c) => c.subject);
  const max = Number(v.maxScore);
  return compact({
    title: requiredText(v.title, 'Enter a title for the assignment.') ?? minLength(v.title, 5, 'Make the title at least 5 characters.'),
    classId: requiredText(v.classId, 'Choose the class this is for.'),
    subject:
      requiredText(v.subject, 'Choose a subject.') ??
      (v.classId && !allowed.includes(v.subject)
        ? `You teach ${allowed.join(' and ')} to ${CLASSES[v.classId].name}. Choose a matching subject.`
        : null),
    dueDate: !v.dueDate
      ? 'Choose a due date.'
      : daysUntil(v.dueDate) < 0
        ? 'The due date can’t be in the past.'
        : isWeekend(v.dueDate)
          ? 'Choose a school day (Monday to Friday).'
          : null,
    maxScore: requiredText(v.maxScore, 'Enter the maximum score.') ?? (!Number.isInteger(max) || max < 1 || max > 100 ? 'Enter a whole number from 1 to 100.' : null),
    instructions: requiredText(v.instructions, 'Add instructions so students know what to do.') ?? minLength(v.instructions, 20, 'Add a little more detail (at least 20 characters).'),
  });
}

export default function CreateAssignmentPage() {
  useDocumentTitle('New assignment');
  const { createAssignment } = useSchoolData();
  const [created, setCreated] = useState(null);
  const form = useForm({ initialValues: INITIAL, validate });

  const onSubmit = form.handleSubmit((v) => {
    const assignment = createAssignment({
      title: v.title.trim(),
      classId: v.classId,
      subject: v.subject,
      dueDate: v.dueDate,
      maxScore: Number(v.maxScore),
      instructions: v.instructions.trim(),
    });
    setCreated(assignment);
  });

  const crumbs = [{ label: 'Dashboard', to: '/teacher' }, { label: 'New assignment' }];

  if (created) {
    return (
      <>
        <PageHeader title="Assignment published" breadcrumbs={crumbs} />
        <Card className="max-w-2xl">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{created.title}</h2>
              <p className="mt-1 text-sm text-slate-700">
                Published to {CLASSES[created.classId].name}. Students can see it now and submit before {formatDateWithWeekday(created.dueDate)}.
              </p>
            </div>
          </div>
          <dl className="mt-5 grid gap-4 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Subject</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{created.subject}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Due</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{formatDateWithWeekday(created.dueDate)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Max score</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{created.maxScore} points</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button
              onClick={() => {
                setCreated(null);
                form.reset(INITIAL);
              }}
            >
              Create another
            </Button>
            <Button to="/teacher/submissions" variant="secondary">
              View submissions
            </Button>
            <Button to="/teacher" variant="ghost">
              Back to dashboard
            </Button>
          </div>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader title="New assignment" description="Set work for one of your classes." breadcrumbs={crumbs} back={{ to: '/teacher', label: 'Back to dashboard' }} />

      <form onSubmit={onSubmit} noValidate className="max-w-3xl space-y-5">
        <ErrorSummary errors={form.errors} labels={LABELS} />
        <Card className="space-y-5">
          <CardHeader title="Assignment details" />
          <RequiredNote />
          <TextField {...form.bind('title')} label="Title" required placeholder="e.g. Quadratic Equations Problem Set" />
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField {...form.bind('classId')} label="Class" required placeholder="Select a class" options={CLASS_OPTIONS} />
            <SelectField {...form.bind('subject')} label="Subject" required placeholder="Select a subject" options={SUBJECT_OPTIONS} />
            <TextField {...form.bind('dueDate')} label="Due date" type="date" required min={DEMO_TODAY} />
            <TextField {...form.bind('maxScore')} label="Maximum score" type="number" inputMode="numeric" min={1} max={100} required suffix="points" />
          </div>
          <TextareaField
            {...form.bind('instructions')}
            label="Instructions"
            required
            rows={6}
            maxLength={1200}
            hint="Explain the task, what to submit and how it will be marked."
          />
        </Card>
        <FormActions>
          <Button to="/teacher" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" icon={Send}>
            Publish assignment
          </Button>
        </FormActions>
      </form>
    </>
  );
}
