import { GraduationCap } from 'lucide-react';
import { SCHOOL_NAME } from '../../config/demo';
import { cn } from '../../utils/cn';

export function Brand({ collapsed = false, inverted = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', inverted ? 'bg-white/15 text-white' : 'bg-brand-700 text-white')}>
        <GraduationCap className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className={cn('leading-tight', collapsed && 'sr-only lg:not-sr-only')}>
        <span className={cn('block text-base font-bold', inverted ? 'text-white' : 'text-slate-900')}>{SCHOOL_NAME.split(' ')[0]}</span>
        <span className={cn('block text-xs font-medium', inverted ? 'text-brand-100' : 'text-slate-600')}>Academy Portal</span>
      </span>
    </div>
  );
}
