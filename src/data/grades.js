// Term report-card data per student (parent "Report" view). Recent assessments are derived from submissions.

export const TERM_GRADES = {
  'stu-maya': {
    summary: 'Maya is a conscientious student who contributes thoughtfully in class. Priority for next term: Physics problem-solving and finishing Geography coursework on time.',
    subjects: [
      { subject: 'Mathematics', teacher: 'Mr. D. Okafor', percent: 88, classAverage: 76, trend: 'up', comment: 'Strong algebra. Keep showing full working.' },
      { subject: 'English Literature', teacher: 'Ms. A. Hartley', percent: 81, classAverage: 74, trend: 'steady', comment: 'Perceptive analysis; develop essay structure.' },
      { subject: 'Physics', teacher: 'Dr. H. Park', percent: 71, classAverage: 72, trend: 'down', comment: 'Needs more practice with forces calculations.' },
      { subject: 'History', teacher: 'Mr. T. Brooks', percent: 90, classAverage: 78, trend: 'up', comment: 'Excellent source evaluation.' },
      { subject: 'Computer Science', teacher: 'Ms. L. Reyes', percent: 94, classAverage: 80, trend: 'steady', comment: 'Outstanding logic and clear code.' },
      { subject: 'Geography', teacher: 'Ms. R. Vance', percent: 68, classAverage: 75, trend: 'down', comment: 'Coursework outstanding; please submit the map project.' },
    ],
  },
  'stu-leo': {
    summary: 'Leo is enthusiastic and creative. He would benefit from regular practice with fractions and from keeping up with his attendance.',
    subjects: [
      { subject: 'English', teacher: 'Ms. C. Rivera', percent: 78, classAverage: 77, trend: 'steady', comment: 'Reading with growing confidence.' },
      { subject: 'Mathematics', teacher: 'Ms. C. Rivera', percent: 69, classAverage: 76, trend: 'down', comment: 'Needs support with fractions and times tables.' },
      { subject: 'Science', teacher: 'Ms. C. Rivera', percent: 85, classAverage: 79, trend: 'up', comment: 'Curious and asks great questions.' },
      { subject: 'Social Studies', teacher: 'Ms. C. Rivera', percent: 82, classAverage: 78, trend: 'steady', comment: 'Careful, detailed map work.' },
      { subject: 'Art', teacher: 'Mr. J. Bell', percent: 91, classAverage: 82, trend: 'up', comment: 'Wonderful use of colour.' },
      { subject: 'Music', teacher: 'Ms. P. Alvarez', percent: 88, classAverage: 81, trend: 'steady', comment: 'Keen member of the choir.' },
    ],
  },
};
