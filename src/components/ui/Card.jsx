import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export function Card({ as: Tag = 'section', padded = true, className, children, ...props }) {
  return (
    <Tag className={cn('min-w-0 rounded-xl border border-slate-200 bg-white shadow-card', padded && 'p-4 sm:p-5', className)} {...props}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, description, action, id }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
      <div className="min-w-0">
        <h2 id={id} className="text-base font-semibold text-slate-900">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Small text link used in card headers ("View all"). */
export function CardLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-11 items-center rounded-md px-1 text-sm font-semibold text-brand-800 underline-offset-2 hover:underline md:min-h-0"
    >
      {children}
    </Link>
  );
}

/** Headline number with label — for dashboard summary rows. */
export function StatCard({ label, value, hint, icon: Icon, tone = 'brand' }) {
  const iconTone = {
    brand: 'bg-brand-50 text-brand-700',
    warning: 'bg-amber-50 text-amber-800',
    danger: 'bg-red-50 text-red-700',
    success: 'bg-emerald-50 text-emerald-800',
  }[tone];
  return (
    <Card as="div" className="flex items-start gap-3">
      {Icon && (
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', iconTone)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
        {hint && <p className="mt-0.5 text-sm text-slate-600">{hint}</p>}
      </div>
    </Card>
  );
}
