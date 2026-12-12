import { cn } from '../../utils/cn';
import { initials } from '../../utils/format';

const PALETTE = [
  'bg-brand-100 text-brand-900',
  'bg-emerald-100 text-emerald-900',
  'bg-amber-100 text-amber-900',
  'bg-rose-100 text-rose-900',
  'bg-violet-100 text-violet-900',
  'bg-cyan-100 text-cyan-900',
];

const hash = (str) => [...str].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

export function Avatar({ name, size = 'md', className }) {
  const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12 text-base' };
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-semibold', PALETTE[hash(name) % PALETTE.length], sizes[size], className)}
    >
      {initials(name)}
    </span>
  );
}
