import {
  LayoutDashboard,
  ClipboardList,
  Users,
  CalendarCheck,
  FilePlus2,
  Inbox,
  FileBarChart,
  MessageSquareText,
} from 'lucide-react';

// Sidebar / drawer navigation per role. `end` = exact match only.
export const NAV_ITEMS = {
  student: [
    { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  ],
  teacher: [
    { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/teacher/students', label: 'Students', icon: Users },
    { to: '/teacher/attendance', label: 'Attendance', icon: CalendarCheck },
    { to: '/teacher/assignments/new', label: 'New assignment', icon: FilePlus2 },
    { to: '/teacher/submissions', label: 'Submissions', icon: Inbox },
  ],
  parent: [
    { to: '/parent', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/parent/report', label: 'Report', icon: FileBarChart },
    { to: '/parent/enquiry', label: 'School enquiry', icon: MessageSquareText },
  ],
};
