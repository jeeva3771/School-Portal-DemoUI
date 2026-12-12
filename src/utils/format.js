export const percent = (score, max) => (max ? Math.round((score / max) * 100) : 0);

export function gradeLetter(p) {
  if (p >= 90) return 'A';
  if (p >= 85) return 'A-';
  if (p >= 80) return 'B+';
  if (p >= 75) return 'B';
  if (p >= 70) return 'B-';
  if (p >= 65) return 'C+';
  if (p >= 60) return 'C';
  return 'D';
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const initials = (name) =>
  name
    .replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export const pluralize = (n, singular, plural = `${singular}s`) => `${n} ${n === 1 ? singular : plural}`;

export const average = (nums) => (nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : null);
