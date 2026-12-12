import { CalendarDays, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { DEMO_TODAY } from '../../config/demo';
import { formatDateWithWeekday } from '../../utils/dates';
import { Brand } from './Brand';
import { UserMenu } from './UserMenu';

const iconButton =
  'inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100';

export function TopBar({ onOpenMenu, railExpanded, onToggleRail }) {
  return (
    <div className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-slate-200 bg-white/95 px-3 backdrop-blur sm:px-6">
      {/* Phones: compact menu button */}
      <button type="button" onClick={onOpenMenu} className={`${iconButton} md:hidden`} aria-haspopup="dialog">
        <Menu className="h-6 w-6" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>
      {/* Tablets: expand / collapse the icon rail */}
      <button
        type="button"
        onClick={onToggleRail}
        className={`${iconButton} hidden md:inline-flex lg:hidden`}
        aria-expanded={railExpanded}
        aria-controls="app-sidebar"
      >
        {railExpanded ? <PanelLeftClose className="h-5 w-5" aria-hidden="true" /> : <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />}
        <span className="sr-only">{railExpanded ? 'Collapse navigation' : 'Expand navigation'}</span>
      </button>

      <div className="md:hidden">
        <Brand />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 sm:inline-flex">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          Demo date: {formatDateWithWeekday(DEMO_TODAY)} 2026
        </span>
        <UserMenu />
      </div>
    </div>
  );
}
