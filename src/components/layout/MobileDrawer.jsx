import { useEffect, useRef } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { ROLE_META } from '../../config/demo';
import { Avatar } from '../ui';
import { Brand } from './Brand';
import { NavList } from './NavList';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Phone navigation: a slide-over dialog with focus trap, Esc to close and focus return. */
export function MobileDrawer({ onClose }) {
  const { user } = useAuth();
  const { resetDemo } = useSchoolData();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = panelRef.current.querySelectorAll(FOCUSABLE);
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="animate-fade-up absolute inset-y-0 left-0 flex w-[85%] max-w-xs flex-col bg-white shadow-pop"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
          <Brand />
          <button ref={closeRef} type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-slate-100">
            <X className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <NavList role={user.role} onNavigate={onClose} />
        </div>
        <div className="space-y-3 border-t border-slate-100 p-3">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-2">
            <Avatar name={user.name} size="sm" />
            <div className="min-w-0 text-sm leading-tight">
              <p className="truncate font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-600">{ROLE_META[user.role].label}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              resetDemo();
              onClose();
            }}
            className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset demo data
          </button>
        </div>
      </div>
    </div>
  );
}
