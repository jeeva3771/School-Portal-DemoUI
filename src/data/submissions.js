// Seed submissions. `status`: 'submitted' (awaiting grading) | 'graded'.

const submitted = (assignmentId, studentId, fileName, submittedAt, note = '') => ({
  id: `sub-${assignmentId}-${studentId}`,
  assignmentId,
  studentId,
  fileName,
  fileSize: 180_000 + (fileName.length % 7) * 60_000,
  note,
  submittedAt,
  status: 'submitted',
  score: null,
  feedback: '',
  gradedAt: null,
});

const graded = (assignmentId, studentId, fileName, submittedAt, score, feedback, gradedAt, note = '') => ({
  ...submitted(assignmentId, studentId, fileName, submittedAt, note),
  status: 'graded',
  score,
  feedback,
  gradedAt,
});

export const SEED_SUBMISSIONS = [
  // as-101 · 9B Quadratics (Maya has NOT submitted — that's demo flow 1)
  submitted('as-101', 'stu-noah', 'noah-quadratics.pdf', '2026-12-11T16:42:00'),
  submitted(
    'as-101',
    'stu-zara',
    'zara_quadratic_set.pdf',
    '2026-12-12T09:15:00',
    'Question 7 was tricky, so I showed two methods.',
  ),

  // as-106 · 9B Linear Functions (graded + one late/pending)
  graded(
    'as-106',
    'stu-maya',
    'maya-linear-functions.pdf',
    '2026-12-07T19:05:00',
    18,
    'Excellent graphing and clear working throughout. Re-check the intercept on question 6.',
    '2026-12-09T10:20:00',
  ),
  graded('as-106', 'stu-noah', 'noah-linear.pdf', '2026-12-08T07:50:00', 16, 'Good method. Watch sign errors in Q4.', '2026-12-09T10:40:00'),
  graded('as-106', 'stu-lucas', 'lucas-worksheet.pdf', '2026-12-08T08:10:00', 14, 'Solid start; practise gradient from two points.', '2026-12-09T11:00:00'),
  graded('as-106', 'stu-isla', 'isla-linear-functions.pdf', '2026-12-06T15:30:00', 19, 'Outstanding accuracy and presentation.', '2026-12-09T11:15:00'),
  submitted('as-106', 'stu-zara', 'zara-linear-worksheet.pdf', '2026-12-09T08:05:00', 'Sorry this is late — I was unwell on Monday.'),

  // 9A
  submitted('as-201', 'stu-ava', 'ava-fractions-quiz.pdf', '2026-12-11T14:20:00'),
  submitted('as-201', 'stu-mateo', 'mateo_fractions.pdf', '2026-12-11T17:45:00'),
  graded('as-201', 'stu-sofia', 'sofia-fractions.pdf', '2026-12-10T12:00:00', 17, 'Very clear simplification steps.', '2026-12-12T09:30:00'),
  submitted('as-202', 'stu-hannah', 'hannah-simultaneous.pdf', '2026-12-13T10:30:00'),

  // 10A
  submitted('as-301', 'stu-elijah', 'elijah_projectile_lab.docx', '2026-12-13T18:10:00'),
  submitted('as-301', 'stu-nadia', 'nadia-projectile-lab.pdf', '2026-12-12T20:25:00'),
  graded('as-302', 'stu-elijah', 'elijah-energy.pdf', '2026-12-08T16:00:00', 18, 'Great use of conservation of energy.', '2026-12-10T09:00:00'),
  graded('as-302', 'stu-nadia', 'nadia-energy.pdf', '2026-12-08T17:20:00', 20, 'Flawless.', '2026-12-10T09:05:00'),
  graded('as-302', 'stu-caleb', 'caleb-energy.pdf', '2026-12-09T07:55:00', 15, 'Check units in Q5 and Q7.', '2026-12-10T09:10:00'),
  graded('as-302', 'stu-grace', 'grace-energy.pdf', '2026-12-08T21:00:00', 17, 'Good reasoning; show intermediate steps.', '2026-12-10T09:15:00'),

  // Maya's other work
  submitted('as-104', 'stu-maya', 'maya-industrial-revolution-sources.docx', '2026-12-10T18:35:00', 'I focused on reliability in the second paragraph.'),
  graded(
    'as-107',
    'stu-maya',
    'maya-poetry-analysis.pdf',
    '2026-12-03T20:10:00',
    21,
    'Perceptive comments on tone. Develop how imagery shifts across stanzas.',
    '2026-12-07T13:00:00',
  ),
  graded(
    'as-108',
    'stu-maya',
    'maya-newton-prep.pdf',
    '2026-12-01T18:00:00',
    14,
    'Review the difference between mass and weight, and Newton’s third law pairs.',
    '2026-12-04T09:00:00',
  ),
  graded('as-110', 'stu-maya', 'maya-flowcharts.pdf', '2026-11-26T17:40:00', 19, 'Beautifully structured flowcharts.', '2026-11-30T10:00:00'),

  // Leo (Grade 5A)
  graded('as-501', 'stu-leo', 'leo-reading-log.pdf', '2026-12-11T08:00:00', 9, 'Lovely reading choices, Leo!', '2026-12-12T09:00:00'),
  graded('as-502', 'stu-leo', 'leo-fractions.pdf', '2026-12-10T08:00:00', 7, 'Practise finding common denominators.', '2026-12-11T09:00:00'),
  graded('as-507', 'stu-leo', 'leo-community-map.pdf', '2026-12-02T08:00:00', 8, 'Great detail on your map.', '2026-12-05T09:00:00'),
];
