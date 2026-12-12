import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CheckCheck, Clock, Save, X } from 'lucide-react';
import { useSchoolData } from '../../context/SchoolDataContext';
import { DEMO_TODAY } from '../../config/demo';
import { CLASSES, TEACHER_CLASSES, getStudentsInClass } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isFuture, isWeekend, formatDateWithWeekday } from '../../utils/dates';
import { pluralize } from '../../utils/format';
import { Alert, Avatar, Button, Card, CardHeader, FormActions, RequiredNote, SegmentedControl, SelectField, TextField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';

const OPTIONS = [
  { value: 'present', label: 'Present', icon: Check, activeClass: 'border-emerald-700 bg-emerald-700 text-white' },
  { value: 'late', label: 'Late', icon: Clock, activeClass: 'border-amber-600 bg-amber-400 text-slate-900' },
  { value: 'absent', label: 'Absent', icon: X, activeClass: 'border-red-700 bg-red-700 text-white' },
];

const CLASS_OPTIONS = TEACHER_CLASSES.map((c) => ({ value: c.classId, label: `${CLASSES[c.classId].name} · ${c.subject}` }));

function validateHeader(classId, date) {
  const errors = {};
  if (!classId) errors.classId = 'Choose a class.';
  if (!date) errors.date = 'Choose a date.';
  else if (isFuture(date)) errors.date = 'Attendance can’t be taken for a future date.';
  else if (isWeekend(date)) errors.date = 'Choose a school day (Monday to Friday).';
  return errors;
}

export default function AttendancePage() {
  useDocumentTitle('Attendance');
  const { state, saveAttendance } = useSchoolData();
  const [params] = useSearchParams();

  const initialClass = CLASS_OPTIONS.some((o) => o.value === params.get('class')) ? params.get('class') : '';
  const loadStatuses = (cls, dt) => {
    const saved = state.attendanceOverrides[dt] ?? {};
    return Object.fromEntries(getStudentsInClass(cls).filter((s) => saved[s.id]).map((s) => [s.id, saved[s.id]]));
  };

  const [classId, setClassId] = useState(initialClass);
  const [date, setDate] = useState(DEMO_TODAY);
  const [statuses, setStatuses] = useState(() => (initialClass ? loadStatuses(initialClass, DEMO_TODAY) : {}));
  const [errors, setErrors] = useState({ students: {} });
  const [attempted, setAttempted] = useState(false);
  const [saved, setSaved] = useState(null);

  const students = classId ? getStudentsInClass(classId) : [];
  const counts = students.reduce(
    (acc, s) => {
      acc[statuses[s.id] ?? 'unmarked'] += 1;
      return acc;
    },
    { present: 0, late: 0, absent: 0, unmarked: 0 },
  );

  const revalidate = (cls, dt, st) => {
    if (!attempted) return;
    const next = validateHeader(cls, dt);
    next.students = {};
    getStudentsInClass(cls).forEach((s) => {
      if (!st[s.id]) next.students[s.id] = 'Select present, late or absent.';
    });
    setErrors(next);
  };

  const changeClass = (value) => {
    const next = loadStatuses(value, date);
    setClassId(value);
    setStatuses(value ? next : {});
    setSaved(null);
    revalidate(value, date, next);
  };

  const changeDate = (value) => {
    const next = classId ? loadStatuses(classId, value) : {};
    setDate(value);
    setStatuses(next);
    setSaved(null);
    revalidate(classId, value, next);
  };

  const setStatus = (id, value) => {
    const next = { ...statuses, [id]: value };
    setStatuses(next);
    setSaved(null);
    revalidate(classId, date, next);
  };

  const markAllPresent = () => {
    const next = Object.fromEntries(students.map((s) => [s.id, 'present']));
    setStatuses(next);
    setSaved(null);
    revalidate(classId, date, next);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setAttempted(true);
    const found = validateHeader(classId, date);
    found.students = {};
    students.forEach((s) => {
      if (!statuses[s.id]) found.students[s.id] = 'Select present, late or absent.';
    });
    setErrors(found);

    const firstMissing = students.find((s) => found.students[s.id]);
    const focusId = found.classId ? 'field-classId' : found.date ? 'field-date' : firstMissing ? `att-${firstMissing.id}` : null;
    if (focusId) {
      requestAnimationFrame(() => document.getElementById(focusId)?.focus());
      return;
    }
    saveAttendance({ date, records: statuses });
    setSaved({ classId, date, counts });
  };

  const missing = Object.keys(errors.students ?? {}).length;

  return (
    <>
      <PageHeader
        title="Take attendance"
        description="Pick a class and date, then mark each student."
        breadcrumbs={[{ label: 'Dashboard', to: '/teacher' }, { label: 'Attendance' }]}
        back={{ to: '/teacher', label: 'Back to dashboard' }}
      />

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {saved && (
          <Alert
            tone="success"
            title={`Attendance saved for ${CLASSES[saved.classId].name}`}
            actions={
              <>
                <Button size="sm" to="/teacher">
                  Back to dashboard
                </Button>
                <Button size="sm" variant="secondary" to="/teacher/students">
                  View students
                </Button>
              </>
            }
          >
            {formatDateWithWeekday(saved.date)}: {saved.counts.present} present, {saved.counts.late} late, {saved.counts.absent} absent. You can keep editing and save again.
          </Alert>
        )}

        {attempted && (errors.classId || errors.date || missing > 0) && (
          <Alert tone="danger" title="Attendance hasn’t been saved yet">
            {errors.classId || errors.date || `Choose a status for ${pluralize(missing, 'student')} (highlighted below).`}
          </Alert>
        )}

        <Card>
          <RequiredNote />
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <SelectField
              name="classId"
              label="Class"
              required
              placeholder="Select a class"
              options={CLASS_OPTIONS}
              value={classId}
              error={errors.classId}
              onChange={(e) => changeClass(e.target.value)}
            />
            <TextField name="date" label="Date" type="date" required max={DEMO_TODAY} value={date} error={errors.date} onChange={(e) => changeDate(e.target.value)} />
          </div>
        </Card>

        {classId ? (
          <Card aria-labelledby="roster-title">
            <CardHeader
              id="roster-title"
              title={`${CLASSES[classId].name} roster`}
              description={`${students.length} students`}
              action={
                <Button variant="secondary" size="sm" icon={CheckCheck} onClick={markAllPresent}>
                  Mark all present
                </Button>
              }
            />
            <p className="mb-4 flex flex-wrap gap-2 text-xs font-semibold" aria-label="Current totals">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-900 ring-1 ring-inset ring-emerald-300">{counts.present} present</span>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-900 ring-1 ring-inset ring-amber-300">{counts.late} late</span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 text-red-800 ring-1 ring-inset ring-red-300">{counts.absent} absent</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700 ring-1 ring-inset ring-slate-300">{counts.unmarked} not marked</span>
            </p>
            <ul className="divide-y divide-slate-100">
              {students.map((s) => (
                <li key={s.id} className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-3 sm:pt-1">
                    <Avatar name={s.name} />
                    <div>
                      <p className="font-semibold text-slate-900">{s.name}</p>
                      <p className="text-xs text-slate-600">{s.studentNo}</p>
                    </div>
                  </div>
                  <SegmentedControl
                    id={`att-${s.id}`}
                    name={`att-${s.id}`}
                    legend={`Attendance for ${s.name}`}
                    hideLegend
                    options={OPTIONS}
                    value={statuses[s.id] ?? ''}
                    onChange={(v) => setStatus(s.id, v)}
                    error={errors.students?.[s.id]}
                    className="sm:w-80"
                  />
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <Card className="text-center text-sm text-slate-600">
            Choose a class above to see its students. Or go back to your <Link to="/teacher" className="font-semibold text-brand-800 hover:underline">dashboard</Link>.
          </Card>
        )}

        <FormActions>
          <Button to="/teacher" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" icon={Save}>
            Save attendance
          </Button>
        </FormActions>
      </form>
    </>
  );
}
