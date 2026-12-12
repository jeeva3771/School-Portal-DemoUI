// Fixed "demo clock" so the mock data always lines up (a Monday during term time).
export const DEMO_TODAY = '2026-12-14';
export const DEMO_NOW = '09:40';
export const SCHOOL_NAME = 'Brightwood Academy';
export const TERM_LABEL = 'Autumn Term 2026';

export const ROLES = ['student', 'teacher', 'parent'];

export const ROLE_META = {
  student: { label: 'Student', description: 'Assignments, timetable and grades' },
  teacher: { label: 'Teacher', description: 'Classes, attendance and marking' },
  parent: { label: 'Parent', description: 'Progress reports and school contact' },
};

// Demo accounts used by the sign-in screen ("Use demo credentials").
export const DEMO_ACCOUNTS = {
  student: { email: 'maya.patel@brightwood.demo', password: 'demo1234' },
  teacher: { email: 'd.okafor@brightwood.demo', password: 'demo1234' },
  parent: { email: 'priya.patel@brightwood.demo', password: 'demo1234' },
};
