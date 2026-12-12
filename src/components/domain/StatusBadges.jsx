import { AlertTriangle, CheckCircle2, Circle, Clock, Minus, Send, TrendingDown, TrendingUp, ArrowRight, XCircle } from 'lucide-react';
import { Badge } from '../ui';

const ASSIGNMENT = {
  graded: { tone: 'success', icon: CheckCircle2, label: 'Graded' },
  submitted: { tone: 'info', icon: Send, label: 'Submitted' },
  'due-soon': { tone: 'warning', icon: Clock, label: 'Due Soon' },
  overdue: { tone: 'danger', icon: AlertTriangle, label: 'Overdue' },
  todo: { tone: 'neutral', icon: Circle, label: 'To Do' },
};

export function StatusBadge({ status }) {
  const { tone, icon, label } = ASSIGNMENT[status];
  return (
    <Badge tone={tone} icon={icon}>
      {label}
    </Badge>
  );
}

export const STATUS_LABELS = Object.fromEntries(Object.entries(ASSIGNMENT).map(([k, v]) => [k, v.label]));

export const ATTENDANCE = {
  present: { tone: 'success', icon: CheckCircle2, label: 'Present' },
  late: { tone: 'warning', icon: Clock, label: 'Late' },
  absent: { tone: 'danger', icon: XCircle, label: 'Absent' },
  unmarked: { tone: 'neutral', icon: Minus, label: 'Not marked' },
};

export function AttendanceBadge({ status }) {
  const { tone, icon, label } = ATTENDANCE[status];
  return (
    <Badge tone={tone} icon={icon}>
      {label}
    </Badge>
  );
}

export function LateBadge() {
  return (
    <Badge tone="danger" icon={Clock}>
      Late
    </Badge>
  );
}

/** Trend uses an icon plus words, never colour alone. */
export function Trend({ value }) {
  const map = {
    up: { icon: TrendingUp, label: 'Improving', cls: 'text-emerald-800' },
    down: { icon: TrendingDown, label: 'Declining', cls: 'text-red-700' },
    steady: { icon: ArrowRight, label: 'Steady', cls: 'text-slate-700' },
  }[value];
  const Icon = map.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-sm font-medium ${map.cls}`}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      {map.label}
    </span>
  );
}
