import { DEMO_TODAY } from '../config/demo';
import { STUDENTS } from './people';

// Deterministic attendance history (Sep 1 → last Friday) so numbers are stable between reloads.

function listSchoolDays(startIso, endIso) {
  const days = [];
  const cursor = new Date(`${startIso}T00:00:00Z`);
  const end = new Date(`${endIso}T00:00:00Z`);
  while (cursor <= end) {
    const dow = cursor.getUTCDay();
    if (dow !== 0 && dow !== 6) days.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return days;
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const SCHOOL_DAYS = listSchoolDays('2026-09-01', '2026-12-11');

// [absent days, late days, seed] — Leo deliberately has weaker attendance than Maya.
const PROFILES = {
  'stu-maya': [3, 2, 11],
  'stu-leo': [8, 5, 23],
  'stu-noah': [2, 1, 31],
  'stu-zara': [6, 4, 7],
  'stu-lucas': [4, 3, 19],
  'stu-isla': [1, 1, 5],
  'stu-omar': [9, 5, 41],
};

// Make a few of the most recent days predictable for the demo.
const FORCED = {
  'stu-maya': { '2026-12-10': 'late' },
  'stu-leo': { '2026-12-09': 'absent', '2026-12-11': 'late' },
};

function buildHistory(student, index) {
  const [absent, late, seed] = PROFILES[student.id] ?? [2, 2, 50 + index * 13];
  const rand = seededRandom(seed);
  const history = Object.fromEntries(SCHOOL_DAYS.map((d) => [d, 'present']));
  const pick = (count, status) => {
    let placed = 0;
    while (placed < count) {
      const day = SCHOOL_DAYS[Math.floor(rand() * SCHOOL_DAYS.length)];
      if (history[day] === 'present') {
        history[day] = status;
        placed += 1;
      }
    }
  };
  pick(absent, 'absent');
  pick(late, 'late');
  return { ...history, ...(FORCED[student.id] ?? {}) };
}

/** { [studentId]: { 'YYYY-MM-DD': 'present' | 'late' | 'absent' } } */
export const ATTENDANCE_BASE = Object.fromEntries(STUDENTS.map((s, i) => [s.id, buildHistory(s, i)]));

/** Attendance already taken today (Grade 9B's 08:30 lesson). */
export const SEED_ATTENDANCE_OVERRIDES = {
  [DEMO_TODAY]: {
    'stu-maya': 'present',
    'stu-noah': 'present',
    'stu-zara': 'late',
    'stu-lucas': 'present',
    'stu-isla': 'present',
    'stu-omar': 'absent',
  },
};
