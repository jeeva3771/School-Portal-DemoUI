// People, classes and logins. Static reference data (never mutated by the UI).

export const CLASSES = {
  '9B': { id: '9B', name: 'Grade 9B', tutor: 'Ms. A. Hartley' },
  '9A': { id: '9A', name: 'Grade 9A', tutor: 'Mr. T. Brooks' },
  '10A': { id: '10A', name: 'Grade 10A', tutor: 'Dr. H. Park' },
  '5A': { id: '5A', name: 'Grade 5A', tutor: 'Ms. C. Rivera' },
};

export const TEACHERS = {
  'tch-okafor': 'Mr. D. Okafor',
  'tch-hartley': 'Ms. A. Hartley',
  'tch-park': 'Dr. H. Park',
  'tch-brooks': 'Mr. T. Brooks',
  'tch-reyes': 'Ms. L. Reyes',
  'tch-vance': 'Ms. R. Vance',
  'tch-rivera': 'Ms. C. Rivera',
};

export const STUDENTS = [
  { id: 'stu-maya', name: 'Maya Patel', classId: '9B', studentNo: 'BW-2031' },
  { id: 'stu-noah', name: 'Noah Kim', classId: '9B', studentNo: 'BW-2032' },
  { id: 'stu-zara', name: 'Zara Ahmed', classId: '9B', studentNo: 'BW-2033' },
  { id: 'stu-lucas', name: 'Lucas Fernandez', classId: '9B', studentNo: 'BW-2034' },
  { id: 'stu-isla', name: 'Isla Thompson', classId: '9B', studentNo: 'BW-2035' },
  { id: 'stu-omar', name: 'Omar Hassan', classId: '9B', studentNo: 'BW-2036' },
  { id: 'stu-ava', name: 'Ava Chen', classId: '9A', studentNo: 'BW-2011' },
  { id: 'stu-mateo', name: 'Mateo Rossi', classId: '9A', studentNo: 'BW-2012' },
  { id: 'stu-sofia', name: 'Sofia Nguyen', classId: '9A', studentNo: 'BW-2013' },
  { id: 'stu-jamal', name: 'Jamal Carter', classId: '9A', studentNo: 'BW-2014' },
  { id: 'stu-hannah', name: 'Hannah Weber', classId: '9A', studentNo: 'BW-2015' },
  { id: 'stu-elijah', name: 'Elijah Stone', classId: '10A', studentNo: 'BW-1021' },
  { id: 'stu-nadia', name: 'Nadia Rahman', classId: '10A', studentNo: 'BW-1022' },
  { id: 'stu-caleb', name: 'Caleb Owens', classId: '10A', studentNo: 'BW-1023' },
  { id: 'stu-grace', name: 'Grace Liu', classId: '10A', studentNo: 'BW-1024' },
  { id: 'stu-leo', name: 'Leo Patel', classId: '5A', studentNo: 'BW-5107' },
].map((s) => ({ ...s, firstName: s.name.split(' ')[0] }));

export const getStudent = (id) => STUDENTS.find((s) => s.id === id);
export const getStudentsInClass = (classId) => STUDENTS.filter((s) => s.classId === classId);

/** What the signed-in teacher teaches (class + subject pairs). */
export const TEACHER_CLASSES = [
  { id: '9B-math', classId: '9B', subject: 'Mathematics', room: 'Room 204' },
  { id: '9A-math', classId: '9A', subject: 'Mathematics', room: 'Room 204' },
  { id: '10A-phys', classId: '10A', subject: 'Physics', room: 'Lab 2' },
];

export const TEACHER_SUBJECTS = ['Mathematics', 'Physics'];

/** Demo logins — one per role. */
export const USERS = {
  student: {
    id: 'usr-maya',
    role: 'student',
    name: 'Maya Patel',
    firstName: 'Maya',
    email: 'maya.patel@brightwood.demo',
    studentId: 'stu-maya',
  },
  teacher: {
    id: 'tch-okafor',
    role: 'teacher',
    name: 'Mr. Daniel Okafor',
    firstName: 'Daniel',
    email: 'd.okafor@brightwood.demo',
    teacherId: 'tch-okafor',
  },
  parent: {
    id: 'par-priya',
    role: 'parent',
    name: 'Priya Patel',
    firstName: 'Priya',
    email: 'priya.patel@brightwood.demo',
    childIds: ['stu-maya', 'stu-leo'],
  },
};
