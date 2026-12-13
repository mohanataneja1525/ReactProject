
export const attendancePercent = (attended, total) =>
  total > 0 ? (attended / total) * 100 : 0;

export function safeBunks(attended, total, minimum = 0.75) {
  if (total <= 0) return 0;
  let x = 0;
  while (attended / (total + x + 1) >= minimum) x++;
  return x;
}

export function requiredClasses(attended, total, minimum = 0.75) {
  if (total <= 0 || attended / total >= minimum) return 0;
  let x = 0;
  while ((attended + x) / (total + x) < minimum) {
    x++;
    if (x > 10000) return x;
  }
  return x;
}

export function afterClass(attended, total, willAttend) {
  return attendancePercent(attended + (willAttend ? 1 : 0), total + 1);
}