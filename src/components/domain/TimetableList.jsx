import { Coffee } from 'lucide-react';
import { cn } from '../../utils/cn';
import { lessonState } from '../../utils/dates';
import { Badge } from '../ui';

/** Today's lessons against the demo clock. Marks one lesson "Now" and the first later one "Up next". */
export function TimetableList({ entries }) {
  const firstUpcoming = entries.findIndex((e) => lessonState(e.start, e.end) === 'upcoming');
  return (
    <ol className="divide-y divide-slate-100">
      {entries.map((entry, index) => {
        const state = lessonState(entry.start, entry.end);
        const isBreak = entry.type === 'break';
        return (
          <li key={entry.id} className={cn('flex items-center gap-3 py-3', state === 'done' && 'opacity-70')}>
            <p className="w-24 shrink-0 text-sm font-semibold tabular-nums text-slate-700">
              {entry.start}–{entry.end}
            </p>
            <div className="min-w-0 flex-1">
              {isBreak ? (
                <p className="flex items-center gap-2 text-sm text-slate-600">
                  <Coffee className="h-4 w-4" aria-hidden="true" />
                  {entry.subject}
                </p>
              ) : (
                <>
                  <p className="truncate font-semibold text-slate-900">{entry.subject}</p>
                  <p className="truncate text-sm text-slate-600">
                    {entry.room} · {entry.teacher}
                  </p>
                </>
              )}
            </div>
            {!isBreak && state === 'now' && <Badge tone="info">Now</Badge>}
            {!isBreak && state === 'upcoming' && index === firstUpcoming && <Badge tone="warning">Up next</Badge>}
            {!isBreak && state === 'done' && <Badge tone="neutral">Done</Badge>}
          </li>
        );
      })}
    </ol>
  );
}
