// audience: 'all' or an array of class ids.
export const ANNOUNCEMENTS = [
  {
    id: 'an-1',
    title: 'Early dismissal on the last day of term',
    body: 'School finishes at 12:30 on Friday 18 December. Buses depart from 12:45. After-school clubs will not run.',
    date: '2026-12-12',
    category: 'Notice',
    audience: 'all',
  },
  {
    id: 'an-2',
    title: 'Parent–teacher conferences: Grades 9 and 10',
    body: 'Book a 10-minute slot with each teacher on Thursday 17 December between 15:30 and 19:00 in the main hall.',
    date: '2026-12-11',
    category: 'Action needed',
    audience: ['9A', '9B', '10A'],
  },
  {
    id: 'an-3',
    title: 'Grade 5 winter showcase — permission slips due',
    body: 'Please return the signed permission slip by Wednesday 16 December so that Grade 5 can perform in the winter showcase.',
    date: '2026-12-10',
    category: 'Action needed',
    audience: ['5A'],
  },
  {
    id: 'an-4',
    title: 'Winter concert rehearsals',
    body: 'Choir and orchestra rehearsals move to the auditorium from Tuesday. Students should bring their music folders.',
    date: '2026-12-09',
    category: 'Event',
    audience: 'all',
  },
  {
    id: 'an-5',
    title: 'Library amnesty week',
    body: 'Return overdue library books this week with no fines. Drop-box is outside the library entrance.',
    date: '2026-12-08',
    category: 'Notice',
    audience: ['9A', '9B', '10A'],
  },
];

export const announcementsForClass = (classId) =>
  ANNOUNCEMENTS.filter((a) => a.audience === 'all' || a.audience.includes(classId)).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
