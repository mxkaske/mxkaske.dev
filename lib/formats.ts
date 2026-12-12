export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

/** "Dec 2026": always 8 characters, matching formatDay's short month. */
export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
  }).format(date);
}

/** "Dec 01, 2026": always 12 characters, so dates line up in a mono column. */
export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    year: "numeric",
    month: "short",
  }).format(date);
}
