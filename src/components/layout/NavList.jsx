import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';
import { cn } from '../../utils/cn';

/**
 * Role navigation. `collapsed` hides labels visually (they stay available to screen readers)
 * for the tablet icon rail. Active page = filled background + left bar + aria-current.
 */
export function NavList({ role, collapsed = false, onNavigate }) {
  return (
    <nav aria-label="Main">
      <ul className="space-y-1">
        {NAV_ITEMS[role].map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              title={collapsed ? label : undefined}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'relative flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors',
                  isActive ? 'bg-brand-50 text-brand-900' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span aria-hidden="true" className={cn('absolute inset-y-2 left-0 w-1 rounded-r bg-brand-700', !isActive && 'hidden')} />
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className={cn(collapsed && 'sr-only lg:not-sr-only')}>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
