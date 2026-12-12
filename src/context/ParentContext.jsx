import { createContext, useContext, useMemo, useState } from 'react';
import { USERS, getStudent } from '../data';

const ParentContext = createContext(null);

/** Holds the parent's selected child so the dashboard and report stay in sync. */
export function ParentProvider({ children }) {
  const childIds = USERS.parent.childIds;
  const [selectedChildId, setSelectedChildId] = useState(childIds[0]);

  const value = useMemo(
    () => ({
      children: childIds.map(getStudent),
      selectedChild: getStudent(selectedChildId),
      selectChild: setSelectedChildId,
    }),
    [childIds, selectedChildId],
  );
  return <ParentContext.Provider value={value}>{children}</ParentContext.Provider>;
}

export function useParent() {
  const ctx = useContext(ParentContext);
  if (!ctx) throw new Error('useParent must be used inside <ParentProvider>');
  return ctx;
}
