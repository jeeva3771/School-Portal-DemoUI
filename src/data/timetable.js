// Today's timetable (the demo Monday), keyed by class.
const lesson = (start, end, subject, room, teacherId, teacher) => ({
  id: `${start}-${subject}`,
  type: 'lesson',
  start,
  end,
  subject,
  room,
  teacherId,
  teacher,
});
const pause = (start, end, subject) => ({ id: `${start}-${subject}`, type: 'break', start, end, subject });

export const TIMETABLE = {
  '9B': [
    lesson('08:30', '09:20', 'Mathematics', 'Room 204', 'tch-okafor', 'Mr. D. Okafor'),
    lesson('09:30', '10:20', 'English Literature', 'Room 112', 'tch-hartley', 'Ms. A. Hartley'),
    pause('10:20', '10:40', 'Morning break'),
    lesson('10:40', '11:30', 'Physics', 'Lab 3', 'tch-park', 'Dr. H. Park'),
    lesson('11:40', '12:30', 'History', 'Room 108', 'tch-brooks', 'Mr. T. Brooks'),
    pause('12:30', '13:20', 'Lunch'),
    lesson('13:20', '14:10', 'Computer Science', 'Lab 1', 'tch-reyes', 'Ms. L. Reyes'),
  ],
  '9A': [
    lesson('09:30', '10:20', 'Mathematics', 'Room 204', 'tch-okafor', 'Mr. D. Okafor'),
    lesson('10:40', '11:30', 'English Literature', 'Room 112', 'tch-hartley', 'Ms. A. Hartley'),
  ],
  '10A': [
    lesson('11:40', '12:30', 'Physics', 'Lab 2', 'tch-okafor', 'Mr. D. Okafor'),
    lesson('13:20', '14:10', 'Chemistry', 'Lab 3', 'tch-park', 'Dr. H. Park'),
  ],
};

/** Lessons taught by one teacher today, in time order, with their class id. */
export function getTeacherLessonsToday(teacherId) {
  return Object.entries(TIMETABLE)
    .flatMap(([classId, entries]) => entries.filter((e) => e.teacherId === teacherId).map((e) => ({ ...e, classId })))
    .sort((a, b) => a.start.localeCompare(b.start));
}
