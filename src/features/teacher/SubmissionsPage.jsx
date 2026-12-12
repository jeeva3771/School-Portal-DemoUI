import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Inbox } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectTeacherSubmissionRows, teacherClassIds } from '../../store/selectors';
import { formatDateTime } from '../../utils/dates';
import { Avatar, Button, DataTable, EmptyState, FilterSelect, NoResults, SearchField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { LateBadge, StatusBadge } from '../../components/domain/StatusBadges';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All submissions' },
  { value: 'submitted', label: 'Submitted (needs grading)' },
  { value: 'graded', label: 'Graded' },
];

export default function SubmissionsPage() {
  useDocumentTitle('Submissions');
  const { user } = useAuth();
  const { state } = useSchoolData();
  const [params] = useSearchParams();
  const all = selectTeacherSubmissionRows(state, user.teacherId);
  const pendingCount = all.filter((r) => r.submission.status === 'submitted').length;

  const [query, setQuery] = useState('');
  const [classId, setClassId] = useState('all');
  const [status, setStatus] = useState(['submitted', 'graded'].includes(params.get('status')) ? params.get('status') : 'all');

  const q = query.trim().toLowerCase();
  const rows = all.filter(
    ({ submission, assignment, student }) =>
      (classId === 'all' || student.classId === classId) &&
      (status === 'all' || submission.status === status) &&
      (!q || `${student.name} ${assignment.title} ${assignment.subject}`.toLowerCase().includes(q)),
  );

  const clear = () => {
    setQuery('');
    setClassId('all');
    setStatus('all');
  };

  const columns = [
    {
      key: 'student',
      header: 'Student',
      isTitle: true,
      render: ({ student, assignment }) => (
        <div className="flex items-center gap-3">
          <Avatar name={student.name} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">{student.name}</p>
            <p className="truncate text-sm text-slate-600">{assignment.title}</p>
          </div>
        </div>
      ),
    },
    { key: 'assignment', header: 'Subject', hideOnCard: true, className: 'hidden xl:table-cell', render: ({ assignment }) => <span className="text-slate-800">{assignment.subject}</span> },
    { key: 'class', header: 'Class', render: ({ student }) => student.classId },
    {
      key: 'submitted',
      header: 'Submitted',
      render: ({ submission, assignment }) => (
        <div className="flex flex-wrap items-center gap-2">
          <span>{formatDateTime(submission.submittedAt)}</span>
          {submission.submittedAt.slice(0, 10) > assignment.dueDate && <LateBadge />}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: ({ submission, assignment }) => (
        <div className="flex flex-col items-start gap-1">
          <StatusBadge status={submission.status} />
          {submission.status === 'graded' && (
            <span className="text-sm font-semibold text-slate-900">
              {submission.score}/{assignment.maxScore}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      isActions: true,
      render: ({ submission, student }) => (
        <Button size="sm" variant={submission.status === 'submitted' ? 'primary' : 'secondary'} to={`/teacher/submissions/${submission.id}`}>
          {submission.status === 'submitted' ? 'Grade' : 'Edit grade'}
          <span className="sr-only"> for {student.name}</span>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Submissions"
        description={pendingCount ? `${pendingCount} waiting for a grade.` : 'Everything has been graded.'}
        breadcrumbs={[{ label: 'Dashboard', to: '/teacher' }, { label: 'Submissions' }]}
      />

      {all.length === 0 ? (
        <EmptyState icon={Inbox} title="No submissions yet" description="When students hand in work it will show up here." />
      ) : (
        <>
          {pendingCount === 0 && status !== 'graded' && (
            <div className="mb-4">
              <EmptyState icon={CheckCircle2} title="All caught up" description="There’s nothing left to grade right now. Graded work is listed below." />
            </div>
          )}
          <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <SearchField label="Search submissions" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Student, assignment or subject" className="sm:col-span-2 lg:col-span-1" />
            <FilterSelect
              id="filter-class"
              label="Class"
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
              options={[{ value: 'all', label: 'All classes' }, ...teacherClassIds().map((id) => ({ value: id, label: CLASSES[id].name }))]}
            />
            <FilterSelect id="filter-status" label="Status" value={status} onChange={(e) => setStatus(e.target.value)} options={STATUS_OPTIONS} />
          </div>
          <p className="mb-3 text-sm text-slate-600" role="status" aria-live="polite">
            Showing {rows.length} of {all.length} submissions
          </p>
          {rows.length === 0 ? <NoResults query={query} onClear={clear} /> : <DataTable caption="Submissions" columns={columns} rows={rows} getRowKey={(r) => r.submission.id} />}
        </>
      )}
    </>
  );
}
