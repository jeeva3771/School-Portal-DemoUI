import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppShell from '../components/layout/AppShell';
import RequireRole from './RequireRole';

import SignInPage from '../features/auth/SignInPage';

import StudentDashboard from '../features/student/StudentDashboard';
import AssignmentsPage from '../features/student/AssignmentsPage';
import AssignmentDetailPage from '../features/student/AssignmentDetailPage';
import SubmitAssignmentPage from '../features/student/SubmitAssignmentPage';

import TeacherDashboard from '../features/teacher/TeacherDashboard';
import StudentsPage from '../features/teacher/StudentsPage';
import AttendancePage from '../features/teacher/AttendancePage';
import CreateAssignmentPage from '../features/teacher/CreateAssignmentPage';
import SubmissionsPage from '../features/teacher/SubmissionsPage';
import ReviewSubmissionPage from '../features/teacher/ReviewSubmissionPage';

import ParentDashboard from '../features/parent/ParentDashboard';
import ReportPage from '../features/parent/ReportPage';
import EnquiryPage from '../features/parent/EnquiryPage';

function Home() {
  const { user } = useAuth();
  return <Navigate to={user ? `/${user.role}` : '/signin'} replace />;
}

/** Route map. Every role lives under its own guarded prefix and shares one AppShell. */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignInPage />} />

      <Route element={<RequireRole role="student" />}>
        <Route element={<AppShell />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/assignments" element={<AssignmentsPage />} />
          <Route path="/student/assignments/:assignmentId" element={<AssignmentDetailPage />} />
          <Route path="/student/assignments/:assignmentId/submit" element={<SubmitAssignmentPage />} />
        </Route>
      </Route>

      <Route element={<RequireRole role="teacher" />}>
        <Route element={<AppShell />}>
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/students" element={<StudentsPage />} />
          <Route path="/teacher/attendance" element={<AttendancePage />} />
          <Route path="/teacher/assignments/new" element={<CreateAssignmentPage />} />
          <Route path="/teacher/submissions" element={<SubmissionsPage />} />
          <Route path="/teacher/submissions/:submissionId" element={<ReviewSubmissionPage />} />
        </Route>
      </Route>

      <Route element={<RequireRole role="parent" />}>
        <Route element={<AppShell />}>
          <Route path="/parent" element={<ParentDashboard />} />
          <Route path="/parent/report" element={<ReportPage />} />
          <Route path="/parent/enquiry" element={<EnquiryPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Home />} />
    </Routes>
  );
}
