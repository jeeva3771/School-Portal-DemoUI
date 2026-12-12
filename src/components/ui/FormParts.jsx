import { XCircle } from 'lucide-react';
import { fieldId } from '../../hooks/useForm';
import { cn } from '../../utils/cn';
import { pluralize } from '../../utils/format';

/** Lists every problem with links that jump to the field. Rendered only when errors exist. */
export function ErrorSummary({ errors, labels = {} }) {
  const entries = Object.entries(errors);
  if (!entries.length) return null;
  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-950">
      <p className="flex items-center gap-2 font-semibold">
        <XCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
        {pluralize(entries.length, 'thing')} to fix before you continue
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-9">
        {entries.map(([name, message]) => (
          <li key={name}>
            <a
              href={`#${fieldId(name)}`}
              className="font-medium underline underline-offset-2"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(fieldId(name))?.focus();
              }}
            >
              {labels[name] ?? name}
            </a>
            : {message}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sticky action bar on phones so the primary action is always reachable. */
export function FormActions({ children, className }) {
  return (
    <div
      className={cn(
        'sticky bottom-0 z-10 -mx-4 flex flex-col-reverse gap-2 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:p-0 sm:pt-2',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function RequiredNote() {
  return (
    <p className="text-sm text-slate-600">
      <span aria-hidden="true" className="font-semibold text-red-700">
        *
      </span>{' '}
      Required field
    </p>
  );
}
