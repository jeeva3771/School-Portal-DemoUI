import { cn } from '../../utils/cn';
import { formatDate, formatWeekday } from '../../utils/dates';
import { ATTENDANCE } from './StatusBadges';

const TONE_BOX = {
  success: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  warning: 'border-amber-300 bg-amber-50 text-amber-900',
  danger: 'border-red-300 bg-red-50 text-red-800',
  neutral: 'border-slate-200 bg-slate-50 text-slate-700',
};

/** Last five school days: weekday, date, icon and the status in words. */
export function AttendanceStrip({ days }) {
  return (
    <ul className="grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Attendance for the last five school days">
      {days.map(({ date, status }) => {
        const { tone, icon: Icon, label } = ATTENDANCE[status];
        return (
          <li key={date} className={cn('flex min-w-0 flex-col items-center rounded-lg border px-1 py-2 text-center', TONE_BOX[tone])}>
            <span className="text-xs font-semibold">{formatWeekday(date)}</span>
            <span className="text-[11px] opacity-80">{formatDate(date)}</span>
            <Icon className="my-1 h-4 w-4" aria-hidden="true" />
            <span className="text-[11px] font-semibold leading-tight">{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
