import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, FilePlus2, Inbox, School, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { DEMO_TODAY } from '../../config/demo';
import { CLASSES, TEACHER_CLASSES, getStudentsInClass, getTeacherLessonsToday } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { selectAttendanceTaken, selectPendingSubmissions } from '../../store/selectors';
import { formatDateTime, formatLongDate, greeting, lessonState } from '../../utils/dates';
import { Alert, Avatar, Badge, Button, Card, CardHeader, CardLink, EmptyState, StatCard } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';
import { LateBadge } from '../../components/domain/StatusBadges';

export default function TeacherDashboard() {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();
  const { state } = useSchoolData();

  const lessons = getTeacherLessonsToday(user.teacherId);
  const pending = selectPendingSubmissions(state, user.teacherId);

  const classCards = TEACHER_CLASSES.map((tc) => {
    const lesson = lessons.find((l) => l.classId === tc.classId && l.subject === tc.subject);
    return {
      ...tc,
      lesson,
      lessonState: lesson ? lessonState(lesson.start, lesson.end) : null,
      taken: selectAttendanceTaken(state, tc.classId, DEMO_TODAY),
      studentCount: getStudentsInClass(tc.classId).length,
    };
  });

  const outstanding = classCards.filter((c) => !c.taken);
  const overdueRegisters = outstanding.filter((c) => c.lessonState === 'now' || c.lessonState === 'done');
  const totalStudents = classCards.reduce((sum, c) => sum + c.studentCount, 0);

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.firstName}`}
        description={formatLongDate(DEMO_TODAY)}
        breadcrumbs={[{ label: 'Dashboard' }]}
        actions={
          <Button to="/teacher/assignments/new" icon={FilePlus2}>
            New assignment
          </Button>
        }
      />

      {overdueRegisters.map((c) => (
        <Alert
          key={c.id}
          tone="warning"
          className="mb-4"
          title={`Attendance not taken for ${CLASSES[c.classId].name} ${c.subject}`}
          actions={
            <Button size="sm" to={`/teacher/attendance?class=${c.classId}`} icon={CalendarCheck}>
              Take attendance
            </Button>
          }
        >
          The {c.lesson.start} lesson is {c.lessonState === 'now' ? 'in progress' : 'finished'}.
        </Alert>
      ))}

      <div className="mb-6 mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Classes today" value={lessons.length} hint="lessons on your timetable" icon={School} />
        <StatCard label="Awaiting grading" value={pending.length} hint="submissions" icon={Inbox} tone={pending.length ? 'warning' : 'success'} />
        <StatCard label="Registers open" value={outstanding.length} hint="attendance not taken" icon={CalendarCheck} tone={outstanding.length ? 'warning' : 'success'} />
        <StatCard label="Students" value={totalStudents} hint={`across ${TEACHER_CLASSES.length} classes`} icon={Users} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section aria-labelledby="classes-title" className="lg:col-span-3">
          <h2 id="classes-title" className="mb-3 text-base font-semibold text-slate-900">
            Assigned classes
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {classCards.map((c) => (
              <li key={c.id}>
                <Card as="div" className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{CLASSES[c.classId].name}</p>
                      <p className="text-sm text-slate-600">
                        {c.subject} · {c.room}
                      </p>
                    </div>
                    {c.taken ? (
                      <Badge tone="success" icon={CheckCircle2}>
                        Register taken
                      </Badge>
                    ) : (
                      <Badge tone="warning" icon={CalendarCheck}>
                        Register open
                      </Badge>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-slate-700">
                    {c.studentCount} students
                    {c.lesson && (
                      <>
                        {' '}
                        · Today {c.lesson.start}–{c.lesson.end}
                        {c.lessonState === 'now' && <span className="ml-2 font-semibold text-brand-800">(in progress)</span>}
                      </>
                    )}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 pt-1">
                    <Button size="sm" variant={c.taken ? 'secondary' : 'primary'} to={`/teacher/attendance?class=${c.classId}`} icon={CalendarCheck}>
                      {c.taken ? 'Review attendance' : 'Take attendance'}
                    </Button>
                    <Button size="sm" variant="secondary" to={`/teacher/students?class=${c.classId}`} icon={Users}>
                      Students
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <Card aria-labelledby="pending-title" className="lg:col-span-2">
          <CardHeader
            id="pending-title"
            title="Pending submissions"
            description={`${pending.length} waiting for a grade`}
            action={<CardLink to="/teacher/submissions">View all</CardLink>}
          />
          {pending.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="All caught up" description="Every submission has been graded." />
          ) : (
            <ul className="divide-y divide-slate-100">
              {pending.slice(0, 5).map(({ submission, assignment, student }) => (
                <li key={submission.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <Avatar name={student.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">{student.name}</p>
                    <p className="truncate text-sm text-slate-600">{assignment.title}</p>
                    <p className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      {student.classId} · {formatDateTime(submission.submittedAt)}
                      {submission.submittedAt.slice(0, 10) > assignment.dueDate && <LateBadge />}
                    </p>
                  </div>
                  <Button size="sm" variant="secondary" to={`/teacher/submissions/${submission.id}`}>
                    Review<span className="sr-only"> {student.name}’s {assignment.title}</span>
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {pending.length > 5 && (
            <p className="mt-3 text-sm text-slate-600">
              +{pending.length - 5} more in <Link to="/teacher/submissions" className="font-semibold text-brand-800 hover:underline">Submissions</Link>
            </p>
          )}
        </Card>
      </div>
    </>
  );
}
