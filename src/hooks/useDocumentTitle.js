import { useEffect } from 'react';
import { SCHOOL_NAME } from '../config/demo';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SCHOOL_NAME}` : `${SCHOOL_NAME} Portal`;
  }, [title]);
}
