export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

/** "2026-12-01": ISO, always 10 characters, so dates line up in a mono column. */
export function formatDay(date: Date) {
  return date.toISOString().slice(0, 10);
}
