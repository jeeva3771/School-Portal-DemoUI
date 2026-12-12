import { Search } from 'lucide-react';
import { Button } from './Button';

/** Used for both "nothing here yet" (empty) and "filters match nothing" (no results). */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      {Icon && (
        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      )}
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-slate-600">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function NoResults({ query, onClear }) {
  return (
    <EmptyState
      icon={Search}
      title="No results found"
      description={query ? `Nothing matches “${query}” with the current filters. Check the spelling or clear your filters.` : 'Nothing matches the current filters. Try clearing them.'}
      action={
        <Button variant="secondary" onClick={onClear}>
          Clear search and filters
        </Button>
      }
    />
  );
}
