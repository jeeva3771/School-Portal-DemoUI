export const ENQUIRY_TOPICS = [
  { value: 'attendance', label: 'Attendance and absences', department: 'Attendance Office' },
  { value: 'grades', label: 'Grades and reports', department: 'Academic Office' },
  { value: 'homework', label: 'Homework and assignments', department: 'Academic Office' },
  { value: 'wellbeing', label: 'Health and wellbeing', department: 'Student Support Team' },
  { value: 'transport', label: 'Transport and pick-up', department: 'Operations Office' },
  { value: 'fees', label: 'Fees and payments', department: 'Finance Office' },
  { value: 'other', label: 'Something else', department: 'Front Office' },
];

export const SEED_ENQUIRIES = [
  {
    id: 'ENQ-1038',
    childId: 'stu-leo',
    topic: 'transport',
    message: 'Could Leo be dropped at the Maple Street stop from January? We are moving house over the break.',
    sentAt: '2026-12-02T09:12:00',
    status: 'replied',
  },
];
