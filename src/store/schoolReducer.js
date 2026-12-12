import {
  SEED_ASSIGNMENTS,
  SEED_SUBMISSIONS,
  SEED_ATTENDANCE_OVERRIDES,
  SEED_ENQUIRIES,
} from '../data';

export const ACTION = {
  SUBMIT_ASSIGNMENT: 'submitAssignment',
  GRADE_SUBMISSION: 'gradeSubmission',
  CREATE_ASSIGNMENT: 'createAssignment',
  SAVE_ATTENDANCE: 'saveAttendance',
  SEND_ENQUIRY: 'sendEnquiry',
  RESET: 'reset',
};

/** Fresh copy of the seed data — used on load and by "Reset demo data". */
export function createInitialState() {
  return {
    assignments: [...SEED_ASSIGNMENTS],
    submissions: [...SEED_SUBMISSIONS],
    attendanceOverrides: Object.fromEntries(
      Object.entries(SEED_ATTENDANCE_OVERRIDES).map(([date, records]) => [date, { ...records }]),
    ),
    enquiries: [...SEED_ENQUIRIES],
  };
}

export function schoolReducer(state, action) {
  switch (action.type) {
    case ACTION.SUBMIT_ASSIGNMENT: {
      const others = state.submissions.filter((s) => s.id !== action.submission.id);
      return { ...state, submissions: [action.submission, ...others] };
    }
    case ACTION.GRADE_SUBMISSION:
      return {
        ...state,
        submissions: state.submissions.map((s) =>
          s.id === action.id
            ? { ...s, status: 'graded', score: action.score, feedback: action.feedback, gradedAt: action.gradedAt }
            : s,
        ),
      };
    case ACTION.CREATE_ASSIGNMENT:
      return { ...state, assignments: [action.assignment, ...state.assignments] };
    case ACTION.SAVE_ATTENDANCE:
      return {
        ...state,
        attendanceOverrides: {
          ...state.attendanceOverrides,
          [action.date]: { ...(state.attendanceOverrides[action.date] ?? {}), ...action.records },
        },
      };
    case ACTION.SEND_ENQUIRY:
      return { ...state, enquiries: [action.enquiry, ...state.enquiries] };
    case ACTION.RESET:
      return createInitialState();
    default:
      return state;
  }
}
