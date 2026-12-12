import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectAttendanceSummary, teacherClassIds, teacherStudents } from '../../store/selectors';
import { Avatar, Button, DataTable, FilterSelect, NoResults, ProgressBar, SearchField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { AttendanceBadge } from '../../components/domain/StatusBadges';

const STATUS_OPTIONS = [
  { value: 'all', label: 'Any status' },
  { value: 'present', label: 'Present' },
  { value: 'late', label: 'Late' },
  { value: 'absent', label: 'Absent' },
  { value: 'unmarked', label: 'Not marked' },
];

export default function StudentsPage() {
  useDocumentTitle('Students');
  const { state } = useSchoolData();
  const [params] = useSearchParams();
  const classIds = teacherClassIds();

  const [query, setQuery] = useState('');
  const [classId, setClassId] = useState(classIds.includes(params.get('class')) ? params.get('class') : 'all');
  const [status, setStatus] = useState('all');

  const all = teacherStudents().map((student) => ({ student, attendance: selectAttendanceSummary(state, student.id) }));
  const q = query.trim().toLowerCase();
  const rows = all.filter(
    ({ student, attendance }) =>
      (classId === 'all' || student.classId === classId) &&
      (status === 'all' || attendance.today === status) &&
      (!q || `${student.name} ${student.studentNo}`.toLowerCase().includes(q)),
  );

  const clear = () => {
    setQuery('');
    setClassId('all');
    setStatus('all');
  };

  const columns = [
    {
      key: 'name',
      header: 'Student',
      isTitle: true,
      render: ({ student }) => (
        <div className="flex items-center gap-3">
          <Avatar name={student.name} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">{student.name}</p>
            <p className="text-xs text-slate-600">{student.studentNo}</p>
          </div>
        </div>
      ),
    },
    { key: 'class', header: 'Class', render: ({ student }) => CLASSES[student.classId].name },
    {
      key: 'rate',
      header: 'Term attendance',
      render: ({ attendance }) => (
        <div className="min-w-24">
          <p className="text-sm font-semibold text-slate-900">{attendance.rate}%</p>
          <ProgressBar className="mt-1" value={attendance.rate} label="Term attendance" tone={attendance.rate >= 90 ? 'success' : 'warning'} />
        </div>
      ),
    },
    { key: 'today', header: 'Today', render: ({ attendance }) => <AttendanceBadge status={attendance.today} /> },
    {
      key: 'actions',
      header: 'Actions',
      isActions: true,
      render: ({ student }) => (
        <Button size="sm" variant="secondary" icon={CalendarCheck} to={`/teacher/attendance?class=${student.classId}`}>
          Mark attendance<span className="sr-only"> for {student.name}</span>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Students" description="Everyone you teach, with today’s attendance." breadcrumbs={[{ label: 'Dashboard', to: '/teacher' }, { label: 'Students' }]} />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <SearchField label="Search students" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name or student number" className="sm:col-span-2 lg:col-span-1" />
        <FilterSelect
          id="filter-class"
          label="Class"
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          options={[{ value: 'all', label: 'All classes' }, ...classIds.map((id) => ({ value: id, label: CLASSES[id].name }))]}
        />
        <FilterSelect id="filter-today" label="Today’s attendance" value={status} onChange={(e) => setStatus(e.target.value)} options={STATUS_OPTIONS} />
      </div>
      <p className="mb-3 text-sm text-slate-600" role="status" aria-live="polite">
        Showing {rows.length} of {all.length} students
      </p>

      {rows.length === 0 ? <NoResults query={query} onClear={clear} /> : <DataTable caption="Students" columns={columns} rows={rows} getRowKey={(r) => r.student.id} />}
    </>
  );
}
