import { createContext, useContext, useMemo, useReducer, useRef } from 'react';
import { DEMO_NOW, DEMO_TODAY } from '../config/demo';
import { ACTION, createInitialState, schoolReducer } from '../store/schoolReducer';

const SchoolDataContext = createContext(null);

/**
 * In-memory "backend" for the prototype. State lives only in React, so a page reload
 * returns to the seed data. Action helpers build complete records and return them,
 * so screens can show confirmation states from the saved result.
 */
export function SchoolDataProvider({ children }) {
  const [state, dispatch] = useReducer(schoolReducer, undefined, createInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const actions = useMemo(
    () => ({
      submitAssignment({ assignmentId, studentId, file, note }) {
        const submission = {
          id: `sub-${assignmentId}-${studentId}`,
          assignmentId,
          studentId,
          fileName: file.name,
          fileSize: file.size,
          note: note.trim(),
          submittedAt: `${DEMO_TODAY}T${DEMO_NOW}:00`,
          status: 'submitted',
          score: null,
          feedback: '',
          gradedAt: null,
        };
        dispatch({ type: ACTION.SUBMIT_ASSIGNMENT, submission });
        return submission;
      },
      gradeSubmission({ id, score, feedback }) {
        const gradedAt = `${DEMO_TODAY}T${DEMO_NOW}:00`;
        dispatch({ type: ACTION.GRADE_SUBMISSION, id, score, feedback: feedback.trim(), gradedAt });
        return { id, score, gradedAt };
      },
      createAssignment(data) {
        const assignment = { ...data, id: `as-n${stateRef.current.assignments.length + 1}`, teacherId: 'tch-okafor' };
        dispatch({ type: ACTION.CREATE_ASSIGNMENT, assignment });
        return assignment;
      },
      saveAttendance({ date, records }) {
        dispatch({ type: ACTION.SAVE_ATTENDANCE, date, records });
      },
      sendEnquiry({ childId, topic, message }) {
        const enquiry = {
          id: `ENQ-${1038 + stateRef.current.enquiries.length + 1}`,
          childId,
          topic,
          message: message.trim(),
          sentAt: `${DEMO_TODAY}T${DEMO_NOW}:00`,
          status: 'sent',
        };
        dispatch({ type: ACTION.SEND_ENQUIRY, enquiry });
        return enquiry;
      },
      resetDemo() {
        dispatch({ type: ACTION.RESET });
      },
    }),
    [],
  );

  const value = useMemo(() => ({ state, ...actions }), [state, actions]);
  return <SchoolDataContext.Provider value={value}>{children}</SchoolDataContext.Provider>;
}

export function useSchoolData() {
  const ctx = useContext(SchoolDataContext);
  if (!ctx) throw new Error('useSchoolData must be used inside <SchoolDataProvider>');
  return ctx;
}
