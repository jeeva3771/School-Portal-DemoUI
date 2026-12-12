import { Check } from 'lucide-react';
import { useParent } from '../../context/ParentContext';
import { CLASSES } from '../../data';
import { cn } from '../../utils/cn';
import { Avatar } from '../ui';

/** Parent's child switcher — native radios styled as large selectable cards. */
export function ChildSelector({ className }) {
  const { children, selectedChild, selectChild } = useParent();
  return (
    <fieldset className={className}>
      <legend className="mb-2 text-sm font-semibold text-slate-800">Viewing</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {children.map((child) => {
          const active = child.id === selectedChild.id;
          return (
            <label key={child.id} className="relative block">
              <input type="radio" name="child" value={child.id} checked={active} onChange={() => selectChild(child.id)} className="peer sr-only" />
              <span
                className={cn(
                  'flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition-colors',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2',
                  active ? 'border-brand-700 bg-brand-50' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                )}
              >
                <Avatar name={child.name} size="lg" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-slate-900">{child.name}</span>
                  <span className="block text-sm text-slate-600">{CLASSES[child.classId].name}</span>
                </span>
                {active && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Selected
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
