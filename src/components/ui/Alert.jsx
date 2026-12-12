import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

const STYLES = {
  info: { box: 'border-brand-200 bg-brand-50 text-brand-950', icon: Info, iconClass: 'text-brand-700' },
  success: { box: 'border-emerald-300 bg-emerald-50 text-emerald-950', icon: CheckCircle2, iconClass: 'text-emerald-700' },
  warning: { box: 'border-amber-300 bg-amber-50 text-amber-950', icon: AlertTriangle, iconClass: 'text-amber-700' },
  danger: { box: 'border-red-300 bg-red-50 text-red-950', icon: XCircle, iconClass: 'text-red-700' },
};

export function Alert({ tone = 'info', title, children, actions, className, ...props }) {
  const { box, icon: Icon, iconClass } = STYLES[tone];
  const role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';
  return (
    <div role={role} className={cn('flex gap-3 rounded-xl border p-4', box, className)} {...props}>
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', iconClass)} aria-hidden="true" />
      <div className="min-w-0 flex-1 text-sm">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cn(title && 'mt-0.5', 'leading-relaxed')}>{children}</div>}
        {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
