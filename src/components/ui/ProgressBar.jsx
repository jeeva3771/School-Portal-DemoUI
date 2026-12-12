import { cn } from '../../utils/cn';

const FILL = { brand: 'bg-brand-700', success: 'bg-emerald-600', warning: 'bg-amber-600', danger: 'bg-red-600' };

/** Value is always also printed as text by the caller; the bar is a visual aid. */
export function ProgressBar({ value, label, tone = 'brand', className }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-slate-200', className)}
    >
      <div className={cn('h-full rounded-full', FILL[tone])} style={{ width: `${clamped}%` }} />
    </div>
  );
}

/** Pick a tone from a percentage score. */
export const toneForPercent = (p) => (p >= 80 ? 'success' : p >= 70 ? 'brand' : p >= 60 ? 'warning' : 'danger');
