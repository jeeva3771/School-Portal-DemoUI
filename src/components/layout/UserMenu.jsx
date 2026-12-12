import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, LogOut, Repeat } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES, ROLE_META } from '../../config/demo';
import { cn } from '../../utils/cn';
import { Avatar } from '../ui';

/** Account menu: shows who is signed in, switches demo role, signs out. */
export function UserMenu() {
  const { user, switchRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (role) => {
    setOpen(false);
    if (role !== user.role) {
      switchRole(role);
      navigate(`/${role}`);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="user-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-2 rounded-lg px-2 hover:bg-slate-100"
      >
        <Avatar name={user.name} size="sm" />
        <span className="hidden text-left text-sm leading-tight sm:block">
          <span className="block font-semibold text-slate-900">{user.name}</span>
          <span className="block text-xs text-slate-600">{ROLE_META[user.role].label}</span>
        </span>
        <span className="sr-only sm:hidden">Account menu, {ROLE_META[user.role].label}</span>
        <ChevronDown className={cn('h-4 w-4 text-slate-600 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <div id="user-menu" className="animate-fade-up absolute right-0 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-pop">
          <div className="px-3 py-2">
            <p className="font-semibold text-slate-900">{user.name}</p>
            <p className="truncate text-sm text-slate-600">{user.email}</p>
          </div>
          <div className="my-1 border-t border-slate-100" />
          <p className="flex items-center gap-2 px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
            Switch role (demo)
          </p>
          <ul>
            {ROLES.map((role) => (
              <li key={role}>
                <button
                  type="button"
                  onClick={() => choose(role)}
                  aria-current={role === user.role ? 'true' : undefined}
                  className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span>{ROLE_META[role].label} view</span>
                  {role === user.role && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-800">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="my-1 border-t border-slate-100" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              signOut();
              navigate('/signin');
            }}
            className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
