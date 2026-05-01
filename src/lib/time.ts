export function getChinaNow() {
  const now = new Date();
  const local = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Shanghai" }));
  return local;
}

export function isThursday(date = getChinaNow()) {
  return date.getDay() === 4;
}

export function getWeekStart(date = getChinaNow()) {
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}
