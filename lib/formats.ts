export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

/** "2026-12": the month of an ISO date. */
export function formatMonth(date: Date) {
  return date.toISOString().slice(0, 7);
}

/** "2026-12-01": ISO, always 10 characters, so dates line up in a mono column. */
export function formatDay(date: Date) {
  return date.toISOString().slice(0, 10);
}
