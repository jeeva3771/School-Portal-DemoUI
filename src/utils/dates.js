import { DEMO_NOW, DEMO_TODAY } from '../config/demo';

// All dates are ISO strings (YYYY-MM-DD) parsed as local time to avoid timezone drift.
const parse = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00`);

export const daysBetween = (fromIso, toIso) =>
  Math.round((parse(toIso) - parse(fromIso)) / 86_400_000);

/** Days from the demo "today" (negative = in the past). */
export const daysUntil = (iso) => daysBetween(DEMO_TODAY, iso);

const fmt = (iso, opts) => new Intl.DateTimeFormat('en-GB', opts).format(parse(iso));

export const formatDate = (iso) => fmt(iso, { day: 'numeric', month: 'short' });
export const formatDateWithWeekday = (iso) =>
  fmt(iso, { weekday: 'short', day: 'numeric', month: 'short' });
export const formatLongDate = (iso) =>
  fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const formatWeekday = (iso) => fmt(iso, { weekday: 'short' });
export const formatMonthShort = (isoMonth) => fmt(`${isoMonth}-01`, { month: 'short' });

/** "14 Dec, 09:40" from an ISO date-time. */
export function formatDateTime(isoDateTime) {
  const d = new Date(isoDateTime);
  const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(d);
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
  return `${date}, ${time}`;
}

/** Human wording for a due date relative to the demo day. */
export function relativeDue(iso) {
  const d = daysUntil(iso);
  if (d < -1) return `${-d} days overdue`;
  if (d === -1) return '1 day overdue';
  if (d === 0) return 'Due today';
  if (d === 1) return 'Due tomorrow';
  return `Due in ${d} days`;
}

export const isWeekend = (iso) => [0, 6].includes(parse(iso).getDay());
export const isFuture = (iso) => daysUntil(iso) > 0;

/** Lesson state against the demo clock: 'done' | 'now' | 'upcoming'. */
export function lessonState(start, end) {
  if (DEMO_NOW >= end) return 'done';
  if (DEMO_NOW >= start) return 'now';
  return 'upcoming';
}

export function greeting() {
  const hour = Number(DEMO_NOW.slice(0, 2));
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
