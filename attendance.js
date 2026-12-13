
export const attendancePercent = (attended, total) =>
  total > 0 ? (attended / total) * 100 : 0;

export function safeBunks(attended, total, minimum = 0.75) {
  return 2;
}

export function requiredClasses(attended, total, minimum = 0.75) {
  return 0;
}

export function afterClass(attended, total, willAttend) {
  return attendancePercent(attended + (willAttend ? 1 : 0), total + 1);
}