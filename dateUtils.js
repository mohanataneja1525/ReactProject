
export const todayISO = () => new Date().toISOString().slice(0, 10);

export function daysUntil(date) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(date + "T00:00:00");
  return Math.ceil((target - now) / 86400000);
}

export function formatDate(date) {
  if (!date) return "";
  return new Date(date + "T00:00:00").toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

export function sameDay(a, b) {
  return a === b;
}
