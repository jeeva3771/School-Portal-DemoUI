import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isActionable, selectStudentAssignmentRows } from '../../store/selectors';
import { formatDateWithWeekday, relativeDue } from '../../utils/dates';
import { Button, DataTable, EmptyState, FilterSelect, NoResults, SearchField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { StatusBadge } from '../../components/domain/StatusBadges';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'due-soon', label: 'Due Soon' },
  { value: 'todo', label: 'To Do' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'graded', label: 'Graded' },
];

export default function AssignmentsPage() {
  useDocumentTitle('Assignments');
  const { user } = useAuth();
  const { state } = useSchoolData();
  const student = getStudent(user.studentId);
  const allRows = selectStudentAssignmentRows(state, student);

  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('all');
  const [status, setStatus] = useState('all');

  const subjectOptions = useMemo(
    () => [{ value: 'all', label: 'All subjects' }, ...[...new Set(allRows.map((r) => r.assignment.subject))].sort().map((s) => ({ value: s, label: s }))],
    [allRows],
  );

  const q = query.trim().toLowerCase();
  const rows = allRows.filter(
    ({ assignment, status: s }) =>
      (subject === 'all' || assignment.subject === subject) &&
      (status === 'all' || s === status) &&
      (!q || `${assignment.title} ${assignment.subject}`.toLowerCase().includes(q)),
  );

  const clear = () => {
    setQuery('');
    setSubject('all');
    setStatus('all');
  };

  const columns = [
    {
      key: 'title',
      header: 'Assignment',
      isTitle: true,
      render: ({ assignment }) => (
        <div className="min-w-0">
          <Link to={`/student/assignments/${assignment.id}`} className="font-semibold text-slate-900 hover:text-brand-800 hover:underline">
            {assignment.title}
          </Link>
          <p className="text-sm text-slate-600 md:hidden">{assignment.subject}</p>
        </div>
      ),
    },
    { key: 'subject', header: 'Subject', hideOnCard: true, render: ({ assignment }) => assignment.subject },
    {
      key: 'due',
      header: 'Due',
      render: ({ assignment, status: s }) => (
        <div>
          <p className="font-medium text-slate-900">{formatDateWithWeekday(assignment.dueDate)}</p>
          {isActionable(s) && <p className="text-xs text-slate-600">{relativeDue(assignment.dueDate)}</p>}
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: ({ status: s }) => <StatusBadge status={s} /> },
    {
      key: 'score',
      header: 'Score',
      render: ({ submission, assignment }) =>
        submission?.status === 'graded' ? (
          <span className="font-semibold text-slate-900">
            {submission.score}/{assignment.maxScore}
          </span>
        ) : (
          <span className="text-slate-600">–</span>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      isActions: true,
      render: ({ assignment, status: s }) =>
        isActionable(s) ? (
          <Button size="sm" to={`/student/assignments/${assignment.id}/submit`}>
            Submit<span className="sr-only"> {assignment.title}</span>
          </Button>
        ) : (
          <Button size="sm" variant="secondary" to={`/student/assignments/${assignment.id}`}>
            View<span className="sr-only"> {assignment.title}</span>
          </Button>
        ),
    },
  ];

  return (
    <>
      <PageHeader title="Assignments" description="Search your work and filter by subject or status." breadcrumbs={[{ label: 'Dashboard', to: '/student' }, { label: 'Assignments' }]} />

      {allRows.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No assignments yet" description="When your teachers set work it will appear here." />
      ) : (
        <>
          <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <SearchField label="Search assignments" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title or subject" className="sm:col-span-2 lg:col-span-1" />
            <FilterSelect id="filter-subject" label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} options={subjectOptions} />
            <FilterSelect id="filter-status" label="Status" value={status} onChange={(e) => setStatus(e.target.value)} options={STATUS_OPTIONS} />
          </div>
          <p className="mb-3 text-sm text-slate-600" role="status" aria-live="polite">
            Showing {rows.length} of {allRows.length} assignments
          </p>
          {rows.length === 0 ? (
            <NoResults query={query} onClear={clear} />
          ) : (
            <DataTable caption="Assignments" columns={columns} rows={rows} getRowKey={(r) => r.assignment.id} />
          )}
        </>
      )}
    </>
  );
}
