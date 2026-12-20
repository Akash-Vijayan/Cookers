// Formats HTML date/time values for WhatsApp messages so the catering team
// sees friendly values like "01 February 2027" and "6:00 PM" instead of
// "2027-02-01" and "18:00".

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "YYYY-MM-DD" -> "01 February 2027" (returns the input unchanged if malformed). */
export function formatDateLong(value: string): string {
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return value;
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
}

/** "18:00" -> "6:00 PM" (returns the input unchanged if malformed). */
export function formatTime12(value: string): string {
  const [h, m] = value.split(':').map(Number);
  if (Number.isNaN(h)) return value;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m ?? 0).padStart(2, '0')} ${period}`;
}
