import { RotateCcw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { ROLE_META } from '../../config/demo';
import { cn } from '../../utils/cn';
import { Avatar } from '../ui';
import { Brand } from './Brand';
import { NavList } from './NavList';

/**
 * Desktop (lg+): full sidebar. Tablet (md): icon rail that expands as an overlay.
 * A spacer reserves the rail width so the page content never jumps.
 */
export function Sidebar({ expanded, onCollapse }) {
  const { user } = useAuth();
  const { resetDemo } = useSchoolData();
  const collapsed = !expanded;

  return (
    <>
      <div aria-hidden="true" className="hidden w-[4.5rem] shrink-0 md:block lg:w-64" />
      {expanded && <div className="fixed inset-0 z-30 hidden bg-slate-900/40 md:block lg:hidden" onClick={onCollapse} aria-hidden="true" />}
      <aside
        id="app-sidebar"
        aria-label="Sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-slate-200 bg-white md:flex',
          expanded ? 'w-64 shadow-pop lg:shadow-none' : 'w-[4.5rem] lg:w-64',
        )}
      >
        <div className="flex h-16 shrink-0 items-center border-b border-slate-100 px-4">
          <Brand collapsed={collapsed} />
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <NavList role={user.role} collapsed={collapsed} onNavigate={onCollapse} />
        </div>
        <div className="space-y-3 border-t border-slate-100 p-3">
          <div className={cn('flex items-center gap-3 rounded-lg bg-slate-50 p-2', collapsed && 'justify-center lg:justify-start')}>
            <Avatar name={user.name} size="sm" />
            <div className={cn('min-w-0 text-sm leading-tight', collapsed && 'sr-only lg:not-sr-only')}>
              <p className="truncate font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-600">{ROLE_META[user.role].label}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            title={collapsed ? 'Reset demo data' : undefined}
            className={cn('flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100', collapsed && 'justify-center lg:justify-start')}
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className={cn(collapsed && 'sr-only lg:not-sr-only')}>Reset demo data</span>
          </button>
        </div>
      </aside>
    </>
  );
}
