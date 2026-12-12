import { AlertCircle, Search } from 'lucide-react';
import { cn } from '../../utils/cn';
import { fieldId } from '../../hooks/useForm';

/**
 * Shared label + hint + error wrapper. Every control gets a persistent visible label,
 * a required marker (* plus screen-reader text) and an inline error beside the input.
 */
export function FieldShell({ name, label, required, hint, error, className, children, counter }) {
  const id = fieldId(name);
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : (
          <span className="ml-1 font-normal text-slate-600">(optional)</span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="mb-1.5 text-sm text-slate-600">
          {hint}
        </p>
      )}
      {children({ id, describedBy, invalid: Boolean(error) })}
      <div className="mt-1.5 flex items-start justify-between gap-3">
        {error ? (
          <p id={errorId} className="flex items-start gap-1.5 text-sm font-medium text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : (
          <span />
        )}
        {counter}
      </div>
    </div>
  );
}

export function TextField({ name, label, required, hint, error, className, suffix, type = 'text', ...props }) {
  return (
    <FieldShell name={name} label={label} required={required} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <div className="relative">
          <input
            id={id}
            name={name}
            type={type}
            aria-required={required || undefined}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={cn('field-control', suffix && 'pr-16')}
            {...props}
          />
          {suffix && <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-slate-600">{suffix}</span>}
        </div>
      )}
    </FieldShell>
  );
}

export function SelectField({ name, label, required, hint, error, className, options, placeholder, ...props }) {
  return (
    <FieldShell name={name} label={label} required={required} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          name={name}
          aria-required={required || undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className="field-control pr-8"
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

export function TextareaField({ name, label, required, hint, error, className, maxLength, value = '', rows = 5, ...props }) {
  const counter =
    maxLength != null ? (
      <span className={cn('shrink-0 text-xs', value.length > maxLength * 0.9 ? 'font-semibold text-amber-800' : 'text-slate-600')}>
        {value.length}/{maxLength}
      </span>
    ) : null;
  return (
    <FieldShell name={name} label={label} required={required} hint={hint} error={error} className={className} counter={counter}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          maxLength={maxLength}
          aria-required={required || undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className="field-control resize-y leading-relaxed"
          {...props}
        />
      )}
    </FieldShell>
  );
}

export function CheckboxField({ name, label, required, error, checked, onChange }) {
  const id = fieldId(name);
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-required={required || undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={errorId}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-400 text-brand-700 accent-brand-700"
        />
        <label htmlFor={id} className="min-h-6 text-sm text-slate-800">
          {label}
          {required && (
            <>
              <span aria-hidden="true" className="ml-0.5 text-red-700">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </label>
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Labelled search box for list toolbars. */
export function SearchField({ label, value, onChange, placeholder, className }) {
  return (
    <div className={className}>
      <label htmlFor="list-search" className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" aria-hidden="true" />
        <input
          id="list-search"
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
          className="field-control pl-9"
        />
      </div>
    </div>
  );
}

/** Plain labelled select used in filter toolbars (no required marker). */
export function FilterSelect({ id, label, value, onChange, options, className }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
      </label>
      <select id={id} value={value} onChange={onChange} className="field-control pr-8">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
