// ─── Date Utilities ───────────────────────────────────────────────────────────

export const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Returns the number of days in a given month/year */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/** Returns the weekday index (0=Sun) of the 1st of the month */
export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

/** Formats a Date to 'YYYY-MM-DD' */
export function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Formats a range key from two date strings */
export function toRangeKey(startKey, endKey) {
  return `${startKey}_to_${endKey}`;
}

/** Checks if a date key is today */
export function isToday(year, month, day) {
  const now = new Date();
  return (
    now.getFullYear() === year &&
    now.getMonth() === month &&
    now.getDate() === day
  );
}

/** Returns a Date from year/month/day */
export function makeDate(year, month, day) {
  return new Date(year, month, day);
}

/** Check if date is in range (inclusive) */
export function isInRange(year, month, day, startKey, endKey) {
  if (!startKey || !endKey) return false;
  const d = toDateKey(makeDate(year, month, day));
  return d >= startKey && d <= endKey;
}

/** Ensure start <= end, swap if needed */
export function normalizeRange(a, b) {
  if (!a || !b) return [a, b];
  return a <= b ? [a, b] : [b, a];
}

/** Get all range keys that contain a given date key */
export function getRangeKeysForDate(dateKey, notes) {
  return Object.keys(notes).filter((rangeKey) => {
    const [s, e] = rangeKey.split('_to_');
    return dateKey >= s && dateKey <= e;
  });
}

// ─── Holidays (US) ────────────────────────────────────────────────────────────
const FIXED_HOLIDAYS = {
  '01-01': "New Year's Day",
  '07-04': 'Independence Day',
  '12-25': 'Christmas Day',
  '12-31': "New Year's Eve",
  '02-14': "Valentine's Day",
  '10-31': 'Halloween',
  '11-11': 'Veterans Day',
};

export function getHolidayName(year, month, day) {
  const key = `${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return FIXED_HOLIDAYS[key] || null;
}

/** Generate the calendar grid cells for a month */
export function buildCalendarGrid(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const startOffset = getFirstDayOfMonth(year, month);
  const cells = [];

  // Empty offset cells
  for (let i = 0; i < startOffset; i++) {
    cells.push({ day: null, key: `empty-${i}` });
  }

  // Day cells
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      key: toDateKey(makeDate(year, month, d)),
      holiday: getHolidayName(year, month, d),
      isToday: isToday(year, month, d),
    });
  }

  return cells;
}

/** Seasonal hero images (Unsplash) by month */
export const MONTH_IMAGES = [
  { url: 'https://images.pexels.com/photos/19877800/pexels-photo-19877800.jpeg', label: 'January — Winter Solitude' },
  { url: 'https://images.pexels.com/photos/14663614/pexels-photo-14663614.jpeg', label: 'February — Soft Frost' },
  { url: 'https://images.pexels.com/photos/13103824/pexels-photo-13103824.jpeg', label: 'March — First Bloom' },
  { url: 'https://images.pexels.com/photos/33641502/pexels-photo-33641502.jpeg', label: 'April — Spring Awakening' },
  { url: 'https://images.pexels.com/photos/20315033/pexels-photo-20315033.jpeg', label: 'May — Meadow Gold' },
  { url: 'https://images.pexels.com/photos/6262924/pexels-photo-6262924.jpeg', label: 'June — Golden Shore' },
  { url: 'https://images.pexels.com/photos/2609459/pexels-photo-2609459.jpeg', label: 'July — Summer Haze' },
  { url: 'https://images.pexels.com/photos/5118521/pexels-photo-5118521.jpeg', label: 'August — Late Summer' },
  { url: 'https://images.pexels.com/photos/33330007/pexels-photo-33330007.jpeg', label: 'September — Harvest Light' },
  { url: 'https://images.pexels.com/photos/2609459/pexels-photo-2609459.jpeg', label: 'October — Autumn Fire' },
  { url: 'https://images.pexels.com/photos/33314427/pexels-photo-33314427.jpeg', label: 'November — Bare Trees' },
  { url: 'https://images.pexels.com/photos/33330007/pexels-photo-33330007.jpeg', label: 'December — Winter Magic' },
];