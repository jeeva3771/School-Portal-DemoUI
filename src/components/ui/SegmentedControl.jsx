import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Accessible radio group styled as buttons (native radios, arrow-key navigation for free).
 * option: { value, label, icon?, activeClass? }
 */
export function SegmentedControl({ legend, hideLegend = false, name, options, value, onChange, required, error, id, className }) {
  const errorId = error ? `${id ?? name}-error` : undefined;
  return (
    <fieldset id={id} tabIndex={id ? -1 : undefined} className={cn('min-w-0 focus:outline-none', className)} aria-describedby={errorId} aria-invalid={Boolean(error) || undefined}>
      <legend className={cn(hideLegend ? 'sr-only' : 'mb-1.5 text-sm font-semibold text-slate-800')}>
        {legend}
        {required && !hideLegend && (
          <span aria-hidden="true" className="ml-0.5 text-red-700">
            *
          </span>
        )}
      </legend>
      <div className="grid auto-cols-fr grid-flow-col gap-2">
        {options.map((o) => {
          const active = value === o.value;
          const Icon = o.icon ?? (active ? Check : null);
          return (
            <label key={o.value} className="relative block min-w-0">
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={active}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  'flex min-h-11 cursor-pointer select-none items-center justify-center gap-1.5 rounded-lg border px-2 text-sm font-semibold transition-colors sm:px-3',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2',
                  active
                    ? (o.activeClass ?? 'border-brand-700 bg-brand-700 text-white')
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                )}
              >
                {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span className="truncate">{o.label}</span>
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
