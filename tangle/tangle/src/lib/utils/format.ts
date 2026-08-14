/**
 * Formats an ISO date string as a short relative time in Spanish
 * (e.g. "hace 2h", "hace 3d"), falling back to a short date.
 */
export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMin / 60);
  const diffD = Math.floor(diffH / 24);

  if (diffMin < 1) return "ahora";
  if (diffMin < 60) return `hace ${diffMin}m`;
  if (diffH < 24) return `hace ${diffH}h`;
  if (diffD < 7) return `hace ${diffD}d`;

  return date.toLocaleDateString("es-AR", { day: "2-digit", month: "short" });
}

const MONTHS_ES = [
  "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
  "JUL", "AGO", "SEP", "OCT", "NOV", "DIC",
];

/** Returns { day: "24", month: "JUN" } for EventCard's mini-calendar. */
export function formatEventDayMonth(dateStr: string): { day: string; month: string } {
  const date = new Date(`${dateStr}T00:00:00`);
  return {
    day: String(date.getDate()).padStart(2, "0"),
    month: MONTHS_ES[date.getMonth()],
  };
}

export function formatTime(time?: string): string {
  if (!time) return "";
  return time.slice(0, 5);
}
